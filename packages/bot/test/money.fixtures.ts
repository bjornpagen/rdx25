import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import type { Need } from "@bjornpagen/testing/property"
import { type Filled, ORDER_STATES, type Order } from "@rdx25/adapters/robinhood"
import {
	addDays,
	type Cik,
	type Day,
	dayOf,
	LotId,
	NONE,
	type Relief,
	Ticker
} from "@rdx25/core/model"
import type { Policy } from "@rdx25/core/policy"
import { DECISION, LAW } from "@rdx25/core/test/scenarios"
import type { Gate } from "@rdx25/emails/payloads"
import type { Recorded } from "@rdx25/ledger/ledger"
import { Solver, SolverLive } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Context, DateTime, Effect, Layer, Option } from "effect"
import { type DayDecision, decideDay, type PlannedOrder } from "#decision.ts"
import type { BrokerLot, DecisionInputs } from "#inputs.ts"
import type { Known } from "#record.ts"
import {
	bookOf,
	brokerLotOf,
	CIKS,
	cents,
	type DrawnLot,
	exact,
	ISSUERS,
	millionths,
	OPS
} from "#test/bot.fixtures.ts"

/**
 * Provisional CPU budget for loading the Clarabel WASM solver once per worker.
 *
 * @limitKind provisional
 * @owner @rdx25/bot test fixtures (money.fixtures.ts)
 * @unit milliseconds of CPU
 * @scope one worker's initial WASM module load
 * @guards runaway solver startup time
 * @measure tighten to 2x observed need open CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const solverNeedBudget = 30_000

/** The solver, loaded once a worker. */
export const solverNeed: Need<Context.Service.Shape<typeof Solver>> = {
	key: "rdx25-bot-solver",
	budget: solverNeedBudget,
	runNeeds: [],
	open: Layer.build(SolverLive).pipe(
		Effect.map((context) => context.pipe(Context.get(Solver), Effect.succeed))
	)
}

/** The ticker the fixtures trade the issuer at `at` through. */
const tickerOf = (at: number): Ticker => Ticker.make(`T${String(at)}`)

/** Each fixture ticker's CIK. */
export const TICKERS: ReadonlyMap<Ticker, Cik> = new Map(
	Arr.map(CIKS, (cik, at) => [tickerOf(at), cik] as const)
)

/** The locked policy (§3, §4, §6.2). */
export const POLICY: Policy = {
	index: { size: 25, enter: 0.04, stay: 0.03, buffer: 30, persist: 5, rankWindow: 80 },
	decision: DECISION,
	tax: LAW
}

/** The day every drawn decision is for. */
const TODAY = Option.getOrThrow(dayOf("2026-06-01"))

/** That day's 15:30 in New York, the tick. */
const TICK = DateTime.makeUnsafe("2026-06-01T19:30:00Z")

/** How the market traded on the drawn day: through the tick, not at all, or until an early close at 13:00. */
const SESSIONS = ["open", "holiday", "early"] as const

/** One way the market traded on the drawn day. */
type Traded = (typeof SESSIONS)[number]

/** When the last quote before the tick was taken: just before it, at the last close (16:00 the day before), or at 13:00. */
const quotedAt = (traded: Traded): DateTime.Utc => {
	switch (traded) {
		case "open":
			return DateTime.subtract(TICK, { seconds: 10 })
		case "holiday":
			return DateTime.makeUnsafe("2026-05-29T20:00:00Z")
		case "early":
			return DateTime.makeUnsafe("2026-06-01T17:00:00Z")
	}
}

/** The day `offset` days before the drawn day. */
const before = (offset: number): Day => addDays(TODAY, -offset)

/** What the broker's unleveraged buying power was: available dollars, or a deficit. */
type Funding = "available" | "deficit"

/**
 * One day's decision inputs, coherent: two to six members with filings that pass the screen, two-sided quotes a cent
 * either side of the mid at the tick (or, on a holiday, at the last close, and on a day closed early, at 13:00), sixty
 * days of closes on a random walk in cents, a book of lots in millionths of a share and cents of cost that the broker
 * holds lot for lot, settled cash in cents with now and then an IPO reserve, or now and then a deficit, and no foreign
 * purchases.
 */
export const inputsGen: Gen<
	Readonly<{ inputs: DecisionInputs; traded: Traded; funding: Funding }>
> = (source) => {
	const count = source.draw(int(2, 6))
	const ciks = Arr.take(CIKS, count)
	const issuers = Arr.take(ISSUERS, count)
	const traded: Traded =
		source.draw(int(0, 5)) === 0 ? source.draw(element(["holiday", "early"] as const)) : "open"
	const funding: Funding = source.draw(int(0, 4)) === 0 ? "deficit" : "available"
	const mids = Arr.map(issuers, () => source.draw(int(2000, 40000)))
	const lots = Arr.map(
		Arr.flatMap(issuers, (issuer, at) =>
			source.draw(boolean)
				? Arr.map(source.draw(array(int(1, 400), { min: 1, max: 3 })), (ageDays) => {
						const shares = source.draw(int(1_000_000, 50_000_000))
						const markup = source.draw(int(60, 140))
						return {
							issuer,
							bought: before(ageDays),
							shares: millionths(shares),
							cost: cents(
								Math.round((shares / 1_000_000) * Arr.getUnsafe(mids, at) * (markup / 100))
							)
						}
					})
				: []
		),
		(lot, place): DrawnLot => ({ ...lot, id: LotId.make(`event lot-${String(place)}`) })
	)
	const cash = cents(source.draw(int(0, 20_000_000)))
	const inputs: DecisionInputs = {
		day: TODAY,
		now: TICK,
		live: false,
		account: { number: "500000000", type: "limited_margin" },
		policy: POLICY,
		ops: OPS,
		book: bookOf(lots, cash),
		carriedIn: NONE,
		realizedOutside: NONE,
		buyingPower:
			funding === "deficit"
				? { kind: "deficit", owed: cents(source.draw(int(100_000, 1_000_000))) }
				: { kind: "available", dollars: cash },
		total: cash,
		brokerLots: Arr.map(lots, (lot) => brokerLotOf(lot, lot.cost)),
		unknownSymbols: [],
		quotes: Arr.map(issuers, (issuer, at) => ({
			issuer,
			ticker: tickerOf(at),
			traded: Option.some(quotedAt(traded)),
			book: {
				kind: "quoted",
				bid: cents(Arr.getUnsafe(mids, at) - 1),
				ask: cents(Arr.getUnsafe(mids, at) + 1),
				at: quotedAt(traded)
			}
		})),
		closes: Arr.map(issuers, (issuer, at) => {
			let price = Arr.getUnsafe(mids, at)
			const walk = Arr.map(
				Array.from({ length: 60 }, (_, back) => 59 - back),
				(back) => {
					price = Math.max(1, Math.round(price * (1 + source.draw(int(-30, 30)) / 1000)))
					return [before(back), cents(price)] as const
				}
			)
			return { issuer, closes: walk }
		}),
		candidates: Arr.map(ciks, (cik, at) => ({
			cik,
			ticker: tickerOf(at),
			shares: source.draw(int(1, 100)) * 1e8,
			filings: [{ available: Option.getOrThrow(dayOf("2025-01-01")), intensity: 0.1 }]
		})),
		hand: [],
		carried: Option.none(),
		week: [],
		reserved: source.draw(boolean) ? cents(0) : cents(source.draw(int(0, 10_000_000))),
		flipLocked: [],
		purchases: Arr.map(lots, (lot) => [lot.issuer, lot.bought] as const),
		sales: [],
		foreignBuys: [],
		foreignUnread: []
	}
	return { inputs, traded, funding }
}

/** A fill as the broker states it: shares in millionths at one price in cents, a fee now and then. */
export const filledOf = (
	shares: BigDecimal.BigDecimal,
	price: BigDecimal.BigDecimal,
	fees: BigDecimal.BigDecimal
): Filled => ({
	shares,
	average: price,
	fees,
	executions: [{ shares, price, fees }]
})

/** An order of the bot's on the drawn day, of the ticker at `at`. */
export const orderOf = (
	id: string,
	at: number,
	side: Order["side"],
	filled: Option.Option<Filled>
): Order => ({
	id,
	ref: Option.some(id),
	symbol: `T${String(at)}`,
	side,
	state: Option.isSome(filled) ? "filled" : "cancelled",
	origin: { kind: "agent" },
	filled,
	created: TICK
})

/**
 * Orders of the account, each with its own id: an agent's (the bot's), the owner's or a reinvestment, in any state, a
 * buy or a sale of the first fixture ticker, filled or not; and which of them the ledger already holds.
 */
export const ordersGen: Gen<
	Readonly<{ orders: ReadonlyArray<Order>; recorded: ReadonlyArray<boolean> }>
> = (source) => {
	const orders = Arr.map(
		source.draw(
			array(
				(inner) => ({
					side: inner.draw(element(["buy", "sell"] as const)),
					state: inner.draw(element(ORDER_STATES)),
					origin: inner.draw(
						element([{ kind: "agent" }, { kind: "owner" }, { kind: "drip" }] as const)
					),
					filled: inner.draw(int(0, 1000))
				}),
				{ min: 0, max: 8 }
			)
		),
		(drawn, at): Order => ({
			id: `order-${String(at)}`,
			ref: Option.some(`ref-${String(at)}`),
			symbol: "T0",
			side: drawn.side,
			state: drawn.state,
			origin: drawn.origin,
			filled:
				drawn.filled > 0
					? Option.some(filledOf(millionths(drawn.filled * 10_000), cents(10_000), cents(0)))
					: Option.none(),
			created: TICK
		})
	)
	return { orders, recorded: Arr.map(orders, () => source.draw(boolean)) }
}

/** The book every recorded sale sells from: one lot of the first issuer, more shares than any drawn order fills. */
export const DEEP_BOOK = bookOf(
	[
		{
			id: LotId.make("event deep"),
			issuer: Arr.getUnsafe(ISSUERS, 0),
			bought: before(400),
			shares: millionths(1_000_000_000_000),
			cost: cents(100_000_000)
		}
	],
	cents(0)
)

/** The deep book's one lot, whole: what any sale of it names. */
export const DEEP_LOTS: Arr.NonEmptyReadonlyArray<Relief> = [
	{ lot: LotId.make("event deep"), shares: millionths(1_000_000_000_000) }
]

/**
 * One issuer's lots on both sides: the ledger's, and the broker's as the same lots at the same cost, or up to a cent
 * off either way (cent-booked `tax_cost_basis` vs truncated fractional shares times `average_price`), or with one lot's
 * cost moved two cents or seven dollars (the broker relieved another lot than the fold did), or a millionth of a share
 * apart, or with every lot bought at one price, so the lots tie on cost per share, or as a chain: two ledger lots two
 * cents apart and the broker's between and at the first, so the first takes the broker lot the second needs and only
 * the matching that moves it to its other partner pairs them all, or one broker lot opened a day after the ledger's lot
 * was bought, or one still syncing.
 */
const LOT_CHANGES = [
	"same",
	"rounded",
	"relieved otherwise",
	"a share apart",
	"tied",
	"chain",
	"another day",
	"syncing"
] as const

type LotChange = (typeof LOT_CHANGES)[number]

export const lotsGen: Gen<
	Readonly<{
		lots: ReadonlyArray<DrawnLot>
		broker: DecisionInputs["brokerLots"]
		change: LotChange
	}>
> = (source) => {
	const issuer = Arr.getUnsafe(ISSUERS, 0)
	const change = source.draw(element(LOT_CHANGES))
	const micro = (count: number) => BigDecimal.make(BigInt(count), 6)
	const drawn = Arr.map(
		source.draw(
			array(
				(inner) => ({
					shares: inner.draw(int(1, 100_000_000)),
					cost: inner.draw(int(1_000_000, 5_000_000_000))
				}),
				{ min: change === "tied" || change === "chain" ? 2 : 1, max: 4 }
			)
		),
		(lot, at): DrawnLot => ({
			id: LotId.make(`event ${String(at)}`),
			issuer,
			bought: before(100),
			shares: millionths(lot.shares),
			cost: micro(lot.cost)
		})
	)
	const first = Arr.getUnsafe(drawn, 0)
	const lots =
		change === "tied"
			? Arr.map(drawn, (lot) => ({ ...lot, shares: first.shares, cost: first.cost }))
			: change === "chain"
				? Arr.map(drawn, (lot, at) =>
						at < 2
							? {
									...lot,
									shares: first.shares,
									cost: BigDecimal.sum(first.cost, cents(at * 2))
								}
							: lot
					)
				: drawn
	const off = source.draw(boolean) ? 1 : -1
	const moved = source.draw(boolean) ? cents(2 * off) : cents(700)
	const broker = Arr.map(lots, (lot, at) => {
		const own = brokerLotOf(lot, lot.cost)
		if (at === 0) {
			switch (change) {
				case "rounded":
					return brokerLotOf(lot, BigDecimal.sum(lot.cost, cents(off)))
				case "relieved otherwise":
					return brokerLotOf(lot, BigDecimal.sum(lot.cost, moved))
				case "a share apart":
					return { ...own, shares: BigDecimal.sum(lot.shares, millionths(1)) }
				case "chain":
					return brokerLotOf(lot, BigDecimal.sum(lot.cost, cents(1)))
				case "another day":
					return {
						...own,
						basis: { kind: "synced" as const, cost: lot.cost, acquired: addDays(lot.bought, 1) }
					}
				case "syncing":
					return { ...own, basis: { kind: "syncing" as const } }
				case "same":
				case "tied":
					return own
			}
		}
		return change === "chain" && at === 1 ? brokerLotOf(lot, first.cost) : own
	})
	return { lots, broker, change }
}

/**
 * One issuer's lots on the ledger, held a year or more, a sale of the first one to all of them in highest-cost order
 * filled whole at a price in cents, and its fee.
 */
export const saleGen: Gen<
	Readonly<{
		lots: ReadonlyArray<DrawnLot>
		sold: number
		price: BigDecimal.BigDecimal
		fees: BigDecimal.BigDecimal
	}>
> = (source) => {
	const lots = Arr.map(
		source.draw(
			array(
				(inner) => ({
					shares: inner.draw(int(1_000_000, 100_000_000)),
					cost: inner.draw(int(100, 1_000_000))
				}),
				{ min: 1, max: 5 }
			)
		),
		(lot, at): DrawnLot => ({
			id: LotId.make(`event adopt-${String(at)}`),
			issuer: Arr.getUnsafe(ISSUERS, 0),
			bought: before(400 + at),
			shares: millionths(lot.shares),
			cost: cents(lot.cost)
		})
	)
	return {
		lots,
		sold: source.draw(int(1, lots.length)),
		price: cents(source.draw(int(100, 100_000))),
		fees: cents(source.draw(int(0, 3)))
	}
}

/** The gate a day that owes settled cash fails. */
export const CASH_DEFICIT = "cash-deficit" satisfies Gate

/** A ledger that holds none of the bot's fills. */
export const NOTHING_KNOWN: Known = { lots: new Set(), orders: new Set() }

/** The day decided from the drawn inputs through the native solver. */
export const decided = (solver: Context.Service.Shape<typeof Solver>, inputs: DecisionInputs) =>
	decideDay(inputs).pipe(Effect.provideService(Solver, solver))

/** The orders of a decided day, none on a closed one. */
export const ordersOf = (decision: DayDecision): ReadonlyArray<PlannedOrder> =>
	decision.kind === "decided" ? decision.orders : []

/** The scale of an amount once its trailing zeros are dropped: the places it truly has. */
export const placesOf = (amount: BigDecimal.BigDecimal): number =>
	BigDecimal.normalize(amount).scale

/** A sale's lots as comparable values: each lot and its shares, exactly. */
export const reliefsOf = (lots: ReadonlyArray<Relief>) =>
	Arr.map(lots, (relief) => [relief.lot, exact(relief.shares)] as const)

/** Whether a ledger lot and a broker lot are one lot by §6.1: one day, the same shares, costs a cent apart at most. */
export const sameLot = (lot: DrawnLot, other: BrokerLot): boolean =>
	other.basis.kind === "synced" &&
	other.basis.acquired === lot.bought &&
	BigDecimal.equals(other.shares, lot.shares) &&
	other.basis.cost.pipe(
		BigDecimal.subtract(lot.cost),
		BigDecimal.abs,
		BigDecimal.isLessThanOrEqualTo(BigDecimal.make(1n, 2))
	)

/** Every ordering of the broker's lots: at most four of them, so at most 24. */
export const orderings = <A>(items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> =>
	items.length === 0
		? [[]]
		: Arr.flatMap(items, (item, at) =>
				Arr.map(orderings(Arr.remove(items, at)), (rest) => [item, ...rest])
			)

/** The drawn lots as the ledger adopted them, in order, each of the first issuer. */
export const adoptedOf = (lots: ReadonlyArray<DrawnLot>): ReadonlyArray<Recorded> =>
	Arr.map(lots, (lot) => ({
		kind: "Adopted" as const,
		lot: lot.id,
		acquired: lot.bought,
		cik: Arr.getUnsafe(CIKS, 0),
		shares: lot.shares,
		cost: lot.cost
	}))

/**
 * Multi-execution fills across distinct prices, including large share counts where 6-place `average_price` rounding
 * causes `shares * average_price` to drift past the 1-cent `BASIS_BOUND` (e.g. 2 @ $10.00 + 40,001 @ $10.01).
 */
export const multiExecGen: Gen<
	Readonly<{
		side: "buy" | "sell"
		executions: Arr.NonEmptyReadonlyArray<
			Readonly<{ shares: BigDecimal.BigDecimal; price: BigDecimal.BigDecimal }>
		>
		fees: BigDecimal.BigDecimal
	}>
> = (source) => {
	const side = source.draw(element(["buy", "sell"] as const))
	const drift = source.draw(boolean)
	const basePrice = source.draw(int(1000, 50_000))
	const bump = source.draw(int(1, 5))
	const executions: Arr.NonEmptyReadonlyArray<
		Readonly<{ shares: BigDecimal.BigDecimal; price: BigDecimal.BigDecimal }>
	> = drift
		? [
				{ shares: BigDecimal.fromBigInt(2n), price: cents(basePrice) },
				{ shares: BigDecimal.fromBigInt(40_001n), price: cents(basePrice + bump) }
			]
		: [
				{ shares: millionths(source.draw(int(100_000, 10_000_000))), price: cents(basePrice) },
				{
					shares: millionths(source.draw(int(100_000, 50_000_000))),
					price: cents(basePrice + bump)
				}
			]
	const fees = side === "buy" ? cents(0) : cents(source.draw(int(0, 100)))
	return { side, executions, fees }
}

/** A multi-execution `Filled` as Robinhood reports it: exact shares, 6-place rounded average_price, and each execution. */
export const multiFilledOf = (
	executions: Arr.NonEmptyReadonlyArray<
		Readonly<{ shares: BigDecimal.BigDecimal; price: BigDecimal.BigDecimal }>
	>,
	fees: BigDecimal.BigDecimal
): Filled => {
	const shares = BigDecimal.sumAll(Arr.map(executions, (e) => e.shares))
	const total = BigDecimal.sumAll(
		Arr.map(executions, (e) => BigDecimal.multiply(e.shares, e.price))
	)
	const average = BigDecimal.round(BigDecimal.divideUnsafe(total, shares), {
		scale: 6,
		mode: "half-even"
	})
	return {
		shares,
		average,
		fees,
		executions: Arr.map(executions, (e, at) => ({
			shares: e.shares,
			price: e.price,
			fees: at === 0 ? fees : cents(0)
		}))
	}
}

/** A sale with per-lot gain in millidollars around breakeven (-5¢ to +5¢) and age in days (0 to 45). */
export const nearLossGen: Gen<Readonly<{ gainMillis: number; ageDays: number }>> = (source) => ({
	gainMillis: source.draw(int(-50, 50)),
	ageDays: source.draw(int(0, 45))
})
