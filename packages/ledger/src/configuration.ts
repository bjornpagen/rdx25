import type * as g from "@bjornpagen/grizzle"
import { Cik, type Day, Ticker } from "@rdx25/core/model"
import type { Decision, IndexRule, TaxLaw } from "@rdx25/core/policy"
import { Array as Arr, type BigDecimal, Option, Order } from "effect"
import { editionOf } from "#config.ts"
import {
	cikOf,
	countOf,
	FACTOR_SCALE,
	factorOf,
	FRACTION_SCALE,
	fractionOf,
	holdingOf,
	taxYearOf,
	tickerOf
} from "#domains.ts"
import {
	calendarOf,
	dayOfCalendar,
	decimalOf,
	numberOf,
	numericOf,
	numericOfNumber
} from "#wire.ts"

/** An edition's header: its number, the day it was made, the first trading day it governs, and why it was made. */
export type EditionHeader = Readonly<{
	edition: bigint
	made: Day
	from: Day
	note: string
}>

/** The operating limits of §8 and §5. */
export type Operations = Readonly<{
	maxSoldShare: number
	maxSaleShare: number
	quoteFreshnessSeconds: number
	maxSpread: number
	maxMembershipChangesPerWeek: number
}>

/** The limit the emails alert past (§8.2): rolling slippage above the ceiling, in log basis points, an estimate. */
export type AlertLimits = Readonly<{ slippageCeiling: number }>

/** A tax year's law (§4.2, §6.2), and the multiple of last year's tax that is the safe harbor (§8.2). */
export type YearLaw = Readonly<{ year: number; law: TaxLaw; safeHarbor: BigDecimal.BigDecimal }>

/** An issuer known by several CIKs: the one it is recorded under, the others the same as it, and its primary ticker. */
export type Identity = Readonly<{ cik: Cik; sameAs: ReadonlyArray<Cik>; primaryTicker: Ticker }>

/** An issuer whose r&d SEC's facts misstate: the concepts its r&d is read from instead, and why. */
export type RdOverride = Readonly<{
	cik: Cik
	concepts: Arr.NonEmptyReadonlyArray<string>
	sentence: string
}>

/** An r&d intensity set by hand for a ticker no filing states, and why. */
export type HandIntensity = Readonly<{ ticker: Ticker; intensity: number; reason: string }>

/** A count of shares set by hand for a ticker, as of the day it was true, and why. */
export type HandShares = Readonly<{ ticker: Ticker; shares: number; asOf: Day; reason: string }>

/** A depositary receipt: how many ordinary shares one receipt holds, and why. */
export type Depositary = Readonly<{ ticker: Ticker; ordinaryPerReceipt: number; reason: string }>

/** An issuer listed so recently that no filing states its shares: its shares, its price and its r&d intensity. */
export type Listing = Readonly<{
	cik: Cik
	ticker: Ticker
	shares: number
	price: number
	intensity: number
}>

/** An email address, as the ledger types its fields: a local part and a domain, bare (domains.ts). */
export type Address = `${string}@${string}`

/** An edition whole, as core reads it: every rule and number of the strategy and of the bot's operation. */
export type Configuration = Readonly<{
	header: EditionHeader
	live: boolean
	decision: Decision
	index: IndexRule
	operations: Operations
	alerts: AlertLimits
	email: Readonly<{ from: Address; to: Arr.NonEmptyReadonlyArray<Address> }>
	laws: ReadonlyArray<YearLaw>
	candidates: ReadonlyArray<Readonly<{ cik: Cik; ticker: Ticker }>>
	identities: ReadonlyArray<Identity>
	rdOverrides: ReadonlyArray<RdOverride>
	hand: ReadonlyArray<HandIntensity>
	shares: ReadonlyArray<HandShares>
	depositaries: ReadonlyArray<Depositary>
	listings: ReadonlyArray<Listing>
}>

/** An edition's header as the ledger delivers it. */
type HeaderRow = Readonly<{
	edition: bigint
	made: g.CalendarDate
	from: g.CalendarDate
	note: string
}>

/** An edition read whole, as each login's `edition` delivers it. */
type EditionRows = Readonly<{
	trading: ReadonlyArray<Readonly<{ live: boolean }>>
	decision: ReadonlyArray<
		Readonly<{
			gamma: g.Numeric
			kappa: g.Numeric
			covarianceWindow: bigint
			cliffFrom: bigint
			basisValue: g.Numeric
			carryDiscount: g.Numeric
			gainFlow: g.Numeric
		}>
	>
	indexRule: ReadonlyArray<
		Readonly<{
			size: bigint
			enter: g.Numeric
			stay: g.Numeric
			buffer: bigint
			persist: bigint
			rankWindow: bigint
		}>
	>
	operations: ReadonlyArray<
		Readonly<{
			maxSoldShare: g.Numeric
			maxSaleShare: g.Numeric
			quoteFreshnessSeconds: bigint
			maxSpread: g.Numeric
			maxMembershipChangesPerWeek: bigint
		}>
	>
	alerts: ReadonlyArray<Readonly<{ slippageCeiling: g.Numeric }>>
	sender: ReadonlyArray<Readonly<{ from: Address }>>
	recipients: ReadonlyArray<Readonly<{ to: Address }>>
	laws: ReadonlyArray<
		Readonly<{
			year: number
			longTermAfter: bigint
			ordinaryTaxable: g.Numeric
			longTermTop: g.Numeric
			ordinary: g.Numeric
			niit: g.Numeric
			longTermLow: g.Numeric
			longTermHigh: g.Numeric
			lossOffset: g.Numeric
			safeHarbor: g.Numeric
		}>
	>
	candidates: ReadonlyArray<Readonly<{ cik: string; ticker: string }>>
	identities: ReadonlyArray<Readonly<{ cik: string; primaryTicker: string }>>
	aliases: ReadonlyArray<Readonly<{ cik: string; of: string }>>
	rdOverrides: ReadonlyArray<Readonly<{ cik: string; sentence: string }>>
	rdConcepts: ReadonlyArray<Readonly<{ cik: string; concept: string }>>
	handIntensities: ReadonlyArray<Readonly<{ ticker: string; intensity: g.Numeric; reason: string }>>
	handShares: ReadonlyArray<
		Readonly<{ ticker: string; shares: bigint; asOf: g.CalendarDate; reason: string }>
	>
	depositaries: ReadonlyArray<
		Readonly<{ ticker: string; ordinaryPerReceipt: g.Numeric; reason: string }>
	>
	listings: ReadonlyArray<
		Readonly<{
			cik: string
			ticker: string
			shares: bigint
			price: g.Numeric
			intensity: g.Numeric
		}>
	>
}>

/**
 * The one row of a relation an edition holds exactly once, which its mirror of the edition's header guarantees: a read
 * with none is a broken contract, a defect.
 */
const one = <A>(rows: ReadonlyArray<A>): A => Option.getOrThrow(Arr.head(rows))

/**
 * The rows a family holds, at least one, which its count and its check guarantee: a read with none is a broken
 * contract, a defect.
 */
const some = <A>(rows: ReadonlyArray<A>): Arr.NonEmptyReadonlyArray<A> =>
	Option.getOrThrow(Option.liftPredicate(rows, Arr.isReadonlyArrayNonEmpty<A>))

/** The 17 edition parameters shared by owner, ingest, and bot when reading one edition whole. */
export const editionParams = (edition: bigint) => {
	const number = editionOf(edition)
	return {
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
	} as const
}

/** An edition's header as core reads it. */
export const headerOf = (row: HeaderRow): EditionHeader => ({
	edition: row.edition,
	made: dayOfCalendar(row.made),
	from: dayOfCalendar(row.from),
	note: row.note
})

/** An edition read whole, as core reads it, under its header. */
export const configurationOf = (header: HeaderRow, rows: EditionRows): Configuration => {
	const decision = one(rows.decision)
	const index = one(rows.indexRule)
	const operations = one(rows.operations)
	const alerts = one(rows.alerts)
	return {
		header: headerOf(header),
		live: one(rows.trading).live,
		decision: {
			gamma: numberOf(decision.gamma),
			kappa: numberOf(decision.kappa),
			covarianceWindow: Number(decision.covarianceWindow),
			cliffFrom: Number(decision.cliffFrom),
			basisValue: numberOf(decision.basisValue),
			carryDiscount: numberOf(decision.carryDiscount),
			gainFlow: numberOf(decision.gainFlow)
		},
		index: {
			size: Number(index.size),
			enter: numberOf(index.enter),
			stay: numberOf(index.stay),
			buffer: Number(index.buffer),
			persist: Number(index.persist),
			rankWindow: Number(index.rankWindow)
		},
		operations: {
			maxSoldShare: numberOf(operations.maxSoldShare),
			maxSaleShare: numberOf(operations.maxSaleShare),
			quoteFreshnessSeconds: Number(operations.quoteFreshnessSeconds),
			maxSpread: numberOf(operations.maxSpread),
			maxMembershipChangesPerWeek: Number(operations.maxMembershipChangesPerWeek)
		},
		alerts: {
			slippageCeiling: numberOf(alerts.slippageCeiling)
		},
		email: {
			from: one(rows.sender).from,
			to: some(Arr.map(rows.recipients, (row) => row.to))
		},
		laws: Arr.map(rows.laws, (row) => ({
			year: row.year,
			law: {
				longTermAfter: Number(row.longTermAfter),
				ordinaryTaxable: decimalOf(row.ordinaryTaxable),
				longTermTop: decimalOf(row.longTermTop),
				ordinary: decimalOf(row.ordinary),
				niit: decimalOf(row.niit),
				longTermLow: decimalOf(row.longTermLow),
				longTermHigh: decimalOf(row.longTermHigh),
				lossOffset: decimalOf(row.lossOffset)
			},
			safeHarbor: decimalOf(row.safeHarbor)
		})),
		candidates: Arr.map(rows.candidates, (row) => ({
			cik: Cik.make(row.cik),
			ticker: Ticker.make(row.ticker)
		})),
		identities: Arr.map(rows.identities, (row) => ({
			cik: Cik.make(row.cik),
			sameAs: Arr.flatMap(rows.aliases, (alias) =>
				alias.of === row.cik ? [Cik.make(alias.cik)] : []
			),
			primaryTicker: Ticker.make(row.primaryTicker)
		})),
		rdOverrides: Arr.map(rows.rdOverrides, (row) => ({
			cik: Cik.make(row.cik),
			concepts: some(
				Arr.flatMap(rows.rdConcepts, (concept) =>
					concept.cik === row.cik ? [concept.concept] : []
				)
			),
			sentence: row.sentence
		})),
		hand: Arr.map(rows.handIntensities, (row) => ({
			ticker: Ticker.make(row.ticker),
			intensity: numberOf(row.intensity),
			reason: row.reason
		})),
		shares: Arr.map(rows.handShares, (row) => ({
			ticker: Ticker.make(row.ticker),
			shares: Number(row.shares),
			asOf: dayOfCalendar(row.asOf),
			reason: row.reason
		})),
		depositaries: Arr.map(rows.depositaries, (row) => ({
			ticker: Ticker.make(row.ticker),
			ordinaryPerReceipt: numberOf(row.ordinaryPerReceipt),
			reason: row.reason
		})),
		listings: Arr.map(rows.listings, (row) => ({
			cik: Cik.make(row.cik),
			ticker: Ticker.make(row.ticker),
			shares: Number(row.shares),
			price: numberOf(row.price),
			intensity: numberOf(row.intensity)
		}))
	}
}

const byNumber = Order.mapInput(Order.BigInt, (header: EditionHeader) => header.edition)

/**
 * The edition in force on a day: the latest whose first day is on or before it. An edition made later supersedes an
 * earlier one from its own first day, so a day keeps the edition it was decided under. None before the first edition's.
 */
export const inForce = (
	editions: ReadonlyArray<EditionHeader>,
	day: Day
): Option.Option<EditionHeader> =>
	Arr.last(
		Arr.sort(
			Arr.filter(editions, (header) => header.from <= day),
			byNumber
		)
	)

/**
 * An edition's rows as the owner's `edit` writes them, whole: its header and every relation, each row at the edition's
 * number. Floating rates are stored as their shortest decimal text, which reads back to the same float.
 */
export const editionRowsOf = (configuration: Configuration) => {
	const edition = editionOf(configuration.header.edition)
	const fraction = (value: number) => fractionOf(numericOfNumber(value, FRACTION_SCALE))
	const factor = (value: number) => factorOf(numericOfNumber(value, FACTOR_SCALE))
	const count = (value: number) => countOf(BigInt(value))
	const holding = (value: BigDecimal.BigDecimal) => value.pipe(numericOf, holdingOf)
	return {
		Edition: [
			{
				edition,
				made: calendarOf(configuration.header.made),
				from: calendarOf(configuration.header.from),
				note: configuration.header.note
			}
		],
		Trading: [{ edition, live: configuration.live }],
		Decision: [
			{
				edition,
				gamma: factor(configuration.decision.gamma),
				kappa: fraction(configuration.decision.kappa),
				covarianceWindow: count(configuration.decision.covarianceWindow),
				cliffFrom: count(configuration.decision.cliffFrom),
				basisValue: fraction(configuration.decision.basisValue),
				carryDiscount: fraction(configuration.decision.carryDiscount),
				gainFlow: fraction(configuration.decision.gainFlow)
			}
		],
		IndexRule: [
			{
				edition,
				size: count(configuration.index.size),
				enter: fraction(configuration.index.enter),
				stay: fraction(configuration.index.stay),
				buffer: count(configuration.index.buffer),
				persist: count(configuration.index.persist),
				rankWindow: count(configuration.index.rankWindow)
			}
		],
		Operations: [
			{
				edition,
				maxSoldShare: fraction(configuration.operations.maxSoldShare),
				maxSaleShare: fraction(configuration.operations.maxSaleShare),
				quoteFreshnessSeconds: count(configuration.operations.quoteFreshnessSeconds),
				maxSpread: fraction(configuration.operations.maxSpread),
				maxMembershipChangesPerWeek: count(configuration.operations.maxMembershipChangesPerWeek)
			}
		],
		Alerts: [
			{
				edition,
				slippageCeiling: factor(configuration.alerts.slippageCeiling)
			}
		],
		Sender: [{ edition, from: configuration.email.from }],
		Recipient: Arr.map(Arr.fromIterable(configuration.email.to), (to) => ({ edition, to })),
		Law: Arr.map(configuration.laws, ({ year, law, safeHarbor }) => ({
			edition,
			year: taxYearOf(year),
			longTermAfter: count(law.longTermAfter),
			ordinaryTaxable: holding(law.ordinaryTaxable),
			longTermTop: holding(law.longTermTop),
			ordinary: law.ordinary.pipe(numericOf, fractionOf),
			niit: law.niit.pipe(numericOf, fractionOf),
			longTermLow: law.longTermLow.pipe(numericOf, fractionOf),
			longTermHigh: law.longTermHigh.pipe(numericOf, fractionOf),
			lossOffset: holding(law.lossOffset),
			safeHarbor: safeHarbor.pipe(numericOf, factorOf)
		})),
		Candidate: Arr.map(configuration.candidates, (candidate) => ({
			edition,
			cik: cikOf(candidate.cik),
			ticker: tickerOf(candidate.ticker)
		})),
		Identity: Arr.map(configuration.identities, (identity) => ({
			edition,
			cik: cikOf(identity.cik),
			primaryTicker: tickerOf(identity.primaryTicker)
		})),
		Alias: Arr.flatMap(configuration.identities, (identity) =>
			Arr.map(identity.sameAs, (cik) => ({ edition, cik: cikOf(cik), of: cikOf(identity.cik) }))
		),
		RdOverride: Arr.map(configuration.rdOverrides, (override) => ({
			edition,
			cik: cikOf(override.cik),
			sentence: override.sentence
		})),
		RdConcept: Arr.flatMap(configuration.rdOverrides, (override) =>
			Arr.map(override.concepts, (concept) => ({ edition, cik: cikOf(override.cik), concept }))
		),
		HandIntensity: Arr.map(configuration.hand, (hand) => ({
			edition,
			ticker: tickerOf(hand.ticker),
			intensity: fraction(hand.intensity),
			reason: hand.reason
		})),
		HandShares: Arr.map(configuration.shares, (shares) => ({
			edition,
			ticker: tickerOf(shares.ticker),
			shares: count(shares.shares),
			asOf: calendarOf(shares.asOf),
			reason: shares.reason
		})),
		Depositary: Arr.map(configuration.depositaries, (depositary) => ({
			edition,
			ticker: tickerOf(depositary.ticker),
			ordinaryPerReceipt: factor(depositary.ordinaryPerReceipt),
			reason: depositary.reason
		})),
		Listing: Arr.map(configuration.listings, (listing) => ({
			edition,
			cik: cikOf(listing.cik),
			ticker: tickerOf(listing.ticker),
			shares: count(listing.shares),
			price: factor(listing.price),
			intensity: fraction(listing.intensity)
		}))
	}
}
