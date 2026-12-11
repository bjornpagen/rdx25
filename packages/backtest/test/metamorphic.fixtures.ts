import { element, type Gen } from "@bjornpagen/testing/gen"
import { type Issuer, sharesOf, ZERO } from "@rdx25/core/model"
import { type Scenario, scaled, scenarioGen, soldUnseen } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal } from "effect"
import type { Solved } from "#replay.ts"

/** The scenario with its issuers in the reverse order, every per-issuer list and every lot's issuer moved with them. */
export const reversed = (scenario: Scenario): Scenario => {
	const last = scenario.issuers.length - 1
	return {
		...scenario,
		issuers: Arr.reverse(scenario.issuers),
		prices: Arr.reverse(scenario.prices),
		caps: Arr.reverse(scenario.caps),
		vols: Arr.reverse(scenario.vols),
		blackout: Arr.reverse(scenario.blackout),
		flip: Arr.reverse(scenario.flip),
		unseen: Arr.reverse(scenario.unseen),
		unseenSales: Arr.reverse(scenario.unseenSales),
		lots: Arr.map(scenario.lots, (lot) => ({ ...lot, at: last - lot.at }))
	}
}

/** The kinds of extreme day the decision must come through. */
const EXTREMES = [
	"a one-dollar account",
	"a hundred-million-dollar account",
	"a thousand lots",
	"every member blocked",
	"every lot locked",
	"nearly one asset",
	"an empty account"
] as const

type Extreme = (typeof EXTREMES)[number]

const whole = (count: number) => BigDecimal.fromBigInt(BigInt(count))

/** An extreme day: a drawn scenario pushed to one edge of what the tick may meet. */
export const extremeGen: Gen<Readonly<{ extreme: Extreme; scenario: Scenario }>> = (source) => {
	const extreme = source.draw(element(EXTREMES))
	const base = source.draw(scenarioGen)
	const scenario = ((): Scenario => {
		switch (extreme) {
			case "a one-dollar account":
				return { ...scaled(base, BigDecimal.make(1n, 4)), cash: whole(1) }
			case "a hundred-million-dollar account":
				return scaled(base, whole(10_000))
			case "a thousand lots":
				return {
					...base,
					lots: Array.from({ length: 1000 }, (_, at) => ({
						at: at % base.issuers.length,
						shares: whole(1 + (at % 7)),
						basis: whole(40 + ((at * 37) % 120)),
						age: (at * 53) % 800
					}))
				}
			case "every member blocked":
				return { ...base, blackout: Arr.map(base.issuers, () => true) }
			case "every lot locked":
				return { ...base, flip: Arr.map(base.issuers, () => true) }
			case "nearly one asset":
				return { ...base, correlation: 0.999, vols: Arr.map(base.vols, () => 0.02) }
			case "an empty account":
				return { ...base, lots: [], cash: ZERO }
		}
	})()
	return { extreme, scenario }
}

/** The issuers a scenario holds in a blackout (own loss sale or taxable sale elsewhere). */
export const blackedOutOf = (scenario: Scenario) =>
	Arr.filter(
		scenario.issuers,
		(issuer, at) => Arr.getUnsafe(scenario.blackout, at) || soldUnseen(scenario, issuer)
	)

/**
 * How far the decision's trades may move under a transformation that leaves the QP the same: the solver stops within
 * its tolerances of the optimal objective, and the objective is flat in some directions (an underweight issuer beside
 * another), where allocations that differ by about half a percent of the account reach the same objective within 1e-7.
 * Two percent of the account, or of the shares held, separates that from a decision that changed.
 */
export const ACCURACY = BigDecimal.make(2n, 2)

/** An issuer's trades in an outcome: shares sold, dollars bought, and whether its sale harvests the whole name. */
type Traded = Readonly<{
	sold: BigDecimal.BigDecimal
	bought: BigDecimal.BigDecimal
	harvest: boolean
}>

const NOTHING_TRADED: Traded = { sold: ZERO, bought: ZERO, harvest: false }

const tradeMap = (outcome: Solved): ReadonlyMap<Issuer, Traded> => {
	switch (outcome.kind) {
		case "halted":
			return new Map()
		case "traded": {
			const orders = outcome.orders
			return new Map(
				Arr.map(
					Arr.dedupe([
						...Arr.map(orders.sells, (sale) => sale.issuer),
						...Arr.map(orders.buys, (buy) => buy.issuer)
					]),
					(issuer): readonly [Issuer, Traded] => [
						issuer,
						{
							sold: BigDecimal.sumAll(
								Arr.map(
									Arr.filter(orders.sells, (sale) => sale.issuer === issuer),
									sharesOf
								)
							),
							bought: BigDecimal.sumAll(
								Arr.map(
									Arr.filter(orders.buys, (buy) => buy.issuer === issuer),
									(buy) => buy.dollars
								)
							),
							harvest: Arr.some(
								orders.sells,
								(sale) => sale.issuer === issuer && sale.reason === "harvest"
							)
						}
					]
				)
			)
		}
	}
}

const apartBy = (
	one: BigDecimal.BigDecimal,
	other: BigDecimal.BigDecimal,
	tolerance: BigDecimal.BigDecimal
) => one.pipe(BigDecimal.subtract(other), BigDecimal.abs, BigDecimal.isGreaterThan(tolerance))

/**
 * Where two outcomes trade an issuer apart by more than the solver's tolerance in shares or in dollars, and the issuers
 * set aside because one outcome harvests the whole name and the other does not: §4.4.3 harvests every losing lot once
 * any lot's sold fraction passes 1e-6, so a fraction the solver leaves at that edge flips the whole sale either way.
 */
export const apart = (
	left: Solved,
	right: Solved,
	shares: BigDecimal.BigDecimal,
	dollars: BigDecimal.BigDecimal
): Readonly<{ differences: ReadonlyArray<string>; flipped: ReadonlyArray<Issuer> }> => {
	const ours = tradeMap(left)
	const theirs = tradeMap(right)
	const issuers = Arr.dedupe([...ours.keys(), ...theirs.keys()])
	const of = (side: ReadonlyMap<Issuer, Traded>, issuer: Issuer) =>
		side.get(issuer) ?? NOTHING_TRADED
	const flipped = Arr.filter(
		issuers,
		(issuer) => of(ours, issuer).harvest !== of(theirs, issuer).harvest
	)
	return {
		flipped,
		differences: Arr.flatMap(issuers, (issuer) => {
			const one = of(ours, issuer)
			const other = of(theirs, issuer)
			return !Arr.contains(flipped, issuer) &&
				(apartBy(one.sold, other.sold, shares) || apartBy(one.bought, other.bought, dollars))
				? [
						`${issuer}: sells ${BigDecimal.format(one.sold)} vs ${BigDecimal.format(other.sold)}, buys ${BigDecimal.format(one.bought)} vs ${BigDecimal.format(other.bought)}`
					]
				: []
		})
	}
}
