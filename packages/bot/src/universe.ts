import { type Day, dayOf } from "@rdx25/core/model"
import { Accession, type Filed, readingOf, readUniverse } from "@rdx25/core/universe"
import { Array as Arr, BigDecimal, Effect, Option, Schema } from "effect"
import type { Settings } from "#settings.ts"
import { LedgerStore, type Refreshed } from "#store.ts"

/** No refresh of SEC's facts was made on or before a day: the rdx25-refresh Worker makes one each weekday morning. */
export class UniverseUnrefreshed extends Schema.TaggedError<
	UniverseUnrefreshed,
	{ readonly brand: unique symbol }
>()("UniverseUnrefreshed", { day: Schema.Finite }) {}

/** The day of a date the ledger stored: every stored date is a valid ISO date, so one that is not is a defect. */
const dayOfDate = (date: string): Day => Option.getOrThrow(dayOf(date))

/** An accession number the ledger stored: its domain holds it to the pattern, so one that is not is a defect. */
const accessionOf = (text: string): Accession =>
	Option.getOrThrow(Option.liftPredicate(text, Schema.is(Accession)))

/** A fact as the ledger stored it, its value SEC's exact decimal, read through its decimal text. */
type Stored = Refreshed["stated"][number]

/** A stored fact as core reads it, over the period it covers. */
const filedOf = (row: Stored, period: Filed["period"]): Filed => ({
	taxonomy: row.taxonomy,
	concept: row.concept,
	unit: row.unit,
	accession: accessionOf(row.accession),
	period,
	value: BigDecimal.fromStringUnsafe(row.value.toString()),
	form: row.form,
	filed: dayOfDate(row.filed)
})

/** One candidate's facts of a refresh as core reads them: its spans and its instants. */
const filedOfRows = (rows: Refreshed): ReadonlyArray<Filed> => [
	...Arr.map(rows.spanned, (row) =>
		filedOf(row, { kind: "span", start: dayOfDate(row.start), end: dayOfDate(row.end) })
	),
	...Arr.map(rows.stated, (row) => filedOf(row, { kind: "instant", end: dayOfDate(row.end) }))
]

/**
 * The live universe of a day: core's universe from the latest refresh of SEC's facts on or before the day, under the
 * day's settings, each candidate read and folded into what the screen reads of it as its read comes back. The candidates
 * are read at once: the ledger's pool admits as many as it holds sessions, and each candidate's facts are let go once
 * folded, so the heap holds a pool's worth of facts at most.
 */
export const liveUniverse = Effect.fn("rdx25.bot.universe.live")(function* (
	day: Day,
	settings: Settings
) {
	const store = yield* LedgerStore
	const refreshes = yield* store.refreshes
	const refresh = yield* Effect.fromOption(Arr.findLast(refreshes, (made) => made <= day)).pipe(
		Effect.mapError(() => UniverseUnrefreshed.make({ day }))
	)
	const readings = yield* Effect.forEach(
		settings.candidates,
		(candidate) =>
			Effect.map(store.refreshed(refresh, candidate.cik), (rows) =>
				readingOf(settings, candidate, filedOfRows(rows))
			),
		{ concurrency: "unbounded" }
	)
	return readUniverse(settings, readings, refresh)
})
