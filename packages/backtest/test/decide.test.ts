/**
 * The decision with the real solver (decide.ts and the qp addon, §4.3–§4.4): purchases stay within settled cash, no
 * issuer in a 31-day blackout is bought, and no issuer is both bought and sold out of a losing lot the same day once
 * the purchases are placed after the sales: the decision alone may pair them when the solver sells a sliver of a
 * losing lot below the side lock's noise and the whole-name harvest sells the rest.
 * Oracles: the budget constraint and IRS §1091 as §4.1 and §4.4.1 state them.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { accountOf, DECISION, scenarioGen } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Effect } from "effect"
import {
	blackedOut,
	blackedOutMembers,
	decideWith,
	placedPurchases,
	solverNeed,
	spentBy,
	withinCash
} from "#test/solver.fixtures.ts"

export const budgetHolds = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["cash spent", "cash left over", "no cash"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const { outcome } = yield* decideWith(solver, DECISION, scenario)
			const orders = yield* outcome.kind === "traded"
				? Effect.succeed(outcome.orders)
				: Effect.fail(`the solver halted with ${outcome.status}`)
			const spent = spentBy(orders)
			c.note(
				BigDecimal.isZero(scenario.cash)
					? "no cash"
					: BigDecimal.isGreaterThan(
								spent,
								BigDecimal.multiply(scenario.cash, BigDecimal.make(99n, 2))
						  )
						? "cash spent"
						: "cash left over"
			)
			assert.ok(
				withinCash(scenario, accountOf(scenario), spent),
				`purchases of $${BigDecimal.format(spent)} stay within $${BigDecimal.format(scenario.cash)} of settled cash`
			)
		}),
	oracle: { kind: "specification", name: "§4.3: Σb ≤ settled cash" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\tb.push(frame.spendable)",
			replacement: "\tb.push(frame.spendable + 1)",
			why: "Purchases may spend cash the account does not have."
		}
	]
})

export const blackoutIsNeverBought = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["a member in a blackout", "a purchase"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const { outcome } = yield* decideWith(solver, DECISION, scenario)
			const buys = outcome.kind === "traded" ? outcome.orders.buys : []
			if (buys.length > 0) {
				c.note("a purchase")
			}
			if (blackedOutMembers(scenario).length > 0) {
				c.note("a member in a blackout")
			}
			const blacked = blackedOut(scenario)
			assert.deepEqual(
				Arr.filter(buys, (purchase) => Arr.contains(blacked, purchase.issuer)),
				[],
				"no issuer sold at a loss in the last 31 days is bought"
			)
		}),
	oracle: { kind: "specification", name: "§4.1: b = 0 for 31 days after a loss sale (IRS §1091)" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: '\t\tblocked(book, issuer, today) ? { kind: "blocked", reason: "blackout" } : OPEN',
			replacement: "\t\tOPEN",
			why: "A member in its blackout is bought, washing the loss that put it there."
		}
	]
})

export const noBuyBesideLossSale = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["a harvest", "a side lock re-solved", "a sliver harvested beside a purchase"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const decided = yield* decideWith(solver, DECISION, scenario)
			if (decided.resolved) {
				c.note("a side lock re-solved")
			}
			const orders =
				decided.outcome.kind === "traded" ? decided.outcome.orders : { sells: [], buys: [] }
			const harvested = Arr.map(
				Arr.filter(orders.sells, (sale) => sale.reason === "harvest"),
				(sale) => sale.issuer
			)
			if (harvested.length > 0) {
				c.note("a harvest")
			}
			if (Arr.some(orders.buys, (purchase) => Arr.contains(harvested, purchase.issuer))) {
				c.note("a sliver harvested beside a purchase")
			}
			assert.deepEqual(
				Arr.filter(placedPurchases(scenario, orders), (purchase) =>
					Arr.contains(harvested, purchase.issuer)
				),
				[],
				"no issuer harvested today is also bought today"
			)
		}),
	oracle: { kind: "specification", name: "§4.4.1: a purchase beside a loss sale would wash it" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) || blocked(book, purchase.issuer, today)",
			replacement: "\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER)",
			why: "A purchase goes out beside the day's harvest of the same issuer and washes it."
		}
	]
})
