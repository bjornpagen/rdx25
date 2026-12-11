import { boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { McpFailed } from "@rdx25/adapters/oauth"
import type { MarketOrder, Order, OrderTag, Robinhood, Submitted } from "@rdx25/adapters/robinhood"
import { LOTS_PER_SALE } from "@rdx25/core/execution"
import { type Cik, dayOf, LotId, type Relief, Ticker } from "@rdx25/core/model"
import type { Answer, DayRecord, DecidedDay, DecidedSale, PartKey } from "@rdx25/ledger/ledger"
import { Array as Arr, type Clock, type Context, DateTime, Effect, Option } from "effect"
import { type Part, type Placement, partsOf, type Submission } from "#act.ts"
import { LedgerStore } from "#store.ts"
import { CIKS, cents, decidedOf, millionths } from "#test/bot.fixtures.ts"

/** The day the drawn orders are placed. */
export const DAY = Option.getOrThrow(dayOf("2026-06-01"))

/** The tick on that day. */
const TICK = DateTime.makeUnsafe("2026-06-01T19:30:00Z")

/** The account the drawn orders are sent from. */
export const ACCOUNT = "500000000"

/** The run placing the drawn parts, and an earlier run of the day that claimed some before it. */
export const RUN = 2n
const EARLIER = 1n

/** The ticker the fixtures trade an issuer through. */
const tickerOf = (cik: Cik): Ticker => Ticker.make(`T${cik}`)

/** The broker lot a drawn ledger lot pairs with. */
const brokerLotOf = (lot: LotId) => `broker ${lot}`

/** The market order a part goes out as under its tag, each lot named as the broker lot it pairs with. */
export const marketOf = (part: Part): MarketOrder => ({
	account: ACCOUNT,
	symbol: part.order.ticker,
	trade:
		part.order.kind === "buy"
			? { side: "buy", dollars: part.order.dollars }
			: {
					side: "sell",
					lots: Arr.map(part.order.lots, (relief) => ({
						lot: brokerLotOf(relief.lot),
						shares: relief.shares
					}))
				},
	tag: part.tag
})

/**
 * A day decided to trade one to four issuers, each a purchase, or a sale of so many lots that it may go out in parts of
 * at most LOTS_PER_SALE lots, every lot paired with its broker lot.
 */
const decidedGen: Gen<DecidedDay> = (source) => {
	const drawn = Arr.map(Arr.take(CIKS, source.draw(int(1, 4))), (cik, at) => {
		if (source.draw(boolean)) {
			return { cik, sale: Option.none<DecidedSale>() }
		}
		const lotAt = (lot: number): Relief => ({
			lot: LotId.make(`event ${String(at)}-${String(lot)}`),
			shares: millionths(1_000_000)
		})
		const lots: Arr.NonEmptyReadonlyArray<Relief> = [
			lotAt(0),
			...Array.from({ length: source.draw(int(0, LOTS_PER_SALE * 2)) }, (_, lot) => lotAt(lot + 1))
		]
		return {
			cik,
			sale: Option.some<DecidedSale>({
				cik,
				reason: "harvest",
				mid: cents(10_000),
				parts: Arr.chunksOf(lots, LOTS_PER_SALE)
			})
		}
	})
	const sales = Arr.getSomes(Arr.map(drawn, (one) => one.sale))
	return decidedOf(
		DAY,
		"trade",
		Arr.flatMap(drawn, (one) =>
			Option.isNone(one.sale) ? [{ cik: one.cik, dollars: cents(5_000), mid: cents(10_000) }] : []
		),
		sales,
		new Map(
			Arr.flatMap(sales, (sale) =>
				Arr.flatMap(sale.parts, (lots) =>
					Arr.map(lots, (relief) => [relief.lot, brokerLotOf(relief.lot)] as const)
				)
			)
		)
	)
}

/**
 * The placements a part may draw: placed directly, waiting on an approval, answered to an earlier run, refused, failed
 * at its review, or its place unanswered.
 */
const PLACEMENTS = ["placed", "awaiting", "already", "refused", "failed", "unknown"] as const

/** What the broker answered an earlier run's part, as the ledger holds it. */
const ANSWERS = ["placed", "awaiting", "refused"] as const

/** The answer of the kind drawn for the part at `at`. */
const answerOf = (kind: (typeof ANSWERS)[number], at: number): Answer => {
	switch (kind) {
		case "placed":
			return { kind, order: `order-${String(at)}` }
		case "awaiting":
			return { kind, approval: `approval-${String(at)}` }
		case "refused":
			return { kind, refusal: "declined" }
	}
}

/** The order of the day a part became, filled, under the key the broker stores it by. */
const filledOf = (part: Part, id: string, ref: Option.Option<string>): Order => ({
	id,
	ref,
	symbol: part.order.ticker,
	side: part.order.kind,
	state: "filled",
	origin: { kind: "agent" },
	filled: Option.none(),
	created: TICK
})

/**
 * A decided day's parts, each placed one of the ways a place goes, and the broker's orders of the day, every one stored
 * under an approval's id as Robinhood stores them, never under the tag the bot sent: for each part, now and then the
 * order it became, by the id the place answered with when the broker placed it at once, by the approval's id when it
 * came from an approval, and as the ledger's answer says for a part an earlier run sent; an order whose place went
 * unanswered, which nothing the bot holds names; beside decoys of the same ticker and side under other keys (the
 * owner's order, one carrying the part's own tag, or one with no key), which no ticker-and-side reading may claim.
 */
export const submittedGen: Gen<
	Readonly<{
		submissions: ReadonlyArray<Submission>
		final: ReadonlyArray<Order>
		became: ReadonlyArray<ReadonlyArray<string>>
	}>
> = (source) => {
	const drawn = Arr.map(partsOf(DAY, source.draw(decidedGen), tickerOf), (part, at) => {
		const kind = source.draw(element(PLACEMENTS))
		const placement: Placement =
			kind === "placed"
				? { kind, id: `order-${String(at)}` }
				: kind === "awaiting"
					? { kind, approval: `approval-${String(at)}` }
					: kind === "already"
						? { kind, answer: answerOf(source.draw(element(ANSWERS)), at) }
						: kind === "refused"
							? { kind, refusal: { kind: "declined" } }
							: { kind, message: "the call failed" }
		const submission: Submission = { part, market: marketOf(part), placement }
		const unseen = Option.some(`unseen-approval-${String(at)}`)
		const stored: Option.Option<Order> =
			placement.kind === "placed"
				? Option.some(filledOf(part, placement.id, unseen))
				: placement.kind === "awaiting"
					? Option.some(filledOf(part, `became-${String(at)}`, Option.some(placement.approval)))
					: placement.kind === "already" && placement.answer.kind === "placed"
						? Option.some(filledOf(part, placement.answer.order, unseen))
						: placement.kind === "already" && placement.answer.kind === "awaiting"
							? Option.some(
									filledOf(part, `became-${String(at)}`, Option.some(placement.answer.approval))
								)
							: Option.none()
		const became = source.draw(boolean)
		const own = stored.pipe(
			Option.filter(() => became),
			Option.toArray
		)
		const lost =
			placement.kind === "unknown" && became ? [filledOf(part, `lost-${String(at)}`, unseen)] : []
		const decoys = source.draw(boolean)
			? [
					filledOf(part, `decoy-${String(at)}`, Option.none()),
					filledOf(part, `other-${String(at)}`, Option.some(`ref-${String(at)}`)),
					filledOf(part, `tagged-${String(at)}`, Option.some(part.tag))
				]
			: []
		return { submission, own, decoys: [...lost, ...decoys] }
	})
	return {
		submissions: Arr.map(drawn, (part) => part.submission),
		final: Arr.flatMap(drawn, (part) => [...part.own, ...part.decoys]),
		became: Arr.map(drawn, (part) => Arr.map(part.own, (order) => order.id))
	}
}

/**
 * Where a part stood in the ledger before this run placed it: unclaimed; claimed by an earlier run, which recorded the
 * broker's answer; or claimed by an earlier run that stopped before the broker answered.
 */
type Prior =
	| Readonly<{ kind: "unclaimed" }>
	| Readonly<{ kind: "answered"; answer: Answer }>
	| Readonly<{ kind: "unanswered" }>

/** What the broker answers a part sent: what it made of it, a review that failed, or a place whose answer was lost. */
type Reply =
	| Readonly<{ kind: "answered"; submitted: Submitted }>
	| Readonly<{ kind: "review failed" }>
	| Readonly<{ kind: "place unanswered" }>

/** One part of a decided day, where it stood before this run, and what the broker answers it. */
type Claimed = Readonly<{ part: Part; prior: Prior; reply: Reply }>

/** The broker's answer of the kind drawn for the part at `at`. */
const replyGen =
	(at: number): Gen<Reply> =>
	(source) => {
		const kind = source.draw(
			element(["placed", "awaiting", "refused", "review failed", "place unanswered"] as const)
		)
		switch (kind) {
			case "placed":
				return { kind: "answered", submitted: { kind, id: `order-${String(at)}` } }
			case "awaiting":
				return { kind: "answered", submitted: { kind, approval: `approval-${String(at)}` } }
			case "refused":
				return {
					kind: "answered",
					submitted: { kind, refusal: { kind: "alert", alert: "the review raised an alert" } }
				}
			case "review failed":
			case "place unanswered":
				return { kind }
		}
	}

/** A decided day and each of its parts: where it stood in the ledger before this run, and what the broker answers it. */
export const claimedGen: Gen<Readonly<{ decided: DecidedDay; parts: ReadonlyArray<Claimed> }>> = (
	source
) => {
	const decided = source.draw(decidedGen)
	return {
		decided,
		parts: Arr.map(partsOf(DAY, decided, tickerOf), (part, at): Claimed => {
			const kind = source.draw(element(["unclaimed", "answered", "unanswered"] as const))
			return {
				part,
				prior:
					kind === "answered"
						? { kind, answer: answerOf(source.draw(element(ANSWERS)), at) }
						: { kind },
				reply: source.draw(replyGen(at))
			}
		})
	}
}

/** A part's key as one text, so a map can hold it. */
const textOf = (key: PartKey) => `${key.cik} ${key.side} ${String(key.part)}`

/**
 * The ledger of the drawn day as one run reads and writes it: the day's record before this run, each part an earlier
 * run claimed held by it and each answer it recorded; a claim that holds a part not yet claimed and meets the holder of
 * one that is; and every answer this run records, in the order it records them. The rest of the store is never called.
 */
export const ledgerOf = (decided: DecidedDay, parts: ReadonlyArray<Claimed>) => {
	const holders = new Map<string, bigint>(
		Arr.flatMap(parts, (claimed) =>
			claimed.prior.kind === "unclaimed" ? [] : [[textOf(claimed.part.key), EARLIER] as const]
		)
	)
	const answered: Array<readonly [PartKey, Answer]> = []
	const record: DayRecord = {
		decided: Option.some(decided),
		claims: Arr.flatMap(parts, (claimed) =>
			claimed.prior.kind === "unclaimed" ? [] : [{ key: claimed.part.key, holder: EARLIER }]
		),
		answers: Arr.flatMap(parts, (claimed) =>
			claimed.prior.kind === "answered" ? [[claimed.part.key, claimed.prior.answer] as const] : []
		),
		mailed: []
	}
	const unused = Effect.die("placing never calls this")
	const store = LedgerStore.of({
		begin: () => unused,
		finish: () => unused,
		decide: () => unused,
		claim: (holder, _on, key) =>
			Effect.sync(() => {
				const held = holders.get(textOf(key)) ?? holder
				holders.set(textOf(key), held)
				return held === holder
			}),
		answer: (_on, answers) =>
			Effect.sync(() => {
				for (const one of answers) {
					answered.push(one)
				}
				return { kind: "accepted" } as const
			}),
		record: () => unused,
		mailed: () => unused,
		history: unused,
		memberships: () => unused,
		day: () => Effect.succeed(record),
		unrecorded: unused,
		awaiting: unused,
		runs: () => unused,
		totals: () => unused,
		editions: unused,
		edition: () => unused,
		facts: unused,
		refreshes: unused,
		refreshSnapshot: () => unused,
		heldGrant: unused,
		grant: () => unused
	})
	return { store, record, answered: (): ReadonlyArray<readonly [PartKey, Answer]> => answered }
}

/**
 * The broker of the drawn parts as placing meets it: a submit or a place sent again answers each part as drawn, and
 * every call it takes is kept by its tag, with the market order it carried.
 */
export const placingBrokerOf = (parts: ReadonlyArray<Claimed>) => {
	const calls = new Map<string, Array<readonly ["submit" | "resend", MarketOrder]>>()
	const moments: Array<Moment> = []
	const reply = (call: "submit" | "resend") => (market: MarketOrder) =>
		Effect.suspend(() => {
			calls.set(market.tag, [...(calls.get(market.tag) ?? []), [call, market] as const])
			moments.push({ side: market.trade.side, moment: "sent" })
			return Effect.yieldNow
		}).pipe(Effect.andThen(Effect.suspend(() => answered(market))))
	const answered = (market: MarketOrder) =>
		Effect.suspend(() => {
			moments.push({ side: market.trade.side, moment: "answered" })
			const claimed = Option.getOrThrow(Arr.findFirst(parts, (one) => one.part.tag === market.tag))
			switch (claimed.reply.kind) {
				case "answered":
					return Effect.succeed(claimed.reply.submitted)
				case "review failed":
					return Effect.fail(
						McpFailed.make({
							server: "robinhood",
							tool: "review_equity_order",
							message: "the review failed"
						})
					)
				case "place unanswered":
					return Effect.fail(
						McpFailed.make({
							server: "robinhood",
							tool: "place_equity_order",
							message: "the place answered nothing"
						})
					)
			}
		})
	const unused = Effect.die("placing never calls this")
	const broker: Context.Service.Shape<typeof Robinhood> = {
		accounts: unused,
		portfolio: () => unused,
		positions: () => unused,
		taxLots: () => unused,
		quotes: () => unused,
		historicals: () => unused,
		orders: () => unused,
		openOrders: () => unused,
		optionOrders: () => unused,
		openOptionOrders: () => unused,
		pending: () => unused,
		approvals: () => unused,
		submit: reply("submit"),
		resend: reply("resend"),
		cancel: () => unused,
		decline: () => unused
	}
	return {
		broker,
		calls: (tag: OrderTag): ReadonlyArray<readonly ["submit" | "resend", MarketOrder]> =>
			calls.get(tag) ?? [],
		moments: (): ReadonlyArray<Moment> => moments
	}
}

/** One moment of a part at the placing broker, in the order the broker saw them: sent, or answered after a yield. */
type Moment = Readonly<{ side: MarketOrder["trade"]["side"]; moment: "sent" | "answered" }>

/**
 * What the broker made of a part whose place went unanswered: the order, placed directly; an approval the owner
 * granted, its order stored under the approval's id; an approval the owner declined; or nothing, so the place sent
 * again places it.
 */
const MADE = [
	"an order placed",
	"an approval granted",
	"an approval declined",
	"nothing made"
] as const

/** A part sent: answered, or unanswered with what the broker made of it and how many places sent again are lost too. */
type Sent = Readonly<{
	submission: Submission
	made: Option.Option<(typeof MADE)[number]>
	lost: number
	became: ReadonlyArray<string>
}>

/**
 * A decided day's parts, each placed with an answer, or unanswered: the broker made the order, an approval the owner
 * granted or declined, or nothing, and loses zero to three places sent again before one answers. Each part claims the
 * order it became, under its tag or its approval's id, or none for one declined.
 */
export const unansweredGen: Gen<ReadonlyArray<Sent>> = (source) =>
	Arr.map(partsOf(DAY, source.draw(decidedGen), tickerOf), (part, at): Sent => {
		const id = `order-${String(at)}`
		const made = source.draw(boolean) ? Option.some(source.draw(element(MADE))) : Option.none()
		return {
			submission: {
				part,
				market: marketOf(part),
				placement: Option.isSome(made)
					? { kind: "unknown", message: "the place answered nothing" }
					: { kind: "placed", id }
			},
			made,
			lost: source.draw(int(0, 3)),
			became: Option.contains(made, "an approval declined") ? [] : [id]
		}
	})

/** A clock whose sleeps return at once, so the settle's waits between reads cost nothing. */
export const INSTANT: Clock.Clock = {
	currentTimeMillisUnsafe: () => 0,
	currentTimeMillis: Effect.succeed(0),
	monotonicTimeNanosUnsafe: () => 0n,
	monotonicTimeNanos: Effect.succeed(0n),
	currentTimeNanosUnsafe: () => 0n,
	currentTimeNanos: Effect.succeed(0n),
	sleep: () => Effect.void
}

/**
 * The broker of the drawn parts: each part's order of the day, filled, stored under its tag when placed directly and
 * under its approval's id when the owner granted the approval, one the broker made nothing of only once a place sent
 * again places it; a place sent again for an unanswered part is lost its drawn number of times, then answers with what
 * the broker made, as Robinhood's ref_id promises. No approval waits.
 */
export const brokerOf = (parts: ReadonlyArray<Sent>): Context.Service.Shape<typeof Robinhood> => {
	const lost = new Map(Arr.map(parts, (part) => [part.submission.market.tag, part.lost] as const))
	const placedNow = new Set<string>()
	const exists = (part: Sent) =>
		!Option.contains(part.made, "an approval declined") &&
		(!Option.contains(part.made, "nothing made") || placedNow.has(part.submission.market.tag))
	const orderOf = (part: Sent, at: number): Order =>
		filledOf(
			part.submission.part,
			`order-${String(at)}`,
			Option.some(
				Option.contains(part.made, "an approval granted")
					? `approval-${String(at)}`
					: part.submission.market.tag
			)
		)
	const answerOfMade = (part: Sent, at: number): Submitted => {
		switch (Option.getOrElse(part.made, () => "an order placed" as const)) {
			case "an order placed":
				return { kind: "placed", id: `order-${String(at)}` }
			case "an approval granted":
				return { kind: "awaiting", approval: `approval-${String(at)}` }
			case "an approval declined":
				return { kind: "refused", refusal: { kind: "declined" } }
			case "nothing made":
				placedNow.add(part.submission.market.tag)
				return { kind: "placed", id: `order-${String(at)}` }
		}
	}
	const unused = Effect.die("the settle never calls this")
	return {
		accounts: unused,
		portfolio: () => unused,
		positions: () => unused,
		taxLots: () => unused,
		quotes: () => unused,
		historicals: () => unused,
		orders: () =>
			Effect.sync(() =>
				Arr.flatMap(parts, (part, at) => (exists(part) ? [orderOf(part, at)] : []))
			),
		openOrders: () => unused,
		optionOrders: () => unused,
		openOptionOrders: () => unused,
		pending: () => Effect.succeed([]),
		approvals: () => unused,
		submit: () => unused,
		resend: (market) =>
			Effect.suspend(() => {
				const at = Option.getOrThrow(
					Arr.findFirstIndex(parts, (part) => part.submission.market.tag === market.tag)
				)
				const left = lost.get(market.tag) ?? 0
				if (left > 0) {
					lost.set(market.tag, left - 1)
					return Effect.fail(
						McpFailed.make({
							server: "robinhood",
							tool: "place_equity_order",
							message: "the answer was lost"
						})
					)
				}
				return Effect.succeed(answerOfMade(Arr.getUnsafe(parts, at), at))
			}),
		cancel: () => unused,
		decline: () => unused
	}
}

/** A placement with its failure's words set aside: what became of the part, and the broker's ids. */
export const shapeOf = (placement: Placement) => {
	switch (placement.kind) {
		case "placed":
		case "awaiting":
		case "already":
		case "refused":
			return placement
		case "failed":
		case "unknown":
			return { kind: placement.kind }
	}
}

/** The placement a drawn part comes to: the earlier run's answer, or what the broker answers it now. */
export const expectedOf = (claimed: Claimed) => {
	if (claimed.prior.kind === "answered") {
		return { kind: "already", answer: claimed.prior.answer } as const
	}
	switch (claimed.reply.kind) {
		case "answered":
			return claimed.reply.submitted
		case "review failed":
			return { kind: "failed" } as const
		case "place unanswered":
			return { kind: "unknown" } as const
	}
}

/** The answer the ledger records of a drawn part this run sent and the broker answered. */
export const recordedOf = (claimed: Claimed): ReadonlyArray<readonly [PartKey, Answer]> => {
	if (claimed.prior.kind === "answered" || claimed.reply.kind !== "answered") {
		return []
	}
	const submitted = claimed.reply.submitted
	switch (submitted.kind) {
		case "placed":
			return [[claimed.part.key, { kind: "placed", order: submitted.id }]]
		case "awaiting":
			return [[claimed.part.key, { kind: "awaiting", approval: submitted.approval }]]
		case "refused":
			return [[claimed.part.key, { kind: "refused", refusal: submitted.refusal.kind }]]
	}
}
