import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/core's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/core test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/core
 * @guards unbounded regression in core test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const coreRunBudget = 120_000

/**
 * Provisional module-load budget for @rdx25/core's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/core test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/core test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const coreImportBudget = 1_500

/** core's runner: its properties, which need no service and no database. */
export default defineRunner({
	budget: { run: coreRunBudget, modules: coreImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
