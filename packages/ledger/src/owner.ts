import * as gHttp from "@bjornpagen/grizzle/http"
import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { Array as Arr, Effect, Layer, Option, Result } from "effect"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	editionParams,
	editionRowsOf,
	headerOf
} from "#configuration.ts"
import { type Facts, factsOf } from "#facts.ts"
import { balanceOf, cikOf, dollarsOf, holdingOf, taxYearOf, tickerOf } from "#keys.ts"
import { connectionOf, type LedgerConnection, refusals, writtenOf } from "#ledger.ts"
import Owner from "#migrations/config/served/owner.ts"
import { calendarOf, numericOf } from "#wire.ts"

const OWNER_SLA = Result.getOrThrow(gRuntime.Sla.parse("30 seconds"))

/** The owner's database layer over the ledger: the owner's login, one instance. */
export const ownerLayer = (connection: LedgerConnection) =>
	connectionOf(connection).pipe(
		Effect.map((reached) =>
			gRuntime.DbLayer.make({
				...reached,
				login: Owner,
				pool: { kind: "kept", instances: 1 }
			})
		),
		Layer.unwrap
	)

/**
 * Grizzle HTTP/SSE fetch handler serving the `Owner` login for the Grizzle-generated `@rdx25/cli` (`rdx25`).
 * Every read is `g.answered(...)`, so zero LiveSource / replication slot is needed.
 */
export const ownerHttpHandler = (heartbeatMs: number) =>
	gHttp.httpHandler({ logins: [Owner], heartbeatMs, sla: OWNER_SLA })

/** The one answer a read of the whole of something delivers. */
const whole = <A>(read: Iterable<A>): A => Option.getOrThrow(Arr.head(Arr.fromIterable(read)))

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.owner.editions")(
	function* () {
		const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
		const answered = yield* db.workload.editions.once()
		return Arr.map(whole(answered).editions, headerOf)
	},
	Effect.scoped,
	gRuntime.Deadline.provide(OWNER_SLA)
)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.owner.edition")(
	function* (header: EditionHeader) {
		const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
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
	gRuntime.Deadline.provide(OWNER_SLA)
)

/**
 * Makes an edition, whole, in one transaction: its header and every relation's rows. Its number is one past the latest,
 * which the ledger's series holds, so an edition is never made twice or out of turn.
 */
export const edit = Effect.fn("rdx25.owner.edit")(
	function* (configuration: Configuration) {
		const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
		return yield* db.workload.edit
			.once({ params: {}, facts: { insert: editionRowsOf(configuration) } })
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRuntime.Deadline.provide(OWNER_SLA)
)

/** Every fact the owner stated, and every IPO request. */
export const facts = Effect.fn("rdx25.owner.facts")(
	function* () {
		const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
		const answered = yield* db.workload.facts.once()
		const read: Facts = factsOf(whole(answered))
		return read
	},
	Effect.scoped,
	gRuntime.Deadline.provide(OWNER_SLA)
)

/** Appends facts the owner states, each as of its day, and IPO requests made, as stated, in one transaction. */
export const state = Effect.fn("rdx25.owner.state")(
	function* (stated: Facts) {
		const year = (row: Facts["lastYearTax"][number]) => ({
			year: taxYearOf(row.year),
			asOf: calendarOf(row.asOf),
			dollars: row.dollars.pipe(numericOf, holdingOf)
		})
		const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
		return yield* db.workload.state
			.once({
				params: {},
				facts: {
					insert: {
						LastYearTax: Arr.map(stated.lastYearTax, year),
						Withheld: Arr.map(stated.withheld, year),
						CarriedIn: Arr.map(stated.carriedIn, (row) => ({
							year: taxYearOf(row.year),
							character: row.character,
							asOf: calendarOf(row.asOf),
							dollars: row.dollars.pipe(numericOf, holdingOf)
						})),
						RealizedOutside: Arr.map(stated.realizedOutside, (row) => ({
							year: taxYearOf(row.year),
							character: row.character,
							asOf: calendarOf(row.asOf),
							dollars: row.dollars.pipe(numericOf, balanceOf)
						})),
						Dividends: Arr.map(stated.dividends, year),
						Roth: Arr.map(stated.roth, (row) => ({
							asOf: calendarOf(row.asOf),
							dollars: row.dollars.pipe(numericOf, holdingOf)
						})),
						IpoRequest: Arr.map(stated.requests, (request) => ({
							cik: cikOf(request.cik),
							made: calendarOf(request.made),
							ticker: tickerOf(request.ticker),
							dollars: request.dollars.pipe(numericOf, dollarsOf),
							ipo: calendarOf(request.ipo)
						}))
					}
				}
			})
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRuntime.Deadline.provide(OWNER_SLA)
)
