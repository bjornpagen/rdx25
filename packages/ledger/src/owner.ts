import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { Array as Arr, Effect, Layer, Option } from "effect"
import { editionOf } from "#config.ts"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	editionRowsOf,
	headerOf
} from "#configuration.ts"
import { balanceOf, cikOf, dollarsOf, holdingOf, taxYearOf, tickerOf } from "#domains.ts"
import { type Facts, factsOf } from "#facts.ts"
import { connectionOf, type LedgerConnection, POOL_SESSIONS, refusals, writtenOf } from "#ledger.ts"
import Owner from "#migrations/config/served/owner.ts"
import { calendarOf, numericOf } from "#wire.ts"

/** The owner's database layer over the ledger: the owner's login, one session. */
export const ownerLayer = (connection: LedgerConnection) =>
	Layer.unwrap(
		Effect.map(connectionOf(connection), (reached) =>
			gRuntime.DbLayer.make({ ...reached, login: Owner, pool: { max: POOL_SESSIONS } })
		)
	)

/** The one answer a read of the whole of something delivers. */
const whole = <A>(read: Iterable<A>): A => Option.getOrThrow(Arr.head(Arr.fromIterable(read)))

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.owner.editions")(function* () {
	const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
	const answered = yield* db.workload.editions.once({ params: {}, facts: {} })
	return Arr.map(whole(answered).editions, headerOf)
}, Effect.scoped)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.owner.edition")(function* (header: EditionHeader) {
	const number = editionOf(header.edition)
	const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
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

/**
 * Makes an edition, whole, in one transaction: its header and every relation's rows. Its number is one past the latest,
 * which the ledger's series holds, so an edition is never made twice or out of turn.
 */
export const edit = Effect.fn("rdx25.owner.edit")(function* (configuration: Configuration) {
	const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
	return yield* db.workload.edit
		.once({ params: {}, facts: { insert: editionRowsOf(configuration) } })
		.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
}, Effect.scoped)

/** Every fact the owner stated, and every IPO request. */
export const facts = Effect.fn("rdx25.owner.facts")(function* () {
	const db = yield* gRuntime.Db.open(Owner.roles.editor, {})
	const answered = yield* db.workload.facts.once({ params: {}, facts: {} })
	const read: Facts = factsOf(whole(answered))
	return read
}, Effect.scoped)

/** Appends facts the owner states, each as of its day, and IPO requests made, as stated, in one transaction. */
export const state = Effect.fn("rdx25.owner.state")(function* (stated: Facts) {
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
}, Effect.scoped)
