import { type Gen, int } from "@bjornpagen/testing/gen"
import type { Need } from "@bjornpagen/testing/property"
import { decide, purchasable } from "@rdx25/core/decide"
import { type Buy, EMPTY_YEAR, type Orders, sharesOf } from "@rdx25/core/model"
import type { Decision } from "@rdx25/core/policy"
import { sellLots } from "@rdx25/core/tax"
import {
	bookOf,
	DECISION,
	LAW,
	marketOf,
	priceIn,
	type Scenario,
	scenarioGen,
	soldUnseen,
	TODAY
} from "@rdx25/core/test/scenarios"
import { Solver, SolverLive } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Context, Effect, Layer, Number as Num, Option } from "effect"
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
 * A scenario decided under `decision` with the real solver, through the replay's own loop: what it came to, whether the
 * side lock re-solved it, and the last solved primal vector (empty if no solve succeeded).
 */
export const decideWith = Effect.fn("rdx25.backtest.test.decide")(function* (
	solver: Context.Service.Shape<typeof Solver>,
	decision: Decision,
	scenario: Scenario
) {
	let solves = 0
	let primal: ReadonlyArray<number> = []
	const outcome = yield* solveThrough(
		decide(decision, LAW, bookOf(scenario), marketOf(scenario))
	).pipe(
		Effect.provideService(Solver, {
			solve: (problem) => {
				solves++
				return solver.solve(problem).pipe(
					Effect.tap((solution) =>
						Effect.sync(() => {
							primal = solution.x
						})
					)
				)
			}
		})
	)
	return { outcome, resolved: solves > 1, primal }
})

/** The dollars a decision's purchases spend. */
export const spentBy = (orders: Orders): BigDecimal.BigDecimal =>
	BigDecimal.sumAll(Arr.map(orders.buys, (purchase) => purchase.dollars))

/** The expected sale proceeds the QP's last primal vector generates, discounted by κ. */
export const qpProceeds = (
	scenario: Scenario,
	primal: ReadonlyArray<number>
): BigDecimal.BigDecimal => {
	const members = Arr.filter(scenario.issuers, (_, at) =>
		Option.isSome(Arr.getUnsafe(scenario.caps, at))
	)
	const held = Arr.filter(scenario.issuers, (_, at) =>
		Arr.some(scenario.lots, (lot) => lot.at === at)
	)
	const issuers = Arr.dedupe([...members, ...held])
	const lotValues = Arr.flatMap(issuers, (issuer) => {
		const at = Option.getOrThrow(
			Arr.findFirstIndex(scenario.issuers, (candidate) => candidate === issuer)
		)
		const price = Arr.getUnsafe(scenario.prices, at)
		return Arr.flatMap(scenario.lots, (lot) =>
			lot.at === at ? [BigDecimal.multiply(lot.shares, price)] : []
		)
	})
	const n = issuers.length
	const factor = BigDecimal.fromNumberUnsafe(Math.exp(-DECISION.kappa))
	return BigDecimal.sumAll(
		Arr.map(lotValues, (value, j) => {
			const fraction = Num.clamp(Arr.get(primal, n + j).pipe(Option.getOrElse(() => 0)), {
				minimum: 0,
				maximum: 1
			})
			return value.pipe(
				BigDecimal.multiply(BigDecimal.fromNumberUnsafe(fraction)),
				BigDecimal.multiply(factor)
			)
		})
	)
}

/**
 * Whether purchases of `spent` dollars stay within the scenario's limited-margin budget (starting cash plus discounted
 * QP sale proceeds), less the solver's own slack.
 */
export const withinBudget = (
	scenario: Scenario,
	primal: ReadonlyArray<number>,
	account: BigDecimal.BigDecimal,
	spent: BigDecimal.BigDecimal
): boolean =>
	BigDecimal.isLessThanOrEqualTo(
		spent,
		BigDecimal.sumAll([
			scenario.cash,
			qpProceeds(scenario, primal),
			BigDecimal.multiply(FEASIBILITY, account)
		])
	)

/** The scenario's issuers in a buy blackout (own loss sale or taxable sale elsewhere) that are members. */
export const blackedOutMembers = (scenario: Scenario) =>
	Arr.filter(
		scenario.issuers,
		(issuer, at) =>
			(Arr.getUnsafe(scenario.blackout, at) || soldUnseen(scenario, issuer)) &&
			Option.isSome(Arr.getUnsafe(scenario.caps, at))
	)

/** The scenario's issuers in a buy blackout (own loss sale or taxable sale elsewhere). */
export const blackedOut = (scenario: Scenario) =>
	Arr.filter(
		scenario.issuers,
		(issuer, at) => Arr.getUnsafe(scenario.blackout, at) || soldUnseen(scenario, issuer)
	)

/**
 * A scenario aimed at a Solve-2 harvest beside a purchase: a correlated member and a held losing non-member, both
 * unlocked, with cash to deploy so Solve 1 blocks the member's buy and Solve 2 both buys and harvests the non-member.
 */
export const harvestBesideBuyGen: Gen<Scenario> = (source) => {
	const base = source.draw(scenarioGen)
	const whole = (n: number) => BigDecimal.fromBigInt(BigInt(n))
	return {
		...base,
		prices: Arr.map(base.issuers, (_, at) => whole(at === 0 ? 75 : at === 1 ? 115 : 130)),
		caps: Arr.map(base.issuers, (_, at) =>
			at === 0 ? Option.some(50e10) : at === 2 ? Option.some(50e10) : Option.none()
		),
		blackout: Arr.map(base.issuers, (_, at) => at > 2),
		flip: Arr.map(base.issuers, () => false),
		unseen: Arr.map(base.issuers, () => Option.none()),
		unseenSales: Arr.map(base.issuers, () => Option.none()),
		vols: Arr.map(base.issuers, (_, at) => (at === 1 ? 0.015 : 0.035)),
		correlation: 0.8,
		cash: whole(source.draw(int(2, 5)) * 1000),
		lots: [
			{ at: 0, shares: whole(source.draw(int(120, 160))), basis: whole(140), age: 40 },
			{ at: 1, shares: whole(source.draw(int(10, 30))), basis: whole(145), age: 40 },
			...(base.issuers.length > 2
				? [{ at: 2, shares: whole(source.draw(int(80, 120))), basis: whole(80), age: 500 }]
				: [])
		],
		year: { ...EMPTY_YEAR, realized: { short: whole(100_000), long: whole(0) } }
	}
}

/** The purchases a decision places once its sales have filled at the day's discounted prices, as the tick places them. */
export const placedPurchases = (scenario: Scenario, orders: Orders): ReadonlyArray<Buy> => {
	const factor = BigDecimal.fromNumberUnsafe(Math.exp(-DECISION.kappa))
	let book = bookOf(scenario)
	for (const sale of orders.sells) {
		book = sellLots(book, LAW, {
			kind: "sold",
			day: TODAY,
			issuer: sale.issuer,
			lots: sale.lots,
			proceeds: sharesOf(sale).pipe(
				BigDecimal.multiply(priceIn(scenario, sale.issuer)),
				BigDecimal.multiply(factor)
			)
		}).book
	}
	return purchasable(orders.buys, book.cash, book, TODAY, marketOf(scenario).sales)
}
