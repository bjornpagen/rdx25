/**
 * The replay fills every order exactly (replay.ts, §11, §5): each at the close moved against it by κ and put on the
 * broker's price grid, to the nearest millionth of a dollar; a purchase buys the shares its dollars buy at that price,
 * rounded down to the broker's millionth, and costs those shares at that price; a sale's proceeds are its shares at
 * that price; and every purchase opens a lot of its own name. Oracles: the broker's grids, a fill price within half a
 * millionth of close·e^(±κ), and a purchase's shares the largest millionth its dollars pay for.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Solver } from "@rdx25/qp"
import { Array as Arr, Effect } from "effect"
import { replay } from "#replay.ts"
import { faultsOf, HAND, marketGen, POLICY } from "#test/replay.fixtures.ts"
import { solverNeed } from "#test/solver.fixtures.ts"

export const fillsAreExact = property.explore(marketGen, {
	needs: { solver: solverNeed },
	situations: ["a purchase", "a sale"],
	check: (resources, c) => (history) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const run = yield* replay(history, POLICY, HAND).pipe(Effect.provideService(Solver, solver))
			const buys = Arr.flatMap(run.fills, (fill) => (fill.side === "buy" ? [fill.bought] : []))
			if (buys.length > 0) {
				c.note("a purchase")
			}
			if (Arr.some(run.fills, (fill) => fill.side === "sell")) {
				c.note("a sale")
			}
			const prices = new Map(Arr.map(history.prices, (day) => [day.day, day] as const))
			const lots = Arr.map(buys, (bought) => bought.lot)
			assert.deepEqual(
				[
					...Arr.flatMap(run.fills, (fill) => faultsOf(prices, fill)),
					...(Arr.dedupe(lots).length === lots.length ? [] : ["two purchases open one lot"])
				],
				[],
				"every fill is exact on the broker's grids"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§11 fills at close·e^(±κ) on the broker's millionth grids, and §6.1's lots, one a purchase"
	},
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/replay.ts",
			original: '\t\t{ scale: PRICE_SCALE, mode: "half-even" }',
			replacement: '\t\t{ scale: PRICE_SCALE + 2, mode: "half-even" }',
			why: "A fill price is off the broker's grid, a price no statement can show."
		},
		{
			file: "packages/backtest/src/replay.ts",
			original:
				"\t\tconst shares = BigDecimal.floor(BigDecimal.divideUnsafe(order.dollars, at), SHARE_SCALE)",
			replacement:
				"\t\tconst shares = BigDecimal.ceil(BigDecimal.divideUnsafe(order.dollars, at), SHARE_SCALE)",
			why: "A purchase buys a millionth more than its dollars pay for, and spends cash it was not given."
		},
		{
			file: "packages/backtest/src/replay.ts",
			original: "\t\topened++",
			replacement: "\t\topened += 0",
			why: "Every purchase names the same lot, so a sale relieves a lot it did not mean to."
		},
		{
			file: "packages/backtest/src/replay.ts",
			original: "\t\t\tproceeds: BigDecimal.multiply(sharesOf(sale), at)",
			replacement:
				"\t\t\tproceeds: BigDecimal.multiply(sharesOf(sale), closeOf(price, sale.issuer))",
			why: "A sale is credited at the close, as if κ cost nothing on the way out."
		}
	]
})
