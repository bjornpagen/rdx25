import type { Cik, Day } from "@rdx25/core/model"
import type { Configuration, EditionHeader } from "@rdx25/ledger/configuration"
import type { Mail } from "@rdx25/ledger/desk"
import type { Facts } from "@rdx25/ledger/facts"
import {
	answer,
	type Answer,
	awaiting,
	begin,
	botLayer,
	claim,
	type DayRecord,
	day,
	type DecidedDay,
	decide,
	edition,
	editions,
	facts,
	finish,
	type Grant,
	grant,
	heldGrant,
	history,
	type LedgerConnection,
	type Membership,
	mailed,
	memberships,
	type PartKey,
	type Pending,
	type Recorded,
	record,
	refreshed,
	refreshes,
	type Run,
	type RunOutcome,
	runs,
	type Server,
	type Total,
	totals,
	type Unrecorded,
	unrecorded,
	type Written
} from "@rdx25/ledger/ledger"
import { Array as Arr, Context, Effect, Formatter, Layer, Option, Schema } from "effect"

/** The ledger could not be read or written: the run halts, and the Worker sends the tick-crashed alert. */
export class LedgerFailed extends Schema.TaggedError<
	LedgerFailed,
	{ readonly brand: unique symbol }
>()("LedgerFailed", { message: Schema.String }) {}

/** One candidate's facts of one refresh, as the ledger delivers them. */
export type Refreshed = Effect.Success<ReturnType<typeof refreshed>>

/**
 * The ledger as the bot uses it, every call one transaction or one snapshot: a run begun and finished; a day decided,
 * its parts claimed and answered; the log appended and read; emails marked sent; the reads a run, a digest and a
 * report make; the configuration's editions and the owner's facts; SEC's refreshes; and the grants. The live store is
 * the ledger's runtime under the bot's login; the simulator brings its own.
 */
export class LedgerStore extends Context.Service<
	LedgerStore,
	Readonly<{
		begin: (day: Day) => Effect.Effect<bigint, LedgerFailed>
		finish: (at: bigint, outcome: RunOutcome) => Effect.Effect<Written, LedgerFailed>
		decide: (at: bigint, decided: DecidedDay) => Effect.Effect<Written, LedgerFailed>
		claim: (holder: bigint, on: Day, key: PartKey) => Effect.Effect<boolean, LedgerFailed>
		answer: (
			on: Day,
			answers: ReadonlyArray<readonly [PartKey, Answer]>
		) => Effect.Effect<Written, LedgerFailed>
		record: (events: ReadonlyArray<Recorded>) => Effect.Effect<Written, LedgerFailed>
		mailed: (on: Day, mail: Mail) => Effect.Effect<Written, LedgerFailed>
		history: Effect.Effect<ReadonlyArray<Recorded>, LedgerFailed>
		memberships: (
			through: Day,
			count: number
		) => Effect.Effect<ReadonlyArray<Membership>, LedgerFailed>
		day: (on: Day) => Effect.Effect<DayRecord, LedgerFailed>
		unrecorded: Effect.Effect<ReadonlyArray<Unrecorded>, LedgerFailed>
		awaiting: Effect.Effect<ReadonlyArray<Pending>, LedgerFailed>
		runs: (since: Day) => Effect.Effect<ReadonlyArray<Run>, LedgerFailed>
		totals: (since: Day) => Effect.Effect<ReadonlyArray<Total>, LedgerFailed>
		editions: Effect.Effect<ReadonlyArray<EditionHeader>, LedgerFailed>
		edition: (header: EditionHeader) => Effect.Effect<Configuration, LedgerFailed>
		facts: Effect.Effect<Facts, LedgerFailed>
		refreshes: Effect.Effect<ReadonlyArray<Day>, LedgerFailed>
		refreshed: (refresh: Day, cik: Cik) => Effect.Effect<Refreshed, LedgerFailed>
		heldGrant: Effect.Effect<Option.Option<Grant>, LedgerFailed>
		grant: (server: Server, kept: Grant) => Effect.Effect<Written, LedgerFailed>
	}>
>()("@rdx25/bot/store/LedgerStore") {}

/** The laws a write broke, as the ledger names them. */
type Broken = Extract<Written, Readonly<{ kind: "refused" }>>["broken"]

/** Every law a refusal names: its own laws, and those of the levels above it. */
const lawsOf = (broken: Broken) => {
	switch (broken.kind) {
		case "every":
		case "first":
		case "some":
			return broken.laws
		case "above":
			return broken.own === "every" ? [...broken.above, ...broken.laws] : broken.above
	}
}

/**
 * Why the ledger did not take a write, in its words, or none when it did: the laws it broke by their ids, or the
 * relation it wrote outside of.
 */
export const refusalOf = (written: Written): Option.Option<string> => {
	switch (written.kind) {
		case "accepted":
		case "unchanged":
			return Option.none()
		case "refused":
			return Option.some(
				`it breaks ${Arr.join(
					Arr.map(lawsOf(written.broken), (law) => String(law.id)),
					", "
				)}`
			)
		case "outside":
			return Option.some(`it writes outside ${written.relation}`)
	}
}

const failed = (cause: unknown) => LedgerFailed.make({ message: Formatter.format(cause) })

/**
 * The sessions the bot's pool holds: a run reads every candidate's facts of a refresh at once, and claims and answers
 * each of a day's orders beside the others, each call one transaction on a session of its own, and the pool admits as
 * many calls at a time as it holds sessions.
 *
 * @limitKind measured
 * @owner the bot's ledger store (packages/bot/src/store.ts)
 * @unit sessions
 * @scope one run's pool on the ledger as the bot's login: a Worker invocation's, or an owner's command's
 * @evidence packages/bot/out/pool-width/2026-12-07.jsonl, written by `node out/pool-width/measure.ts` in packages/bot
 *   with RDX25_LEDGER_SOCKET at a forward of the cluster's socket: the universe read's time at each pool width
 * @observed 2026-12-07, two runs between 21:20 and 21:32 UTC, each width's times within a tenth of the other's
 * @environment a MacBook Pro (Darwin 27.2.0, Node 26.13.0) reaching a remote PostgreSQL 19 cluster
 *   (PostgreSQL 19, max_connections 100, 3 reserved) through an ssh forward of its socket, the sim's report running
 *   beside it on 2 sessions
 * @workload the tick's universe read: the latest refresh's facts of the edition's 220 candidates, 27,389 rows, one
 *   workload call a candidate, all at once, at pool widths 1, 2, 4, 8 and 16, twice each
 * @result 10.3 s and 10.5 s at 1, 5.1 s at 2, 2.7 s at 4, 1.3 s and 1.4 s at 8, 0.72 s and 0.77 s at 16: the time falls
 *   in proportion to the width throughout, so no width up to 16 saturates the cluster; the Worker's path through
 *   the WebSocket gate, slower a round trip (the first live tick read the universe one session at a time in under 84 s),
 *   was not measured
 * @decision throughput sets no width: every session divides the read again, and each holds one of the cluster's 97
 *   connections it shares with other services and operator sessions. Eight cuts the read eightfold, to about a second on
 *   this path and at most about ten on the Worker's, while holding under a tenth of the cluster; sixteen would halve
 *   that again at twice the connections. The width is a choice on a measured line, not a saturation point
 * @revalidate the Worker's own read of the universe in Workers Logs once a token may read them, a candidate list far
 *   from 220, another database's sessions on the cluster, or a change to the WebSocket gate's path
 */
const BOT_SESSIONS = 8
/** The ledger where the connection reaches it, through the bot's login, in a pool of BOT_SESSIONS sessions. */
export const ledgerStoreLive = (connection: LedgerConnection) =>
	Layer.effect(
		LedgerStore,
		Effect.gen(function* () {
			const context = yield* Layer.build(botLayer(connection, BOT_SESSIONS))
			const run = <A, E>(call: Effect.Effect<A, E, Layer.Success<ReturnType<typeof botLayer>>>) =>
				call.pipe(Effect.provide(context), Effect.mapError(failed))
			return LedgerStore.of({
				begin: (on) => run(begin(on)),
				finish: (at, outcome) => run(finish(at, outcome)),
				decide: (at, decided) => run(decide(at, decided)),
				claim: (holder, on, key) => run(claim(holder, on, key)),
				answer: (on, answers) => run(answer(on, answers)),
				record: (events) => run(record(events)),
				mailed: (on, mail) => run(mailed(on, mail)),
				history: run(history()),
				memberships: (through, count) => run(memberships(through, count)),
				day: (on) => run(day(on)),
				unrecorded: run(unrecorded()),
				awaiting: run(awaiting()),
				runs: (since) => run(runs(since)),
				totals: (since) => run(totals(since)),
				editions: run(editions()),
				edition: (header) => run(edition(header)),
				facts: run(facts()),
				refreshes: run(refreshes()),
				refreshed: (refresh, cik) => run(refreshed(refresh, cik)),
				heldGrant: run(heldGrant()),
				grant: (server, kept) => run(grant(server, kept))
			})
		}).pipe(Effect.mapError(failed))
	)
