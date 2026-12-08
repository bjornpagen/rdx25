import { type Filled, quality, slippage } from "@rdx25/core/execution"
import { type Book, type Day, type Issuer, issuerOfCik, type Ticker } from "@rdx25/core/model"
import { holdings, quantity } from "@rdx25/core/tax"
import type { Execution, Weight } from "@rdx25/emails/payloads"
import type { DecidedDay, Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Option, Order } from "effect"

/** The trading days with fills the execution quality reads back over (§8.2). */
const SLIPPAGE_DAYS = 20

/** A ratio of two exact amounts as the estimate a digest shows. */
export const ratio = (
	numerator: BigDecimal.BigDecimal,
	denominator: BigDecimal.BigDecimal
): number => BigDecimal.toNumberUnsafe(BigDecimal.divideUnsafe(numerator, denominator))

/** One fill of the bot's own the log holds: its day, its issuer, and what it filled against its decided mid. */
type DayFill = Readonly<{ day: Day; issuer: Issuer; filled: Filled }>

/**
 * The days the execution quality reads (§8.2): the last 20 days the log holds a fill of the bot's own on, a purchase's
 * lot or a sale, latest first.
 */
export const fillDaysOf = (history: ReadonlyArray<Recorded>): ReadonlyArray<Day> =>
	Arr.take(
		Arr.sort(
			Arr.dedupe(
				Arr.flatMap(history, (event) =>
					event.kind === "Bought" || event.kind === "Sold" ? [event.day] : []
				)
			),
			Order.flip(Order.Number)
		),
		SLIPPAGE_DAYS
	)

/**
 * Each fill of the days given, against the 15:30 mid its day decided for its issuer and side: a purchase's lot at its
 * price, a sale at its price over every share its lots gave up. A fill whose day the ledger holds no decision of its
 * side for is no order the bot decided, and is not measured.
 */
export const fillsOf = (
	history: ReadonlyArray<Recorded>,
	decided: ReadonlyArray<DecidedDay>
): ReadonlyArray<DayFill> => {
	const byDay = new Map(Arr.map(decided, (day) => [day.day, day] as const))
	return Arr.flatMap(history, (event): ReadonlyArray<DayFill> => {
		switch (event.kind) {
			case "Bought":
				return Option.toArray(
					Option.map(
						Option.flatMap(Option.fromUndefinedOr(byDay.get(event.day)), (day) =>
							Arr.findFirst(day.purchases, (purchase) => purchase.cik === event.cik)
						),
						(purchase): DayFill => ({
							day: event.day,
							issuer: issuerOfCik(event.cik),
							filled: {
								side: "buy",
								mid: purchase.mid,
								fill: event.price,
								dollars: BigDecimal.multiply(event.shares, event.price)
							}
						})
					)
				)
			case "Sold": {
				const shares = BigDecimal.sumAll(Arr.map(event.lots, (relief) => relief.shares))
				return Option.toArray(
					Option.map(
						Option.flatMap(Option.fromUndefinedOr(byDay.get(event.day)), (day) =>
							Arr.findFirst(day.sales, (sale) => sale.cik === event.cik)
						),
						(sale): DayFill => ({
							day: event.day,
							issuer: issuerOfCik(event.cik),
							filled: {
								side: "sell",
								mid: sale.mid,
								fill: event.price,
								dollars: BigDecimal.multiply(shares, event.price)
							}
						})
					)
				)
			}
			case "Adopted":
			case "Split":
				return []
		}
	})
}

/**
 * Execution quality over the fills given (§8.2): the dollar-weighted slippage, the worst order by its own slippage and
 * its ticker, and how many orders; none without a fill.
 */
export const executionOf = (
	fills: ReadonlyArray<DayFill>,
	tickers: ReadonlyMap<Issuer, Ticker>
): Option.Option<Execution> => {
	const bySlippage = Order.mapInput(Order.Number, (fill: DayFill) =>
		slippage(fill.filled.side, fill.filled.mid, fill.filled.fill)
	)
	return Arr.match(fills, {
		onEmpty: () => Option.none<Execution>(),
		onNonEmpty: (some) =>
			Option.map(quality(Arr.map(some, (fill) => fill.filled)), (measured): Execution => ({
				weighted: measured.weighted,
				worst: {
					ticker: Option.getOrThrow(
						Option.fromUndefinedOr(tickers.get(Arr.max(some, bySlippage).issuer))
					),
					bps: measured.worst
				},
				orders: some.length
			}))
	})
}

/**
 * Target against held weights (§8.1): each target's and each held issuer's, the ledger's shares at the price given over
 * the account's total. An issuer with no price or no ticker has no weight to show.
 */
export const weightsOf = (
	targets: ReadonlyArray<readonly [Issuer, number]>,
	book: Book,
	prices: ReadonlyMap<Issuer, BigDecimal.BigDecimal>,
	tickers: ReadonlyMap<Issuer, Ticker>,
	total: BigDecimal.BigDecimal
): ReadonlyArray<Weight> => {
	const weights = new Map(targets)
	return Arr.flatMap(
		Arr.dedupe([...Arr.map(targets, ([issuer]) => issuer), ...holdings(book)]),
		(issuer) =>
			Option.toArray(
				Option.map(
					Option.all({
						ticker: Option.fromUndefinedOr(tickers.get(issuer)),
						price: Option.fromUndefinedOr(prices.get(issuer))
					}),
					({ ticker, price }): Weight => ({
						ticker,
						target: weights.get(issuer) ?? 0,
						held: ratio(BigDecimal.multiply(quantity(book, issuer), price), total)
					})
				)
			)
	)
}
