import { notionalOf, type Order, type Refusal } from "@rdx25/adapters/robinhood"
import { LOTS_PER_SALE } from "@rdx25/core/execution"
import { type Cik, type Issuer, isoOf, issuerOfCik, type Ticker, ZERO } from "@rdx25/core/model"
import { applyEvent } from "@rdx25/core/tax"
import {
	fillOf,
	type Decided,
	type Sent,
	type Tick,
	type TickAlert,
	type Unfilled,
	type Verdict
} from "@rdx25/emails/payloads"
import { tickToSend } from "@rdx25/emails/send"
import { render } from "@rdx25/emails/templates"
import { gateLine, tickView } from "@rdx25/emails/views"
import type { Refusal as RefusalKind, Stage } from "@rdx25/ledger/desk"
import { type DecidedDay, eventOf, membershipOf } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Effect, Option, Ref, Schema } from "effect"
import {
	ordersOfSubmissions,
	partsOf,
	place,
	type Placement,
	recordAnswers,
	samePart,
	sizedBuyParts,
	type Submission,
	settle
} from "#act.ts"
import { type DayDecision, decideDay, type PlannedOrder, spendableOf } from "#decision.ts"
import { BASIS_BOUND } from "#gates.ts"
import { recordedAs } from "#identity.ts"
import { Mailer } from "#mail.ts"
import { namedLots, type Observed, observe } from "#observe.ts"
import { nearLossSales, realizedBySale, recordFills } from "#record.ts"
import type { Settings } from "#settings.ts"
import { LedgerStore, refusalOf } from "#store.ts"
import type { World } from "#world.ts"

/**
 * The ledger refused the day's decision and holds none another run made: the tick halts before placing, since nothing
 * it sent could be answered against a decision the ledger does not hold.
 */
class DecisionRefused extends Schema.TaggedError<
	DecisionRefused,
	{ readonly brand: unique symbol }
>()("DecisionRefused", { detail: Schema.String }) {}

/**
 * The age past which the universe snapshot has surely missed reports that came due: issuers file a quarterly report
 * every quarter, so every window longer than the longest quarter holds a filing deadline. The tick mails the owner to
 * run refresh each day past it; the snapshot still decides the day, since its filings stay the latest it knows.
 *
 * @limitKind derived
 * @owner the tick's alerts (packages/bot/src/day.ts)
 * @unit days
 * @scope the universe snapshot's age on a trading day
 * @derivation the longest calendar quarter, July through September or October through December, 92 days: a snapshot older
 * than that has passed at least one quarter's 10-Q or 10-K deadline since it was read
 * @from SEC Form 10-Q and 10-K, filed for every fiscal quarter and year (17 CFR 240.13a-13, 240.13a-1)
 */
const STALE_UNIVERSE_DAYS = 92

/**
 * A decision as the ledger keeps it, every issuer by its CIK: the gates that held it by their lines, a sale's lots in
 * the parts it goes out as, and the lot pairing of a day that traded or ran dry (none on a held day).
 */
const decidedDayOf = (
	settings: Settings,
	world: World,
	total: BigDecimal.BigDecimal,
	decision: Extract<DayDecision, { kind: "decided" }>
): DecidedDay => {
	const ciks = new Map(
		Arr.map(Arr.fromIterable(world.ciks.values()), (cik) => [issuerOfCik(cik), cik] as const)
	)
	const cikOf = (issuer: Issuer): Cik => Option.getOrThrow(Option.fromUndefinedOr(ciks.get(issuer)))
	const verdict = decision.verdict
	return {
		day: world.day,
		edition: settings.edition,
		refresh: world.universe.refreshed,
		total,
		solve: decision.solve.kind,
		verdict: verdict.kind,
		membership: membershipOf(world.day, decision.membership),
		targets: Arr.map(decision.targets, ([issuer, weight]) => [cikOf(issuer), weight] as const),
		held:
			verdict.kind === "held"
				? Arr.map(verdict.gates, (failure) => ({ gate: failure.gate, line: gateLine(failure) }))
				: [],
		purchases: Arr.flatMap(decision.orders, (order) =>
			order.kind === "buy"
				? [{ cik: cikOf(order.issuer), dollars: order.dollars, mid: order.mid }]
				: []
		),
		sales: Arr.flatMap(decision.orders, (order) =>
			order.kind === "sell"
				? [
						{
							cik: cikOf(order.issuer),
							reason: order.reason,
							mid: order.mid,
							parts: Arr.chunksOf(order.lots, LOTS_PER_SALE)
						}
					]
				: []
		),
		pairing: verdict.kind === "held" ? new Map() : verdict.pairing
	}
}

/** The orders a decided day made, sales first, each sale whole with every lot its parts name. */
const plannedOf = (
	decided: DecidedDay,
	tickerOf: (cik: Cik) => Ticker
): ReadonlyArray<PlannedOrder> => [
	...Arr.map(decided.sales, (sale): PlannedOrder => ({
		kind: "sell",
		issuer: issuerOfCik(sale.cik),
		ticker: tickerOf(sale.cik),
		mid: sale.mid,
		reason: sale.reason,
		lots: Arr.flatten(sale.parts)
	})),
	...Arr.map(decided.purchases, (purchase): PlannedOrder => ({
		kind: "buy",
		issuer: issuerOfCik(purchase.cik),
		ticker: tickerOf(purchase.cik),
		mid: purchase.mid,
		dollars: purchase.dollars
	}))
]

/** An order the day decided, as the email shows it before anything is sent. */
const decidedOf = (order: PlannedOrder): Decided =>
	order.kind === "buy"
		? { side: "buy", ticker: order.ticker, mid: order.mid }
		: { side: "sell", reason: order.reason, ticker: order.ticker, mid: order.mid }

/** Why the broker refused an order, as the email says it. */
const refusalText = (refusal: Refusal): string => {
	switch (refusal.kind) {
		case "alert":
			return refusal.alert
		case "declined":
			return "declined in the app"
		case "expired":
			return "the approval expired"
	}
}

/** Why the broker refused an order another run sent, as the ledger keeps it and the email says it. */
const refusalKindText = (refusal: RefusalKind): string => {
	switch (refusal) {
		case "alert":
			return "refused by the broker's alert"
		case "declined":
			return "declined in the app"
		case "expired":
			return "the approval expired"
	}
}

/** Why an order sent did not fill, by what became of its first part. */
const unfilledOf = (placement: Placement): Unfilled => {
	switch (placement.kind) {
		case "refused":
			return { kind: "refused", why: refusalText(placement.refusal) }
		case "failed":
		case "unknown":
			return { kind: "failed", message: placement.message }
		case "awaiting":
			return { kind: "awaiting-approval" }
		case "placed":
			return { kind: "lapsed" }
		case "already":
			switch (placement.answer.kind) {
				case "refused":
					return { kind: "refused", why: refusalKindText(placement.answer.refusal) }
				case "awaiting":
					return { kind: "awaiting-approval" }
				case "placed":
					return { kind: "lapsed" }
			}
	}
}

/** One planned order sent: its parts, each with the broker's orders it became, and what all of them filled. */
type Outcome = Readonly<{
	order: PlannedOrder
	parts: ReadonlyArray<readonly [Submission, ReadonlyArray<Order>]>
	filled: Option.Option<Readonly<{ shares: BigDecimal.BigDecimal; dollars: BigDecimal.BigDecimal }>>
}>

/** Each planned order with its parts and what they filled, every part of a sale together, at each execution's exact notional. */
const outcomesOf = (
	orders: ReadonlyArray<PlannedOrder>,
	parts: ReadonlyArray<readonly [Submission, ReadonlyArray<Order>]>
): ReadonlyArray<Outcome> =>
	Arr.map(orders, (order) => {
		const own = Arr.filter(
			parts,
			([submission]) =>
				submission.part.order.issuer === order.issuer && submission.part.order.kind === order.kind
		)
		const fills = Arr.flatMap(own, ([, became]) =>
			Arr.flatMap(became, (found) => Option.toArray(found.filled))
		)
		const shares = BigDecimal.sumAll(Arr.map(fills, (fill) => fill.shares))
		return {
			order,
			parts: own,
			filled: BigDecimal.isPositive(shares)
				? Option.some({
						shares,
						dollars: BigDecimal.sumAll(Arr.map(fills, notionalOf))
					})
				: Option.none()
		}
	})

/**
 * One order sent as the tick email shows it: filled, every part of a sale together, and a sale's realized gain, core's
 * fold of the sales it became; or why not.
 */
const sentOf = (outcome: Outcome, realized: ReadonlyMap<string, BigDecimal.BigDecimal>): Sent => {
	const fill = Option.flatMap(outcome.filled, (filled) => fillOf(filled.shares, filled.dollars))
	const unfilled = (): Unfilled =>
		Option.match(Arr.head(outcome.parts), {
			onNone: (): Unfilled => ({ kind: "lapsed" }),
			onSome: ([submission]) => unfilledOf(submission.placement)
		})
	const order = outcome.order
	switch (order.kind) {
		case "buy":
			return {
				side: "buy",
				ticker: order.ticker,
				mid: order.mid,
				outcome: Option.match(fill, {
					onNone: unfilled,
					onSome: (filled) => ({ kind: "filled", fill: filled })
				})
			}
		case "sell":
			return {
				side: "sell",
				reason: order.reason,
				ticker: order.ticker,
				mid: order.mid,
				outcome: Option.match(fill, {
					onNone: unfilled,
					onSome: (filled) => ({
						kind: "filled",
						fill: filled,
						realized: BigDecimal.sumAll(
							Arr.flatMap(outcome.parts, ([, became]) =>
								Arr.flatMap(became, (found) =>
									Option.isSome(found.filled)
										? [Option.getOrThrow(Option.fromUndefinedOr(realized.get(found.id)))]
										: []
								)
							)
						)
					})
				})
			}
	}
}

/** What the tick email says the day came to: the market shut, or the decision the ledger holds and what it sent. */
const verdictOf = (
	decided: Option.Option<DecidedDay>,
	planned: ReadonlyArray<PlannedOrder>,
	outcomes: ReadonlyArray<Outcome>,
	realized: ReadonlyMap<string, BigDecimal.BigDecimal>
): Verdict =>
	Option.match(decided, {
		onNone: (): Verdict => ({ kind: "closed" }),
		onSome: (found): Verdict => {
			switch (found.verdict) {
				case "held":
					return {
						kind: "held",
						gates: Option.getOrThrow(
							Arr.match(
								Arr.map(found.held, (held) => held.line),
								{ onEmpty: Option.none, onNonEmpty: Option.some }
							)
						),
						orders: Arr.map(planned, decidedOf)
					}
				case "dry-run":
					return { kind: "dry-run", orders: Arr.map(planned, decidedOf) }
				case "trade":
					return {
						kind: "traded",
						orders: Arr.map(outcomes, (outcome) => sentOf(outcome, realized))
					}
			}
		}
	})

/**
 * The day's decision as the ledger holds it: the one an earlier run of the day stored, or the day decided now from what
 * the bot observes and stored; none when the market is shut. When the ledger refuses the one decided now, another run
 * stored the day's first, and that one stands.
 */
const decisionOf = Effect.fn("rdx25.bot.day.decide")(function* (
	run: bigint,
	settings: Settings,
	world: World,
	stored: Option.Option<DecidedDay>,
	observed: Observed
) {
	if (Option.isSome(stored)) {
		return stored
	}
	const store = yield* LedgerStore
	const decision = yield* decideDay(observed.inputs)
	if (decision.kind === "closed") {
		return Option.none<DecidedDay>()
	}
	const decided = decidedDayOf(settings, world, observed.inputs.total, decision)
	const written = yield* store.decide(run, decided)
	const refused = refusalOf(written)
	if (Option.isNone(refused)) {
		return Option.some(decided)
	}
	const again = yield* store.day(world.day)
	return yield* Effect.fromOption(again.decided).pipe(
		Effect.mapBoth({
			onSuccess: Option.some,
			onFailure: () => DecisionRefused.make({ detail: refused.value })
		})
	)
})

/**
 * One trading day (§1.3), a run of it begun in the ledger: observe; decide from what is observed, or take the decision
 * an earlier run of the day stored; when the verdict is to trade, claim and send each order part and wait for the
 * orders to finish; record the day's fills and the broker's answers; mail the tick email once a day; and finish the
 * run, as done, closed, or crashed at the stage it stopped at. The next run of the day resumes the stored decision, and
 * its catch-up records any fill a failure left out.
 */
export const runDay = Effect.fn("rdx25.bot.day")(function* (settings: Settings, world: World) {
	const store = yield* LedgerStore
	const mailer = yield* Mailer
	const run = yield* store.begin(world.day)
	const stage = yield* Ref.make<Stage>("observe")
	const law = settings.policy.tax
	const body = Effect.gen(function* () {
		const observed = yield* observe(settings, world)
		yield* Ref.set(stage, "decide")
		const before = yield* store.day(world.day)
		const decided = yield* decisionOf(run, settings, world, before.decided, observed)
		const tickers = new Map(
			Arr.map(observed.inputs.quotes, (quote) => [quote.issuer, quote.ticker] as const)
		)
		const tickerOf = (cik: Cik): Ticker =>
			Option.getOrThrow(Option.fromUndefinedOr(tickers.get(issuerOfCik(cik))))
		const planned = Option.match(decided, {
			onNone: () => [],
			onSome: (found) => plannedOf(found, tickerOf)
		})
		yield* Ref.set(stage, "place")
		const settled = yield* decided.pipe(
			Option.filter((found) => found.verdict === "trade"),
			Option.match({
				onNone: () =>
					Effect.succeed<
						Readonly<{ submissions: ReadonlyArray<Submission>; orders: ReadonlyArray<Order> }>
					>({ submissions: [], orders: [] }),
				onSome: (found) =>
					Effect.gen(function* () {
						const parts = partsOf(world.day, found, tickerOf)
						const sellParts = Arr.filter(parts, (part) => part.order.kind === "sell")
						const buyParts = Arr.filter(parts, (part) => part.order.kind === "buy")
						if (sellParts.length === 0) {
							const bought = yield* place(
								world.robinhood,
								observed.account,
								world.day,
								run,
								before,
								buyParts,
								found.pairing
							)
							yield* Ref.set(stage, "settle")
							return bought.length === 0
								? { submissions: [], orders: [] }
								: yield* settle(world.robinhood, observed.account, world.day, bought)
						}
						const soldSubs = yield* place(
							world.robinhood,
							observed.account,
							world.day,
							run,
							before,
							sellParts,
							found.pairing
						)
						yield* Ref.set(stage, "settle")
						const settledSells = yield* settle(
							world.robinhood,
							observed.account,
							world.day,
							soldSubs
						)
						yield* recordAnswers(world.day, settledSells.submissions)
						if (buyParts.length === 0) {
							return settledSells
						}
						yield* Ref.set(stage, "place")
						const answeredBuyParts = Arr.filter(buyParts, (part) =>
							Arr.some(before.answers, ([key]) => samePart(key, part.key))
						)
						const claimedBuyParts = Arr.filter(
							buyParts,
							(part) =>
								!Arr.some(before.answers, ([key]) => samePart(key, part.key)) &&
								Arr.some(before.claims, (claim) => samePart(claim.key, part.key))
						)
						const unclaimedBuyParts = Arr.filter(
							buyParts,
							(part) =>
								!Arr.some(before.answers, ([key]) => samePart(key, part.key)) &&
								!Arr.some(before.claims, (claim) => samePart(claim.key, part.key))
						)
						const answeredSubs =
							answeredBuyParts.length === 0
								? []
								: yield* place(
										world.robinhood,
										observed.account,
										world.day,
										run,
										before,
										answeredBuyParts,
										found.pairing
									)
						const noSubmissions: ReadonlyArray<Submission> = []
						const settledClaimed =
							claimedBuyParts.length === 0
								? { submissions: noSubmissions, orders: settledSells.orders }
								: yield* place(
										world.robinhood,
										observed.account,
										world.day,
										run,
										before,
										claimedBuyParts,
										found.pairing
									).pipe(
										Effect.flatMap((subs) =>
											settle(world.robinhood, observed.account, world.day, subs)
										),
										Effect.tap((done) => recordAnswers(world.day, done.submissions))
									)
						if (unclaimedBuyParts.length === 0) {
							return {
								submissions: [
									...settledSells.submissions,
									...answeredSubs,
									...settledClaimed.submissions
								],
								orders: settledClaimed.orders
							}
						}
						const postSell = yield* world.robinhood.portfolio(observed.account)
						const soldNamed = yield* namedLots(settledClaimed.orders)
						const soldEvents = yield* Effect.fromResult(
							recordFills(
								law,
								observed.inputs.book,
								settledClaimed.orders,
								world.ciks,
								observed.known,
								soldNamed
							)
						)
						const bookAfterSells = Arr.reduce(soldEvents, observed.inputs.book, (book, recorded) =>
							applyEvent(book, law, eventOf(recordedAs(settings.identities)(recorded)))
						)
						const available = BigDecimal.isPositive(postSell.buyingPower)
							? spendableOf(postSell.buyingPower, observed.inputs.reserved)
							: ZERO
						const postSellSales = [
							...observed.inputs.sales,
							...nearLossSales(
								law,
								[...observed.history, ...soldEvents],
								(entry) => eventOf(recordedAs(settings.identities)(entry)),
								world.day,
								BASIS_BOUND
							)
						]
						const sized = sizedBuyParts(
							unclaimedBuyParts,
							available,
							bookAfterSells,
							world.day,
							postSellSales
						)
						if (sized.length === 0) {
							return {
								submissions: [
									...settledSells.submissions,
									...answeredSubs,
									...settledClaimed.submissions
								],
								orders: settledClaimed.orders
							}
						}
						const boughtSubs = yield* place(
							world.robinhood,
							observed.account,
							world.day,
							run,
							before,
							sized,
							found.pairing
						)
						yield* Ref.set(stage, "settle")
						const settledBuys = yield* settle(
							world.robinhood,
							observed.account,
							world.day,
							boughtSubs
						)
						return {
							submissions: [
								...settledSells.submissions,
								...answeredSubs,
								...settledClaimed.submissions,
								...settledBuys.submissions
							],
							orders: settledBuys.orders
						}
					})
			})
		)
		const submissions = settled.submissions
		yield* Ref.set(stage, "record")
		yield* recordAnswers(world.day, settled.submissions)
		const named = yield* namedLots(settled.orders)
		const recorded = yield* Effect.fromResult(
			recordFills(law, observed.inputs.book, settled.orders, world.ciks, observed.known, named)
		)
		const written = yield* store.record(recorded)
		const realized = realizedBySale(law, [...observed.history, ...recorded], (event) =>
			eventOf(recordedAs(settings.identities)(event))
		)
		yield* Ref.set(stage, "report")
		const sentBuys = new Set(
			Arr.flatMap(settled.submissions, (submission) =>
				submission.part.order.kind === "buy" ? [submission.part.order.issuer] : []
			)
		)
		const reportedPlanned = Arr.filter(
			planned,
			(order) => order.kind === "sell" || sentBuys.has(order.issuer)
		)
		const outcomes = outcomesOf(
			reportedPlanned,
			ordersOfSubmissions(settled.submissions, settled.orders)
		)
		const alerts: ReadonlyArray<TickAlert> = [
			...Option.match(refusalOf(written), {
				onNone: () => [],
				onSome: (why): ReadonlyArray<TickAlert> => [{ kind: "fills-refused", why }]
			}),
			...(observed.caughtUp.length > 0
				? [{ kind: "caught-up", fills: observed.caughtUp.length } as const]
				: []),
			...(world.day - world.universe.refreshed > STALE_UNIVERSE_DAYS
				? [{ kind: "universe-stale", days: world.day - world.universe.refreshed } as const]
				: [])
		]
		const tick: Tick = {
			day: world.day,
			verdict: verdictOf(decided, planned, outcomes, realized),
			alerts
		}
		yield* Effect.log(
			`tick ${isoOf(world.day)}: ${tick.verdict.kind}, ${String(planned.length)} orders, ${String(alerts.length)} alerts`
		)
		yield* store.finish(run, Option.isSome(decided) ? { kind: "done" } : { kind: "closed" })
		const unmailed = !Arr.contains(before.mailed, "tick")
		yield* tickToSend(tick).pipe(
			Option.filter(() => unmailed),
			Option.match({
				onNone: () => Effect.void,
				onSome: (sending) =>
					Effect.gen(function* () {
						const rendered = yield* render(tickView(sending))
						yield* mailer.send(settings.email.from, settings.email.to, rendered).pipe(
							Effect.andThen(store.mailed(world.day, "tick")),
							Effect.catchTag("GmailFailed", (error) =>
								Effect.logError(
									`tick ${isoOf(world.day)} email failed (${error.step}: ${error.message}): ${rendered.subject}\n${rendered.text}`
								)
							)
						)
					})
			})
		)
		return { decided, submissions, recorded, tick }
	})
	return yield* body.pipe(
		Effect.tapCause(() =>
			stage.pipe(
				Ref.get,
				Effect.flatMap((at) => Effect.ignore(store.finish(run, { kind: "crashed", stage: at })))
			)
		)
	)
})
