/**
 * The solver's answers are optimal (qp over decide.ts's assembly, §4.3): every traded solve meets the KKT conditions of
 * its problem within the solver's tolerances, and on tiny problems no feasible point the brute force tries beats the
 * decision's under §4.3's objective computed from the spec's formula, and the solver's own point is in §4.3's feasible
 * set. Oracles: the KKT conditions of a convex QP, and
 * the objective written from §4.3 rather than read from the assembly.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { decide } from "@rdx25/core/decide"
import { kktResidual } from "@rdx25/core/kkt"
import { bookOf, DECISION, LAW, marketOf, scenarioGen } from "@rdx25/core/test/scenarios"
import { Array as Arr, BigDecimal, Effect } from "effect"
import { neighboursOf, pointOf, referenceOf, tinyGen } from "#test/optimality.fixtures.ts"
import { solverNeed } from "#test/solver.fixtures.ts"

export const solvesMeetKkt = property.explore(scenarioGen, {
	needs: { solver: solverNeed },
	situations: ["solved", "a problem with lots"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
			if (step.kind === "decided") {
				return
			}
			const answer = yield* solver.solve(step.problem)
			if (answer.status !== "solved") {
				return
			}
			c.note("solved")
			if (step.problem.q.length > 2 * scenario.issuers.length) {
				c.note("a problem with lots")
			}
			const scale = Arr.reduce(step.problem.b, 1, (worst, value) =>
				Math.max(worst, Math.abs(value))
			)
			const residual = kktResidual(step.problem, answer.x, answer.z, answer.s)
			assert.ok(
				residual.primal <= 1e-6 * scale,
				`primal residual ${String(residual.primal)} within the solver's tolerance`
			)
			assert.ok(
				residual.dual <=
					1e-6 * Arr.reduce(answer.z, 1, (worst, value) => Math.max(worst, Math.abs(value))),
				`dual residual ${String(residual.dual)} within the solver's tolerance`
			)
			assert.ok(
				residual.gap <= 1e-6 * scale,
				`complementarity ${String(residual.gap)} within the solver's tolerance`
			)
			assert.ok(residual.cone <= 1e-9, `cone violation ${String(residual.cone)} is none`)
		}),
	oracle: {
		kind: "specification",
		name: "the KKT conditions of a convex QP in Clarabel's standard form"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/kkt.ts",
			original: "\t\t\ty[row] = Arr.getUnsafe(y, row) + value * Arr.getUnsafe(x, column)",
			replacement: "\t\t\ty[row] = Arr.getUnsafe(y, row)",
			why: "The product Ax reads as zero, so every solution looks infeasible: the residual is the right-hand side."
		}
	]
})

export const tinyDecisionIsOptimal = property.explore(tinyGen, {
	needs: { solver: solverNeed },
	situations: ["a problem with lots", "cash to spend", "lots of both characters in one issuer"],
	check: (resources, c) => (scenario) =>
		Effect.gen(function* () {
			const solver = yield* resources.solver
			const step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
			if (step.kind === "decided") {
				return
			}
			const answer = yield* solver.solve(step.problem)
			if (answer.status !== "solved") {
				return
			}
			const reference = referenceOf(scenario)
			if (reference.lots > 0) {
				c.note("a problem with lots")
			}
			if (BigDecimal.isPositive(scenario.cash)) {
				c.note("cash to spend")
			}
			if (
				Arr.some(scenario.lots, (one) =>
					Arr.some(
						scenario.lots,
						(other) =>
							one.at === other.at && one.age <= LAW.longTermAfter && other.age > LAW.longTermAfter
					)
				)
			) {
				c.note("lots of both characters in one issuer")
			}
			const raw = pointOf(answer.x, reference)
			const decided = reference.feasible(raw)
			assert.deepEqual(
				[
					...Arr.filter(
						Arr.zip(raw.buys, decided.buys),
						([solved, kept]) =>
							Math.abs(solved - kept) > 1e-6 * BigDecimal.toNumberUnsafe(scenario.cash)
					),
					...Arr.filter(
						Arr.zip(raw.sold, decided.sold),
						([solved, kept]) => Math.abs(solved - kept) > 1e-6
					)
				],
				[],
				"the solver's point is already in §4.3's feasible set"
			)
			const best = reference.objective(decided)
			const beaten = Arr.filter(
				neighboursOf(reference, decided, reference.account),
				(point) => reference.objective(point) < best - (1e-6 + 1e-6 * Math.abs(best))
			)
			assert.deepEqual(
				Arr.map(Arr.take(beaten, 1), (point) => reference.objective(point)),
				[],
				`no feasible point beats the decision's objective ${String(best)}`
			)
		}),
	oracle: { kind: "specification", name: "§4.3's objective, written from the spec's formula" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\tArray.from({ length: n }, (_, i) => [tAt(i), tAt(i), 2 * decision.gamma] as const)",
			replacement:
				"\t\tArray.from({ length: n }, (_, i) => [tAt(i), tAt(i), decision.gamma] as const)",
			why: "The tracking term counts half in the assembly, so the solver trades tracking for tax and κ at the wrong rate."
		},
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\t\t\ttax: prices[characterOf(law, age)][directionOf(gain)] * shareOfAccount(gain, account)",
			replacement: "\t\t\t\ttax: prices.short[directionOf(gain)] * shareOfAccount(gain, account)",
			why: "Every lot is priced as short-term, so a long-term winner is kept while a short-term one with less gain to the dollar is sold."
		}
	]
})
