import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/adapters's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/adapters test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/adapters
 * @guards unbounded regression in adapter test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const adaptersRunBudget = 120_000

/**
 * Provisional module-load budget for @rdx25/adapters's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/adapters test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/adapters test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const adaptersImportBudget = 2_000

/** adapters' runner: its properties, against in-process servers and recorded transcripts; no network. */
export default defineRunner({
	budget: { run: adaptersRunBudget, modules: adaptersImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
