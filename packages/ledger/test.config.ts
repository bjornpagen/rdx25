import { pgOwnerSession, pgSuperuserSession } from "@bjornpagen/testing/pg-session"
import { DatabasePrefix, PgCluster } from "@bjornpagen/testing/resources"
import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { testCluster } from "#test/installation.ts"

declare module "@bjornpagen/testing/property" {
	interface RunnerServices {
		readonly pgCluster: PgCluster
	}
}

/**
 * Provisional CPU budget for @rdx25/ledger's PostgreSQL property suite.
 *
 * @limitKind provisional
 * @owner @rdx25/ledger test runner (test.config.ts)
 * @unit milliseconds of CPU
 * @scope one full uncached run of @rdx25/ledger
 * @guards unbounded regression in ledger test execution time
 * @measure tighten to 2x observed uncached CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const ledgerRunBudget = 600_000

/**
 * Provisional module-load budget for @rdx25/ledger's test modules.
 *
 * @limitKind provisional
 * @owner @rdx25/ledger test runner (test.config.ts)
 * @unit modules
 * @scope modules loaded by importing one @rdx25/ledger test module
 * @guards accidental heavy import graph growth
 * @measure tighten to 2x observed modules from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const ledgerImportBudget = 2_000

/**
 * The ledger's runner: its properties, each worker over a ledger of its own on the test cluster, migrated under the
 * worker's role prefix and cloned for every case (test/ledger.fixtures.ts).
 */
export default defineRunner({
	budget: { run: ledgerRunBudget, modules: ledgerImportBudget },
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	environment: [],
	layer: PgCluster.layer({
		prefix: DatabasePrefix("rdx25_test"),
		cluster: testCluster,
		connect: pgOwnerSession("rdx25-ledger"),
		superuser: pgSuperuserSession("rdx25-ledger")
	}),
	mutation: noMutation
})
