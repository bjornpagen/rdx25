import { Cik, type Day, Ticker } from "@rdx25/core/model"
import type { Decision, IndexRule, TaxLaw } from "@rdx25/core/policy"
import { Array as Arr, type BigDecimal, Option, Order, String as Str } from "effect"
import type * as T from "#logins.schema.g.js"
import { FACTOR_SCALE, FRACTION_SCALE } from "#scales.schema.ts"
import { dayOfEpoch, decimalOf, numberOf, numericOf, numericOfNumber } from "#wire.ts"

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

/** An email address, as the ledger types its fields: a local part and a domain, bare (domains.schema.ts). */
export type Address = `${string}@${string}`

/** Narrow the generated text by the same address language used for storage. */
const addressOf = (text: string): Address => {
	const [local, domain, ...extra] = Str.split(text, "@")
	if (
		local === "" ||
		domain === undefined ||
		domain === "" ||
		extra.length > 0 ||
		Arr.some(["\r", "\n", "<", ">", " "], (forbidden) => Str.includes(forbidden)(text))
	) {
		throw new Error("Invalid ledger email address")
	}
	return `${local}@${domain}`
}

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
type HeaderRow = T.editions$Row["editions"][number]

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

/** An edition's header as core reads it. */
export const headerOf = (row: HeaderRow): EditionHeader => ({
	edition: row.edition,
	made: dayOfEpoch(row.made),
	from: dayOfEpoch(row.from),
	note: row.note
})

/** An edition read whole, as core reads it, under its header. */
export const configurationOf = (header: HeaderRow, rows: T.oneEdition$Row): Configuration => {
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
			from: addressOf(one(rows.sender).from),
			to: some(Arr.map(rows.recipients, (row) => addressOf(row.to)))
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
			asOf: dayOfEpoch(row.asOf),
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
export const editionRowsOf = (configuration: Configuration): T.edit$Input => {
	const edition = configuration.header.edition
	const fraction = (value: number) => numericOfNumber(value, FRACTION_SCALE)
	const factor = (value: number) => numericOfNumber(value, FACTOR_SCALE)
	const count = (value: number) => BigInt(value)
	const holding = (value: BigDecimal.BigDecimal) => value.pipe(numericOf)
	return {
		edition: [
			{
				edition,
				made: configuration.header.made,
				from: configuration.header.from,
				note: configuration.header.note
			}
		],
		trading: [{ edition, live: configuration.live }],
		decision: [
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
		indexRule: [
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
		operations: [
			{
				edition,
				maxSoldShare: fraction(configuration.operations.maxSoldShare),
				maxSaleShare: fraction(configuration.operations.maxSaleShare),
				quoteFreshnessSeconds: count(configuration.operations.quoteFreshnessSeconds),
				maxSpread: fraction(configuration.operations.maxSpread),
				maxMembershipChangesPerWeek: count(configuration.operations.maxMembershipChangesPerWeek)
			}
		],
		alerts: [
			{
				edition,
				slippageCeiling: factor(configuration.alerts.slippageCeiling)
			}
		],
		sender: [{ edition, from: configuration.email.from }],
		recipient: Arr.map(Arr.fromIterable(configuration.email.to), (to) => ({ edition, to })),
		law: Arr.map(configuration.laws, ({ year, law, safeHarbor }) => ({
			edition,
			year,
			longTermAfter: count(law.longTermAfter),
			ordinaryTaxable: holding(law.ordinaryTaxable),
			longTermTop: holding(law.longTermTop),
			ordinary: law.ordinary.pipe(numericOf),
			niit: law.niit.pipe(numericOf),
			longTermLow: law.longTermLow.pipe(numericOf),
			longTermHigh: law.longTermHigh.pipe(numericOf),
			lossOffset: holding(law.lossOffset),
			safeHarbor: safeHarbor.pipe(numericOf)
		})),
		candidate: Arr.map(configuration.candidates, (candidate) => ({
			edition,
			cik: candidate.cik,
			ticker: candidate.ticker
		})),
		identity: Arr.map(configuration.identities, (identity) => ({
			edition,
			cik: identity.cik,
			primaryTicker: identity.primaryTicker
		})),
		alias: Arr.flatMap(configuration.identities, (identity) =>
			Arr.map(identity.sameAs, (cik) => ({ edition, cik, of: identity.cik }))
		),
		rdOverride: Arr.map(configuration.rdOverrides, (override) => ({
			edition,
			cik: override.cik,
			sentence: override.sentence
		})),
		rdConcept: Arr.flatMap(configuration.rdOverrides, (override) =>
			Arr.map(override.concepts, (concept) => ({ edition, cik: override.cik, concept }))
		),
		handIntensity: Arr.map(configuration.hand, (hand) => ({
			edition,
			ticker: hand.ticker,
			intensity: fraction(hand.intensity),
			reason: hand.reason
		})),
		handShares: Arr.map(configuration.shares, (shares) => ({
			edition,
			ticker: shares.ticker,
			shares: count(shares.shares),
			asOf: shares.asOf,
			reason: shares.reason
		})),
		depositary: Arr.map(configuration.depositaries, (depositary) => ({
			edition,
			ticker: depositary.ticker,
			ordinaryPerReceipt: factor(depositary.ordinaryPerReceipt),
			reason: depositary.reason
		})),
		listing: Arr.map(configuration.listings, (listing) => ({
			edition,
			cik: listing.cik,
			ticker: listing.ticker,
			shares: count(listing.shares),
			price: factor(listing.price),
			intensity: fraction(listing.intensity)
		}))
	}
}
