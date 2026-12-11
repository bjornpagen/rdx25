import { array, type Gen, int } from "@bjornpagen/testing/gen"
import {
	addDays,
	type Day,
	dayOf,
	type Issuer,
	issuerOfTicker,
	sharesOf,
	Ticker
} from "@rdx25/core/model"
import type { Policy } from "@rdx25/core/policy"
import { DECISION, LAW } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Option } from "effect"
import type { History, PriceDay } from "#history.ts"
import type { Fill } from "#replay.ts"

/** The trading days the replayed covariance reads back: a short window, so a small history has one. */
const WINDOW = 5

/** The locked decision over a short covariance window, a two-name index with no persistence, and the 2026 law. */
export const POLICY: Policy = {
	index: { size: 2, enter: 0.04, stay: 0.03, buffer: 3, persist: 1, rankWindow: 3 },
	decision: { ...DECISION, covarianceWindow: WINDOW },
	tax: LAW
}

const TICKERS = Arr.map(["AAA", "BBB", "CCC"], (name) => Ticker.make(name))

const ISSUERS = Arr.map(TICKERS, issuerOfTicker)

/** Every issuer of the history, classified by hand above the r&d bars. */
export const HAND: ReadonlyMap<Issuer, number> = new Map(
	Arr.map(ISSUERS, (issuer) => [issuer, 0.1] as const)
)

const FIRST: Day = Option.getOrThrow(dayOf("2020-01-02"))

/**
 * A small market: three names over the covariance window and ten to forty trading days one to four days apart, so the
 * run crosses months; each name's close walks in cents by up to 30% a day, so lots go to gains and losses and the
 * decision trims and harvests; its cap is its close times its share count; a dividend now and then; and the account
 * opening on the first trading day with $10,000 and $1,000 each month.
 */
export const marketGen: Gen<History> = (source) => {
	const trading = source.draw(int(10, 40))
	const count = WINDOW + trading
	const gaps = source.draw(array(int(1, 4), { min: count - 1, max: count - 1 }))
	const days = Arr.scan(gaps, FIRST, (day, gap) => addDays(day, gap))
	const walks = Arr.map(ISSUERS, () => {
		const steps = source.draw(array(int(-300, 300), { min: count - 1, max: count - 1 }))
		return Arr.scan(steps, source.draw(int(2000, 20_000)), (cents, step) =>
			Math.max(100, cents + Math.trunc((cents * step) / 1000))
		)
	})
	const shares = Arr.map(ISSUERS, () => source.draw(int(1, 10)) * 1e9)
	const paying = source.draw(array(int(0, 3 * count), { min: 0, max: 4 }))
	const prices = Array.from({ length: count }, (_, row): PriceDay => ({
		day: Arr.getUnsafe(days, row),
		row,
		quotes: new Map(
			Arr.map(ISSUERS, (issuer, at) => {
				const cents = Arr.getUnsafe(Arr.getUnsafe(walks, at), row)
				return [
					issuer,
					{
						close: BigDecimal.make(BigInt(cents), 2),
						cap: Option.some(cents * Arr.getUnsafe(shares, at))
					}
				] as const
			})
		),
		dividends: new Map(
			Arr.flatMap(ISSUERS, (issuer, at) =>
				Arr.contains(paying, row * 3 + at) ? [[issuer, BigDecimal.make(25n, 2)] as const] : []
			)
		),
		qqq: 100 + row
	}))
	const first = Arr.getUnsafe(prices, WINDOW)
	return {
		prices,
		tickers: new Map(Arr.map(TICKERS, (ticker) => [issuerOfTicker(ticker), ticker] as const)),
		days: [first, ...Arr.drop(prices, WINDOW + 1)],
		filings: [],
		account: {
			opened: first.day,
			initial: BigDecimal.fromBigInt(10_000n),
			monthly: BigDecimal.fromBigInt(1000n)
		}
	}
}

const MILLIONTH = BigDecimal.make(1n, 6)

const HALF_MILLIONTH = BigDecimal.make(5n, 7)

const onGrid = (amount: BigDecimal.BigDecimal) => BigDecimal.normalize(amount).scale <= 6

/** What is wrong with a fill's price on its day: off the grid, or more than half a millionth from close·e^(±κ). */
const priceFaults = (
	day: PriceDay,
	issuer: Issuer,
	side: "buy" | "sell",
	price: BigDecimal.BigDecimal
): ReadonlyArray<string> =>
	Option.match(Option.fromUndefinedOr(day.quotes.get(issuer)), {
		onNone: () => [`${issuer} filled on a day it has no close`],
		onSome: (quote) => {
			const moved = BigDecimal.multiply(
				quote.close,
				BigDecimal.fromNumberUnsafe(
					Math.exp(side === "buy" ? POLICY.decision.kappa : -POLICY.decision.kappa)
				)
			)
			return [
				...(onGrid(price)
					? []
					: [`${issuer} ${side}s at ${BigDecimal.format(price)}, off the grid`]),
				...(price.pipe(
					BigDecimal.subtract(moved),
					BigDecimal.abs,
					BigDecimal.isLessThanOrEqualTo(HALF_MILLIONTH)
				)
					? []
					: [`${issuer} ${side}s at ${BigDecimal.format(price)} for ${BigDecimal.format(moved)}`])
			]
		}
	})

/** What is wrong with one fill: its price, its shares, its cost or its proceeds off what the broker fills it at. */
export const faultsOf = (
	prices: ReadonlyMap<number, PriceDay>,
	fill: Fill
): ReadonlyArray<string> => {
	switch (fill.side) {
		case "buy": {
			const bought = fill.bought
			const shares = bought.shares
			return [
				...Option.match(Option.fromUndefinedOr(prices.get(bought.day)), {
					onNone: () => ["a purchase on a day the history has no prices for"],
					onSome: (day) => priceFaults(day, bought.issuer, "buy", fill.price)
				}),
				...(onGrid(shares) ? [] : [`${bought.issuer} buys ${BigDecimal.format(shares)} shares`]),
				...(shares.pipe(
					BigDecimal.multiply(fill.price),
					BigDecimal.isLessThanOrEqualTo(fill.dollars)
				) &&
				BigDecimal.isLessThan(
					fill.dollars,
					shares.pipe(BigDecimal.sum(MILLIONTH), BigDecimal.multiply(fill.price))
				)
					? []
					: [
							`$${BigDecimal.format(fill.dollars)} of ${bought.issuer} buys ${BigDecimal.format(shares)}`
						]),
				...(BigDecimal.equals(bought.cost, BigDecimal.multiply(shares, fill.price))
					? []
					: [`${bought.issuer}'s lot costs ${BigDecimal.format(bought.cost)}`])
			]
		}
		case "sell": {
			const sold = fill.sold
			return [
				...Option.match(Option.fromUndefinedOr(prices.get(sold.day)), {
					onNone: () => ["a sale on a day the history has no prices for"],
					onSome: (day) => priceFaults(day, sold.issuer, "sell", fill.price)
				}),
				...(BigDecimal.equals(sold.proceeds, BigDecimal.multiply(sharesOf(sold), fill.price))
					? []
					: [`${sold.issuer}'s sale brings ${BigDecimal.format(sold.proceeds)}`])
			]
		}
	}
}
