/**
 * The calendar (model.ts): every day from 1600 to 2400 prints as Effect's DateTime prints it, falls in its year and on
 * its weekday, and every ISO date reads back as the day DateTime counts, or as none when it names no day (a 30th of
 * February, a 29th of a century year not divisible by 400). Holding periods, wash windows and year ends are all
 * differences of these days. Oracle: Effect's DateTime, an independent proleptic Gregorian calendar.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Effect, Option, String as Str } from "effect"
import { addDays, dayOf, firstOfMonth, isoOf, WEEKDAYS, weekdayOf, yearOf } from "#model.ts"
import {
	civilGen,
	dayNearGen,
	effectDayOf,
	epochDayOf,
	isoText,
	namesADay
} from "#test/calendar.fixtures.ts"

export const daysPrintAsEffectDoes = property.explore(dayNearGen, {
	needs: {},
	situations: ["a leap day", "the first of a year", "a century year", "the first of a month"],
	check: (_resources, c) => (near) =>
		Effect.sync(() => {
			const days = epochDayOf(near.civil) + near.offset
			const effect = effectDayOf(days)
			const ours = Option.getOrThrow(dayOf("1970-01-01"))
			const day = addDays(ours, days)
			if (Str.endsWith("-02-29")(effect.iso)) {
				c.note("a leap day")
			}
			if (Str.endsWith("-01-01")(effect.iso)) {
				c.note("the first of a year")
			}
			if (effect.year % 100 === 0) {
				c.note("a century year")
			}
			if (Str.endsWith("-01")(effect.iso)) {
				c.note("the first of a month")
			}
			assert.deepEqual(
				{
					iso: isoOf(day),
					year: yearOf(day),
					weekday: weekdayOf(day),
					month: isoOf(firstOfMonth(day))
				},
				{
					iso: effect.iso,
					year: effect.year,
					weekday: Arr.getUnsafe(WEEKDAYS, effect.weekday),
					month: effect.month
				},
				"the day prints, falls in its year, month and weekday as Effect's DateTime says"
			)
		}),
	oracle: {
		kind: "second-implementation",
		name: "Effect's DateTime, a proleptic Gregorian calendar"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/model.ts",
			original: "export const firstOfMonth = (of: Day): Day => day(of - civilOf(of).date + 1)",
			replacement: "export const firstOfMonth = (of: Day): Day => day(of - civilOf(of).date)",
			why: "A month's first day is read as the last day of the month before."
		},
		{
			file: "packages/core/src/model.ts",
			original: "\t\t\tMath.floor(dayOfEra / 36_524) -",
			replacement: "\t\t\tMath.floor(dayOfEra / 36_525) -",
			why: "March 1 of a century year not divisible by 400 (1900, 2100) prints as the year before's."
		}
	]
})

export const datesReadAsEffectCounts = property.explore(civilGen, {
	needs: {},
	situations: ["a date that names no day", "a leap day"],
	check: (_resources, c) => (civil) =>
		Effect.sync(() => {
			const valid = namesADay(civil)
			if (!valid) {
				c.note("a date that names no day")
			}
			if (valid && civil.month === 2 && civil.date === 29) {
				c.note("a leap day")
			}
			assert.deepEqual(
				Option.map(dayOf(isoText(civil)), (day) => day - Option.getOrThrow(dayOf("1970-01-01"))),
				valid ? Option.some(epochDayOf(civil)) : Option.none(),
				"the date reads as the day Effect's DateTime counts, or as none"
			)
		}),
	oracle: {
		kind: "second-implementation",
		name: "Effect's DateTime, a proleptic Gregorian calendar"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/model.ts",
			original:
				"\tconst dayOfYear = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + date - 1",
			replacement:
				"\tconst dayOfYear = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 1) / 5) + date - 1",
			why: "Some months' days count from the wrong first day of the month."
		}
	]
})
