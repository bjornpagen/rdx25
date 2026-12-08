import { marketDayOf } from "@rdx25/adapters/time"
import {
	CHARACTERS,
	type ByCharacter,
	type Character,
	type Day,
	type Ticker,
	yearOf
} from "@rdx25/core/model"
import type { Policy } from "@rdx25/core/policy"
import type { HandCount } from "@rdx25/core/universe"
import {
	type AlertLimits,
	type Configuration,
	inForce,
	type Listing,
	type Operations,
	type RdOverride
} from "@rdx25/ledger/configuration"
import { type Facts, type IpoRequest, standing } from "@rdx25/ledger/facts"
import { Array as Arr, type BigDecimal, DateTime, Effect, Option, Result, Schema } from "effect"
import type { Identities } from "#identity.ts"
import { LedgerStore } from "#store.ts"

/**
 * The owner's facts of the day's tax year (§4.2, §8.2), each as it stands on the day: last year's tax, tax
 * withholding so far, the safe harbor's multiple, the losses carried in and the gains realized outside the account by
 * character, and the qualified dividends paid so far.
 */
export type TaxFacts = Readonly<{
	year: number
	lastYearTax: BigDecimal.BigDecimal
	withheld: BigDecimal.BigDecimal
	safeHarbor: BigDecimal.BigDecimal
	carriedIn: ByCharacter
	realizedOutside: ByCharacter
	dividends: BigDecimal.BigDecimal
}>

/**
 * Everything a run of a day is configured by, as it stands on the day: the edition in force and the owner's facts that
 * stand, each read once from the ledger.
 */
export type Settings = Readonly<{
	edition: bigint
	policy: Policy
	live: boolean
	roth: BigDecimal.BigDecimal
	tax: TaxFacts
	email: Configuration["email"]
	ops: Operations
	alerts: AlertLimits
	candidates: Configuration["candidates"]
	rdOverrides: ReadonlyArray<RdOverride>
	hand: ReadonlyMap<Ticker, number>
	shareCounts: ReadonlyMap<Ticker, HandCount>
	depositary: ReadonlyMap<Ticker, number>
	identities: Identities
	requests: ReadonlyArray<IpoRequest>
	listings: ReadonlyArray<Listing>
}>

/** What the ledger does not state for a day, which a run of it needs: no edition yet, no law of its year, or facts. */
export class SettingsIncomplete extends Schema.TaggedError<
	SettingsIncomplete,
	{ readonly brand: unique symbol }
>()("SettingsIncomplete", { day: Schema.Finite, missing: Schema.NonEmptyArray(Schema.String) }) {}

/** The fact of a year that stands on a day, or the name of the fact the owner has not stated. */
const yearFact = (
	name: string,
	rows: ReadonlyArray<Readonly<{ year: number; asOf: Day; dollars: BigDecimal.BigDecimal }>>,
	year: number,
	day: Day
): Result.Result<BigDecimal.BigDecimal, string> =>
	Result.fromOption(
		Option.map(
			standing(
				Arr.filter(rows, (row) => row.year === year),
				day
			),
			(fact) => fact.dollars
		),
		() => `${name} of ${String(year)}`
	)

/** The facts of a year by character that stand on a day, or the names of those the owner has not stated. */
const characterFacts = (
	name: string,
	rows: Facts["carriedIn"],
	year: number,
	day: Day
): Result.Result<ByCharacter, ReadonlyArray<string>> => {
	const each = Arr.map(CHARACTERS, (character: Character) =>
		yearFact(
			`${name} (${character})`,
			Arr.filter(rows, (row) => row.character === character),
			year,
			day
		)
	)
	const [found, missing] = Arr.separate(each)
	return Arr.isReadonlyArrayNonEmpty(missing)
		? Result.fail(missing)
		: Result.succeed({ short: Arr.getUnsafe(found, 0), long: Arr.getUnsafe(found, 1) })
}

/**
 * The settings of a day from the edition in force on it and the owner's facts, or what the ledger does not state that
 * the day needs: the law of the day's year, and each fact of the return as it stands on the day.
 */
export const settingsOf = (
	configuration: Configuration,
	stated: Facts,
	day: Day
): Result.Result<Settings, SettingsIncomplete> => {
	const year = yearOf(day)
	const law = Result.fromOption(
		Arr.findFirst(configuration.laws, (found) => found.year === year),
		() => `the law of ${String(year)}`
	)
	const singly = {
		law,
		lastYearTax: yearFact("last year's tax", stated.lastYearTax, year, day),
		withheld: yearFact("withholding", stated.withheld, year, day),
		dividends: yearFact("qualified dividends", stated.dividends, year, day),
		roth: Result.fromOption(
			Option.map(standing(stated.roth, day), (fact) => fact.dollars),
			() => "Roth IRA balance"
		)
	}
	const carriedIn = characterFacts("carried-in loss", stated.carriedIn, year, day)
	const realizedOutside = characterFacts(
		"gains realized outside",
		stated.realizedOutside,
		year,
		day
	)
	const missing = [
		...Arr.getSomes([
			Result.getFailure(singly.law),
			Result.getFailure(singly.lastYearTax),
			Result.getFailure(singly.withheld),
			Result.getFailure(singly.dividends),
			Result.getFailure(singly.roth)
		]),
		...Arr.flatten(Arr.getSomes([Result.getFailure(carriedIn), Result.getFailure(realizedOutside)]))
	]
	const incomplete = (first: string) =>
		SettingsIncomplete.make({
			day,
			missing: Arr.isReadonlyArrayNonEmpty(missing) ? missing : [first]
		})
	return Result.all({
		...singly,
		carriedIn: Result.mapError(carriedIn, Arr.join(", ")),
		realizedOutside: Result.mapError(realizedOutside, Arr.join(", "))
	}).pipe(
		Result.mapError(incomplete),
		Result.map((found): Settings => ({
			edition: configuration.header.edition,
			policy: { index: configuration.index, decision: configuration.decision, tax: found.law.law },
			live: configuration.live,
			roth: found.roth,
			tax: {
				year,
				lastYearTax: found.lastYearTax,
				withheld: found.withheld,
				safeHarbor: found.law.safeHarbor,
				carriedIn: found.carriedIn,
				realizedOutside: found.realizedOutside,
				dividends: found.dividends
			},
			email: configuration.email,
			ops: configuration.operations,
			alerts: configuration.alerts,
			candidates: configuration.candidates,
			rdOverrides: configuration.rdOverrides,
			hand: new Map(
				Arr.map(configuration.hand, (entry) => [entry.ticker, entry.intensity] as const)
			),
			shareCounts: new Map(
				Arr.map(
					configuration.shares,
					(entry) => [entry.ticker, { end: entry.asOf, shares: entry.shares }] as const
				)
			),
			depositary: new Map(
				Arr.map(
					configuration.depositaries,
					(entry) => [entry.ticker, entry.ordinaryPerReceipt] as const
				)
			),
			identities: {
				of: new Map(
					Arr.flatMap(configuration.identities, (identity) =>
						Arr.map(identity.sameAs, (same) => [same, identity.cik] as const)
					)
				),
				primary: new Map(
					Arr.map(
						configuration.identities,
						(identity) => [identity.cik, identity.primaryTicker] as const
					)
				)
			},
			requests: stated.requests,
			listings: configuration.listings
		}))
	)
}

/**
 * A day's settings as the bot's login reads them: the edition in force on the day, whole, and the owner's facts, in
 * three reads, the facts beside the edition's two; or what the ledger does not state that the day needs.
 */
export const readSettings = Effect.fn("rdx25.bot.settings")(function* (day: Day) {
	const store = yield* LedgerStore
	const { configuration, stated } = yield* Effect.all(
		{
			configuration: store.editions.pipe(
				Effect.flatMap((headers) =>
					Effect.fromOption(inForce(headers, day)).pipe(
						Effect.mapError(() =>
							SettingsIncomplete.make({ day, missing: ["an edition in force"] })
						)
					)
				),
				Effect.flatMap(store.edition)
			),
			stated: store.facts
		},
		{ concurrency: "unbounded" }
	)
	return yield* Effect.fromResult(settingsOf(configuration, stated, day))
})

/**
 * Today's settings, in New York: the configuration in force on the trading day of now, for a program whose days run
 * under it without being that day, the simulator's.
 */
export const settingsToday = Effect.flatMap(DateTime.now, (now) =>
	now.pipe(marketDayOf, readSettings)
)
