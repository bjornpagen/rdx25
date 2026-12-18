import { Day } from "@rdx25/core/model"
import { BigDecimal } from "effect"

/** Grizzle date values and core days both count from 1970-01-01. */
export const dayOfEpoch = (epochDay: number): Day => Day.make(epochDay)

/** Exact PostgreSQL decimals cross the wire as base-ten text. */
export const numericOf = (value: BigDecimal.BigDecimal): string => BigDecimal.format(value)
export const decimalOf = (value: string): BigDecimal.BigDecimal =>
	BigDecimal.fromStringUnsafe(value)
export const numberOf = (value: string): number => BigDecimal.toNumberUnsafe(decimalOf(value))

/** Round estimates once, at the column's scale. */
export const numericOfNumber = (value: number, scale: number): string =>
	numericOf(BigDecimal.round(BigDecimal.fromNumberUnsafe(value), { scale, mode: "half-even" }))
