import * as gSchema from "@bjornpagen/grizzle/schema"
import { CHARACTERS } from "#constants.schema.ts"
import { FACTOR_SCALE, FRACTION_SCALE } from "#scales.schema.ts"

/**
 * An issuer's SEC CIK, ten digits with its leading zeros. It is text of ten characters held to its digits by its domain,
 * since a pattern of digits alone types its field `${number}`, which core's Cik, text of the same digits, is not.
 */
export const Cik = gSchema.checkedRefinement(
	"Cik",
	gSchema.str.matching(gSchema.regexDotAll("^.{10}$")),
	(v) => gSchema.matches(v, gSchema.pattern().of("^[0-9]{10}$"))
)

/** The symbol an issuer trades under at the broker: capitals, digits and the class separators exchanges use. */
export const Ticker = gSchema.refinement(
	"Ticker",
	gSchema.str.matching(gSchema.regex("^[A-Z][A-Z0-9.-]{0,11}$"))
)

/** A lot's name as core gives it: the event that opened it, a purchase's order or an adopted tax lot. */
export const LotName = gSchema.str.matching(gSchema.regex("^[0-9A-Za-z_.: -]{1,200}$"))

/** An order's id as the broker states it. */
export const OrderId = gSchema.str.matching(gSchema.regex("^[0-9A-Za-z_.:-]{1,160}$"))

/** A trade approval's id as the broker states it. */
export const ApprovalId = gSchema.str.matching(gSchema.regex("^[0-9A-Za-z_.:-]{1,160}$"))

/** A tax lot's id as the broker states it. */
export const BrokerLotId = gSchema.str.matching(gSchema.regex("^[0-9A-Za-z_.:-]{1,160}$"))

/** Prose the owner writes: why a rule reads as it does, or what an edition changed. */
export const Prose = gSchema.str.matchingWithin(gSchema.regexDotAll("^[^\\n]+$"), 4000)

/**
 * An email address, bare: a local part and a domain. A sender is one too, never a mailbox with a display name: Gmail's
 * domain-wide delegation names the user it acts as by the bare address alone, and refuses any other subject.
 */
export const Address = gSchema.str.matchingWithin(
	gSchema.regexDotAll("^[^\\n<>@ ]+@[^\\n<>@ ]+$"),
	320
)

/** Shares, to the broker's millionth: a fill, a lot, a relief or a wash always moves some. */
export const Shares = gSchema.checkedRefinement("Shares", gSchema.numericOf(18, 6), (v) =>
	gSchema.gt(v, 0n)
)

/** A price per share in dollars, to the micro-dollar: nothing trades for free. */
export const Price = gSchema.checkedRefinement("Price", gSchema.numericOf(18, 6), (v) =>
	gSchema.gt(v, 0n)
)

/** Dollars that moved or stand, to the micro-dollar: some. */
export const Dollars = gSchema.checkedRefinement("Dollars", gSchema.numericOf(18, 6), (v) =>
	gSchema.gt(v, 0n)
)

/** Dollars an account holds or owes, to the micro-dollar: none, some, or below zero. */
export const Balance = gSchema.refinement("Balance", gSchema.numericOf(18, 6))

/** Dollars or share counts held, to the millionth: none, or some. */
export const Holding = gSchema.checkedRefinement("Holding", gSchema.numericOf(18, 6), (v) =>
	gSchema.ge(v, 0n)
)

/** The fees a fill paid in dollars, to the micro-dollar: none, or some. */
export const Fees = gSchema.checkedRefinement("Fees", gSchema.numericOf(18, 6), (v) =>
	gSchema.ge(v, 0n)
)

/** A share of a whole, a rate or a weight, from none to all of it, to ten places. */
export const Fraction = gSchema.checkedRefinement(
	"Fraction",
	gSchema.numericOf(2 + FRACTION_SCALE, FRACTION_SCALE),
	(v) => gSchema.and(gSchema.ge(v, 0n), gSchema.le(v, 1n))
)

/**
 * R&D intensity observed from a fiscal year's SEC filing (r&d / revenue), to ten decimal places.
 * Unbounded above 1 (and allowing signed SEC reversals) because a high-R&D issuer can spend more than revenue.
 */
export const SecIntensity = gSchema.refinement(
	"SecIntensity",
	gSchema.numericOf(14 + FRACTION_SCALE, FRACTION_SCALE)
)

/** A positive multiple, to the millionth: a weight, a ratio, a ceiling. */
export const Factor = gSchema.checkedRefinement(
	"Factor",
	gSchema.numericOf(18, FACTOR_SCALE),
	(v) => gSchema.gt(v, 0n)
)

/** A whole count, some: of shares a split names on one side, of members, of days. */
export const Count = gSchema.checkedRefinement("Count", gSchema.int8, (v) => gSchema.gt(v, 0n))

/** The consecutive trading days an issuer's raw membership has differed from the index: at least the day it began. */
export const Streak = gSchema.checkedRefinement("Streak", gSchema.int8, (v) => gSchema.ge(v, 1n))

/** An instant the bot read from its clock, in microseconds since the epoch: never before it. */
export const Instant = gSchema.checkedRefinement("Instant", gSchema.int8, (v) => gSchema.ge(v, 0n))

/** A tax year, as the return names it. */
export const TaxYear = gSchema.checkedRefinement("TaxYear", gSchema.int4, (v) =>
	gSchema.and(gSchema.ge(v, gSchema.int4.of(2000n)), gSchema.le(v, gSchema.int4.of(9999n)))
)

/** A gain's character for tax (§6.2): held a year or less, or longer. */
export const Character = gSchema.enumeration("Character", CHARACTERS)
