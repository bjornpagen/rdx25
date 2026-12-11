import { array, boolean, type Gen, int } from "@bjornpagen/testing/gen"
import { EMPTY_YEAR, issuerOfTicker, Ticker } from "@rdx25/core/model"
import { characterOf, taxPrices } from "@rdx25/core/tax"
import { accountOf, DECISION, LAW, type Scenario } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Number as Num, Option } from "effect"

/**
 * A tiny scenario the brute-force reference can search: two issuers, up to three lots, and no lock of §4.1 (no lot in
 * its first 30 days or 335 to 365 days old, no blackout, no IPO lock, no purchase or sale elsewhere), in a year with
 * nothing realized or carried, so the feasible set is the QP's own: b ≥ 0, Σb ≤ cash + e⁻ᵏ Σ xℓ qℓ P, 0 ≤ x ≤ 1.
 */
export const tinyGen: Gen<Scenario> = (source) => {
	const issuers = Arr.map(["AAA", "BBB"], (name) => issuerOfTicker(Ticker.make(name)))
	const each = <A>(gen: Gen<A>) => Arr.map(issuers, () => source.draw(gen))
	const whole = (count: number) => BigDecimal.fromBigInt(BigInt(count))
	return {
		issuers,
		prices: Arr.map(each(int(60, 140)), whole),
		caps: each((inner) => Option.some(inner.draw(int(1, 100)) * 1e10)),
		vols: Arr.map(each(int(10, 40)), (vol) => vol / 1000),
		blackout: [false, false],
		flip: [false, false],
		unseen: [Option.none(), Option.none()],
		unseenSales: [Option.none(), Option.none()],
		correlation: source.draw(int(0, 8)) / 10,
		lots: source.draw(
			array(
				(inner) => ({
					at: inner.draw(int(0, 1)),
					shares: whole(inner.draw(int(1, 40))),
					basis: whole(inner.draw(int(40, 160))),
					age: inner.draw(boolean) ? inner.draw(int(40, 300)) : inner.draw(int(400, 800))
				}),
				{ min: 0, max: 3 }
			)
		),
		cash: whole(source.draw(int(1, 20)) * 500),
		year: EMPTY_YEAR
	}
}

/** The decision's variables as the brute force moves them: purchases b per issuer, and the sold fraction x per lot. */
type Point = Readonly<{ buys: ReadonlyArray<number>; sold: ReadonlyArray<number> }>

/** A tiny scenario's §4.3 objective and feasible set, written from the spec's formula, not from decide.ts's assembly. */
type Reference = Readonly<{
	objective: (point: Point) => number
	feasible: (point: Point) => Point
	issuers: number
	lots: number
	account: number
	holders: ReadonlyArray<number>
	values: ReadonlyArray<number>
}>

/**
 * The reference of a tiny scenario: γ dᵀΣd + (1/V) Σ τℓ xℓ (P − Bℓ) qℓ + (κ/V)(Σb + Σ xℓ qℓ P), with dᵢ the post-trade
 * weight gap, Σ the one-factor covariance plus the decision's 1e-10 diagonal, τℓ the year's tax price of the lot's
 * character and the sign of its gain (§4.2), the lots of each issuer in the order drawn, and every point made feasible
 * by clipping and by scaling purchases into the limited-margin budget (cash plus expected sale proceeds e⁻ᵏ Σ xℓ qℓ P).
 * The objective is an estimate, so it is made in floating point from the scenario's exact amounts.
 */
export const referenceOf = (scenario: Scenario): Reference => {
	const issuers = scenario.issuers.length
	const cash = BigDecimal.toNumberUnsafe(scenario.cash)
	const total = Num.sumAll(Arr.getSomes(scenario.caps))
	const targets = Arr.map(scenario.caps, (cap) =>
		Option.match(cap, { onNone: () => 0, onSome: (value) => value / total })
	)
	const prices = taxPrices(LAW, DECISION, scenario.year, accountOf(scenario))
	const lots = Arr.map(
		Arr.flatMap([0, 1], (at) => Arr.filter(scenario.lots, (lot) => lot.at === at)),
		(lot) => ({
			at: lot.at,
			shares: BigDecimal.toNumberUnsafe(lot.shares),
			basis: BigDecimal.toNumberUnsafe(lot.basis),
			tau: prices[characterOf(LAW, lot.age)][
				BigDecimal.isLessThan(Arr.getUnsafe(scenario.prices, lot.at), lot.basis) ? "loss" : "gain"
			]
		})
	)
	const priceOf = (at: number) => BigDecimal.toNumberUnsafe(Arr.getUnsafe(scenario.prices, at))
	const held = Arr.map(scenario.issuers, (_, at) =>
		Arr.reduce(
			Arr.filter(lots, (lot) => lot.at === at),
			0,
			(sum, lot) => sum + lot.shares * priceOf(at)
		)
	)
	const account = Arr.reduce(held, cash, (sum, value) => sum + value)
	const vols = Arr.map(scenario.vols, (vol) => vol * Math.sqrt(252))
	const sigma = (i: number, j: number) =>
		Arr.getUnsafe(vols, i) * Arr.getUnsafe(vols, j) * (i === j ? 1 : scenario.correlation) +
		(i === j ? 1e-10 : 0)
	const objective = (point: Point) => {
		const sold = Arr.map(scenario.issuers, (_, at) =>
			Arr.reduce(lots, 0, (sum, lot, j) =>
				lot.at === at ? sum + Arr.getUnsafe(point.sold, j) * lot.shares * priceOf(at) : sum
			)
		)
		const gap = Arr.map(
			scenario.issuers,
			(_, at) =>
				(Arr.getUnsafe(held, at) - Arr.getUnsafe(sold, at) + Arr.getUnsafe(point.buys, at)) /
					account -
				Arr.getUnsafe(targets, at)
		)
		let tracking = 0
		for (let i = 0; i < issuers; i++) {
			for (let j = 0; j < issuers; j++) {
				tracking += Arr.getUnsafe(gap, i) * sigma(i, j) * Arr.getUnsafe(gap, j)
			}
		}
		const tax = Arr.reduce(lots, 0, (sum, lot, j) => {
			const gain = lot.shares * (priceOf(lot.at) - lot.basis)
			return sum + lot.tau * gain * Arr.getUnsafe(point.sold, j)
		})
		const traded =
			Num.sumAll(point.buys) +
			Arr.reduce(
				lots,
				0,
				(sum, lot, j) => sum + Arr.getUnsafe(point.sold, j) * lot.shares * priceOf(lot.at)
			)
		return DECISION.gamma * tracking + tax / account + (DECISION.kappa * traded) / account
	}
	const feasible = (point: Point): Point => {
		const sold = Arr.map(point.sold, (fraction) => Num.clamp(fraction, { minimum: 0, maximum: 1 }))
		const proceeds = Arr.reduce(
			lots,
			0,
			(sum, lot, j) => sum + Arr.getUnsafe(sold, j) * lot.shares * priceOf(lot.at)
		)
		const budget = cash + Math.exp(-DECISION.kappa) * proceeds
		const buys = Arr.map(point.buys, (dollars) => Math.max(dollars, 0))
		const spent = Num.sumAll(buys)
		const scale = spent > budget ? budget / Math.max(spent, Number.MIN_VALUE) : 1
		return {
			buys: Arr.map(buys, (dollars) => dollars * scale),
			sold
		}
	}
	return {
		objective,
		feasible,
		issuers,
		lots: lots.length,
		account,
		holders: Arr.map(lots, (lot) => lot.at),
		values: Arr.map(lots, (lot) => lot.shares * priceOf(lot.at))
	}
}

/**
 * The decision's point in a solution of its first problem: purchases first, as shares of the account read here as its
 * dollars, then the lots' sold fractions.
 */
export const pointOf = (x: ReadonlyArray<number>, reference: Reference): Point => ({
	buys: Arr.map(Arr.take(x, reference.issuers), (share) => share * reference.account),
	sold: Arr.take(Arr.drop(x, reference.issuers), reference.lots)
})

/**
 * Points near `around` and across the feasible set: every coordinate moved by steps from a thousandth of the account to
 * all of it, both ways; every pair of one issuer's lots exchanging the same dollars of sale, one sold more and the other
 * less, which leaves the tracking term as it was and weighs the two lots' prices alone; and corners (nothing traded, all
 * cash spent on one issuer, every lot sold), each made feasible.
 */
export const neighboursOf = (
	reference: Reference,
	around: Point,
	account: number
): ReadonlyArray<Point> => {
	const steps = [0.001, 0.01, 0.05, 0.2, 1]
	const moved: Array<Point> = []
	for (const step of steps) {
		for (const sign of [-1, 1]) {
			for (let k = 0; k < reference.issuers; k++) {
				moved.push({
					buys: Arr.map(around.buys, (dollars, at) =>
						at === k ? dollars + sign * step * account : dollars
					),
					sold: around.sold
				})
			}
			for (let j = 0; j < reference.lots; j++) {
				moved.push({
					buys: around.buys,
					sold: Arr.map(around.sold, (fraction, at) =>
						at === j ? fraction + sign * step : fraction
					)
				})
				for (let other = 0; other < reference.lots; other++) {
					if (
						other === j ||
						Arr.getUnsafe(reference.holders, other) !== Arr.getUnsafe(reference.holders, j)
					) {
						continue
					}
					const dollars = sign * step * Arr.getUnsafe(reference.values, j)
					const exchanged = {
						buys: around.buys,
						sold: Arr.map(around.sold, (fraction, at) =>
							at === j
								? fraction + sign * step
								: at === other
									? fraction - dollars / Arr.getUnsafe(reference.values, other)
									: fraction
						)
					}
					if (
						Arr.every(exchanged.sold, (fraction) =>
							Num.between(fraction, { minimum: 0, maximum: 1 })
						)
					) {
						moved.push(exchanged)
					}
				}
			}
		}
	}
	const none = Arr.map(around.buys, () => 0)
	const allSold = Arr.map(around.sold, () => 1)
	moved.push({ buys: none, sold: Arr.map(around.sold, () => 0) })
	moved.push({ buys: none, sold: allSold })
	for (let k = 0; k < reference.issuers; k++) {
		const allBuy = Arr.map(none, (_, at) => (at === k ? account : 0))
		moved.push({ buys: allBuy, sold: around.sold })
		moved.push({ buys: allBuy, sold: allSold })
	}
	return Arr.map(moved, reference.feasible)
}
