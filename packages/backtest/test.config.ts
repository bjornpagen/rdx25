import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/backtest's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/backtest test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/backtest
 * @guards unbounded regression in backtest execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const backtestRunBudget = 300_000

/**
 * Provisional module-load budget for @rdx25/backtest's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/backtest test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/backtest test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const backtestImportBudget = 2_000

/** backtest's runner: the decision's properties against the real solver, which each worker loads as a need. */
export default defineRunner({
	budget: { run: backtestRunBudget, modules: backtestImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
