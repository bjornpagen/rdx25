import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { marketDayOf } from "@rdx25/adapters/time"
import { CHARACTERS, Cik, type Day, IsoDay, isoOf, Ticker, ZERO } from "@rdx25/core/model"
import { Decision, IndexRule, TaxLaw } from "@rdx25/core/policy"
import { jsonTextOf } from "@rdx25/json"
import type {
	Configuration,
	Depositary,
	EditionHeader,
	HandIntensity,
	HandShares,
	Identity,
	Listing,
	RdOverride,
	YearLaw
} from "@rdx25/ledger/configuration"
import { inForce } from "@rdx25/ledger/configuration"
import { type Facts, standing } from "@rdx25/ledger/facts"
import type { Written } from "@rdx25/ledger/ledger"
import { edit, edition, editions, facts, ownerLayer, state } from "@rdx25/ledger/owner"
import { regex } from "arkregex"
import {
	Array as Arr,
	BigDecimal,
	Console,
	DateTime,
	Effect,
	Layer,
	Option,
	Order,
	Schema,
	SchemaTransformation
} from "effect"
import { FetchHttpClient } from "effect/http"
import { commandArguments } from "#args.ts"
import { ownerEnvironment } from "#env.ts"
import { refusalOf } from "#store.ts"

/** What the owner's command cannot do: an edition or an entry it names that does not exist, or a write the ledger refused. */
class CommandRefused extends Schema.TaggedError<
	CommandRefused,
	{ readonly brand: unique symbol }
>()("CommandRefused", { message: Schema.String }) {}

/** A whole number as the command line writes it. */
const numberText = <T>(value: Schema.Codec<T, number>) =>
	Schema.FiniteFromString.pipe(Schema.decodeTo(value))

/** A share of a whole, from none to all of it. */
const Rate = numberText(Schema.Finite.check(Schema.isBetween({ minimum: 0, maximum: 1 })))

/** A whole count, some. */
const Count = numberText(Schema.Int.check(Schema.isGreaterThan(0)))

/** A positive multiple. */
const Positive = numberText(Schema.Finite.check(Schema.isGreaterThan(0)))

/** Dollars held, exact: none, or some. */
const Holding = Schema.BigDecimalFromString.check(Schema.isGreaterThanOrEqualToBigDecimal(ZERO))

/** Dollars that move, exact: some. */
const Dollars = Schema.BigDecimalFromString.check(Schema.isGreaterThanBigDecimal(ZERO))

/** A multiple of last year's tax, exact: above zero. */
const Multiple = Schema.BigDecimalFromString.check(Schema.isGreaterThanBigDecimal(ZERO))

/** A tax year, as the return names it. */
const Year = Schema.Int.check(Schema.isBetween({ minimum: 2000, maximum: 9999 }))

/** A tax year as the command line writes it. */
const YearText = numberText(Year)

/** An edition's number as the command line writes it. */
const EditionText = Schema.BigIntFromString.check(Schema.isGreaterThanOrEqualToBigInt(0n))

/** Prose the owner writes: one line. */
const Prose = Schema.NonEmptyString.check(Schema.isPattern(regex("^[^\\n]+$")))

/** An email address, bare: a local part and a domain, as the ledger holds a sender and a recipient. */
const Address = Schema.TemplateLiteral([Schema.String, "@", Schema.String]).check(
	Schema.isPattern(regex("^[^\\n<>@ ]+@[^\\n<>@ ]+$"))
)
type Address = typeof Address.Type

/** A us-gaap or ifrs-full concept read as r&d. */
const Concept = Schema.String.check(Schema.isPattern(regex("^[A-Za-z][A-Za-z0-9]{0,199}$")))

/** true or false. */
const Flag = Schema.Literals(["true", "false"]).pipe(
	Schema.decodeTo(
		Schema.Boolean,
		SchemaTransformation.transform({
			decode: (text) => text === "true",
			encode: (on): "true" | "false" => (on ? "true" : "false")
		})
	)
)

/** The first trading day a new edition governs and why it is made: every edit's last four arguments. */
const Governs = Schema.Tuple([Schema.Literal("--from"), IsoDay, Schema.Literal("--note"), Prose])

/** One field of a whole: its text as the command line writes it, read and written through its codec. */
type Field<S> = Readonly<{
	set: (whole: S, text: string) => Effect.Effect<S, Schema.SchemaError>
	text: (whole: S) => Effect.Effect<string>
}>

const field = <S, T>(
	value: Schema.Codec<T, string>,
	get: (whole: S) => T,
	put: (whole: S, to: T) => S
): Field<S> => ({
	set: (whole, text) => Effect.map(Schema.decodeEffect(value)(text), (to) => put(whole, to)),
	text: (whole) => Effect.orDie(Schema.encodeEffect(value)(get(whole)))
})

/** Every setting `set` changes and `show` prints, but the year's law, by its key. */
const SETTINGS = [
	"live",
	"decision.gamma",
	"decision.kappa",
	"decision.covariance_window",
	"decision.cliff_from",
	"decision.basis_value",
	"decision.carry_discount",
	"decision.gain_flow",
	"index.size",
	"index.enter",
	"index.stay",
	"index.buffer",
	"index.persist",
	"index.rank_window",
	"ops.max_sold_share",
	"ops.max_sale_share",
	"ops.quote_freshness_seconds",
	"ops.max_spread",
	"ops.max_membership_changes_per_week",
	"alerts.slippage_ceiling",
	"email.from"
] as const

type Setting = (typeof SETTINGS)[number]

/** A number of the decision, by its field. */
const decision = (key: keyof Configuration["decision"]) =>
	field<Configuration, number>(
		numberText(Decision.fields[key]),
		(whole) => whole.decision[key],
		(whole, to) => ({ ...whole, decision: { ...whole.decision, [key]: to } })
	)

/** A number of the index rule, by its field. */
const index = (key: keyof Configuration["index"]) =>
	field<Configuration, number>(
		numberText(IndexRule.fields[key]),
		(whole) => whole.index[key],
		(whole, to) => ({ ...whole, index: { ...whole.index, [key]: to } })
	)

/** An operating limit, by its field, read through its codec. */
const operations = (key: keyof Configuration["operations"], value: Schema.Codec<number, string>) =>
	field<Configuration, number>(
		value,
		(whole) => whole.operations[key],
		(whole, to) => ({ ...whole, operations: { ...whole.operations, [key]: to } })
	)

const FIELDS: Readonly<Record<Setting, Field<Configuration>>> = {
	live: field(
		Flag,
		(whole) => whole.live,
		(whole, live) => ({ ...whole, live })
	),
	"decision.gamma": decision("gamma"),
	"decision.kappa": decision("kappa"),
	"decision.covariance_window": decision("covarianceWindow"),
	"decision.cliff_from": decision("cliffFrom"),
	"decision.basis_value": decision("basisValue"),
	"decision.carry_discount": decision("carryDiscount"),
	"decision.gain_flow": decision("gainFlow"),
	"index.size": index("size"),
	"index.enter": index("enter"),
	"index.stay": index("stay"),
	"index.buffer": index("buffer"),
	"index.persist": index("persist"),
	"index.rank_window": index("rankWindow"),
	"ops.max_sold_share": operations("maxSoldShare", Rate),
	"ops.max_sale_share": operations("maxSaleShare", Rate),
	"ops.quote_freshness_seconds": operations("quoteFreshnessSeconds", Count),
	"ops.max_spread": operations("maxSpread", Rate),
	"ops.max_membership_changes_per_week": operations("maxMembershipChangesPerWeek", Count),
	"alerts.slippage_ceiling": field(
		Positive,
		(whole) => whole.alerts.slippageCeiling,
		(whole, slippageCeiling) => ({ ...whole, alerts: { ...whole.alerts, slippageCeiling } })
	),
	"email.from": field(
		Address,
		(whole) => whole.email.from,
		(whole, from) => ({ ...whole, email: { ...whole.email, from } })
	)
}

/** Every field of a year's law, by its key after `law.<year>.`. */
const LAW_FIELDS = [
	"long_term_after",
	"ordinary_taxable",
	"long_term_top",
	"ordinary",
	"niit",
	"long_term_low",
	"long_term_high",
	"loss_offset",
	"safe_harbor"
] as const

type LawField = (typeof LAW_FIELDS)[number]

const law = <K extends keyof YearLaw["law"]>(
	key: K,
	value: Schema.Codec<YearLaw["law"][K], string>
) =>
	field<YearLaw, YearLaw["law"][K]>(
		value,
		(whole) => whole.law[key],
		(whole, to) => ({ ...whole, law: { ...whole.law, [key]: to } })
	)

const LAW: Readonly<Record<LawField, Field<YearLaw>>> = {
	long_term_after: law("longTermAfter", numberText(TaxLaw.fields.longTermAfter)),
	ordinary_taxable: law("ordinaryTaxable", TaxLaw.fields.ordinaryTaxable),
	long_term_top: law("longTermTop", TaxLaw.fields.longTermTop),
	ordinary: law("ordinary", TaxLaw.fields.ordinary),
	niit: law("niit", TaxLaw.fields.niit),
	long_term_low: law("longTermLow", TaxLaw.fields.longTermLow),
	long_term_high: law("longTermHigh", TaxLaw.fields.longTermHigh),
	loss_offset: law("lossOffset", TaxLaw.fields.lossOffset),
	safe_harbor: field(
		Multiple,
		(whole) => whole.safeHarbor,
		(whole, safeHarbor) => ({ ...whole, safeHarbor })
	)
}

/** A key `set` takes: a setting, or a field of a year's law, `law.<year>.<field>`. */
const Key = Schema.Union([
	Schema.Literals(SETTINGS),
	Schema.TemplateLiteralParser(["law.", Year, ".", Schema.Literals(LAW_FIELDS)])
])

/** A year's law in an edition, or the refusal naming the year it lacks. */
const lawOf = (whole: Configuration, year: number) =>
	Effect.fromOption(Arr.findFirst(whole.laws, (found) => found.year === year)).pipe(
		Effect.mapError(() =>
			CommandRefused.make({
				message: `the latest edition holds no law of ${String(year)}: add law ${String(year)} first`
			})
		)
	)

/** An edition's laws with one year's replaced. */
const withLaw = (whole: Configuration, changed: YearLaw): Configuration => ({
	...whole,
	laws: Arr.map(whole.laws, (found) => (found.year === changed.year ? changed : found))
})

/** The lines `show` prints of a year's law, one per field. */
const lawLines = (year: YearLaw) =>
	Effect.forEach(LAW_FIELDS, (name) =>
		Effect.map(LAW[name].text(year), (text) => `law.${String(year.year)}.${name} = ${text}`)
	)

/** A list of an edition's entries the owner adds to and removes from, each entry under its key. */
type List = Readonly<{
	add: string
	remove: string
	added: (
		whole: Configuration,
		args: ReadonlyArray<string>
	) => Effect.Effect<Configuration, Schema.SchemaError | CommandRefused>
	removed: (
		whole: Configuration,
		name: string,
		args: ReadonlyArray<string>
	) => Effect.Effect<Configuration, Schema.SchemaError | CommandRefused>
	shown: (whole: Configuration, name: string) => Effect.Effect<ReadonlyArray<string>>
}>

/**
 * A list by its entries: the arguments `add` reads an entry from and the key `remove` reads, how an entry is keyed, read
 * from an edition, written back, and printed. Adding an entry under a key the list holds replaces it.
 */
const list = <
	S extends Schema.Top & {
		readonly DecodingServices: never
		readonly Encoded: ReadonlyArray<string>
	},
	E,
	K
>(spec: {
	add: string
	remove: string
	entry: S
	of: (parsed: S["Type"]) => E
	key: Schema.Codec<K, string>
	keyOf: (entry: E) => K
	get: (whole: Configuration) => ReadonlyArray<E>
	put: (
		whole: Configuration,
		entries: ReadonlyArray<E>
	) => Effect.Effect<Configuration, CommandRefused>
	lines: (entry: E) => Effect.Effect<ReadonlyArray<string>>
}): List => ({
	add: spec.add,
	remove: spec.remove,
	added: (whole, args) =>
		Effect.gen(function* () {
			const parsed = yield* Schema.decodeEffect(spec.entry)(args)
			const entry = spec.of(parsed)
			const key = spec.keyOf(entry)
			return yield* spec.put(
				whole,
				Arr.append(
					Arr.filter(spec.get(whole), (found) => spec.keyOf(found) !== key),
					entry
				)
			)
		}),
	removed: (whole, name, args) =>
		Effect.gen(function* () {
			const [key] = yield* Schema.decodeUnknownEffect(Schema.Tuple([spec.key]))(args)
			const kept = Arr.filter(spec.get(whole), (found) => spec.keyOf(found) !== key)
			return kept.length === spec.get(whole).length
				? yield* CommandRefused.make({
						message: `the latest edition holds no ${name} ${Arr.join(args, " ")} to remove`
					})
				: yield* spec.put(whole, kept)
		}),
	shown: (whole, name) =>
		Effect.map(Effect.forEach(spec.get(whole), spec.lines), (lines) => [
			`${name} (${String(spec.get(whole).length)})`,
			...Arr.map(Arr.flatten(lines), (entry) => `  ${entry}`)
		])
})

/** An entry's line: its arguments to `add`. */
const line = (parts: ReadonlyArray<string>) => Effect.succeed([Arr.join(parts, " ")])

/** An entry's line whose prose `add` reads as one argument: its arguments, the prose quoted where it stands. */
const quoted = (prose: string, parts: (quoted: string) => ReadonlyArray<string>) =>
	Effect.map(jsonTextOf(prose), (text) => [Arr.join(parts(text), " ")])

/** The lists of an edition, by the name `add` and `remove` take. */
const LISTS = {
	candidate: list({
		add: "<cik> <ticker>",
		remove: "<cik>",
		entry: Schema.Tuple([Cik, Ticker]),
		of: ([cik, ticker]): Configuration["candidates"][number] => ({ cik, ticker }),
		key: Cik,
		keyOf: (entry) => entry.cik,
		get: (whole) => whole.candidates,
		put: (whole, candidates) => Effect.succeed({ ...whole, candidates }),
		lines: (entry) => line([entry.cik, entry.ticker])
	}),
	identity: list({
		add: "<cik> <primary-ticker> [<alias-cik>...]",
		remove: "<cik>",
		entry: Schema.TupleWithRest(Schema.Tuple([Cik, Ticker]), [Cik]),
		of: ([cik, primaryTicker, ...sameAs]): Identity => ({ cik, primaryTicker, sameAs }),
		key: Cik,
		keyOf: (entry) => entry.cik,
		get: (whole) => whole.identities,
		put: (whole, identities) => Effect.succeed({ ...whole, identities }),
		lines: (entry) => line([entry.cik, entry.primaryTicker, ...entry.sameAs])
	}),
	"rd-override": list({
		add: "<cik> <sentence> <concept> [<concept>...]",
		remove: "<cik>",
		entry: Schema.TupleWithRest(Schema.Tuple([Cik, Prose, Concept]), [Concept]),
		of: ([cik, sentence, concept, ...concepts]): RdOverride => ({
			cik,
			sentence,
			concepts: Arr.prepend(concepts, concept)
		}),
		key: Cik,
		keyOf: (entry) => entry.cik,
		get: (whole) => whole.rdOverrides,
		put: (whole, rdOverrides) => Effect.succeed({ ...whole, rdOverrides }),
		lines: (entry) => quoted(entry.sentence, (sentence) => [entry.cik, sentence, ...entry.concepts])
	}),
	hand: list({
		add: "<ticker> <intensity> <reason>",
		remove: "<ticker>",
		entry: Schema.Tuple([Ticker, Rate, Prose]),
		of: ([ticker, intensity, reason]): HandIntensity => ({ ticker, intensity, reason }),
		key: Ticker,
		keyOf: (entry) => entry.ticker,
		get: (whole) => whole.hand,
		put: (whole, hand) => Effect.succeed({ ...whole, hand }),
		lines: (entry) =>
			quoted(entry.reason, (reason) => [entry.ticker, String(entry.intensity), reason])
	}),
	shares: list({
		add: "<ticker> <shares> <as-of> <reason>",
		remove: "<ticker>",
		entry: Schema.Tuple([Ticker, Count, IsoDay, Prose]),
		of: ([ticker, shares, asOf, reason]): HandShares => ({ ticker, shares, asOf, reason }),
		key: Ticker,
		keyOf: (entry) => entry.ticker,
		get: (whole) => whole.shares,
		put: (whole, shares) => Effect.succeed({ ...whole, shares }),
		lines: (entry) =>
			quoted(entry.reason, (reason) => [
				entry.ticker,
				String(entry.shares),
				isoOf(entry.asOf),
				reason
			])
	}),
	depositary: list({
		add: "<ticker> <ordinary-per-receipt> <reason>",
		remove: "<ticker>",
		entry: Schema.Tuple([Ticker, Positive, Prose]),
		of: ([ticker, ordinaryPerReceipt, reason]): Depositary => ({
			ticker,
			ordinaryPerReceipt,
			reason
		}),
		key: Ticker,
		keyOf: (entry) => entry.ticker,
		get: (whole) => whole.depositaries,
		put: (whole, depositaries) => Effect.succeed({ ...whole, depositaries }),
		lines: (entry) =>
			quoted(entry.reason, (reason) => [entry.ticker, String(entry.ordinaryPerReceipt), reason])
	}),
	listing: list({
		add: "<cik> <ticker> <shares> <price> <intensity>",
		remove: "<cik>",
		entry: Schema.Tuple([Cik, Ticker, Count, Positive, Rate]),
		of: ([cik, ticker, shares, price, intensity]): Listing => ({
			cik,
			ticker,
			shares,
			price,
			intensity
		}),
		key: Cik,
		keyOf: (entry) => entry.cik,
		get: (whole) => whole.listings,
		put: (whole, listings) => Effect.succeed({ ...whole, listings }),
		lines: (entry) =>
			line([
				entry.cik,
				entry.ticker,
				String(entry.shares),
				String(entry.price),
				String(entry.intensity)
			])
	}),
	recipient: list({
		add: "<address>",
		remove: "<address>",
		entry: Schema.Tuple([Address]),
		of: ([to]): Address => to,
		key: Address,
		keyOf: (to) => to,
		get: (whole) => whole.email.to,
		put: (whole, to) =>
			Effect.fromOption(Option.liftPredicate(to, Arr.isReadonlyArrayNonEmpty<Address>)).pipe(
				Effect.mapBoth({
					onFailure: () =>
						CommandRefused.make({
							message: "the emails reach someone: add another recipient first"
						}),
					onSuccess: (reached): Configuration => ({
						...whole,
						email: { ...whole.email, to: reached }
					})
				})
			),
		lines: (to) => line([to])
	}),
	law: list({
		add: "<year> <long-term-after> <ordinary-taxable> <long-term-top> <ordinary> <niit> <long-term-low> <long-term-high> <loss-offset> <safe-harbor>",
		remove: "<year>",
		entry: Schema.Tuple([
			YearText,
			numberText(TaxLaw.fields.longTermAfter),
			TaxLaw.fields.ordinaryTaxable,
			TaxLaw.fields.longTermTop,
			TaxLaw.fields.ordinary,
			TaxLaw.fields.niit,
			TaxLaw.fields.longTermLow,
			TaxLaw.fields.longTermHigh,
			TaxLaw.fields.lossOffset,
			Multiple
		]),
		of: ([
			year,
			longTermAfter,
			ordinaryTaxable,
			longTermTop,
			ordinary,
			niit,
			longTermLow,
			longTermHigh,
			lossOffset,
			safeHarbor
		]): YearLaw => ({
			year,
			law: {
				longTermAfter,
				ordinaryTaxable,
				longTermTop,
				ordinary,
				niit,
				longTermLow,
				longTermHigh,
				lossOffset
			},
			safeHarbor
		}),
		key: YearText,
		keyOf: (entry) => entry.year,
		get: (whole) => whole.laws,
		put: (whole, laws) => Effect.succeed({ ...whole, laws }),
		lines: lawLines
	})
} as const satisfies Readonly<Record<string, List>>

type ListName = keyof typeof LISTS

const LIST_NAMES: Arr.NonEmptyReadonlyArray<ListName> = [
	"candidate",
	"identity",
	"rd-override",
	"hand",
	"shares",
	"depositary",
	"listing",
	"recipient",
	"law"
]

/** The New York day it is now: the day a new edition is made on, and the day `show` and `facts` read. */
const today = Effect.map(DateTime.now, marketDayOf)

const byNumber = Order.mapInput(Order.BigInt, (header: EditionHeader) => header.edition)

/** What became of a write, or the ledger's refusal of it by the laws it broke. */
const reported = (written: Written, what: string) =>
	Option.match(refusalOf(written), {
		onNone: () => Console.log(`${what}: ${written.kind}`),
		onSome: (why) =>
			Effect.fail(CommandRefused.make({ message: `the ledger refused ${what}: ${why}` }))
	})

/**
 * Makes the next edition, a copy of the latest with one change, made today and governing from the day the owner names,
 * for the reason the owner gives.
 */
const nextEdition = Effect.fn("rdx25.owner.next")(function* (
	args: ReadonlyArray<string>,
	change: (
		latest: Configuration,
		args: ReadonlyArray<string>
	) => Effect.Effect<Configuration, Schema.SchemaError | CommandRefused>
) {
	const [changing, governing] = Arr.splitAt(args, args.length - Governs.elements.length)
	const [, from, , note] = yield* Schema.decodeUnknownEffect(Governs)(governing)
	const headers = yield* editions()
	const latest = yield* Effect.fromOption(Arr.last(Arr.sort(headers, byNumber))).pipe(
		Effect.mapError(() =>
			CommandRefused.make({
				message: "the ledger holds no edition yet: the cutover's seed makes edition 0"
			})
		)
	)
	const current = yield* edition(latest)
	const changed = yield* change(current, changing)
	const number: bigint = latest.edition + 1n
	const made = yield* today
	const written = yield* edit({ ...changed, header: { edition: number, made, from, note } })
	return yield* reported(written, `edition ${String(number)}`)
})

/** An edition's header, on one line, and its note on the next. */
const headerLines = (header: EditionHeader) => [
	`edition ${String(header.edition)}: made ${isoOf(header.made)}, governs from ${isoOf(header.from)}`,
	`  ${header.note}`
]

/** An edition whole, readably: its header, every setting and law field by its key, and every list by its entries. */
const shown = Effect.fn("rdx25.owner.shown")(function* (configuration: Configuration) {
	const settings = yield* Effect.forEach(SETTINGS, (name) =>
		Effect.map(FIELDS[name].text(configuration), (text) => `${name} = ${text}`)
	)
	const lists = yield* Effect.forEach(LIST_NAMES, (name) => LISTS[name].shown(configuration, name))
	return Arr.join([...headerLines(configuration.header), ...settings, ...Arr.flatten(lists)], "\n")
})

/** The fact of each year that stands on a day, by the year. */
const standingByYear = <A extends Readonly<{ year: number; asOf: Day }>>(
	rows: ReadonlyArray<A>,
	day: Day
): ReadonlyArray<A> =>
	Arr.flatMap(Arr.sort(Arr.dedupe(Arr.map(rows, (row) => row.year)), Order.Number), (year) =>
		Option.toArray(
			standing(
				Arr.filter(rows, (row) => row.year === year),
				day
			)
		)
	)

/** The fact of each year and character that stands on a day. */
const standingByCharacter = (rows: Facts["carriedIn"], day: Day) =>
	Arr.flatMap(CHARACTERS, (character) =>
		standingByYear(
			Arr.filter(rows, (row) => row.character === character),
			day
		)
	)

const asOf = (dollars: BigDecimal.BigDecimal, day: Day) =>
	`${BigDecimal.format(dollars)} (as of ${isoOf(day)})`

/** The owner's facts that stand on a day, one per line, and every IPO request. */
const factLines = (stated: Facts, day: Day): ReadonlyArray<string> => [
	`facts standing on ${isoOf(day)}`,
	...Arr.map(
		standingByYear(stated.lastYearTax, day),
		(fact) => `last-year-tax ${String(fact.year)} = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		standingByYear(stated.withheld, day),
		(fact) => `withheld ${String(fact.year)} = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		standingByYear(stated.dividends, day),
		(fact) => `dividends ${String(fact.year)} = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		standingByCharacter(stated.carriedIn, day),
		(fact) => `carried-in ${String(fact.year)} ${fact.character} = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		standingByCharacter(stated.realizedOutside, day),
		(fact) =>
			`realized-outside ${String(fact.year)} ${fact.character} = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		Option.toArray(standing(stated.roth, day)),
		(fact) => `roth = ${asOf(fact.dollars, fact.asOf)}`
	),
	...Arr.map(
		stated.requests,
		(request) =>
			`request ${request.ticker} ${request.cik} ${BigDecimal.format(request.dollars)}: made ${isoOf(request.made)}, ipo ${isoOf(request.ipo)}`
	)
]

/** Facts none of which the owner states. */
const NONE_STATED: Facts = {
	lastYearTax: [],
	withheld: [],
	carriedIn: [],
	realizedOutside: [],
	dividends: [],
	roth: [],
	requests: []
}

const AsOf = [Schema.Literal("--as-of"), IsoDay] as const

/** A fact of the return the owner states, as `fact` reads it. */
const Fact = Schema.Union([
	Schema.Tuple([
		Schema.Literals(["last-year-tax", "withheld", "dividends"]),
		YearText,
		Holding,
		...AsOf
	]),
	Schema.Tuple([
		Schema.Literal("carried-in"),
		YearText,
		Schema.Literals(CHARACTERS),
		Holding,
		...AsOf
	]),
	Schema.Tuple([
		Schema.Literal("realized-outside"),
		YearText,
		Schema.Literals(CHARACTERS),
		Schema.BigDecimalFromString,
		...AsOf
	]),
	Schema.Tuple([Schema.Literal("roth"), Holding, ...AsOf])
])

/** The facts one stated fact adds. */
const statedOf = (fact: typeof Fact.Type): Facts => {
	switch (fact[0]) {
		case "last-year-tax":
			return { ...NONE_STATED, lastYearTax: [{ year: fact[1], asOf: fact[4], dollars: fact[2] }] }
		case "withheld":
			return { ...NONE_STATED, withheld: [{ year: fact[1], asOf: fact[4], dollars: fact[2] }] }
		case "dividends":
			return { ...NONE_STATED, dividends: [{ year: fact[1], asOf: fact[4], dollars: fact[2] }] }
		case "carried-in":
			return {
				...NONE_STATED,
				carriedIn: [{ year: fact[1], character: fact[2], asOf: fact[5], dollars: fact[3] }]
			}
		case "realized-outside":
			return {
				...NONE_STATED,
				realizedOutside: [{ year: fact[1], character: fact[2], asOf: fact[5], dollars: fact[3] }]
			}
		case "roth":
			return { ...NONE_STATED, roth: [{ asOf: fact[3], dollars: fact[1] }] }
	}
}

/** An IPO Access request the owner made, as `request` reads it. */
const Request = Schema.Tuple([Ticker, Cik, Dollars, IsoDay, Schema.Literal("--made"), IsoDay])

const GOVERNS = "--from <YYYY-MM-DD> --note <text>"

/** Every command of the owner's door, by its name: its usage lines after the name, and what it does with its arguments. */
const COMMANDS = {
	editions: {
		usage: [""],
		run: (args: ReadonlyArray<string>) =>
			Effect.gen(function* () {
				yield* Schema.decodeUnknownEffect(Schema.Tuple([]))(args)
				const made = yield* editions()
				const headers = Arr.sort(made, byNumber)
				yield* Console.log(Arr.join(Arr.flatMap(headers, headerLines), "\n"))
			})
	},
	show: {
		usage: ["[<edition>]"],
		run: (args: ReadonlyArray<string>) =>
			Effect.gen(function* () {
				const parsed = yield* Schema.decodeUnknownEffect(
					Schema.Union([Schema.Tuple([]), Schema.Tuple([EditionText])])
				)(args)
				const named = Arr.head(parsed)
				const headers = yield* editions()
				const day = yield* today
				const header = yield* Effect.fromOption(
					Option.match(named, {
						onNone: () => inForce(headers, day),
						onSome: (number) => Arr.findFirst(headers, (found) => found.edition === number)
					})
				).pipe(
					Effect.mapError(() =>
						CommandRefused.make({
							message: Option.match(named, {
								onNone: () => `no edition is in force on ${isoOf(day)}`,
								onSome: (number) => `the ledger holds no edition ${String(number)}`
							})
						})
					)
				)
				const configuration = yield* edition(header)
				const text = yield* shown(configuration)
				yield* Console.log(text)
			})
	},
	set: {
		usage: [`<key> <value> ${GOVERNS}`],
		run: (args: ReadonlyArray<string>) =>
			nextEdition(args, (latest, changing) =>
				Effect.gen(function* () {
					const [key, value] = yield* Schema.decodeUnknownEffect(
						Schema.Tuple([Key, Schema.String])
					)(changing)
					if (typeof key === "string") {
						return yield* FIELDS[key].set(latest, value)
					}
					const [, year, , name] = key
					const current = yield* lawOf(latest, year)
					const changed = yield* LAW[name].set(current, value)
					return withLaw(latest, changed)
				})
			)
	},
	add: {
		usage: Arr.map(LIST_NAMES, (name) => `${name} ${LISTS[name].add} ${GOVERNS}`),
		run: (args: ReadonlyArray<string>) =>
			nextEdition(args, (latest, changing) =>
				Effect.gen(function* () {
					const [name, ...entry] = yield* Schema.decodeUnknownEffect(
						Schema.TupleWithRest(Schema.Tuple([Schema.Literals(LIST_NAMES)]), [Schema.String])
					)(changing)
					return yield* LISTS[name].added(latest, entry)
				})
			)
	},
	remove: {
		usage: Arr.map(LIST_NAMES, (name) => `${name} ${LISTS[name].remove} ${GOVERNS}`),
		run: (args: ReadonlyArray<string>) =>
			nextEdition(args, (latest, changing) =>
				Effect.gen(function* () {
					const [name, ...key] = yield* Schema.decodeUnknownEffect(
						Schema.TupleWithRest(Schema.Tuple([Schema.Literals(LIST_NAMES)]), [Schema.String])
					)(changing)
					return yield* LISTS[name].removed(latest, name, key)
				})
			)
	},
	fact: {
		usage: [
			"last-year-tax|withheld|dividends <year> <dollars> --as-of <YYYY-MM-DD>",
			"carried-in|realized-outside <year> short|long <dollars> --as-of <YYYY-MM-DD>",
			"roth <dollars> --as-of <YYYY-MM-DD>"
		],
		run: (args: ReadonlyArray<string>) =>
			Effect.gen(function* () {
				const fact = yield* Schema.decodeUnknownEffect(Fact)(args)
				const written = yield* state(statedOf(fact))
				return yield* reported(written, Arr.join(args, " "))
			})
	},
	request: {
		usage: ["<ticker> <cik> <dollars> <ipo-day> --made <YYYY-MM-DD>"],
		run: (args: ReadonlyArray<string>) =>
			Effect.gen(function* () {
				const [ticker, cik, dollars, ipo, , made] = yield* Schema.decodeUnknownEffect(Request)(args)
				const written = yield* state({
					...NONE_STATED,
					requests: [{ cik, made, ticker, dollars, ipo }]
				})
				return yield* reported(written, `the request for ${ticker}`)
			})
	},
	facts: {
		usage: [""],
		run: (args: ReadonlyArray<string>) =>
			Effect.gen(function* () {
				yield* Schema.decodeUnknownEffect(Schema.Tuple([]))(args)
				const stated = yield* facts()
				const day = yield* today
				yield* Console.log(Arr.join(factLines(stated, day), "\n"))
			})
	}
} as const

type CommandName = keyof typeof COMMANDS

const COMMAND_NAMES: Arr.NonEmptyReadonlyArray<CommandName> = [
	"editions",
	"show",
	"set",
	"add",
	"remove",
	"fact",
	"request",
	"facts"
]

/** Every command's usage, one line each. */
const USAGE = Arr.join(
	Arr.flatMap(COMMAND_NAMES, (name) =>
		Arr.map(COMMANDS[name].usage, (usage) =>
			Arr.join(
				Arr.filter(["node packages/bot/src/owner.ts", name, usage], (part) => part !== ""),
				" "
			)
		)
	),
	"\n"
)

/**
 * `node packages/bot/src/owner.ts <command>`: the owner's one door to the configuration and the facts of the return, as
 * the owner's login. A change to the configuration is a new edition, a copy of the latest with that one change, made
 * today and governing from the day it names; a fact is stated as of its day, and the latest stated stands. Arguments it
 * cannot read print every command's usage.
 */
const program = Effect.gen(function* () {
	const [name, ...args] = yield* Schema.decodeUnknownEffect(
		Schema.TupleWithRest(Schema.Tuple([Schema.Literals(COMMAND_NAMES)]), [Schema.String])
	)(commandArguments())
	return yield* COMMANDS[name].run(args)
}).pipe(Effect.tapErrorTag("SchemaError", () => Console.error(USAGE)))

const OwnerLive = Layer.unwrap(Effect.map(ownerEnvironment, (env) => ownerLayer(env.ledger)))

program.pipe(
	Effect.provide(
		OwnerLive.pipe(Layer.provideMerge(Layer.merge(NodeServices.layer, FetchHttpClient.layer)))
	),
	NodeRuntime.runMain
)
