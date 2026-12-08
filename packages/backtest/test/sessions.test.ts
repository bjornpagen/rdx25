/**
 * The calendar is read from the history's days alone (sessions.ts): the first day deposits the opening deposit, the
 * first trading day of every later month the monthly one, and no other day deposits; each year's last trading day
 * settles that year's tax, but the run's last. Oracle: the civil calendar's months and years, read from each day's date.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { civilOf } from "@rdx25/core/model"
import { Array as Arr, Effect, Option } from "effect"
import { calendarOf, type Deposit } from "#sessions.ts"
import { daysGen, monthOf } from "#test/sessions.fixtures.ts"

export const calendarFromDaysAlone = property.explore(daysGen, {
	needs: {},
	situations: ["a monthly deposit", "a year settled", "a run of one day"],
	check: (_resources, c) => (history) =>
		Effect.sync(() => {
			const sessions = calendarOf(history).sessions
			const days = Arr.map(sessions, (session) => session.price.day)
			const expected = Arr.map(days, (day, at) => ({
				deposit: Option.match(Arr.get(days, at - 1), {
					onNone: (): Deposit => "initial",
					onSome: (before) => (monthOf(before) === monthOf(day) ? "none" : "monthly")
				}),
				settles: Option.exists(
					Arr.get(days, at + 1),
					(after) => civilOf(after).year > civilOf(day).year
				)
			}))
			if (Arr.some(expected, (session) => session.deposit === "monthly")) {
				c.note("a monthly deposit")
			}
			if (Arr.some(expected, (session) => session.settles)) {
				c.note("a year settled")
			}
			if (sessions.length === 1) {
				c.note("a run of one day")
			}
			assert.deepEqual(
				Arr.map(sessions, (session) => ({ deposit: session.deposit, settles: session.settles })),
				expected,
				"each day deposits and settles as the calendar's months and years say"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§11: deposits on day 0 and each month's first trading day; taxes settled each December's last"
	},
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/sessions.ts",
			original: '\t\t\tonNone: (): Deposit => "initial",',
			replacement: '\t\t\tonNone: (): Deposit => "monthly",',
			why: "The run opens with a monthly deposit, $1,000 where the account opens with $10,000."
		},
		{
			file: "packages/backtest/src/sessions.ts",
			original: "\t\tsettles: Option.exists(",
			replacement: "\t\tsettles: !Option.exists(",
			why: "Every day but the year's last settles the year's tax, and the run's last day settles a year still open."
		}
	]
})
