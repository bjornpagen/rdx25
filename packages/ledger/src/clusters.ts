import { localCluster } from "@bjornpagen/testing/pg"

/**
 * What rdx25's local clusters share, which the testing library makes, starts and checks (`@bjornpagen/testing/pg`):
 * the PostgreSQL 19 whose `pg_config` is on PATH, owned by rdx25_owner, its template carrying no extension, its owner
 * granted the two parameters grizzle's installation sets. Its state is the testing library's
 * (`$HOME/.local/var/toolchain-pg/<port>/`), never a checkout's. Every client of rdx25's signs in over verify-full TLS
 * with SCRAM, as grizzle requires: the migrations and the doctor as the owner, the bot as its login.
 */
const shared = {
	bin: { kind: "pg_config" },
	owner: "rdx25_owner",
	template: "rdx25_template",
	extensions: [],
	ownerParameters: ["deadlock_timeout", "session_replication_role"],
	peerLogins: []
} as const

/**
 * Who holds a session on the development cluster at most at once, one each: the bot's tick or digest (one process at a
 * time, its reads and its writes in order on one session), a migration, a doctor and an operator's psql. The cluster is sized
 * by their count.
 */
const developmentUsers = ["the bot", "a migration", "a doctor", "an operator's psql"] as const

/**
 * The development cluster, on localhost:5434, holding the development ledger: kept, so the testing library never
 * resets or destroys it, and sized by its known users' sessions, since no run leases it.
 */
export const developmentCluster = localCluster({
	...shared,
	port: 5434,
	durability: "kept",
	sizing: { kind: "sessions", sessions: developmentUsers.length }
})

/**
 * The connections one worker of the runner holds at once on the test cluster: its owner session, held for its life,
 * and its case's clone session beside it.
 *
 * @limitKind provisional
 * @owner the ledger's test cluster (src/clusters.ts)
 * @unit connections
 * @scope the client backends one runner worker of `toolchain-test run` in packages/ledger holds on the member at once
 * @guards the test cluster's max_connections, which a run of the ledger's properties would otherwise exhaust
 * @measure count the member's client backends in pg_stat_activity every 0.1 s through a full `pnpm test` of the
 *   ledger, and set this to the most one worker held
 * @value 2, as the testing library's own measured: an owner session and one clone's
 */
const connectionsPerWorker = 2

/** The sessions on the member outside any worker, one each: the run's collection, a doctor's and an operator's psql. */
const outsideSessions = ["the run's collection", "the doctor", "an operator's psql"] as const

/**
 * The test cluster, on localhost:5446, whose template the ledger's properties clone a database from for each case:
 * throwaway, one member, sized for a full run's workers.
 */
export const testCluster = localCluster({
	...shared,
	port: 5446,
	durability: "throwaway",
	sizing: {
		kind: "leased",
		family: { kind: "one" },
		connections: { perWorker: connectionsPerWorker, outside: outsideSessions.length },
		replication: { kind: "default" },
		sharedBuffers: { kind: "default" }
	}
})
