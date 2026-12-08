/**
 * The shadow report (shadow.ts, §10): the weeks the ledger's runs record, each day as its runs and its decision leave it
 * (crashed when any run crashed, though a rerun finished it), every held, crashed, unfinished or missed weekday in day
 * order, and the clean streak the owner reads before going live. Oracle: the drawn weekdays themselves, the clean
 * streak the days decided after the last fault.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { isoOf } from "@rdx25/core/model"
import { Array as Arr, Effect, Option } from "effect"
import { ranOf, shadowOf } from "#shadow.ts"
import { cleanDay, decidedDay, heldOf, ordersDecided, weeksGen } from "#test/shadow.fixtures.ts"

export const shadowCountsEveryFault = property.explore(weeksGen, {
	needs: {},
	situations: [
		"a fault, then a clean streak",
		"no fault at all",
		"a weekday with no run",
		"a crash a rerun finished",
		"a killed run, then a finished one"
	],
	check: (_resources, c) => (weeks) =>
		Effect.sync(() => {
			const streak = Arr.takeWhile(Arr.reverse(weeks), cleanDay)
			c.note(
				streak.length === weeks.length
					? "no fault at all"
					: Arr.some(weeks, (weekday) => weekday.outcome === "missed")
						? "a weekday with no run"
						: "a fault, then a clean streak"
			)
			for (const weekday of weeks) {
				if (weekday.rerun && weekday.outcome === "crashed") {
					c.note("a crash a rerun finished")
				}
				if (weekday.rerun && (cleanDay(weekday) || weekday.outcome === "held")) {
					c.note("a killed run, then a finished one")
				}
			}
			const ran = Arr.map(heldOf(weeks), (held) => ranOf(held.day, held.runs, held.decided))
			const shadow = Option.map(
				Arr.match(ran, { onEmpty: Option.none, onNonEmpty: Option.some }),
				shadowOf
			)
			const decided = Arr.filter(weeks, decidedDay)
			assert.deepEqual(
				Option.map(shadow, (read) => ({
					decided: read.decided,
					closed: read.closed,
					orders: read.orders,
					faults: Arr.map(read.faults, (fault) => [isoOf(fault.day), fault.kind]),
					clean: [read.clean.days, Option.map(read.clean.since, isoOf)]
				})),
				Option.some({
					decided: decided.length,
					closed: Arr.filter(weeks, (weekday) => weekday.outcome === "closed").length,
					orders: Arr.reduce(weeks, 0, (sum, weekday) => sum + ordersDecided(weekday)),
					faults: Arr.flatMap(weeks, (weekday) =>
						cleanDay(weekday) ? [] : [[isoOf(weekday.day), weekday.outcome]]
					),
					clean: [
						Arr.filter(streak, decidedDay).length,
						Option.map(Arr.last(Arr.filter(streak, decidedDay)), (weekday) => isoOf(weekday.day))
					]
				}),
				"every fault is listed in day order and the clean streak counts the days decided since the last"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§10: clean dry-run weeks before live, and clean months before approvals come off"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/shadow.ts",
			original: '\t\t\tonNone: () => (isWeekday(day) ? [{ kind: "missed", day }] : []),',
			replacement: "\t\t\tonNone: () => [],",
			why: "A weekday the tick never ran goes unreported, so a box that was down passes as a clean month."
		},
		{
			file: "packages/bot/src/shadow.ts",
			original: "const isWeekday = (day: Day): boolean => !Arr.contains(WEEKEND, weekdayOf(day))",
			replacement: "const isWeekday = (day: Day): boolean => day === day",
			why: "Every weekend reads as two missed days, so no streak ever passes a Saturday."
		},
		{
			file: "packages/bot/src/shadow.ts",
			original: '(outcome) => outcome.kind === "closed" || outcome.kind === "decided"',
			replacement: '(outcome) => outcome.kind === "decided"',
			why: "A holiday breaks the clean streak, so a month with a holiday never reads as clean."
		},
		{
			file: "packages/bot/src/shadow.ts",
			original:
				'\tconst crashes = Arr.flatMap(ends, (end) => (end.kind === "crashed" ? [end.stage] : []))',
			replacement:
				'\tconst crashes = Arr.flatMap(Arr.takeRight(ends, 1), (end) => (end.kind === "crashed" ? [end.stage] : []))',
			why: "A day whose tick crashed and a rerun finished reads as clean, so a crash the owner never saw passes the shadow weeks."
		},
		{
			file: "packages/bot/src/shadow.ts",
			original: 'Arr.some(ends, (end) => end.kind === "closed")',
			replacement: "true",
			why: "A tick killed mid-run reads as a closed market, so a box that dies every afternoon passes as clean."
		}
	]
})
