import { boolean, constant, element, type Gen, int, map, oneOf } from "@bjornpagen/testing/gen"
import { DateTime, String as Str } from "effect"

/** A date as its parts, which may name no day (a 30th of February, a 29th in a common year). */
type Civil = Readonly<{ year: number; month: number; date: number }>

/**
 * A date between 1600 and 2400, aimed at the calendar's edges: century and 400-year leap years, the end of February
 * and the start of March, the turn of a year, and dates past a month's end.
 */
export const civilGen: Gen<Civil> = (source) => ({
	year: source.draw(oneOf([int(1600, 2400), map(int(16, 24), (century) => century * 100)])),
	month: source.draw(oneOf([int(1, 12), constant(2), constant(3), constant(12)])),
	date: source.draw(oneOf([int(1, 31), element([28, 29, 30, 31, 1] as const)]))
})

/** The dates the calendar turns on: the end of February, the start of March, and the turn of a year. */
const EDGES = [
	[2, 28],
	[2, 29],
	[3, 1],
	[12, 31],
	[1, 1]
] as const

/**
 * A day near a drawn date: half the time a date the calendar turns on, in a year drawn as civilGen draws it, give or
 * take two days, so every leap day and every March 1 of a century year is a few draws away.
 */
export const dayNearGen: Gen<Readonly<{ civil: Civil; offset: number }>> = (source) => {
	const drawn = source.draw(civilGen)
	const [month, date] = source.draw(boolean)
		? source.draw(element(EDGES))
		: [drawn.month, drawn.date]
	return {
		civil: { year: drawn.year, month, date },
		offset: source.draw(oneOf([constant(0), int(-2, 2)]))
	}
}

/** The milliseconds in a day. */
const DAY_MS = 86_400_000

/** A date's day since 1970-01-01 as Effect's DateTime counts it, past a month's end rolled into the next. */
export const epochDayOf = (civil: Civil): number =>
	Math.round(
		DateTime.toEpochMillis(
			DateTime.makeUnsafe({ year: civil.year, month: civil.month, day: civil.date })
		) / DAY_MS
	)

/** Whether a date names a day, by Effect's DateTime: the day it rolls to has the same parts. */
export const namesADay = (civil: Civil): boolean => {
	const parts = DateTime.toPartsUtc(
		DateTime.makeUnsafe({ year: civil.year, month: civil.month, day: civil.date })
	)
	return parts.year === civil.year && parts.month === civil.month && parts.day === civil.date
}

/** A day since 1970-01-01 as Effect's DateTime prints and parts it, and the first day of its month as it prints. */
export const effectDayOf = (days: number) => {
	const at = DateTime.makeUnsafe(days * DAY_MS)
	return {
		iso: DateTime.formatIsoDateUtc(at),
		year: DateTime.getPartUtc(at, "year"),
		weekday: DateTime.getPartUtc(at, "weekDay"),
		month: at.pipe(DateTime.startOf("month"), DateTime.formatIsoDateUtc)
	}
}

/** A date's ISO text, zero-padded as `YYYY-MM-DD`. */
export const isoText = (civil: Civil): string =>
	`${String(civil.year)}-${Str.padStart(2, "0")(String(civil.month))}-${Str.padStart(2, "0")(String(civil.date))}`
