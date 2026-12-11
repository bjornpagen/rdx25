import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/sim's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/sim test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/sim
 * @guards unbounded regression in simulation test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const simRunBudget = 300_000

/**
 * Provisional module-load budget for @rdx25/sim's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/sim test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/sim test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const simImportBudget = 2_000

/** The simulation's runner: the bot's real day against the simulated broker, over the market history each worker loads. */
export default defineRunner({
	budget: { run: simRunBudget, modules: simImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
