import { Cik, IsoDay } from "@rdx25/core/model"
import { Accession, type Concept, type Filed, TAXONOMIES } from "@rdx25/core/universe"
import {
	everyItem,
	everyMember,
	JsonMalformed,
	members,
	Numeral,
	type Selector,
	select,
	take
} from "@rdx25/json/reader"
import { regex } from "arkregex"
import {
	Array as Arr,
	Context,
	Duration,
	Effect,
	Layer,
	Record as Rec,
	Schema,
	SchemaGetter,
	Semaphore,
	Stream
} from "effect"
import { HttpClient, HttpClientRequest } from "effect/http"

/** A number SEC wrote, read exactly as the decimal its text spells. */
const Value = Schema.instanceOf(Numeral).pipe(
	Schema.decodeTo(Schema.BigDecimalFromString, {
		decode: SchemaGetter.transform((numeral: Numeral) => numeral.text),
		encode: SchemaGetter.transform((text: string) => new Numeral({ text }))
	})
)

/**
 * One reported value of a concept: the filing it came from, its period (a start for a span, none for an instant's
 * value), the value, the form it was filed on and the day it was filed, every day read once here.
 */
const Fact = Schema.Struct({
	accn: Accession,
	start: Schema.optionalKey(IsoDay),
	end: IsoDay,
	val: Value,
	form: Schema.String,
	filed: IsoDay
})

/** Where a fact sits in an issuer's companyfacts: its taxonomy, its concept, its unit and its place among the unit's. */
const Place = Schema.Tuple([
	Schema.Literal("facts"),
	Schema.Literals(TAXONOMIES),
	Schema.String,
	Schema.Literal("units"),
	Schema.String,
	Schema.Int
])

/** One fact the reader took from companyfacts, and where it sat. */
const Row = Schema.Struct({ path: Place, value: Fact })

/** A request to SEC failed or was refused, or its answer did not read as the facts asked for. */
export class SecFailed extends Schema.TaggedError<SecFailed, { readonly brand: unique symbol }>()(
	"SecFailed",
	{
		cik: Cik,
		message: Schema.String
	}
) {}

/**
 * SEC's filings for one issuer by its CIK: the facts of the concepts asked for, as filed, streamed from its
 * companyfacts as SEC serves them.
 */
export class Sec extends Context.Service<
	Sec,
	Readonly<{
		facts: (cik: Cik, concepts: ReadonlyArray<Concept>) => Stream.Stream<Filed, SecFailed>
	}>
>()("@rdx25/adapters/sec") {}

const USER_AGENT = regex("^\\S.* [^\\s@]+@[^\\s@]+\\.[^\\s@]+$")

/**
 * The User-Agent SEC requires of an automated client: a name, then a contact address ("Sample Company Name
 * AdminContact@<sample company domain>.com"). SEC blocks a client that names no contact.
 */
export const SecUserAgent = Schema.String.check(Schema.isPattern(USER_AGENT)).pipe(
	Schema.brand("SecUserAgent")
)

export type SecUserAgent = typeof SecUserAgent.Type

/** What the SEC client needs from the bot's environment: the User-Agent SEC requires of automated clients. */
export type SecSettings = Readonly<{ userAgent: SecUserAgent }>

/**
 * How many requests SEC's EDGAR APIs take from one client within `SEC_RATE_WINDOW`; SEC blocks a client past it.
 *
 * @limitKind published
 * @owner SEC's EDGAR APIs (data.sec.gov), fair access policy
 * @unit requests
 * @scope every request one process's live SEC client sends, within any one window
 * @constraint hard quota
 * @source https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data
 * @quote Current max request rate: 10 requests/second.
 * @verified 2026-12-03
 */
const SEC_RATE_LIMIT = 10

/**
 * The window `SEC_RATE_LIMIT` counts requests over.
 *
 * @limitKind published
 * @owner SEC's EDGAR APIs (data.sec.gov), fair access policy
 * @unit seconds
 * @scope the window of `SEC_RATE_LIMIT`
 * @constraint hard quota
 * @source https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data
 * @quote Current max request rate: 10 requests/second.
 * @verified 2026-12-03
 */
const SEC_RATE_WINDOW = Duration.seconds(1)

/**
 * What to read of an issuer's companyfacts: under `facts`, each concept asked for in its taxonomy, every unit's every
 * fact, whole; every other concept (an issuer files thousands) is skipped as it streams past.
 */
const selectorOf = (concepts: ReadonlyArray<Concept>): Selector =>
	members(
		new Map([
			[
				"facts",
				members(
					new Map(
						Arr.map(
							Rec.toEntries(Arr.groupBy(concepts, (concept): string => concept.taxonomy)),
							([taxonomy, asked]) => [
								taxonomy,
								members(
									new Map(
										Arr.map(asked, (concept) => [
											concept.concept,
											members(new Map([["units", everyMember(everyItem(take))]]))
										])
									)
								)
							]
						)
					)
				)
			]
		])
	)

/** One fact as the screen reads it, from the row the reader took and where it sat. */
const filedOf = (row: typeof Row.Type): Filed => {
	const [, taxonomy, concept, , unit] = row.path
	const fact = row.value
	return {
		taxonomy,
		concept,
		unit,
		accession: fact.accn,
		period:
			fact.start === undefined
				? { kind: "instant", end: fact.end }
				: { kind: "span", start: fact.start, end: fact.end },
		value: fact.val,
		form: fact.form,
		filed: fact.filed
	}
}

/** Why a read of SEC's answer stopped, in words. */
const messageOf = (cause: Readonly<{ message: string }>): string =>
	Schema.is(JsonMalformed)(cause)
		? `companyfacts is not JSON at ${String(cause.at)}: expected ${cause.expected}, found ${cause.found}`
		: cause.message

/**
 * The live SEC client over Effect's HttpClient. Each request holds one of `SEC_RATE_LIMIT` permits from its start
 * until SEC's answer begins and at least `SEC_RATE_WINDOW` has passed, so no window, sliding or fixed, starts more
 * requests than SEC takes however fast it answers; the answer's body streams after its permit is given back, so a
 * slow body never stalls the next request. A status other than success is a failure, never a body to read.
 */
export const secLive = (settings: SecSettings) =>
	Layer.effect(
		Sec,
		Effect.gen(function* () {
			const http = yield* HttpClient.HttpClient
			const client = HttpClient.filterStatusOk(http)
			const permits = yield* Semaphore.make(SEC_RATE_LIMIT)
			const facts = (cik: Cik, concepts: ReadonlyArray<Concept>) =>
				Stream.unwrap(
					Effect.map(
						permits.withPermits(1)(
							Effect.all(
								[
									client.execute(
										HttpClientRequest.get(
											`https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`
										).pipe(HttpClientRequest.setHeader("User-Agent", settings.userAgent))
									),
									Effect.sleep(SEC_RATE_WINDOW)
								],
								{ concurrency: "unbounded" }
							)
						),
						([response]) => response.stream
					)
				).pipe(
					Stream.decodeText,
					select(selectorOf(concepts)),
					Stream.mapEffect((selected) => Schema.decodeUnknownEffect(Row)(selected)),
					Stream.map(filedOf),
					Stream.mapError((cause) => SecFailed.make({ cik, message: messageOf(cause) })),
					Stream.withSpan("rdx25.sec.facts")
				)
			return Sec.of({ facts })
		})
	)
