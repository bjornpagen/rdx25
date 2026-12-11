import { covariance } from "@rdx25/core/covariance"
import { decide, type Market, purchasable, type Step } from "@rdx25/core/decide"
import type { Side } from "@rdx25/core/execution"
import {
	type Book,
	type Bought,
	type Buy,
	type Day,
	EMPTY_BOOK,
	type Issuer,
	lotOfPurchase,
	type Orders,
	type SaleReason,
	type Sell,
	SHARE_SCALE,
	type Sold,
	sharesOf
} from "@rdx25/core/model"
import type { Policy } from "@rdx25/core/policy"
import {
	intensitiesOf,
	type Persisted,
	persist,
	persistedFrom,
	rawMembership,
	targetWeights
} from "@rdx25/core/rules"
import {
	buy,
	compoundSide,
	deposit,
	holdings,
	type Liquidation,
	liquidation,
	payDividends,
	quantity,
	sellLots,
	settleYear
} from "@rdx25/core/tax"
import { Solver, type Solution } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Effect, Option } from "effect"
import type { History, PriceDay } from "#history.ts"
import { calendarOf, closeOf, depositDollars, type Session } from "#sessions.ts"

/** Decimal places of a fill price: the broker states the average price of a fill to the millionth of a dollar. */
const PRICE_SCALE = 6

/**
 * The price a market order fills at in the replay (§11): the close moved against the order by κ, the decision's own
 * cost of a trade, up for a purchase and down for a sale, put once on the broker's price grid, to the nearest millionth
 * of a dollar, halves to even. The factor e^(±κ) is an estimate, so made in floating point; the price is exact.
 */
export const fillPrice = (side: Side, close: BigDecimal.BigDecimal, kappa: number) =>
	BigDecimal.round(
		BigDecimal.multiply(
			close,
			BigDecimal.fromNumberUnsafe(Math.exp(side === "buy" ? kappa : -kappa))
		),
		{ scale: PRICE_SCALE, mode: "half-even" }
	)

/**
 * One order the simulated broker filled, at its fill price: a purchase of the dollars the decision named, which opened
 * a lot, or a sale for the reason the decision made it, which relieved the lots it named and realized a gain or loss.
 */
export type Fill =
	| Readonly<{
			side: "buy"
			dollars: BigDecimal.BigDecimal
			price: BigDecimal.BigDecimal
			bought: Bought
	  }>
	| Readonly<{
			side: "sell"
			reason: SaleReason
			price: BigDecimal.BigDecimal
			sold: Sold
			realized: BigDecimal.BigDecimal
	  }>

/**
 * One day's end: its session, the account's value (holdings at the close plus cash), the side account, and the raw and
 * persisted membership the replay computed that day.
 */
export type Mark = Readonly<{
	session: Session
	value: BigDecimal.BigDecimal
	side: BigDecimal.BigDecimal
	raw: ReadonlyArray<Issuer>
	members: ReadonlyArray<Issuer>
}>

/** A status the solver answers that is not traded (§4.3): the day halts on it. */
export type Untraded = Exclude<Solution["status"], "solved" | "almost-solved">

/** A day the solver answered with a status that is not traded: no orders that day. */
type Halt = Readonly<{ day: Day; status: Untraded }>

/** The replay's record: every day's mark, every fill, every halted day, the last book and what it owes on the last day. */
export type Run = Readonly<{
	marks: Arr.NonEmptyReadonlyArray<Mark>
	fills: ReadonlyArray<Fill>
	halts: ReadonlyArray<Halt>
	book: Book
	liquidation: Liquidation
}>

/**
 * The annualized covariance of `issuers` on the price row `row`: the window's closes, from `window` rows before it
 * through it, each issuer's close or none, as the estimates the returns are.
 */
export const covarianceAt =
	(prices: ReadonlyArray<PriceDay>, row: number, window: number) =>
	(issuers: ReadonlyArray<Issuer>) =>
		covariance(
			Arr.map(
				Array.from({ length: window + 1 }, (_, offset) => row - window + offset),
				(at) => {
					const quotes = Arr.getUnsafe(prices, at).quotes
					return Arr.map(issuers, (issuer) =>
						Option.map(Option.fromUndefinedOr(quotes.get(issuer)), (quote) =>
							BigDecimal.toNumberUnsafe(quote.close)
						)
					)
				}
			)
		)

/** What a decision came to: its orders, or the status the solver stopped on that is not traded (§4.3). */
export type Solved =
	| Readonly<{ kind: "traded"; orders: Orders }>
	| Readonly<{ kind: "halted"; status: Untraded }>

/** Runs a decision to its orders, solving each problem it asks for, or to the first status that is not traded. */
export const solveThrough = Effect.fn("rdx25.backtest.solve")(function* (first: Step) {
	const solver = yield* Solver
	let step = first
	while (step.kind === "solve") {
		const solution = yield* solver.solve(step.problem)
		if (solution.status !== "solved" && solution.status !== "almost-solved") {
			const halted: Solved = { kind: "halted", status: solution.status }
			return halted
		}
		step = step.resume(solution.x)
	}
	const traded: Solved = { kind: "traded", orders: step.orders }
	return traded
})

/**
 * The history replayed through core and qp under `policy` with a simulated broker (§11), `hand` the r&d intensities
 * classified by hand: the deposits the calendar names, dividends paid in cash, the side account compounding at QQQ's
 * total return; each day the index rule, the decision, then market orders at the fill price of the day's close: each
 * sale of the lots it names, for its shares at that price, then each purchase, scaled down to the buying power
 * available after today's sales settle (limited margin) and skipped in a name harvested today, for the shares its
 * dollars buy at that price, rounded down to the broker's millionth, costing those shares at that price. Each lot is
 * named by its purchase's place among the replay's purchases. Each year's last trading day but the run's last settles
 * the year's tax into the side account.
 */
export const replay = Effect.fn("rdx25.backtest.replay")(function* (
	history: History,
	policy: Policy,
	hand: ReadonlyMap<Issuer, number>
) {
	const calendar = calendarOf(history)
	const intensities = intensitiesOf(history.filings, hand)
	const kappa = policy.decision.kappa
	let book = EMPTY_BOOK
	let raw: ReadonlyArray<Issuer> = []
	let persisted = Option.none<Persisted>()
	let previous = Option.none<PriceDay>()
	let opened = 0
	const fills: Array<Fill> = []
	const halts: Array<Halt> = []
	const sell = (today: Day, price: PriceDay, sale: Sell) => {
		const at = fillPrice("sell", closeOf(price, sale.issuer), kappa)
		const sold: Sold = {
			kind: "sold",
			day: today,
			issuer: sale.issuer,
			lots: sale.lots,
			proceeds: BigDecimal.multiply(sharesOf(sale), at)
		}
		const relieved = sellLots(book, policy.tax, sold)
		book = relieved.book
		fills.push({ side: "sell", reason: sale.reason, price: at, sold, realized: relieved.realized })
	}
	const purchase = (today: Day, price: PriceDay, order: Buy) => {
		const at = fillPrice("buy", closeOf(price, order.issuer), kappa)
		const shares = BigDecimal.floor(BigDecimal.divideUnsafe(order.dollars, at), SHARE_SCALE)
		const bought: Bought = {
			kind: "bought",
			day: today,
			issuer: order.issuer,
			lot: lotOfPurchase(opened),
			shares,
			cost: BigDecimal.multiply(shares, at),
			acquired: today
		}
		opened++
		book = buy(book, policy.tax, bought)
		fills.push({ side: "buy", dollars: order.dollars, price: at, bought })
	}
	const walk = Effect.fn("rdx25.backtest.day")(function* (session: Session) {
		const price = session.price
		const today = price.day
		const sized = Arr.getSomes(
			Arr.map(Arr.fromIterable(price.quotes), ([issuer, quote]) =>
				Option.map(quote.cap, (cap) => ({ issuer, cap }))
			)
		)
		raw = rawMembership(policy.index, intensities, today, sized, raw)
		const members = Option.match(persisted, {
			onNone: () => persistedFrom(raw),
			onSome: (before) => persist(policy.index, before, raw)
		})
		persisted = Option.some(members)
		book = Option.match(previous, {
			onNone: () => book,
			onSome: (before) => compoundSide(book, price.qqq / before.qqq)
		})
		book = payDividends(book, (issuer) => Option.fromUndefinedOr(price.dividends.get(issuer)))
		book = deposit(book, depositDollars(history.account, session.deposit))
		const buyingPower = book.cash
		const market: Market = {
			today,
			price: (issuer) => closeOf(price, issuer),
			targets: targetWeights(members.members, (issuer) =>
				Option.flatMap(Option.fromUndefinedOr(price.quotes.get(issuer)), (quote) => quote.cap)
			),
			covariance: covarianceAt(calendar.prices, price.row, policy.decision.covarianceWindow),
			spendable: buyingPower,
			flipLocked: [],
			purchases: Arr.flatMap(fills, (fill) =>
				fill.side === "buy" ? [[fill.bought.issuer, fill.bought.day] as const] : []
			),
			sales: [],
			year: book.year
		}
		const solved = yield* solveThrough(decide(policy.decision, policy.tax, book, market))
		switch (solved.kind) {
			case "halted":
				halts.push({ day: today, status: solved.status })
				break
			case "traded":
				for (const sale of solved.orders.sells) {
					sell(today, price, sale)
				}
				for (const order of purchasable(solved.orders.buys, book.cash, book, today, [])) {
					purchase(today, price, order)
				}
				break
		}
		if (session.settles) {
			book = settleYear(book, policy.tax)
		}
		const held = Arr.map(holdings(book), (issuer) =>
			BigDecimal.multiply(quantity(book, issuer), closeOf(price, issuer))
		)
		previous = Option.some(price)
		const mark: Mark = {
			session,
			value: BigDecimal.sumAll([book.cash, ...held]),
			side: book.side,
			raw,
			members: members.members
		}
		return mark
	})
	const opening = yield* walk(Arr.headNonEmpty(calendar.sessions))
	const later = yield* Effect.forEach(Arr.tailNonEmpty(calendar.sessions), walk)
	const end = Arr.lastNonEmpty(calendar.sessions).price
	const run: Run = {
		marks: [opening, ...later],
		fills,
		halts,
		book,
		liquidation: liquidation(book, policy.tax, end.day, (issuer) => closeOf(end, issuer))
	}
	return run
})
