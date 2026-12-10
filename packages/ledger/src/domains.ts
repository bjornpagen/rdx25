import * as g from "@bjornpagen/grizzle"
import { CHARACTERS } from "@rdx25/core/model"

const cikKey = Symbol("Cik")

/**
 * An issuer's SEC CIK, ten digits with its leading zeros. It is text of ten characters held to its digits by its domain,
 * since a pattern of digits alone types its field `${number}`, which core's Cik, text of the same digits, is not.
 */
export const Cik = g.domain(cikKey, "Cik", g.str.regex("^.{10}$", "su"), (v) =>
	g.Text.matches(v, g.Text.pattern("^[0-9]{10}$"))
)

/** The ledger's CIK of core's. */
export const cikOf = g.mintOf(cikKey)

const tickerKey = Symbol("Ticker")

/** The symbol an issuer trades under at the broker: capitals, digits and the class separators exchanges use. */
export const Ticker = g.domain(tickerKey, "Ticker", g.str.regex("^[A-Z][A-Z0-9.-]{0,11}$"))

/** The ledger's ticker of core's. */
export const tickerOf = g.mintOf(tickerKey)

/** A lot's name as core gives it: the event that opened it, a purchase's order or an adopted tax lot. */
export const LotName = g.str.regex("^[0-9A-Za-z_.: -]{1,200}$")

/** An order's id as the broker states it. */
export const OrderId = g.str.regex("^[0-9A-Za-z_.:-]{1,160}$")

/** A trade approval's id as the broker states it. */
export const ApprovalId = g.str.regex("^[0-9A-Za-z_.:-]{1,160}$")

/** A tax lot's id as the broker states it. */
export const BrokerLotId = g.str.regex("^[0-9A-Za-z_.:-]{1,160}$")

/** Prose the owner writes: why a rule reads as it does, or what an edition changed. */
export const Prose = g.str.and(g.str.bytes(4000), g.str.regex("^[^\\n]+$", "su"))

/**
 * An email address, bare: a local part and a domain. A sender is one too, never a mailbox with a display name: Gmail's
 * domain-wide delegation names the user it acts as by the bare address alone, and refuses any other subject.
 */
export const Address = g.str.and(g.str.bytes(320), g.str.regex("^[^\\n<>@ ]+@[^\\n<>@ ]+$", "su"))

const sharesKey = Symbol("Shares")

/** Shares, to the broker's millionth: a fill, a lot, a relief or a wash always moves some. */
export const Shares = g.domain(sharesKey, "Shares", g.numeric(18, 6), (v) =>
	g.Logic.gt(v, g.Numeric.zero)
)

/** The ledger's shares of an exact decimal the broker stated. */
export const sharesOf = g.mintOf(sharesKey)

const priceKey = Symbol("Price")

/** A price per share in dollars, to the micro-dollar: nothing trades for free. */
export const Price = g.domain(priceKey, "Price", g.numeric(18, 6), (v) =>
	g.Logic.gt(v, g.Numeric.zero)
)

/** The ledger's price of an exact decimal the broker stated. */
export const priceOf = g.mintOf(priceKey)

const dollarsKey = Symbol("Dollars")

/** Dollars that moved or stand, to the micro-dollar: some. */
export const Dollars = g.domain(dollarsKey, "Dollars", g.numeric(18, 6), (v) =>
	g.Logic.gt(v, g.Numeric.zero)
)

/** The ledger's dollars of an exact decimal. */
export const dollarsOf = g.mintOf(dollarsKey)

const balanceKey = Symbol("Balance")

/** Dollars an account holds or owes, to the micro-dollar: none, some, or below zero. */
export const Balance = g.domain(balanceKey, "Balance", g.numeric(18, 6))

/** The ledger's balance of an exact decimal. */
export const balanceOf = g.mintOf(balanceKey)

const holdingKey = Symbol("Holding")

/** Dollars or share counts held, to the millionth: none, or some. */
export const Holding = g.domain(holdingKey, "Holding", g.numeric(18, 6), (v) =>
	g.Logic.ge(v, g.Numeric.zero)
)

/** The ledger's holding of an exact decimal. */
export const holdingOf = g.mintOf(holdingKey)

const feesKey = Symbol("Fees")

/** The fees a fill paid in dollars, to the micro-dollar: none, or some. */
export const Fees = g.domain(feesKey, "Fees", g.numeric(18, 6), (v) =>
	g.Logic.ge(v, g.Numeric.zero)
)

/** The ledger's fees of an exact decimal the broker stated. */
export const feesOf = g.mintOf(feesKey)

const fractionKey = Symbol("Fraction")

/**
 * The places a fraction keeps.
 *
 * @formatConstant a fraction's numeric scale: ten places, a weight of a $10M account to its millionth of a dollar
 */
export const FRACTION_SCALE = 10

/** A share of a whole, a rate or a weight, from none to all of it, to ten places. */
export const Fraction = g.domain(
	fractionKey,
	"Fraction",
	g.numeric(2 + FRACTION_SCALE, FRACTION_SCALE),
	(v) => g.Logic.and([g.Logic.ge(v, g.Numeric.zero), g.Logic.le(v, g.Numeric.of("1"))])
)

/** The ledger's fraction of an exact decimal. */
export const fractionOf = g.mintOf(fractionKey)

const secIntensityKey = Symbol("SecIntensity")

/**
 * R&D intensity observed from a fiscal year's SEC filing (r&d / revenue), to ten decimal places.
 * Unbounded above 1 (and allowing signed SEC reversals) because a high-R&D issuer can spend more than revenue.
 */
export const SecIntensity = g.domain(
	secIntensityKey,
	"SecIntensity",
	g.numeric(14 + FRACTION_SCALE, FRACTION_SCALE)
)

/** The ledger's observed SEC R&D intensity of an exact decimal. */
export const secIntensityOf = g.mintOf(secIntensityKey)

const factorKey = Symbol("Factor")

/**
 * The places a factor keeps.
 *
 * @formatConstant a factor's numeric scale: six places, the broker's millionth
 */
export const FACTOR_SCALE = 6

/** A positive multiple, to the millionth: a weight, a ratio, a ceiling. */
export const Factor = g.domain(factorKey, "Factor", g.numeric(18, FACTOR_SCALE), (v) =>
	g.Logic.gt(v, g.Numeric.zero)
)

/** The ledger's factor of an exact decimal. */
export const factorOf = g.mintOf(factorKey)

const countKey = Symbol("Count")

/** A whole count, some: of shares a split names on one side, of members, of days. */
export const Count = g.domain(countKey, "Count", g.int8, (v) => g.Logic.gt(v, 0n))

/** The ledger's count of a whole number. */
export const countOf = g.mintOf(countKey)

const streakKey = Symbol("Streak")

/** The consecutive trading days an issuer's raw membership has differed from the index: at least the day it began. */
export const Streak = g.domain(streakKey, "Streak", g.int8, (v) => g.Logic.ge(v, 1n))

/** The ledger's streak of a count of decided days. */
export const streakOf = g.mintOf(streakKey)

const instantKey = Symbol("Instant")

/** An instant the bot read from its clock, in microseconds since the epoch: never before it. */
export const Instant = g.domain(instantKey, "Instant", g.int8, (v) => g.Logic.ge(v, 0n))

/** The ledger's instant of a count of microseconds since the epoch. */
export const instantOf = g.mintOf(instantKey)

const yearKey = Symbol("TaxYear")

/** A tax year, as the return names it. */
export const TaxYear = g.domain(yearKey, "TaxYear", g.int4, (v) =>
	g.Logic.and([g.Logic.ge(v, 2000), g.Logic.le(v, 9999)])
)

/** The ledger's tax year of a calendar year. */
export const taxYearOf = g.mintOf(yearKey)

/** A gain's character for tax (§6.2): held a year or less, or longer. */
export const Character = g.closed.ordered("Character", CHARACTERS)
