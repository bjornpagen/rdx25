import {
	type Approval,
	type MarketOrder,
	type Order,
	type OrderTag,
	orderPhaseOf,
	placedOn,
	placeUnanswered,
	type Refusal,
	type Robinhood,
	type RobinhoodFailure,
	type Submitted,
	tagOf
} from "@rdx25/adapters/robinhood"
import { purchasable } from "@rdx25/core/decide"
import {
	type Book,
	type Cik,
	type Day,
	type Issuer,
	issuerOfCik,
	type LotId,
	type Relief,
	type Ticker
} from "@rdx25/core/model"
import type { Answer, DayRecord, DecidedDay, PartKey } from "@rdx25/ledger/ledger"
import {
	Array as Arr,
	type BigDecimal,
	type Context,
	Duration,
	Effect,
	Option,
	Result,
	Schema
} from "effect"
import type { PlannedOrder } from "#decision.ts"
import { LedgerStore, refusalOf } from "#store.ts"

/**
 * The first pause before the tick reads its orders again: the slowest fill of the bot's first live day, so the read
 * after it finds a day of liquid market orders filled.
 *
 * @limitKind measured
 * @owner the tick's settle (packages/bot/src/act.ts)
 * @unit milliseconds
 * @scope the first pause between two reads of a settle, and the pause after its cancels before its last read
 * @evidence Robinhood's own record of the orders: get_equity_orders for the Agentic account, created_at_gte 2026-12-07,
 *   each order's created_at against its executions' timestamps
 * @observed 2026-12-07 20:31:30 to 20:32:11 UTC, the regular session's last half hour
 * @environment the live tick on Cloudflare Workers (rdx25-tick at 5cae6de), the Agentic account of Robinhood's Trading
 *   MCP server, one order at a time, each reviewed and then placed
 * @workload 25 fractional market buys in dollars of 25 large-cap listings, $11,818.33 in all, $66 to $1,722 each
 * @result 25 of 25 filled, in one or two executions each, 0.120 s to 0.203 s after their created_at (median 0.167 s); no
 *   sale, approval or cancel was placed, so none of their times is measured
 * @decision the first pause is the slowest fill seen, so the read after it finds such a day settled; each later pause
 *   doubles, so a wait the market prolongs costs a dozen reads across SETTLE_WINDOW rather than one every fixed beat
 * @revalidate a settle that reads an order still open after this pause, the first sale or approval, a cancel, an order
 *   in a less liquid listing, or a change to how Robinhood routes the account's orders
 */
const FIRST_PAUSE = Duration.millis(203)

/**
 * How long a market order's listing may sit in a limit state before its primary listing exchange pauses its trading.
 *
 * @limitKind published
 * @owner the Limit Up-Limit Down Plan (Regulation NMS plan to address extraordinary market volatility)
 * @unit seconds
 * @scope one listing's limit state
 * @constraint protocol constant
 * @source https://www.finra.org/rules-guidance/notices/13-12
 * @quote If the market does not exit the limit state within 15 seconds, then the primary listing exchange for the
 *   security will declare a five-minute trading pause.
 * @verified 2026-12-07
 */
const LIMIT_STATE = Duration.seconds(15)

/**
 * How long a trading pause the primary listing exchange declares lasts.
 *
 * @limitKind published
 * @owner the Limit Up-Limit Down Plan (Regulation NMS plan to address extraordinary market volatility)
 * @unit minutes
 * @scope one listing's trading pause
 * @constraint protocol constant
 * @source https://www.finra.org/rules-guidance/notices/13-12
 * @quote If the market does not exit the limit state within 15 seconds, then the primary listing exchange for the
 *   security will declare a five-minute trading pause.
 * @verified 2026-12-07
 */
const TRADING_PAUSE = Duration.minutes(5)

/**
 * How long the tick waits for its orders before it cancels what still works (§5: no order rests): a market order in the
 * regular session fills at once unless its listing's price leaves its band, so the longest the market itself holds one
 * is a limit state and the trading pause that ends it. Past that the listing is halted for longer, or the owner has not
 * answered an approval, and waiting more fills nothing. It ends well inside the run's life, which a cron's 15 minutes
 * bound (https://developers.cloudflare.com/workers/platform/limits/#wall-time-limits-by-invocation-type).
 *
 * @limitKind derived
 * @owner the tick's settle (packages/bot/src/act.ts)
 * @unit seconds
 * @scope one tick's wait for its orders, from its first read
 * @derivation a limit state, then the trading pause it ends in: the longest the market holds a market order unfilled
 *   before reopening its listing
 * @from {@link LIMIT_STATE}, {@link TRADING_PAUSE}
 */
const SETTLE_WINDOW = Duration.sum(LIMIT_STATE, TRADING_PAUSE)

/**
 * The pauses between a settle's reads: FIRST_PAUSE, each after it twice the one before, the last cut short so the
 * reads end at SETTLE_WINDOW.
 */
export const SETTLE_PAUSES: ReadonlyArray<Duration.Duration> = Arr.unfold(
	{ spent: Duration.zero, next: FIRST_PAUSE },
	({ spent, next }) => {
		const pause = Duration.min(next, Duration.subtract(SETTLE_WINDOW, spent))
		return Duration.isLessThan(spent, SETTLE_WINDOW)
			? Option.some([
					pause,
					{ spent: Duration.sum(spent, pause), next: Duration.times(next, 2) }
				] as const)
			: Option.none()
	}
)

/**
 * What became of one order sent: placed, with the broker's id; waiting on the owner's approval in the app, with the
 * approval's id; answered already, for a part another run claimed, with the broker's answer the ledger holds;
 * refused before it reached the market, with why; not sent, its review failing; or unknown, its place sent and no
 * answer back, so the broker may have made the order or an approval of it.
 */
export type Placement =
	| Readonly<{ kind: "placed"; id: string }>
	| Readonly<{ kind: "awaiting"; approval: string }>
	| Readonly<{ kind: "already"; answer: Answer }>
	| Readonly<{ kind: "refused"; refusal: Refusal }>
	| Readonly<{ kind: "failed"; message: string }>
	| Readonly<{ kind: "unknown"; message: string }>

/**
 * One order of a decided day: a purchase, or one part of a sale naming at most LOTS_PER_SALE of its lots; its key in
 * the ledger, which a run claims before sending it; and its tag, the `ref_id` it goes out under.
 */
export type Part = Readonly<{ order: PlannedOrder; key: PartKey; tag: OrderTag }>

/** One part sent: the market order it went out as, under its tag, and what became of it. */
export type Submission = Readonly<{
	part: Part
	market: MarketOrder
	placement: Placement
}>

type Broker = Context.Service.Shape<typeof Robinhood>

/**
 * The orders a decided day goes out as, sales first: each part of a sale as the ledger holds it, numbered from 0 in the
 * ledger and from 1 in its tag; then each purchase as itself, part 0.
 */
export const partsOf = (
	day: Day,
	decided: DecidedDay,
	tickerOf: (cik: Cik) => Ticker
): ReadonlyArray<Part> => [
	...Arr.flatMap(decided.sales, (sale) =>
		Arr.map(sale.parts, (lots, at): Part => ({
			order: {
				kind: "sell",
				issuer: issuerOfCik(sale.cik),
				ticker: tickerOf(sale.cik),
				mid: sale.mid,
				reason: sale.reason,
				lots
			},
			key: { cik: sale.cik, side: "sell", part: at },
			tag: tagOf({ day, issuer: issuerOfCik(sale.cik), side: "sell", part: at + 1 })
		}))
	),
	...Arr.map(decided.purchases, (purchase): Part => ({
		order: {
			kind: "buy",
			issuer: issuerOfCik(purchase.cik),
			ticker: tickerOf(purchase.cik),
			mid: purchase.mid,
			dollars: purchase.dollars
		},
		key: { cik: purchase.cik, side: "buy", part: 0 },
		tag: tagOf({ day, issuer: issuerOfCik(purchase.cik), side: "buy" })
	}))
]

/** A sale's ledger lots as the broker names them: each by the broker lot it pairs with, its shares as decided. */
const brokerLotsOf = (
	pairing: ReadonlyMap<LotId, string>,
	lots: Arr.NonEmptyReadonlyArray<Relief>
) =>
	Arr.map(lots, (relief) => ({
		lot: Option.getOrThrow(Option.fromUndefinedOr(pairing.get(relief.lot))),
		shares: relief.shares
	}))

/** What a submit or a place sent again comes to: the broker's answer, or what its failure leaves known. */
const placementOf = (sent: Result.Result<Submitted, RobinhoodFailure>): Placement =>
	Result.match(sent, {
		onSuccess: (answer): Placement => answer,
		onFailure: (failure): Placement =>
			placeUnanswered(failure)
				? { kind: "unknown", message: failure.message }
				: { kind: "failed", message: failure.message }
	})

/** Whether two keys name the same part. */
export const samePart = (one: PartKey, other: PartKey) =>
	one.cik === other.cik && one.side === other.side && one.part === other.part

/**
 * Scales unclaimed buy parts into the post-sell buying power actually available at the broker (limited margin, §5),
 * dropping any buy scaled below the broker's minimum or blocked by a loss sale that just filled.
 */
export const sizedBuyParts = (
	parts: ReadonlyArray<Part>,
	buyingPower: BigDecimal.BigDecimal,
	book: Book,
	day: Day,
	sales: ReadonlyArray<readonly [Issuer, Day]>
): ReadonlyArray<Part> => {
	const buys = Arr.flatMap(parts, (part) =>
		part.order.kind === "buy" ? [{ issuer: part.order.issuer, dollars: part.order.dollars }] : []
	)
	const scaled = new Map(
		Arr.map(
			purchasable(buys, buyingPower, book, day, sales),
			(buy) => [buy.issuer, buy.dollars] as const
		)
	)
	return Arr.flatMap(parts, (part): ReadonlyArray<Part> => {
		if (part.order.kind !== "buy") {
			return []
		}
		return Option.match(Option.fromUndefinedOr(scaled.get(part.order.issuer)), {
			onNone: () => [],
			onSome: (dollars) => [{ ...part, order: { ...part.order, dollars } }]
		})
	})
}

/** The ledger's answer of a placement, for one the broker answered: an order, an approval, or a refusal. */
const answerOf = (placement: Placement): Option.Option<Answer> => {
	switch (placement.kind) {
		case "placed":
			return Option.some({ kind: "placed", order: placement.id })
		case "awaiting":
			return Option.some({ kind: "awaiting", approval: placement.approval })
		case "refused":
			return Option.some({ kind: "refused", refusal: placement.refusal.kind })
		case "already":
		case "failed":
		case "unknown":
			return Option.none()
	}
}

/**
 * The ledger refused the broker's answers to parts this run claimed: the tick halts at its stage, and the next run finds
 * the parts claimed and unanswered and resends each under its tag.
 */
class AnswersRefused extends Schema.TaggedError<
	AnswersRefused,
	{ readonly brand: unique symbol }
>()("AnswersRefused", { detail: Schema.String }) {}

/** Records in the ledger what the broker made of each part it answered: its order, its approval or its refusal. */
export const recordAnswers = Effect.fn("rdx25.bot.act.answers")(function* (
	day: Day,
	submissions: ReadonlyArray<Submission>
) {
	const store = yield* LedgerStore
	const written = yield* store.answer(
		day,
		Arr.flatMap(submissions, (submission) =>
			answerOf(submission.placement).pipe(
				Option.map((found) => [submission.part.key, found] as const),
				Option.toArray
			)
		)
	)
	yield* Option.match(refusalOf(written), {
		onNone: () => Effect.void,
		onSome: (detail) => Effect.fail(AnswersRefused.make({ detail }))
	})
})

/**
 * The day's orders sent (§5), every sale before any purchase and each side's orders at once, each a market order, a
 * purchase in its decided dollars and a sale naming the broker lots its ledger lots pair with, each part under its tag
 * as `ref_id`. Each part is claimed in the ledger first, by the run at `run`: a part this run holds is submitted; a
 * part another run holds that the ledger holds the broker's answer to is not sent again; one another run holds and the
 * broker never answered (that run stopped between its claim and its answer) is sent again under the same tag, which the
 * broker answers with the order or the approval it already made, or places now if it made none, never a second one. A
 * review that fails is recorded as failed, and a place that goes unanswered as unknown, while the rest go on. Every
 * answer is recorded.
 */
export const place = Effect.fn("rdx25.bot.act.place")(function* (
	broker: Broker,
	account: string,
	day: Day,
	run: bigint,
	record: DayRecord,
	parts: ReadonlyArray<Part>,
	pairing: ReadonlyMap<LotId, string>
) {
	const store = yield* LedgerStore
	const send = (part: Part) =>
		Effect.gen(function* () {
			const order = part.order
			const market: MarketOrder = {
				account,
				symbol: order.ticker,
				trade:
					order.kind === "buy"
						? { side: "buy", dollars: order.dollars }
						: { side: "sell", lots: brokerLotsOf(pairing, order.lots) },
				tag: part.tag
			}
			const held = yield* store.claim(run, day, part.key)
			const known = Arr.findFirst(record.answers, ([key]) => samePart(key, part.key))
			const placement = known.pipe(
				Option.filter(() => !held),
				Option.match({
					onSome: ([, answer]) => Effect.succeed<Placement>({ kind: "already", answer }),
					onNone: () =>
						(held ? broker.submit(market) : broker.resend(market)).pipe(
							Effect.result,
							Effect.map(placementOf)
						)
				})
			)
			return yield* Effect.map(placement, (found): Submission => ({
				part,
				market,
				placement: found
			}))
		})
	const sideOf = (side: PlannedOrder["kind"]) =>
		Effect.forEach(
			Arr.filter(parts, (part) => part.order.kind === side),
			send,
			{ concurrency: "unbounded" }
		)
	const sold = yield* sideOf("sell")
	const bought = yield* sideOf("buy")
	const submissions = [...sold, ...bought]
	yield* recordAnswers(day, submissions)
	return submissions
})

/**
 * The submissions with each whose place went unanswered sent again under the same tag, which the broker answers with
 * the order or the approval it already made, in whatever state, or places now if it made nothing; one still unanswered
 * stays unknown.
 */
const resolve = (broker: Broker, submissions: ReadonlyArray<Submission>) =>
	Effect.forEach(
		submissions,
		(submission) =>
			submission.placement.kind === "unknown"
				? broker.resend(submission.market).pipe(
						Effect.result,
						Effect.map((sent): Submission => ({
							...submission,
							placement: placementOf(sent)
						}))
					)
				: Effect.succeed(submission),
		{ concurrency: "unbounded" }
	)

/**
 * Every order the bot placed today once it is done (§5: no order rests), and what became of each submission:
 * whichever run sent it, today's orders and the approvals still waiting read until no order is open, no approval
 * waits and every place that went unanswered is answered, each sent again under its tag before each read, the reads
 * spaced by SETTLE_PAUSES across SETTLE_WINDOW. An approval the owner grants becomes one of today's orders, so the
 * approvals are read before the orders, and
 * one granted between the two reads is read as the order it became. A read that fails tells nothing: the last read that
 * came back stands, and the next is read.
 * When some still work after the settle window, each order open and each approval waiting at the last read that came
 * back is cancelled or declined; when no read came back at all, every order this run holds an id for is cancelled and
 * every approval it holds declined, since one left working would rest. Then the orders are read once more.
 */
export const settle = Effect.fn("rdx25.bot.act.settle")(function* (
	broker: Broker,
	account: string,
	day: Day,
	submissions: ReadonlyArray<Submission>
) {
	const ours = (orders: ReadonlyArray<Order>) => Arr.filter(orders, placedOn(day))
	const open = (orders: ReadonlyArray<Order>) =>
		Arr.filter(ours(orders), (order) => orderPhaseOf(order).kind === "open")
	const read = Effect.all({
		waiting: broker.pending(account),
		orders: broker.orders(account, day)
	}).pipe(
		Effect.tapError((cause) =>
			Effect.logWarning(`settle: the day's orders unread: ${cause.message}`)
		),
		Effect.option
	)
	const settled = (
		seen: Option.Option<
			Readonly<{ orders: ReadonlyArray<Order>; waiting: ReadonlyArray<Approval> }>
		>
	) => Option.exists(seen, (now) => open(now.orders).length === 0 && now.waiting.length === 0)
	const answered = (sent: ReadonlyArray<Submission>) =>
		Arr.every(sent, (submission) => submission.placement.kind !== "unknown")
	let resolved = yield* resolve(broker, submissions)
	let seen = yield* read
	for (const pause of SETTLE_PAUSES) {
		if (settled(seen) && answered(resolved)) {
			break
		}
		yield* Effect.sleep(pause)
		resolved = yield* resolve(broker, resolved)
		const last = seen
		const next = yield* read
		seen = Option.orElse(next, () => last)
	}
	if (Option.isSome(seen) && settled(seen)) {
		return { submissions: resolved, orders: ours(seen.value.orders) }
	}
	const resting = Option.match(seen, {
		onSome: (now) => ({
			orders: Arr.map(open(now.orders), (order) => order.id),
			approvals: Arr.map(now.waiting, (approval) => approval.id)
		}),
		onNone: () => ({
			orders: Arr.flatMap(resolved, (submission) =>
				submission.placement.kind === "placed" ? [submission.placement.id] : []
			),
			approvals: Arr.flatMap(resolved, (submission) =>
				submission.placement.kind === "awaiting" ? [submission.placement.approval] : []
			)
		})
	})
	yield* Effect.all(
		[
			Effect.forEach(resting.approvals, (id) => Effect.result(broker.decline(account, id)), {
				concurrency: "unbounded",
				discard: true
			}),
			Effect.forEach(resting.orders, (id) => Effect.result(broker.cancel(account, id)), {
				concurrency: "unbounded",
				discard: true
			})
		],
		{ concurrency: "unbounded", discard: true }
	)
	yield* Effect.sleep(FIRST_PAUSE)
	const after = yield* broker.orders(account, day)
	return { submissions: resolved, orders: ours(after) }
})

/**
 * How the order a submission became is found among the broker's: by the id the broker answered with, for an order it
 * placed, in this run or an earlier one; by the approval's id, which the broker stores an order placed from a trade
 * approval under. Never by the tag the bot sent as `ref_id`: the broker stores every order under an approval's id,
 * whatever `ref_id` it was sent with. One refused, never sent or still unanswered has none.
 */
export type Stored =
	| Readonly<{ kind: "order"; id: string }>
	| Readonly<{ kind: "approved"; approval: string }>

/** Where the order of a part another run sent is found, by the broker's answer the ledger holds. */
const storedOfAnswer = (answer: Answer): Option.Option<Stored> => {
	switch (answer.kind) {
		case "placed":
			return Option.some({ kind: "order", id: answer.order })
		case "awaiting":
			return Option.some({ kind: "approved", approval: answer.approval })
		case "refused":
			return Option.none()
	}
}

/** Where the order a submission became is found, if the broker answered that it made one. */
export const storedOf = (submission: Submission): Option.Option<Stored> => {
	const placement = submission.placement
	switch (placement.kind) {
		case "placed":
			return Option.some({ kind: "order", id: placement.id })
		case "awaiting":
			return Option.some({ kind: "approved", approval: placement.approval })
		case "already":
			return storedOfAnswer(placement.answer)
		case "refused":
		case "failed":
		case "unknown":
			return Option.none()
	}
}

/** Whether a broker's order is the one stored as `stored`. */
const isStored =
	(stored: Stored) =>
	(order: Order): boolean => {
		switch (stored.kind) {
			case "order":
				return order.id === stored.id
			case "approved":
				return Option.contains(order.ref, stored.approval)
		}
	}

/** The bot's orders of the day each submission became: those stored under its key, none for one never placed. */
export const ordersOfSubmissions = (
	submissions: ReadonlyArray<Submission>,
	final: ReadonlyArray<Order>
): ReadonlyArray<readonly [Submission, ReadonlyArray<Order>]> =>
	Arr.map(submissions, (submission) => [
		submission,
		Option.match(storedOf(submission), {
			onNone: () => [],
			onSome: (stored) => Arr.filter(final, isStored(stored))
		})
	])
