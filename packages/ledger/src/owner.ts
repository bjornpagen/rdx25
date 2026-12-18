import * as gRun from "@bjornpagen/grizzle/run"
import { Array as Arr, Effect } from "effect"
import {
	type Configuration,
	configurationOf,
	type EditionHeader,
	editionRowsOf,
	headerOf
} from "#configuration.ts"
import { type Facts, factsOf } from "#facts.ts"
import { loginLayer, type LedgerConnection, refusals, writtenOf } from "#ledger.ts"
import * as T from "#logins.schema.g.js"
import { numericOf } from "#wire.ts"

export const ownerLayer = (connection: LedgerConnection) => loginLayer(T.owner, connection)
const editor = gRun.principal(T.owner.roles.editor, {})

export const editions = Effect.fn("rdx25.owner.editions")(
	function* () {
		const answered = yield* gRun.snapshot(T.editions, {}, editor)
		return Arr.map(answered.editions, headerOf)
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.owner.edition")(
	function* (header: EditionHeader) {
		const answered = yield* gRun.snapshot(T.oneEdition, { edition: header.edition }, editor)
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
	gRun.Deadline.within("30 seconds")
)

/**
 * Makes an edition, whole, in one transaction: its header and every relation's rows. Its number is one past the latest,
 * which the ledger's series holds, so an edition is never made twice or out of turn.
 */
export const edit = Effect.fn("rdx25.owner.edit")(
	function* (configuration: Configuration) {
		return yield* gRun
			.write(T.edit, editionRowsOf(configuration), editor)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Every fact the owner stated, and every IPO request. */
export const facts = Effect.fn("rdx25.owner.facts")(
	function* () {
		const answered = yield* gRun.snapshot(T.facts, {}, editor)
		const read: Facts = factsOf(answered)
		return read
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Appends facts the owner states, each as of its day, and IPO requests made, as stated, in one transaction. */
export const state = Effect.fn("rdx25.owner.state")(
	function* (stated: Facts) {
		const year = (row: Facts["lastYearTax"][number]) => ({
			year: row.year,
			asOf: row.asOf,
			dollars: row.dollars.pipe(numericOf)
		})
		return yield* gRun
			.write(
				T.state,
				{
					lastYearTax: Arr.map(stated.lastYearTax, year),
					withheld: Arr.map(stated.withheld, year),
					carriedIn: Arr.map(stated.carriedIn, (row) => ({
						year: row.year,
						character: row.character,
						asOf: row.asOf,
						dollars: row.dollars.pipe(numericOf)
					})),
					realizedOutside: Arr.map(stated.realizedOutside, (row) => ({
						year: row.year,
						character: row.character,
						asOf: row.asOf,
						dollars: row.dollars.pipe(numericOf)
					})),
					dividends: Arr.map(stated.dividends, year),
					roth: Arr.map(stated.roth, (row) => ({
						asOf: row.asOf,
						dollars: row.dollars.pipe(numericOf)
					})),
					ipoRequest: Arr.map(stated.requests, (request) => ({
						cik: request.cik,
						made: request.made,
						ticker: request.ticker,
						dollars: request.dollars.pipe(numericOf),
						ipo: request.ipo
					}))
				},
				editor
			)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)
