import { regex } from "arkregex"
import {
	Array as Arr,
	BigDecimal,
	Brand,
	Effect,
	Option,
	Schema,
	SchemaIssue,
	SchemaTransformation,
	String as Str
} from "effect"

/**
 * The key one issuer is known by, for membership and for wash sales alike: its SEC CIK in the live account, and the
 * history's ticker in the backtest, whose frozen data names issuers by ticker. Two share classes of one issuer are one
 * key; two issuers are never one. A key is made from a CIK or from a history's ticker, by the function that says which.
 */
export const Issuer = Schema.NonEmptyString.pipe(Schema.brand("Issuer"))

export type Issuer = typeof Issuer.Type

/**
 * An SEC CIK as text writes it in full: ten digits with their leading zeros, the one form the ledger, the order tags
 * and the snapshot share. A CIK written without its zeros is refused, not padded, so one issuer is never two keys.
 */
export const Cik = Schema.String.check(Schema.isPattern(regex("^[0-9]{10}$"))).pipe(
	Schema.brand("Cik")
)

export type Cik = typeof Cik.Type

/** A ticker symbol, as the broker quotes it and the backtest's history names an issuer. */
export const Ticker = Schema.NonEmptyString.pipe(Schema.brand("Ticker"))

export type Ticker = typeof Ticker.Type

const issuer = Brand.nominal<Issuer>()

/** The live account's key of an issuer: its CIK. */
export const issuerOfCik = (cik: Cik): Issuer => issuer(cik)

/** The backtest's key of an issuer: the ticker its frozen history names it by. */
export const issuerOfTicker = (ticker: Ticker): Issuer => issuer(ticker)

/**
 * A calendar day as a count of days since 1970-01-01. Holding periods, the 30-day wash windows and the 31-day blackout
 * are differences of days, never of instants, so a day carries no clock and no zone.
 */
export const Day = Schema.Int.pipe(Schema.brand("Day"))

export type Day = typeof Day.Type

const day = Brand.nominal<Day>()

/** A proleptic Gregorian date: its year, its month from 1 to 12, and its day of the month from 1. */
export type Civil = Readonly<{ year: number; month: number; date: number }>

const ISO_DAY = regex("^(\\d{4})-(\\d{2})-(\\d{2})$")

/** The days from 1970-01-01 to a proleptic Gregorian date (Hinnant's days_from_civil). */
const daysFromCivil = (year: number, month: number, date: number): number => {
	const y = month <= 2 ? year - 1 : year
	const era = Math.floor(y / 400)
	const yearOfEra = y - era * 400
	const dayOfYear = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + date - 1
	const dayOfEra =
		yearOfEra * 365 + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + dayOfYear
	return era * 146_097 + dayOfEra - 719_468
}

/** The date a day falls on (Hinnant's civil_from_days). */
export const civilOf = (of: Day): Civil => {
	const z = of + 719_468
	const era = Math.floor(z / 146_097)
	const dayOfEra = z - era * 146_097
	const yearOfEra = Math.floor(
		(dayOfEra -
			Math.floor(dayOfEra / 1460) +
			Math.floor(dayOfEra / 36_524) -
			Math.floor(dayOfEra / 146_096)) /
			365
	)
	const dayOfYear =
		dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100))
	const shifted = Math.floor((5 * dayOfYear + 2) / 153)
	const date = dayOfYear - Math.floor((153 * shifted + 2) / 5) + 1
	const month = shifted < 10 ? shifted + 3 : shifted - 9
	return { year: yearOfEra + era * 400 + (month <= 2 ? 1 : 0), month, date }
}

/** The day an ISO date (`YYYY-MM-DD`) names, or none for text that is not one. */
export const dayOf = (iso: string): Option.Option<Day> =>
	Option.flatMap(Option.fromNullOr(ISO_DAY.exec(iso)), (match) => {
		const year = Number(match[1])
		const month = Number(match[2])
		const date = Number(match[3])
		const days = day(daysFromCivil(year, month, date))
		const named = civilOf(days)
		return named.year === year && named.month === month && named.date === date
			? Option.some(days)
			: Option.none()
	})

/** The ISO date (`YYYY-MM-DD`) of a day. */
export const isoOf = (of: Day): string => {
	const { year, month, date } = civilOf(of)
	const padded = (value: number, width: number) => Str.padStart(width, "0")(String(value))
	return `${padded(year, 4)}-${padded(month, 2)}-${padded(date, 2)}`
}

/** A day as text carries it, `YYYY-MM-DD`: read once at the boundary to its Day, and written back to the same text. */
export const IsoDay = Schema.String.pipe(
	Schema.decodeTo(
		Day,
		SchemaTransformation.transformEffect({
			decode: (text: string, options) =>
				dayOf(text).pipe(
					Effect.fromOption,
					Effect.mapError(
						() =>
							new SchemaIssue.InvalidValue({ expected: "an ISO date, YYYY-MM-DD" }, text, options)
					)
				),
			encode: (count: number) => Effect.succeed(isoOf(day(count)))
		})
	)
)

/** The day `count` days after `of` (before it, for a negative count). */
export const addDays = (of: Day, count: number): Day => day(of + count)

/** The first day of the month a day falls in. */
export const firstOfMonth = (of: Day): Day => day(of - civilOf(of).date + 1)

/** The first day of a calendar year. */
export const firstOfYear = (year: number): Day => day(daysFromCivil(year, 1, 1))

/** The calendar year a day falls in. */
export const yearOf = (of: Day): number => civilOf(of).year

/** The days of the week, Sunday first. */
export const WEEKDAYS = [
	"sunday",
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday",
	"saturday"
] as const

export type Weekday = (typeof WEEKDAYS)[number]

/** The day of the week a day falls on. */
export const weekdayOf = (of: Day): Weekday => Arr.getUnsafe(WEEKDAYS, (((of + 4) % 7) + 7) % 7)

/** Decimal places of a share count: the broker counts shares to the millionth. */
export const SHARE_SCALE = 6

/** Decimal places of a dollar amount the book divides out of another: the ledger's micro-dollar. */
export const DOLLAR_SCALE = 6

/** Decimal places of an order's dollars: the cent, the least the broker's dollar amount names. */
export const CENT_SCALE = 2

/** Nothing: no shares, no dollars. */
export const ZERO = BigDecimal.fromBigInt(0n)

/**
 * A lot's name: the ledger's id of the purchase that opened it, or a replay's count of its purchases. A sale names the
 * lots it relieves by it, so a lot is the same lot however the book around it changes. Made only by the two functions
 * below, which say which kind of name each is, and read back from the files those names were written to.
 */
export const LotId = Schema.NonEmptyString.pipe(Schema.brand("LotId"))

export type LotId = typeof LotId.Type

const lotId = Brand.nominal<LotId>()

/** The lot a recorded purchase opened, named by the ledger's id of the event that recorded it. */
export const lotOfEvent = (event: string): LotId => lotId(`event ${event}`)

/**
 * The lot a replay's purchase opened, named by its place in the replay's purchases, counted from 0: what the backtest and
 * the properties name their lots by, since they record no events.
 */
export const lotOfPurchase = (count: number): LotId => lotId(`purchase ${String(count)}`)

/**
 * What a lot still holds: its shares, exactly as the broker counts them, its whole cost in dollars (raised by any loss a
 * wash sale carried into it), and the day its holding period starts (moved earlier by a carried-over holding period).
 */
export type Holding = Readonly<{
	shares: BigDecimal.BigDecimal
	cost: BigDecimal.BigDecimal
	acquired: Day
}>

/**
 * One tax lot, which is its purchase: its name, the day it was bought, the shares it was bought with, how many of those
 * already replaced a washed loss (so no share replaces two), and what it still holds, or none once every share is sold.
 * A purchase replaces a loss sale in the 30 days after it was bought whether or not its shares are still held (IRS
 * §1091), so a sold-out lot stays in the book until that window closes.
 */
export type Lot = Readonly<{
	id: LotId
	bought: Day
	purchased: BigDecimal.BigDecimal
	replaced: BigDecimal.BigDecimal
	holding: Option.Option<Holding>
}>

/**
 * A loss sale that a purchase within 30 days after it may still wash: the shares no purchase has replaced yet, the loss
 * those shares still carry in dollars, the day of the sale and how long the sold lot was held.
 */
export type Pending = Readonly<{
	shares: BigDecimal.BigDecimal
	loss: BigDecimal.BigDecimal
	sold: Day
	held: number
}>

/** One issuer's lots, in the order they were bought. */
export type Position = Readonly<{ issuer: Issuer; lots: ReadonlyArray<Lot> }>

/**
 * The two characters of a capital gain or loss: short-term, on a lot held up to the law's line, and long-term, past it.
 * The law nets and carries each apart (schedule D), so every amount of the year is one of each.
 */
export const CHARACTERS = ["short", "long"] as const

export type Character = (typeof CHARACTERS)[number]

/** Dollars of each character. */
export type ByCharacter = Readonly<Record<Character, BigDecimal.BigDecimal>>

/** No dollars of either character. */
export const NONE: ByCharacter = { short: ZERO, long: ZERO }

/** The dollars of each character after `amount` more of `character`. */
export const plus = (
	of: ByCharacter,
	character: Character,
	amount: BigDecimal.BigDecimal
): ByCharacter => ({ ...of, [character]: BigDecimal.sum(of[character], amount) })

/**
 * A tax year's capital position as schedule D reads it, every amount exact: the gains realized of each character (a loss
 * negative), the qualified dividends, and the capital loss carried in from the year before, of each character, which the
 * law counts as a loss of that character in this year.
 */
export type TaxYear = Readonly<{
	realized: ByCharacter
	dividends: BigDecimal.BigDecimal
	carried: ByCharacter
}>

/** A year with nothing realized, paid or carried in. */
export const EMPTY_YEAR: TaxYear = { realized: NONE, dividends: ZERO, carried: NONE }

/**
 * The taxable account as the lot fold leaves it, every amount exact: positions in the order each issuer was first
 * bought (an issuer sold out keeps its place with no lots), settled cash, the open tax year, the side account the
 * year-end tax settles into, loss sales a later purchase may still wash, the day each harvested issuer may be bought
 * again, and running totals.
 */
export type Book = Readonly<{
	positions: ReadonlyArray<Position>
	cash: BigDecimal.BigDecimal
	year: TaxYear
	side: BigDecimal.BigDecimal
	pending: ReadonlyMap<Issuer, ReadonlyArray<Pending>>
	blackout: ReadonlyMap<Issuer, Day>
	harvested: BigDecimal.BigDecimal
	washed: BigDecimal.BigDecimal
	turnover: BigDecimal.BigDecimal
	taxPaid: BigDecimal.BigDecimal
}>

/** The book of an account that has never held anything. */
export const EMPTY_BOOK: Book = {
	positions: [],
	cash: ZERO,
	year: EMPTY_YEAR,
	side: ZERO,
	pending: new Map(),
	blackout: new Map(),
	harvested: ZERO,
	washed: ZERO,
	turnover: ZERO,
	taxPaid: ZERO
}

/** Why a sale sells (§4.4): a harvest of the issuer's open losing lots, or a trim of lots weighed as gains. */
export const SALE_REASONS = ["harvest", "trim"] as const

export type SaleReason = (typeof SALE_REASONS)[number]

/** One lot a sale relieves: the lot, by its name, and the shares sold from it, to the broker's millionth. */
export type Relief = Readonly<{ lot: LotId; shares: BigDecimal.BigDecimal }>

/**
 * A sale the decision makes (§4.4): the issuer, why, and the lots it relieves, its part-sold lot first and then the
 * whole lots, cheapest tax per dollar first. The lots are the sale: its size is their sum, and nothing walks them again.
 */
export type Sell = Readonly<{
	issuer: Issuer
	reason: SaleReason
	lots: Arr.NonEmptyReadonlyArray<Relief>
}>

/** The shares a sale sells: the exact sum of its lots. */
export const sharesOf = (sale: Readonly<{ lots: ReadonlyArray<Relief> }>): BigDecimal.BigDecimal =>
	BigDecimal.sumAll(Arr.map(sale.lots, (relief) => relief.shares))

/** A purchase the decision makes: its dollars, in whole cents, the least the broker's dollar amount names. */
export type Buy = Readonly<{ issuer: Issuer; dollars: BigDecimal.BigDecimal }>

/** A day's orders: sales first, then purchases with settled cash. */
export type Orders = Readonly<{ sells: ReadonlyArray<Sell>; buys: ReadonlyArray<Buy> }>

/** A purchase opening a lot: its shares and whole cost (fees included), and the day its holding period starts. */
export type Bought = Readonly<{
	kind: "bought"
	day: Day
	issuer: Issuer
	lot: LotId
	shares: BigDecimal.BigDecimal
	cost: BigDecimal.BigDecimal
	acquired: Day
}>

/** A sale: the lots it relieved, each by name, and its proceeds net of fees. */
export type Sold = Readonly<{
	kind: "sold"
	day: Day
	issuer: Issuer
	lots: Arr.NonEmptyReadonlyArray<Relief>
	proceeds: BigDecimal.BigDecimal
}>

/**
 * One event of the ledger as the fold reads it (§6.1), every amount exact and as the broker stated it: a deposit; a
 * cash dividend received; a purchase opening a lot; a sale of named lots; a corporate action, every `surrendered`
 * shares becoming `issued`; or a wash a statement showed, its shares and disallowed loss.
 */
export type LedgerEvent = Readonly<
	| { kind: "deposit"; day: Day; dollars: BigDecimal.BigDecimal }
	| { kind: "dividend"; day: Day; issuer: Issuer; dollars: BigDecimal.BigDecimal }
	| Bought
	| Sold
	| { kind: "split"; day: Day; issuer: Issuer; issued: number; surrendered: number }
	| {
			kind: "wash"
			day: Day
			issuer: Issuer
			shares: BigDecimal.BigDecimal
			disallowed: BigDecimal.BigDecimal
	  }
>
