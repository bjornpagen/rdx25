import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Provisional CPU budget for @rdx25/emails's property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/emails test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/emails
 * @guards unbounded regression in email render test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const emailsRunBudget = 120_000

/**
 * Provisional module-load budget for @rdx25/emails's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/emails test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/emails test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const emailsImportBudget = 2_000

/**
 * The emails' runner: their properties, which need no service. They render through the built templates (`pnpm build`
 * runs before `test` and `load`), since Node runs no `.tsx`.
 */
export default defineRunner({
	budget: { run: emailsRunBudget, modules: emailsImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: Layer.empty,
	mutation: noMutation
})
