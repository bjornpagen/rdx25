import * as gRuntime from "@bjornpagen/grizzle/runtime"
import type { Cik, Day } from "@rdx25/core/model"
import { Array as Arr, type BigDecimal, Effect, Layer, Option } from "effect"
import { editionOf } from "#config.ts"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	headerOf
} from "#configuration.ts"
import { cikOf } from "#domains.ts"
import { connectionOf, type LedgerConnection, POOL_SESSIONS, refusals, writtenOf } from "#ledger.ts"
import Refresh from "#migrations/config/served/refresh.ts"
import { refreshDayOf, secValueOf } from "#sec.ts"
import { calendarOf, numericOf } from "#wire.ts"

/** The refresh's database layer over the ledger: its login, one session. */
export const refreshLayer = (connection: LedgerConnection) =>
	Layer.unwrap(
		Effect.map(connectionOf(connection), (reached) =>
			gRuntime.DbLayer.make({ ...reached, login: Refresh, pool: { max: POOL_SESSIONS } })
		)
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

/** One refresh of SEC's facts, whole: the day it read them, and each candidate SEC answered for with its facts. */
export type Refreshing = Readonly<{
	day: Day
	answered: ReadonlyArray<readonly [Cik, ReadonlyArray<Filed>]>
}>

/** The one answer a read of the whole of something delivers. */
const whole = <A>(read: Iterable<A>): A => Option.getOrThrow(Arr.head(Arr.fromIterable(read)))

/**
 * Writes one refresh, whole, in one transaction: the day, the candidates SEC answered for, and every fact of theirs the
 * screen reads, as filed. A day is refreshed once.
 */
export const refresh = Effect.fn("rdx25.ingest.refresh")(function* (refreshing: Refreshing) {
	const day = refreshDayOf(calendarOf(refreshing.day))
	const rowOf = (cik: Cik, filed: Filed) => ({
		refresh: day,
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
}, Effect.scoped)

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.ingest.editions")(function* () {
	const db = yield* gRuntime.Db.open(Refresh.roles.refresher, {})
	const answered = yield* db.workload.editions.once({ params: {}, facts: {} })
	return Arr.map(whole(answered).editions, headerOf)
}, Effect.scoped)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.ingest.edition")(function* (header: EditionHeader) {
	const number = editionOf(header.edition)
	const db = yield* gRuntime.Db.open(Refresh.roles.refresher, {})
	const answered = yield* db.workload.edition.once({
		params: {
			"trading.edition": number,
			"decision.edition": number,
			"indexRule.edition": number,
			"operations.edition": number,
			"alerts.edition": number,
			"sender.edition": number,
			"recipients.edition": number,
			"laws.edition": number,
			"candidates.edition": number,
			"identities.edition": number,
			"aliases.edition": number,
			"rdOverrides.edition": number,
			"rdConcepts.edition": number,
			"handIntensities.edition": number,
			"handShares.edition": number,
			"depositaries.edition": number,
			"listings.edition": number
		},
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
}, Effect.scoped)
