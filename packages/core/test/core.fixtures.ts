import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { Array as Arr, BigDecimal, Option } from "effect"
import {
	addDays,
	type Book,
	type Bought,
	type ByCharacter,
	CHARACTERS,
	type Character,
	type Day,
	dayOf,
	EMPTY_BOOK,
	type Issuer,
	issuerOfTicker,
	type LotId,
	lotOfPurchase,
	type TaxYear,
	Ticker,
	ZERO
} from "#model.ts"
import type { IndexRule } from "#policy.ts"
import { deposit, openLots, type YearTax } from "#tax.ts"

/** The day every drawn history starts on. */
export const START: Day = Option.getOrThrow(dayOf("2024-01-02"))

/** Four issuers, enough for every membership change and every wash a single name can make. */
export const NAMES: ReadonlyArray<Issuer> = Arr.map(["AAA", "BBB", "CCC", "DDD"], (name) =>
	issuerOfTicker(Ticker.make(name))
)

/** The locked index rule (§3.3). */
export const RULE: IndexRule = {
	size: 25,
	enter: 0.04,
	stay: 0.03,
	buffer: 30,
	persist: 5,
	rankWindow: 80
}

/** A T×N matrix of small daily log returns, row-major: from two days to eight, one series to six, now and then flat. */
export const returnsGen: Gen<
	Readonly<{ days: number; names: number; values: ReadonlyArray<number> }>
> = (source) => {
	const days = source.draw(int(2, 8))
	const names = source.draw(int(1, 6))
	const flat = source.draw(boolean)
	const values = source.draw(array(int(-60, 60), { min: days * names, max: days * names }))
	return { days, names, values: Arr.map(values, (value) => (flat ? 0 : value / 1000)) }
}

/** Members with total market values in billions. */
export const capsGen: Gen<ReadonlyArray<readonly [Issuer, number]>> = (source) =>
	Arr.flatMap(NAMES, (issuer) =>
		source.draw(boolean) ? [[issuer, source.draw(int(1, 4000)) * 1e9] as const] : []
	)

/** A run of daily raw memberships over the four issuers, each day a subset. */
export const rawRunGen: Gen<ReadonlyArray<ReadonlyArray<Issuer>>> = array(
	(source) => Arr.filter(NAMES, () => source.draw(int(0, 3)) > 0),
	{ min: 1, max: 30 }
)

/** Dollars of a count of cents. */
const cents = (count: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(count), 2)

/** Shares of a count of millionths, the broker's unit. */
export const millionths = (count: number): BigDecimal.BigDecimal =>
	BigDecimal.make(BigInt(count), 6)

/**
 * A decimal as its digits and scale once trailing zeros are dropped: two amounts are the same amount exactly when these
 * are equal, whatever scale each was computed at.
 */
export const exact = (amount: BigDecimal.BigDecimal): readonly [bigint, number] => {
	const normalized = BigDecimal.normalize(amount)
	return [normalized.value, normalized.scale]
}

/** A loss or gain of each character as its exact digits and scale. */
export const byCharacter = (of: ByCharacter) => ({ short: exact(of.short), long: exact(of.long) })

/** A year's settlement, its tax and its carry, as exact digits and scales. */
export const settledOf = (settled: YearTax) => ({
	tax: exact(settled.tax),
	carried: byCharacter(settled.carried)
})

/** A year's realized gains of each character, in cents, and a loss carried in of each, often none. */
export const yearGen: Gen<TaxYear> = (source) => {
	const carried = () =>
		source.draw(boolean) ? cents(source.draw(int(0, 3_000_000))) : BigDecimal.fromBigInt(0n)
	return {
		realized: {
			short: cents(source.draw(int(-3_000_000, 3_000_000))),
			long: cents(source.draw(int(-3_000_000, 3_000_000)))
		},
		dividends: ZERO,
		carried: { short: carried(), long: carried() }
	}
}

/** The long-term bracket's room above the year's ordinary income (§6.2's law): 545,500 less 383,900, in dollars. */
const BRACKET_ROOM = 161_600

/**
 * A year to price a lot's gain in, and the lot: either gains of both characters, each past $50,000, with nothing carried,
 * the long-term gain now and then exactly at the bracket's top; or a short-term loss past $13,000 with a long-term loss
 * carried in, so the year is deep past the offset. The account is $10,000 to $10 million, the lot of either character,
 * at a gain or a loss.
 */
export const pricedGen: Gen<
	Readonly<{
		deep: boolean
		year: TaxYear
		account: BigDecimal.BigDecimal
		character: Character
		gain: BigDecimal.BigDecimal
	}>
> = (source) => {
	const dollars = (low: number, high: number) =>
		BigDecimal.fromBigInt(BigInt(source.draw(int(low, high))))
	const deep = source.draw(boolean)
	const year: TaxYear = deep
		? {
				realized: { short: dollars(-500_000, -13_000), long: dollars(-500_000, 0) },
				dividends: ZERO,
				carried: { short: ZERO, long: dollars(0, 500_000) }
			}
		: {
				realized: {
					short: dollars(50_000, 1_000_000),
					long: source.draw(boolean)
						? BigDecimal.fromBigInt(BigInt(BRACKET_ROOM))
						: dollars(50_000, 1_000_000)
				},
				dividends: ZERO,
				carried: { short: ZERO, long: ZERO }
			}
	return {
		deep,
		year,
		account: dollars(10_000, 10_000_000),
		character: source.draw(element(CHARACTERS)),
		gain: cents(source.draw(int(-1_000_000, 1_000_000)))
	}
}

/**
 * A lot bought and sold whole at a loss 60 days later, then a purchase of the same issuer after it: the lot's shares, its
 * cost and sale price per share, the days to the purchase, and the purchase's shares and price per share.
 */
export const washGen: Gen<
	Readonly<{
		shares: BigDecimal.BigDecimal
		basis: BigDecimal.BigDecimal
		price: BigDecimal.BigDecimal
		gap: number
		bought: BigDecimal.BigDecimal
		repurchase: BigDecimal.BigDecimal
	}>
> = (source) => ({
	shares: millionths(source.draw(int(1, 50_000_000))),
	basis: cents(source.draw(int(8000, 15_000))),
	price: cents(source.draw(int(2000, 7999))),
	gap: source.draw(int(1, 30)),
	bought: millionths(source.draw(int(1, 80_000_000))),
	repurchase: cents(source.draw(int(2000, 15_000)))
})

/**
 * A lot bought long ago, a purchase of the same issuer, some tenths of that purchase sold since at a gain (none, part or
 * all of it), and then the old lot sold whole at a loss within 30 days of the purchase: the old lot's shares, cost and
 * loss price per share, the purchase's shares and price per share, the tenths sold and their gain per share, and the
 * days between.
 */
export const soldReplacementGen: Gen<
	Readonly<{
		shares: BigDecimal.BigDecimal
		basis: BigDecimal.BigDecimal
		price: BigDecimal.BigDecimal
		bought: BigDecimal.BigDecimal
		repurchase: BigDecimal.BigDecimal
		tenths: number
		gain: BigDecimal.BigDecimal
		held: number
		after: number
	}>
> = (source) => {
	const held = source.draw(int(0, 15))
	return {
		shares: millionths(source.draw(int(1, 50_000_000))),
		basis: cents(source.draw(int(8000, 15_000))),
		price: cents(source.draw(int(2000, 7999))),
		bought: millionths(source.draw(int(1, 80_000_000))),
		repurchase: cents(source.draw(int(2000, 15_000))),
		tenths: source.draw(int(0, 10)),
		gain: cents(source.draw(int(0, 5000))),
		held,
		after: source.draw(int(0, 30 - held))
	}
}

/** One lot as drawn: its shares and its whole cost. */
type DrawnLot = Readonly<{ shares: BigDecimal.BigDecimal; cost: BigDecimal.BigDecimal }>

/** A lot of whole shares or of millionths, at a cost in micro-dollars. */
const lotGen: Gen<DrawnLot> = (source) => ({
	shares: source.draw(boolean)
		? millionths(source.draw(int(1, 30)) * 1_000_000)
		: millionths(source.draw(int(1, 30_000_000))),
	cost: BigDecimal.make(BigInt(source.draw(int(1, 4_000_000_000))), 6)
})

/**
 * Lots of one issuer bought on successive days long before a sale, and a sale naming some of them, in any order, each
 * for some of its shares or all of them, for proceeds in cents.
 */
export const namedSaleGen: Gen<
	Readonly<{
		lots: ReadonlyArray<DrawnLot>
		named: Arr.NonEmptyReadonlyArray<readonly [number, number]>
		proceeds: BigDecimal.BigDecimal
	}>
> = (source) => {
	const lots = source.draw(array(lotGen, { min: 1, max: 5 }))
	const relief: Gen<readonly [number, number]> = (inner) =>
		[inner.draw(int(0, lots.length - 1)), inner.draw(int(1, 1000))] as const
	const named = Arr.dedupeWith(
		[source.draw(relief), ...source.draw(array(relief, { min: 0, max: 4 }))],
		(one, other) => one[0] === other[0]
	)
	return { lots, named, proceeds: cents(source.draw(int(1, 1_000_000_000))) }
}

/**
 * Lots of one issuer, some sold out since, and a wash a statement showed: the shares it washes (within the shares held
 * or past them) and the loss it disallows, in micro-dollars.
 */
export const statementGen: Gen<
	Readonly<{
		lots: ReadonlyArray<readonly [DrawnLot, boolean]>
		thousandths: number
		disallowed: BigDecimal.BigDecimal
	}>
> = (source) => ({
	lots: source.draw(
		array((inner) => [inner.draw(lotGen), inner.draw(int(0, 3)) === 0] as const, {
			min: 1,
			max: 5
		})
	),
	thousandths: source.draw(int(1, 1200)),
	disallowed: BigDecimal.make(BigInt(source.draw(int(1, 50_000_000))), 6)
})

/** The day `gap` days after `day`. */
export const later = (day: Day, gap: number): Day => addDays(day, gap)

/**
 * A history of purchases of one issuer, each of whole shares or of millionths, then a corporate action turning every
 * `surrendered` shares into `issued`: a split, or a reverse split.
 */
export const splitGen: Gen<
	Readonly<{ lots: ReadonlyArray<DrawnLot>; issued: number; surrendered: number }>
> = (source) => {
	const issued = source.draw(int(1, 10))
	const other = source.draw(int(1, 9))
	return {
		lots: source.draw(array(lotGen, { min: 1, max: 6 })),
		issued,
		surrendered: other < issued ? other : other + 1
	}
}

/** The places 0 to count − 1, none for a count of 0. */
const placesOf = (count: number): ReadonlyArray<number> =>
	Array.from({ length: count }, (_, at) => at)

/**
 * Ledoit–Wolf by its moments, as Ledoit and Wolf (2004) and scikit-learn write it, apart from covariance.ts's sums:
 * the sample covariance S = XᵀX/T of the demeaned observations, μ = tr S / N, δ = ‖S‖² − Nμ² (‖S − μI‖² expanded),
 * β = (Σₜ‖xₜ‖⁴/T − ‖S‖²)/T (Σₜ‖xₜxₜᵀ − S‖²/T² expanded, since Σₜ xₜᵀSxₜ = T‖S‖²), the weight min(β, δ)/δ, or 1 with
 * δ = 0, and (1 − weight)S + weight·μI.
 */
export const ledoitWolfByMoments = (
	days: number,
	names: number,
	values: ReadonlyArray<number>
): Readonly<{ matrix: ReadonlyArray<number>; shrinkage: number }> => {
	const value = (row: number, column: number) => Arr.getUnsafe(values, row * names + column)
	const means = Arr.map(
		placesOf(names),
		(column) => Arr.reduce(placesOf(days), 0, (sum, row) => sum + value(row, column)) / days
	)
	const rows = Arr.map(placesOf(days), (row) =>
		Arr.map(means, (mean, column) => value(row, column) - mean)
	)
	const sample = Arr.map(placesOf(names * names), (index) => {
		const i = Math.floor(index / names)
		const j = index % names
		return (
			Arr.reduce(rows, 0, (sum, row) => sum + Arr.getUnsafe(row, i) * Arr.getUnsafe(row, j)) / days
		)
	})
	const squared = Arr.reduce(sample, 0, (sum, entry) => sum + entry * entry)
	const mu =
		Arr.reduce(placesOf(names), 0, (sum, i) => sum + Arr.getUnsafe(sample, i * names + i)) / names
	const delta = squared - names * mu * mu
	const fourth = Arr.reduce(rows, 0, (sum, row) => {
		const norm = Arr.reduce(row, 0, (inner, entry) => inner + entry * entry)
		return sum + norm * norm
	})
	const beta = (fourth / days - squared) / days
	const shrinkage = delta > 0 ? Math.min(beta, delta) / delta : 1
	return {
		matrix: Arr.map(
			sample,
			(entry, index) =>
				(1 - shrinkage) * entry + (Math.floor(index / names) === index % names ? shrinkage * mu : 0)
		),
		shrinkage
	}
}

/** The issuer every single-issuer history trades. */
export const ISSUER = Arr.getUnsafe(NAMES, 0)

/** A book funded with a billion dollars, so no purchase is short of cash. */
export const FUNDED = deposit(EMPTY_BOOK, BigDecimal.fromBigInt(1_000_000_000n))

/** The `count`th lot of ISSUER, bought `count` days after START. */
export const boughtLot = (lot: DrawnLot, count: number): Bought => ({
	kind: "bought",
	day: later(START, count),
	issuer: ISSUER,
	lot: lotOfPurchase(count),
	shares: lot.shares,
	cost: lot.cost,
	acquired: later(START, count)
})

/** The whole cost of the shares ISSUER's lots still hold. */
export const heldCost = (book: Book) =>
	BigDecimal.sumAll(Arr.map(openLots(book, ISSUER), (open) => open.holding.cost))

/** Each of ISSUER's lots by name, with the shares it still holds, or none. */
export const sharesByLot = (book: Book, names: ReadonlyArray<LotId>) =>
	Arr.map(names, (name) => [
		name,
		Option.map(
			Arr.findFirst(openLots(book, ISSUER), (open) => open.lot.id === name),
			(open) => exact(open.holding.shares)
		)
	])

/** The loss a purchase replacing `matched` of `shares` sold takes: what stays waiting is rounded to the micro-dollar. */
export const washedPart = (
	loss: BigDecimal.BigDecimal,
	matched: BigDecimal.BigDecimal,
	shares: BigDecimal.BigDecimal
) =>
	BigDecimal.subtract(
		loss,
		BigDecimal.round(
			loss.pipe(
				BigDecimal.multiply(BigDecimal.subtract(shares, matched)),
				BigDecimal.divideUnsafe(shares)
			),
			{ scale: 6, mode: "half-even" }
		)
	)
