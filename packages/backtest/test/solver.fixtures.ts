import type { Need } from "@bjornpagen/testing/property"
import { decide, purchasable } from "@rdx25/core/decide"
import { type Buy, type Orders, sharesOf } from "@rdx25/core/model"
import type { Decision } from "@rdx25/core/policy"
import { sellLots } from "@rdx25/core/tax"
import { bookOf, LAW, marketOf, priceIn, type Scenario, TODAY } from "@rdx25/core/test/scenarios"
import { Solver, SolverLive } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Context, Effect, Layer, Option } from "effect"
import { solveThrough } from "#replay.ts"

/**
 * How far the solver's answer may miss a constraint, as a share of the account, the problem's unit: Clarabel stops
 * within 1e-8 of feasibility scaled by the problem's norms, which a thousand lots raise to a few hundred.
 */
const FEASIBILITY = BigDecimal.make(1n, 6)

/**
 * Provisional CPU budget for loading the Clarabel WASM solver once per worker.
 *
 * @limitKind provisional
 * @owner @rdx25/backtest test fixtures (solver.fixtures.ts)
 * @unit milliseconds of CPU
 * @scope one worker's initial WASM module load
 * @guards runaway solver startup time
 * @measure tighten to 2x observed need open CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const solverNeedBudget = 30_000

/** The solver, loaded once a worker: a property that solves takes it as a need. */
export const solverNeed: Need<Context.Service.Shape<typeof Solver>> = {
	key: "rdx25-solver",
	budget: solverNeedBudget,
	runNeeds: [],
	open: Layer.build(SolverLive).pipe(
		Effect.map((context) => context.pipe(Context.get(Solver), Effect.succeed))
	)
}

/**
 * A scenario decided under `decision` with the real solver, through the replay's own loop: what it came to, and whether
 * the side lock re-solved it.
 */
export const decideWith = Effect.fn("rdx25.backtest.test.decide")(function* (
	solver: Context.Service.Shape<typeof Solver>,
	decision: Decision,
	scenario: Scenario
) {
	let solves = 0
	const outcome = yield* solveThrough(
		decide(decision, LAW, bookOf(scenario), marketOf(scenario))
	).pipe(
		Effect.provideService(Solver, {
			solve: (problem) => {
				solves++
				return solver.solve(problem)
			}
		})
	)
	return { outcome, resolved: solves > 1 }
})

/** The dollars a decision's purchases spend. */
export const spentBy = (orders: Orders): BigDecimal.BigDecimal =>
	BigDecimal.sumAll(Arr.map(orders.buys, (purchase) => purchase.dollars))

/** Whether purchases of `spent` dollars stay within the scenario's settled cash, less the solver's own slack. */
export const withinCash = (
	scenario: Scenario,
	account: BigDecimal.BigDecimal,
	spent: BigDecimal.BigDecimal
): boolean =>
	BigDecimal.isLessThanOrEqualTo(
		spent,
		BigDecimal.sum(scenario.cash, BigDecimal.multiply(FEASIBILITY, account))
	)

/** The scenario's issuers in a buy blackout that are members, which the optimizer would otherwise want to buy. */
export const blackedOutMembers = (scenario: Scenario) =>
	Arr.filter(
		scenario.issuers,
		(_, at) =>
			Arr.getUnsafe(scenario.blackout, at) && Option.isSome(Arr.getUnsafe(scenario.caps, at))
	)

/** The scenario's issuers in a buy blackout. */
export const blackedOut = (scenario: Scenario) =>
	Arr.filter(scenario.issuers, (_, at) => Arr.getUnsafe(scenario.blackout, at))

/** The purchases a decision places once its sales have filled at the day's prices, as the tick places them. */
export const placedPurchases = (scenario: Scenario, orders: Orders): ReadonlyArray<Buy> => {
	let book = bookOf(scenario)
	for (const sale of orders.sells) {
		book = sellLots(book, LAW, {
			kind: "sold",
			day: TODAY,
			issuer: sale.issuer,
			lots: sale.lots,
			proceeds: BigDecimal.multiply(sharesOf(sale), priceIn(scenario, sale.issuer))
		}).book
	}
	return purchasable(orders.buys, scenario.cash, book, TODAY)
}
