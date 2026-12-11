import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { civilOf, Day, dayOf } from "@rdx25/core/model"
import { BigDecimal, Option, String as Str } from "effect"

/** A trading day as PostgreSQL's date holds it: its ISO date. */
export const calendarOf = (of: Day): gRuntime.CalendarDate => {
	const { year, month, date } = civilOf(of)
	const padded = (value: number, width: number) => Str.padStart(width, "0")(String(value))
	return `${padded(year, 4)}-${padded(month, 2)}-${padded(date, 2)}`
}

/** The day of a date the ledger stored: every stored date is a valid ISO date, so one that is not is a defect. */
export const dayOfCalendar = (date: gRuntime.CalendarDate): Day => Option.getOrThrow(dayOf(date))

/** The day of a date a query delivered as PostgreSQL counts its days, from 1970-01-01. */
export const dayOfEpoch = (epochDay: number): Day => Day.make(epochDay)

/** An exact decimal as grizzle carries it: through its decimal text, which every finite BigDecimal writes. */
export const numericOf = (value: BigDecimal.BigDecimal): gRuntime.Numeric =>
	gRuntime.Numeric.of(BigDecimal.format(value))

/** An exact decimal grizzle delivered, through its decimal text: every stored one is finite. */
export const decimalOf = (value: gRuntime.Numeric): BigDecimal.BigDecimal =>
	BigDecimal.fromStringUnsafe(value.toString())

/** A rate or a multiple the strategy computes with in floating point: an estimate's input, from its exact decimal. */
export const numberOf = (value: gRuntime.Numeric): number =>
	BigDecimal.toNumberUnsafe(decimalOf(value))

/**
 * A float the strategy states (a rate, a multiple, a weight) as the ledger stores it: its exact decimal, rounded half to
 * even to the column's scale, written out in full, never in exponent notation.
 */
export const numericOfNumber = (value: number, scale: number): gRuntime.Numeric =>
	gRuntime.Numeric.of(
		BigDecimal.format(
			BigDecimal.round(BigDecimal.fromNumberUnsafe(value), { scale, mode: "half-even" })
		)
	)
