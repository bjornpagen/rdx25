import type { Day } from "@rdx25/core/model"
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
	refreshSnapshot,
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

/** One refresh's compact universe observations (covers, weighteds, annual intensities), read in one query. */
export type RefreshSnapshot = Effect.Success<ReturnType<typeof refreshSnapshot>>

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
		refreshSnapshot: (refresh: Day) => Effect.Effect<RefreshSnapshot, LedgerFailed>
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
 * The sessions the bot's pool holds: the universe snapshot is one single query, while claims and broker answers run
 * concurrently across a trading day's orders. Four sessions handle concurrent order claims without holding excess
 * cluster slots.
 *
 * @limitKind derived
 * @owner the bot's ledger store (packages/bot/src/store.ts)
 * @unit sessions
 * @scope one run's pool on the ledger as the bot's login: a Worker invocation's, or an owner's command's
 * @derivation liveUniverse reads the entire universe in one query (refreshSnapshot), leaving concurrent order claims/answers as the only parallel DB traffic; 4 slots bound connection footprint well within Desk.bot's CONNECTION LIMIT
 * @from the single-query refreshSnapshot read (universe.ts) and concurrent order placement (act.ts)
 */
const BOT_SESSIONS = 4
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
				refreshSnapshot: (refresh) => run(refreshSnapshot(refresh)),
				heldGrant: run(heldGrant()),
				grant: (server, kept) => run(grant(server, kept))
			})
		}).pipe(Effect.mapError(failed))
	)
