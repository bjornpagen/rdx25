/**
 * The decision with the real solver (decide.ts and the qp addon, §4.3–§4.4): purchases stay within limited-margin buying
 * power plus expected sale proceeds, no issuer in a 31-day blackout (own loss sale or taxable sale elsewhere) is
 * bought, and no issuer is both bought and sold out of a losing lot the same day once the purchases are placed after
 * the sales: the decision alone may pair them when the solver sells a sliver of a losing lot below the side lock's
 * noise and the whole-name harvest sells the rest.
 * Oracles: the limited-margin budget constraint and IRS §1091 as §4.1, §4.3, §4.4.1, and §6.3 state them.
 */
import { assert } from "@bjornpagen/testing/assert"
import { steeredAt } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { accountOf, DECISION, scenarioGen } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Effect } from "effect"
import {
	blackedOut,
	blackedOutMembers,
	decideWith,
	harvestBesideBuyGen,
	placedPurchases,
	qpProceeds,
	solverNeed,
	spentBy,
	withinBudget
} from "#test/solver.fixtures.ts"

export const budgetHolds = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["budget spent", "budget left over", "no cash", "proceeds reinvested"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const { outcome, primal } = yield* decideWith(solver, DECISION, scenario)
			const orders = yield* outcome.kind === "traded"
				? Effect.succeed(outcome.orders)
				: Effect.fail(`the solver halted with ${outcome.status}`)
			const spent = spentBy(orders)
			const proceeds = qpProceeds(scenario, primal)
			const budget = BigDecimal.sum(scenario.cash, proceeds)
			if (BigDecimal.isGreaterThan(spent, scenario.cash)) {
				c.note("proceeds reinvested")
			}
			c.note(
				BigDecimal.isZero(scenario.cash)
					? "no cash"
					: BigDecimal.isGreaterThan(spent, BigDecimal.multiply(budget, BigDecimal.make(99n, 2)))
						? "budget spent"
						: "budget left over"
			)
			assert.ok(
				withinBudget(scenario, primal, accountOf(scenario), spent),
				`purchases of $${BigDecimal.format(spent)} stay within $${BigDecimal.format(budget)} of limited-margin budget`
			)
		}),
	oracle: { kind: "specification", name: "§4.3: Σb ≤ buying power + e⁻ᵏ Σ xⱼ vⱼ" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\tb.push(frame.spendable)",
			replacement: "\tb.push(frame.spendable + 1)",
			why: "Purchases may spend cash the account does not have."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\t\ttriplets.push([row, xAt(j), -proceedsFactor * seen.valueShare])",
			replacement: "\t\ttriplets.push([row, xAt(j), -2 * proceedsFactor * seen.valueShare])",
			why: "Purchases spend twice the sale proceeds, leveraging past limited margin."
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
				"no issuer sold at a loss in the last 31 days or sold in another taxable account is bought"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§4.1 and §6.3: b = 0 for 31 days after a loss sale or a sale in another taxable account (IRS §1091)"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				'\t\tblocked(book, issuer, today) || soldLately(market.sales, issuer, today)\n\t\t\t? { kind: "blocked", reason: "blackout" }\n\t\t\t: OPEN',
			replacement:
				'\t\tsoldLately(market.sales, issuer, today)\n\t\t\t? { kind: "blocked", reason: "blackout" }\n\t\t\t: OPEN',
			why: "A member in its own loss-sale blackout is bought, washing the loss that put it there."
		},
		{
			file: "packages/core/src/decide.ts",
			original:
				'\t\tblocked(book, issuer, today) || soldLately(market.sales, issuer, today)\n\t\t\t? { kind: "blocked", reason: "blackout" }\n\t\t\t: OPEN',
			replacement:
				'\t\tblocked(book, issuer, today)\n\t\t\t? { kind: "blocked", reason: "blackout" }\n\t\t\t: OPEN',
			why: "A member sold recently in another taxable account is bought, washing a loss there."
		}
	]
})

export const noBuyBesideLossSale = property.explore(
	steeredAt(scenarioGen, { "a sliver harvested beside a purchase": harvestBesideBuyGen }),
	{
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
					"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||\n\t\t\tblocked(book, purchase.issuer, today) ||\n\t\t\tsoldLately(sales, purchase.issuer, today)",
				replacement:
					"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||\n\t\t\tsoldLately(sales, purchase.issuer, today)",
				why: "A purchase goes out beside the day's harvest of the same issuer and washes it."
			}
		]
	}
)
