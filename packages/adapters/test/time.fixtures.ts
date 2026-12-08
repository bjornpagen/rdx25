import { element, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, type Day, dayOf, WEEKDAYS, weekdayOf, yearOf } from "@rdx25/core/model"
import { Array as Arr, Option } from "effect"

/** A millisecond count of one hour and of one day. */
const HOUR = 3_600_000
const DAY = 24 * HOUR

/** The years drawn: every one under the rule that has held since 2007. */
const FIRST_YEAR = 2008
const LAST_YEAR = 2040

/** The first Sunday on or after a day. */
const sundayFrom = (from: Day): Day =>
	addDays(
		from,
		(7 -
			Option.getOrThrow(Arr.findFirstIndex(WEEKDAYS, (weekday) => weekday === weekdayOf(from)))) %
			7
	)

/** The first of a month of a year, as a Day. */
const firstOf = (year: number, month: string): Day =>
	Option.getOrThrow(dayOf(`${String(year)}-${month}-01`))

/**
 * The instants a year's clocks change in New York, in epoch milliseconds, by the federal rule (15 U.S.C. §260a, since
 * 2007): forward at 02:00 standard time on the second Sunday of March (07:00 UTC), back at 02:00 daylight time on the
 * first Sunday of November (06:00 UTC).
 */
const changesOf = (year: number) => ({
	forward: (sundayFrom(firstOf(year, "03")) + 7) * DAY + 7 * HOUR,
	back: sundayFrom(firstOf(year, "11")) * DAY + 6 * HOUR
})

/** The first day counted, 1970-01-01. */
const EPOCH = firstOf(1970, "01")

/** The year an instant falls in, near enough for the rule, which changes no clock near a new year: its UTC year. */
const yearOfInstant = (millis: number): number => yearOf(addDays(EPOCH, Math.floor(millis / DAY)))

/** New York's offset from UTC at an instant, in hours: four behind in daylight time, five in standard time. */
const offsetOf = (millis: number): number => {
	const changes = changesOf(yearOfInstant(millis))
	return millis >= changes.forward && millis < changes.back ? -4 : -5
}

/** An instant and the day it falls on in New York, by the rule: what the adapter's market day must read. */
type Drawn = Readonly<{ millis: number; day: Day; hour: number; nearChange: boolean }>

const drawnOf = (millis: number): Drawn => {
	const local = millis + offsetOf(millis) * HOUR
	const changes = changesOf(yearOfInstant(millis))
	return {
		millis,
		day: addDays(EPOCH, Math.floor(local / DAY)),
		hour: Math.floor((local % DAY) / HOUR),
		nearChange:
			Math.abs(millis - changes.forward) <= 3 * HOUR || Math.abs(millis - changes.back) <= 3 * HOUR
	}
}

/** Any instant of the drawn years, to the millisecond. */
export const instantGen: Gen<Drawn> = (source) =>
	drawnOf(
		source.draw(int(firstOf(FIRST_YEAR, "01"), firstOf(LAST_YEAR, "12"))) * DAY +
			source.draw(int(0, DAY - 1))
	)

/** An instant within three hours of a change of the clocks: aimed at the hour a fixed offset reads wrong. */
export const nearChangeGen: Gen<Drawn> = (source) => {
	const changes = changesOf(source.draw(int(FIRST_YEAR, LAST_YEAR)))
	const at =
		source.draw(element(["forward", "back"] as const)) === "forward"
			? changes.forward
			: changes.back
	return drawnOf(at + source.draw(int(-3 * HOUR, 3 * HOUR)))
}

/** An instant in New York's first hour of a summer day: aimed at the hour a fixed standard offset puts on the day before. */
export const summerMidnightGen: Gen<Drawn> = (source) => {
	const year = source.draw(int(FIRST_YEAR, LAST_YEAR))
	const midnight = (firstOf(year, "06") + source.draw(int(0, 60))) * DAY + 4 * HOUR
	return drawnOf(midnight + source.draw(int(0, HOUR - 1)))
}
