/**
 * The decision under transformations that must not change it (decide.ts with the real solver, §4.3–§4.4): the same
 * issuers listed in another order trade the same; and at every edge the tick may meet (an account of a dollar or a hundred million, a
 * thousand lots, every member blocked, every lot locked, nearly one asset, an empty account) the decision ends in
 * orders that keep §4.4's rules, or in a status the tick halts on, never in a throw. Oracles: the QP's invariance under
 * relabelling, and §4.4's rules.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { decide } from "@rdx25/core/decide"
import { MINIMUM_ORDER } from "@rdx25/core/execution"
import {
	accountOf,
	bookOf,
	DECISION,
	LAW,
	marketOf,
	lockedLots,
	scenarioGen
} from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Effect } from "effect"
import { ACCURACY, apart, blackedOutOf, extremeGen, reversed } from "#test/metamorphic.fixtures.ts"
import { decideWith, solverNeed, spentBy, withinBudget } from "#test/solver.fixtures.ts"

export const orderOfIssuersIrrelevant = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["a sale", "a purchase"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const forward = (yield* decideWith(solver, DECISION, scenario)).outcome
			const backward = (yield* decideWith(solver, DECISION, reversed(scenario))).outcome
			if (forward.kind === "traded" && forward.orders.sells.length > 0) {
				c.note("a sale")
			}
			if (forward.kind === "traded" && forward.orders.buys.length > 0) {
				c.note("a purchase")
			}
			const shares = BigDecimal.multiply(
				ACCURACY,
				BigDecimal.sumAll([
					BigDecimal.fromBigInt(1n),
					...Arr.map(scenario.lots, (lot) => lot.shares)
				])
			)
			const compared = apart(
				forward,
				backward,
				shares,
				BigDecimal.multiply(ACCURACY, accountOf(scenario))
			)
			assert.deepEqual(
				compared.differences,
				[],
				"listing the issuers in another order trades the same"
			)
		}),
	oracle: { kind: "specification", name: "§4.3 names no order of issuers" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\t\tfor (let k = i; k < n; k++) {",
			replacement: "\t\tfor (let k = i + 1; k < n; k++) {",
			why: "The tracking gap drops each issuer's own term of the factor, so the gap depends on which issuer comes first."
		}
	]
})

export const extremesEndCleanly = property.explore(extremeGen, {
	needs: { solver: solverNeed },
	situations: [
		"a one-dollar account",
		"a hundred-million-dollar account",
		"a thousand lots",
		"every member blocked",
		"every lot locked",
		"nearly one asset",
		"an empty account"
	],
	check:
		(resources, c) =>
		({ extreme, scenario }) =>
			Effect.gen(function* () {
				c.note(extreme)
				const solver = yield* resources.solver
				const account = accountOf(scenario)
				if (BigDecimal.isZero(account)) {
					const step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
					assert.equal(step.kind, "decided", "an empty account is decided without a solve")
					return
				}
				const { outcome, primal } = yield* decideWith(solver, DECISION, scenario)
				if (outcome.kind === "halted") {
					return
				}
				const orders = outcome.orders
				const blacked = blackedOutOf(scenario)
				const spent = spentBy(orders)
				assert.deepEqual(
					[
						...Arr.flatMap(orders.buys, (buy) =>
							BigDecimal.isLessThan(buy.dollars, MINIMUM_ORDER)
								? [`${buy.issuer} buys under the broker's minimum`]
								: []
						),
						...Arr.flatMap(orders.buys, (buy) =>
							Arr.contains(blacked, buy.issuer) ? [`${buy.issuer} bought in its blackout`] : []
						),
						...Arr.flatMap(orders.sells, (sale) =>
							Arr.some(sale.lots, (relief) =>
								Arr.contains(lockedLots(scenario, sale.issuer), relief.lot)
							)
								? [`${sale.issuer} sold a locked lot`]
								: []
						),
						...(withinBudget(scenario, primal, account, spent)
							? []
							: [`spent ${BigDecimal.format(spent)} past limited-margin budget`])
					],
					[],
					"the orders keep §4.4's rules"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§4.4's rules at every edge, and an explicit status otherwise"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\tif (!BigDecimal.isPositive(account)) {",
			replacement: "\tif (BigDecimal.isNegative(account)) {",
			why: "An empty account reaches the solver with every term divided by a zero account value."
		}
	]
})
