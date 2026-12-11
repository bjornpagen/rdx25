import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { Array as Arr, BigDecimal, Option } from "effect"
import { decide, type Market, type Problem } from "#decide.ts"
import {
	addDays,
	type Book,
	type Day,
	dayOf,
	EMPTY_BOOK,
	EMPTY_YEAR,
	type Issuer,
	issuerOfTicker,
	type Lot,
	type LotId,
	lotOfPurchase,
	type Orders,
	type TaxYear,
	Ticker,
	ZERO
} from "#model.ts"
import type { Decision, TaxLaw } from "#policy.ts"

/** The locked decision (§4.2, §4.3). */
export const DECISION: Decision = {
	gamma: 10,
	kappa: 0.0002,
	covarianceWindow: 252,
	cliffFrom: 335,
	basisValue: 0.07,
	carryDiscount: 0.05,
	gainFlow: 0.1
}

/** The 2026 tax law (§6.2), exact. */
export const LAW: TaxLaw = {
	longTermAfter: 365,
	ordinaryTaxable: BigDecimal.fromBigInt(383_900n),
	longTermTop: BigDecimal.fromBigInt(545_500n),
	ordinary: BigDecimal.make(35n, 2),
	niit: BigDecimal.make(38n, 3),
	longTermLow: BigDecimal.make(15n, 2),
	longTermHigh: BigDecimal.make(2n, 1),
	lossOffset: BigDecimal.fromBigInt(3000n)
}

/** The day every scenario decides on. */
export const TODAY: Day = Option.getOrThrow(dayOf("2026-06-01"))

const ISSUERS = Arr.map(["AAA", "BBB", "CCC", "DDD", "EEE"], (name) =>
	issuerOfTicker(Ticker.make(name))
)

/** One lot as drawn: its issuer's place, its shares, its cost per share, and how many days ago it was bought. */
type DrawnLot = Readonly<{
	at: number
	shares: BigDecimal.BigDecimal
	basis: BigDecimal.BigDecimal
	age: number
}>

/**
 * A day's decision as plain data, every amount exact: the issuers, each one's price, cap (none for a non-member),
 * daily volatility, buy blackout, IPO flipping lock, purchase in another account of the login (how many days ago, or
 * none), sale in another taxable account of the login (how many days ago, or none), a common correlation, the lots
 * held, the starting buying power and the return's tax year before the day's sales.
 */
export type Scenario = Readonly<{
	issuers: ReadonlyArray<Issuer>
	prices: ReadonlyArray<BigDecimal.BigDecimal>
	caps: ReadonlyArray<Option.Option<number>>
	vols: ReadonlyArray<number>
	blackout: ReadonlyArray<boolean>
	flip: ReadonlyArray<boolean>
	unseen: ReadonlyArray<Option.Option<number>>
	unseenSales: ReadonlyArray<Option.Option<number>>
	correlation: number
	lots: ReadonlyArray<DrawnLot>
	cash: BigDecimal.BigDecimal
	year: TaxYear
}>

const cents = (count: number) => BigDecimal.make(BigInt(count), 2)

/**
 * A return's tax year before the day: gains or losses of each character, in dollars, up to past the long-term bracket's
 * top, and a loss carried in of each character, often none and now and then deep enough to outlast the year's gains.
 */
const taxYearGen: Gen<TaxYear> = (source) => {
	const dollars = (low: number, high: number) => cents(source.draw(int(low, high)) * 100)
	const carried = () => (source.draw(int(0, 2)) === 0 ? dollars(0, 400_000) : ZERO)
	return {
		realized: { short: dollars(-200_000, 400_000), long: dollars(-200_000, 400_000) },
		dividends: ZERO,
		carried: { short: carried(), long: carried() }
	}
}

/**
 * A scenario from two issuers to five: prices in cents around $100 so lots sit at gains and losses (and now and then at
 * neither), shares in the broker's millionths, some lots bought in the last month (wash-locked) or 335 to 365 days ago
 * (cliff-locked if winning), some issuers in a blackout or an IPO lock, some not members, and cash from none to more
 * than the holdings.
 */
export const scenarioGen: Gen<Scenario> = (source) => {
	const count = source.draw(int(2, 5))
	const issuers = Arr.take(ISSUERS, count)
	const each = <A>(gen: Gen<A>) => Arr.map(issuers, () => source.draw(gen))
	const caps = each((inner) =>
		inner.draw(int(0, 3)) > 0 ? Option.some(inner.draw(int(1, 100)) * 1e10) : Option.none()
	)
	const lots = source.draw(
		array(
			(inner): DrawnLot => ({
				at: inner.draw(int(0, count - 1)),
				shares: BigDecimal.make(BigInt(inner.draw(int(1, 40_000_000))), 6),
				basis: cents(inner.draw(int(4000, 16_000))),
				age: inner.draw(boolean) ? inner.draw(int(0, 40)) : inner.draw(int(300, 800))
			}),
			{ min: 0, max: 10 }
		)
	)
	return {
		issuers,
		prices: each((inner) => cents(inner.draw(int(6000, 14_000)))),
		caps,
		vols: Arr.map(each(int(10, 40)), (vol) => vol / 1000),
		blackout: each((inner) => inner.draw(int(0, 4)) === 0),
		flip: each((inner) => inner.draw(int(0, 9)) === 0),
		unseen: each((inner) =>
			inner.draw(int(0, 3)) === 0 ? Option.some(inner.draw(int(0, 45))) : Option.none()
		),
		unseenSales: each((inner) =>
			inner.draw(int(0, 4)) === 0 ? Option.some(inner.draw(int(0, 45))) : Option.none()
		),
		correlation: source.draw(int(0, 8)) / 10,
		lots,
		cash: cents(source.draw(int(0, 40)) * 50_000),
		year: source.draw(taxYearGen)
	}
}

/** The account's value at the scenario's prices: its cash and every lot's shares, exact. */
export const accountOf = (scenario: Scenario): BigDecimal.BigDecimal =>
	BigDecimal.sumAll([
		scenario.cash,
		...Arr.map(scenario.lots, (lot) =>
			BigDecimal.multiply(lot.shares, Arr.getUnsafe(scenario.prices, lot.at))
		)
	])

/**
 * The scenario with every price, cost and dollar of cash times `factor`: the same account in another currency unit. The
 * tax year stays: the law's dollars do not scale.
 */
export const scaled = (scenario: Scenario, factor: BigDecimal.BigDecimal): Scenario => ({
	...scenario,
	prices: Arr.map(scenario.prices, (price) => BigDecimal.multiply(price, factor)),
	lots: Arr.map(scenario.lots, (lot) => ({
		...lot,
		basis: BigDecimal.multiply(lot.basis, factor)
	})),
	cash: BigDecimal.multiply(scenario.cash, factor)
})

/**
 * A scenario in a year with nothing realized or carried, whose every lot the law prices at its plain rates in any unit,
 * and the factor its currency unit is scaled by: a hundredth, a hundred or ten thousand.
 */
export const unitGen: Gen<Readonly<{ scenario: Scenario; factor: BigDecimal.BigDecimal }>> = (
	source
) => ({
	scenario: { ...source.draw(scenarioGen), year: EMPTY_YEAR },
	factor: source.draw(
		element([BigDecimal.make(1n, 2), BigDecimal.fromBigInt(100n), BigDecimal.fromBigInt(10_000n)])
	)
})

/** A drawn lot as the book holds it: named by its place among the scenario's lots, its cost its shares at its basis. */
const lotOf = (lot: DrawnLot, place: number): Lot => ({
	id: lotOfPurchase(place),
	bought: addDays(TODAY, -lot.age),
	purchased: lot.shares,
	replaced: ZERO,
	holding: Option.some({
		shares: lot.shares,
		cost: BigDecimal.multiply(lot.shares, lot.basis),
		acquired: addDays(TODAY, -lot.age)
	})
})

/** The book a scenario holds: its lots in the order drawn, its cash, and a blackout on each blacked-out issuer. */
export const bookOf = (scenario: Scenario): Book => ({
	...EMPTY_BOOK,
	cash: scenario.cash,
	positions: Arr.flatMap(scenario.issuers, (issuer, at) => {
		const lots = Arr.flatMap(scenario.lots, (lot, place) =>
			lot.at === at ? [lotOf(lot, place)] : []
		)
		return lots.length === 0 ? [] : [{ issuer, lots }]
	}),
	blackout: new Map(
		Arr.flatMap(scenario.issuers, (issuer, at) =>
			Arr.getUnsafe(scenario.blackout, at) ? [[issuer, addDays(TODAY, 10)] as const] : []
		)
	)
})

const placeOf = (scenario: Scenario, issuer: Issuer): number =>
	Option.getOrThrow(Arr.findFirstIndex(scenario.issuers, (candidate) => candidate === issuer))

/** The market a scenario decides in: its prices, cap weights, a one-factor covariance and its locks. */
export const marketOf = (scenario: Scenario): Market => {
	const members = Arr.flatMap(scenario.issuers, (issuer, at) =>
		Arr.getUnsafe(scenario.caps, at).pipe(
			Option.map((cap) => [issuer, cap] as const),
			Option.toArray
		)
	)
	const total = Arr.reduce(members, 0, (sum, [, cap]) => sum + cap)
	return {
		today: TODAY,
		price: (issuer) => Arr.getUnsafe(scenario.prices, placeOf(scenario, issuer)),
		targets: Arr.map(members, ([issuer, cap]) => [issuer, cap / total] as const),
		covariance: (issuers) => {
			const n = issuers.length
			const vols = Arr.map(
				issuers,
				(issuer) => Arr.getUnsafe(scenario.vols, placeOf(scenario, issuer)) * Math.sqrt(252)
			)
			return {
				values: Float64Array.from({ length: n * n }, (_, index) => {
					const i = Math.floor(index / n)
					const j = index % n
					return (
						Arr.getUnsafe(vols, i) * Arr.getUnsafe(vols, j) * (i === j ? 1 : scenario.correlation)
					)
				}),
				columns: n
			}
		},
		spendable: scenario.cash,
		flipLocked: Arr.filter(scenario.issuers, (_, at) => Arr.getUnsafe(scenario.flip, at)),
		purchases: [
			...Arr.map(
				scenario.lots,
				(lot) => [Arr.getUnsafe(scenario.issuers, lot.at), addDays(TODAY, -lot.age)] as const
			),
			...Arr.flatMap(scenario.issuers, (issuer, at) =>
				Arr.getUnsafe(scenario.unseen, at).pipe(
					Option.map((ago) => [issuer, addDays(TODAY, -ago)] as const),
					Option.toArray
				)
			)
		],
		sales: Arr.flatMap(scenario.issuers, (issuer, at) =>
			Arr.getUnsafe(scenario.unseenSales, at).pipe(
				Option.map((ago) => [issuer, addDays(TODAY, -ago)] as const),
				Option.toArray
			)
		),
		year: scenario.year
	}
}

/**
 * Arbitrary primal vectors: each entry exactly nothing (most of a real answer), a sliver of a lot (a millionth to a
 * thousandth, a sale of cents), a lot fraction around [0, 1], or a purchase up to 6,000 times the account, as a noisy
 * solver might answer.
 */
export const primalGen = (length: number): Gen<ReadonlyArray<number>> =>
	array(
		(source) => {
			switch (source.draw(int(0, 3))) {
				case 0:
					return 0
				case 1:
					return source.draw(int(1, 1000)) / 1_000_000
				case 2:
					return source.draw(int(-200, 1200)) / 1000
				default:
					return source.draw(int(0, 6000))
			}
		},
		{ min: length, max: length }
	)

/** A scenario and two primal vectors of its problem's size: one for the first solve, one for a side lock's re-solve. */
export const answeredGen: Gen<
	Readonly<{ scenario: Scenario; primals: readonly [ReadonlyArray<number>, ReadonlyArray<number>] }>
> = (source) => {
	const scenario = source.draw(scenarioGen)
	const step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
	const length = step.kind === "solve" ? step.problem.q.length : 0
	return { scenario, primals: [source.draw(primalGen(length)), source.draw(primalGen(length))] }
}

/** A decision run to its orders, each solve answered by the next of `primals`. */
export const ordersAnswered = (
	scenario: Scenario,
	primals: ReadonlyArray<ReadonlyArray<number>>
): Orders => {
	let step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
	for (const primal of primals) {
		if (step.kind === "decided") {
			break
		}
		step = step.resume(primal)
	}
	return step.kind === "decided" ? step.orders : { sells: [], buys: [] }
}

/**
 * The lots of an issuer no sale may name (§4.1): every lot of an issuer bought in the last 30 days here or in another
 * account of the login, a winning lot 335 to 365 days old, any lot under the IPO lock.
 */
export const lockedLots = (scenario: Scenario, issuer: Issuer): ReadonlyArray<LotId> => {
	const at = placeOf(scenario, issuer)
	const price = Arr.getUnsafe(scenario.prices, at)
	const recent =
		Arr.some(scenario.lots, (lot) => lot.at === at && lot.age <= 30) ||
		Option.exists(Arr.getUnsafe(scenario.unseen, at), (ago) => ago <= 30)
	return Arr.flatMap(scenario.lots, (lot, place) =>
		lot.at === at &&
		(Arr.getUnsafe(scenario.flip, at) ||
			recent ||
			(BigDecimal.isLessThanOrEqualTo(lot.basis, price) && lot.age >= 335 && lot.age <= 365))
			? [lotOfPurchase(place)]
			: []
	)
}

/** An issuer's price in a scenario. */
export const priceIn = (scenario: Scenario, issuer: Issuer): BigDecimal.BigDecimal =>
	Arr.getUnsafe(scenario.prices, placeOf(scenario, issuer))

/** Whether an issuer of a scenario was sold in the last 30 days in another taxable account. */
export const soldUnseen = (scenario: Scenario, issuer: Issuer): boolean =>
	Option.exists(Arr.getUnsafe(scenario.unseenSales, placeOf(scenario, issuer)), (ago) => ago <= 30)

/** Whether an issuer of a scenario was bought in the last 30 days in a purchase the book does not show. */
export const boughtUnseen = (scenario: Scenario, issuer: Issuer): boolean =>
	Option.exists(Arr.getUnsafe(scenario.unseen, placeOf(scenario, issuer)), (ago) => ago <= 30)

/** Whether an issuer of a scenario was bought in the last 30 days, here (a lot that young) or in another account. */
export const boughtLately = (scenario: Scenario, issuer: Issuer): boolean => {
	const at = placeOf(scenario, issuer)
	return (
		boughtUnseen(scenario, issuer) ||
		Arr.some(scenario.lots, (lot) => lot.at === at && lot.age <= 30)
	)
}

/** Every number of a problem in order, its sparsity first: two problems are the same when these agree. */
export const numbersOf = (problem: Problem): ReadonlyArray<number> => [
	problem.p.rows,
	problem.p.columns,
	...problem.p.starts,
	...problem.p.indices,
	...problem.p.values,
	...problem.q,
	problem.a.rows,
	problem.a.columns,
	...problem.a.starts,
	...problem.a.indices,
	...problem.a.values,
	...problem.b,
	...Arr.flatMap(problem.cones, (cone) => [cone.dimension])
]
