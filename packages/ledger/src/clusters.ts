import { localCluster } from "@bjornpagen/testing/pg"
import { Array as Arr, String as Str } from "effect"
import * as T from "#logins.schema.g.js"

/**
 * What rdx25's local clusters share, which the testing library makes, starts and checks (`@bjornpagen/testing/pg`):
 * the PostgreSQL 19 whose `pg_config` is on PATH, owned by `rdx25_owner`, preloading `pg_plan_advice` for grizzle
 * sessions, and granting the two parameters grizzle's installation sets. Tests use local sockets and isolated login roles.
 */
const shared = {
	owner: "rdx25_owner",
	template: "rdx25_template",
	extensions: [],
	preload: ["pg_plan_advice"],
	ownerParameters: ["deadlock_timeout", "session_replication_role"]
} as const

/**
 * Who holds a session on the development cluster at most at once, one each: the bot's tick or digest (one process at a
 * time, its reads and its writes in order on one session), a migration, a doctor and an operator's psql. The cluster is sized
 * by their count.
 */
const developmentUsers = ["the bot", "a migration", "a doctor", "an operator's psql"] as const

/**
 * The development cluster, starting at localhost:5434, holding the development ledger: kept, so the testing library
 * never resets or destroys it, and sized by its known users' sessions.
 */
export const developmentCluster = localCluster({
	...shared,
	unit: "rdx25-dev",
	network: { kind: "tls", from: 5434 },
	durability: "kept",
	sizing: { kind: "sessions", sessions: developmentUsers.length, locks: { kind: "default" } }
})

/**
 * Proportional memory per busy test backend, sizing test cluster connection capacity.
 *
 * @limitKind provisional
 * @owner the ledger's test cluster (src/clusters.ts)
 * @unit bytes
 * @scope one client backend of the rdx25 ledger test suite
 * @guards the test cluster's max_connections relative to machine memory
 * @measure sample /proc/<pid>/smaps_rollup Pss during `pnpm test`
 * @origin grizzle's measured 102,005,760-byte DDL backend peak (pg.config.ts)
 * @recorded 2026-12-10
 */
const busyBackendBytes = 102_005_760

/**
 * The test cluster family whose template the ledger's properties clone a database from for each case:
 * one isolated cluster per worker so the native login names cannot collide.
 */
export const testCluster = localCluster({
	...shared,
	/** Separate each set of login contracts because PostgreSQL roles are shared across databases. */
	template: `test_${Arr.join(Arr.map([T.owner.contractId, T.bot.contractId, T.refresh.contractId], Str.slice(0, 12)), "_")}`,
	unit: "rdx25-test",
	network: { kind: "socket" },
	durability: "throwaway",
	sizing: {
		kind: "workers",
		family: { kind: "spread", workersPerMember: 1 },
		connections: { kind: "capacity", backendBytes: busyBackendBytes },
		replication: { kind: "default" },
		sharedBuffers: { kind: "default" },
		locks: { kind: "default" },
		predicateLocks: { kind: "perBackend" }
	}
})
