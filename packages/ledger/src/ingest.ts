import * as gRuntime from "@bjornpagen/grizzle/runtime"
import type { Cik, Day } from "@rdx25/core/model"
import type { ObservedCandidate } from "@rdx25/core/universe"
import { Array as Arr, type BigDecimal, Effect, Layer, Option, Result } from "effect"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	editionParams,
	headerOf
} from "#configuration.ts"
import {
	cikOf,
	FACTOR_SCALE,
	FRACTION_SCALE,
	refreshDayOf,
	secIntensityOf,
	secValueOf
} from "#keys.ts"
import { connectionOf, type LedgerConnection, refusals, writtenOf } from "#ledger.ts"
import Refresh from "#migrations/config/served/refresh.ts"
import { calendarOf, numericOf, numericOfNumber } from "#wire.ts"

const REFRESH_SLA = Result.getOrThrow(gRuntime.Sla.parse("60 seconds"))

/** The refresh's database layer over the ledger: its login, one session. */
export const refreshLayer = (connection: LedgerConnection) =>
	connectionOf(connection).pipe(
		Effect.map((reached) =>
			gRuntime.DbLayer.make({
				...reached,
				login: Refresh,
				pool: { kind: "kept", instances: 1 }
			})
		),
		Layer.unwrap
	)

/** The taxonomies the screen reads concepts from. */
export type Taxonomy = "us-gaap" | "ifrs-full" | "dei"

/**
 * One value SEC reported, as filed: its taxonomy and concept, its unit, the filing's accession number, the period it
 * covers (a span from its first day to its last, or one day), the value, the form and the day it was filed.
 */
export type Filed = Readonly<{
	taxonomy: Taxonomy
	concept: string
	unit: string
	accession: `${number}-${number}-${number}`
	period: Readonly<{ kind: "span"; start: Day; end: Day }> | Readonly<{ kind: "instant"; end: Day }>
	value: BigDecimal.BigDecimal
	form: string
	filed: Day
}>

/** One refresh of SEC's facts, whole: raw deduplicated facts + per-candidate compact observations. */
export type Refreshing = Readonly<{
	day: Day
	answered: ReadonlyArray<readonly [Cik, ReadonlyArray<Filed>, ObservedCandidate]>
}>

/** The one answer a read of the whole of something delivers. */
const whole = <A>(read: Iterable<A>): A => Option.getOrThrow(Arr.head(Arr.fromIterable(read)))

/**
 * Writes one refresh, whole, in one transaction: its sealed RefreshUnit observations (Fetched, CoverCount,
 * WeightedCount, AnnualIntensity) plus idempotent inserts into the deduplicated global archive (Spanned, Stated).
 */
export const refresh = Effect.fn("rdx25.ingest.refresh")(
	function* (refreshing: Refreshing) {
		const day = refreshDayOf(calendarOf(refreshing.day))
		const rowOf = (cik: Cik, filed: Filed) => ({
			cik: cikOf(cik),
			taxonomy: filed.taxonomy,
			concept: filed.concept,
			unit: filed.unit,
			accession: filed.accession,
			end: calendarOf(filed.period.end),
			value: filed.value.pipe(numericOf, secValueOf),
			form: filed.form,
			filed: calendarOf(filed.filed)
		})
		const db = yield* gRuntime.Db.open(Refresh.roles.refresher, {})
		return yield* db.workload.refresh
			.once({
				params: {},
				facts: {
					insert: {
						Refresh: [{ refresh: day }],
						Fetched: Arr.map(refreshing.answered, ([cik]) => ({ refresh: day, cik: cikOf(cik) })),
						CoverCount: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
							observed.cover.pipe(
								Option.map((c) => ({
									refresh: day,
									cik: cikOf(cik),
									end: calendarOf(c.end),
									shares: secValueOf(numericOfNumber(c.shares, FACTOR_SCALE))
								})),
								Option.toArray
							)
						),
						WeightedCount: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
							observed.weighted.pipe(
								Option.map((w) => ({
									refresh: day,
									cik: cikOf(cik),
									end: calendarOf(w.end),
									shares: secValueOf(numericOfNumber(w.shares, FACTOR_SCALE))
								})),
								Option.toArray
							)
						),
						AnnualIntensity: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
							Arr.map(observed.filings, (f) => ({
								refresh: day,
								cik: cikOf(cik),
								end: calendarOf(f.end),
								available: calendarOf(f.available),
								intensity: secIntensityOf(numericOfNumber(f.intensity, FRACTION_SCALE))
							}))
						),
						Spanned: Arr.flatMap(refreshing.answered, ([cik, facts]) =>
							Arr.flatMap(facts, (filed) =>
								filed.period.kind === "span"
									? [{ ...rowOf(cik, filed), start: calendarOf(filed.period.start) }]
									: []
							)
						),
						Stated: Arr.flatMap(refreshing.answered, ([cik, facts]) =>
							Arr.flatMap(facts, (filed) =>
								filed.period.kind === "instant" ? [rowOf(cik, filed)] : []
							)
						)
					}
				}
			})
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRuntime.Deadline.provide(REFRESH_SLA)
)

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.ingest.editions")(
	function* () {
		const db = yield* gRuntime.Db.open(Refresh.roles.refresher, {})
		const answered = yield* db.workload.editions.once()
		return Arr.map(whole(answered).editions, headerOf)
	},
	Effect.scoped,
	gRuntime.Deadline.provide(REFRESH_SLA)
)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.ingest.edition")(
	function* (header: EditionHeader) {
		const db = yield* gRuntime.Db.open(Refresh.roles.refresher, {})
		const answered = yield* db.workload.edition.once({
			params: editionParams(header.edition),
			facts: {}
		})
		const configuration: Configuration = configurationOf(
			{
				edition: header.edition,
				made: calendarOf(header.made),
				from: calendarOf(header.from),
				note: header.note
			},
			whole(answered)
		)
		return configuration
	},
	Effect.scoped,
	gRuntime.Deadline.provide(REFRESH_SLA)
)
