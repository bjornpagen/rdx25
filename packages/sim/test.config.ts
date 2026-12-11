import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * Measured CPU budget for @rdx25/sim's property suite: 2x observed uncached CPU across all three properties.
 *
 * @limitKind measured
 * @owner @rdx25/sim test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/sim
 * @evidence toolchain-test run output across all three simulation properties (brokerNeverWronged, ledgerFollowsBroker,
 *   membershipCarried) after the limited-margin and cross-account wash-shield upgrade
 * @observed 2026-12-10
 * @environment macOS Apple Silicon host running Node 26 with 3 worker processes and Clarabel WASM
 * @workload 1,067 simulated multi-day trading stretches (363 brokerNeverWronged, 387 ledgerFollowsBroker, 317
 *   membershipCarried) through bot/day.ts against the full simulated Robinhood MCP broker
 * @result 595.6 s CPU beyond worker starts and readying (198.1 s brokerNeverWronged, 218.4 s ledgerFollowsBroker,
 *   188.4 s membershipCarried)
 * @decision set to 1,200,000 ms (~2x observed 595.6 s) to catch runaway simulation regressions without flaking on
 *   normal uncached runs
 * @revalidate re-measure after adding new simulation properties or changing broker simulation cost
 */
const simRunBudget = 1_200_000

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
