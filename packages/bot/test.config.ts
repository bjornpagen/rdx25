import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/bot's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/bot test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/bot
 * @guards unbounded regression in bot test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const botRunBudget = 120_000

/**
 * Provisional module-load budget for @rdx25/bot's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/bot test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/bot test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const botImportBudget = 2_000

/** The bot's runner: the §8 gates' properties and the runs writer's, which need no service. */
export default defineRunner({
	budget: { run: botRunBudget, modules: botImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
