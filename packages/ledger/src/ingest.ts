import * as gRun from "@bjornpagen/grizzle/run"
import type { Cik, Day } from "@rdx25/core/model"
import type { ObservedCandidate } from "@rdx25/core/universe"
import { Array as Arr, type BigDecimal, Effect, Option } from "effect"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	headerOf
} from "#configuration.ts"
import { loginLayer, type LedgerConnection, refusals, writtenOf } from "#ledger.ts"
import * as T from "#logins.schema.g.js"
import { FACTOR_SCALE, FRACTION_SCALE } from "#scales.schema.ts"
import { numericOf, numericOfNumber } from "#wire.ts"

export const refreshLayer = (connection: LedgerConnection) => loginLayer(T.refresh, connection)
const refresher = gRun.principal(T.refresh.roles.refresher, {})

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

/**
 * Writes one refresh, whole, in one transaction: its sealed RefreshUnit observations (Fetched, CoverCount,
 * WeightedCount, AnnualIntensity) plus idempotent inserts into the deduplicated global archive (Spanned, Stated).
 */
export const refresh = Effect.fn("rdx25.ingest.refresh")(
	function* (refreshing: Refreshing) {
		const day = refreshing.day
		const rowOf = (cik: Cik, filed: Filed) => ({
			cik,
			taxonomy: filed.taxonomy,
			concept: filed.concept,
			unit: filed.unit,
			accession: filed.accession,
			end: filed.period.end,
			value: filed.value.pipe(numericOf),
			form: filed.form,
			filed: filed.filed
		})
		return yield* gRun
			.write(
				T.publishRefresh,
				{
					refresh: [{ refresh: day }],
					fetched: Arr.map(refreshing.answered, ([cik]) => ({ refresh: day, cik: cik })),
					coverCount: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
						observed.cover.pipe(
							Option.map((c) => ({
								refresh: day,
								cik,
								end: c.end,
								shares: numericOfNumber(c.shares, FACTOR_SCALE)
							})),
							Option.toArray
						)
					),
					weightedCount: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
						observed.weighted.pipe(
							Option.map((w) => ({
								refresh: day,
								cik,
								end: w.end,
								shares: numericOfNumber(w.shares, FACTOR_SCALE)
							})),
							Option.toArray
						)
					),
					annualIntensity: Arr.flatMap(refreshing.answered, ([cik, , observed]) =>
						Arr.map(observed.filings, (f) => ({
							refresh: day,
							cik,
							end: f.end,
							available: f.available,
							intensity: numericOfNumber(f.intensity, FRACTION_SCALE)
						}))
					),
					spanned: Arr.flatMap(refreshing.answered, ([cik, facts]) =>
						Arr.flatMap(facts, (filed) =>
							filed.period.kind === "span"
								? [{ ...rowOf(cik, filed), start: filed.period.start }]
								: []
						)
					),
					stated: Arr.flatMap(refreshing.answered, ([cik, facts]) =>
						Arr.flatMap(facts, (filed) =>
							filed.period.kind === "instant" ? [rowOf(cik, filed)] : []
						)
					)
				},
				refresher
			)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("60 seconds")
)

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.ingest.editions")(
	function* () {
		const answered = yield* gRun.snapshot(T.editions, {}, refresher)
		return Arr.map(answered.editions, headerOf)
	},
	Effect.scoped,
	gRun.Deadline.within("60 seconds")
)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.ingest.edition")(
	function* (header: EditionHeader) {
		const answered = yield* gRun.snapshot(T.oneEdition, { edition: header.edition }, refresher)
		const configuration: Configuration = configurationOf(
			{
				edition: header.edition,
				made: header.made,
				from: header.from,
				note: header.note
			},
			answered
		)
		return configuration
	},
	Effect.scoped,
	gRun.Deadline.within("60 seconds")
)
