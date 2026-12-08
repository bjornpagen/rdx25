/**
 * The §11 rates' own arithmetic (metrics.ts): a year back from any day is the same date a year earlier, February 29
 * going back to February 28; and the money-weighted return is the rate that grows the deposits to the final value,
 * however far past −100% or +100% a year it lies, and none when no rate reaches the value. Oracles: the civil
 * calendar's dates, and the deposits grown at the rate they were drawn with.
 */
import { assert } from "@bjornpagen/testing/assert"
import { finite, int } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { addDays, civilOf } from "@rdx25/core/model"
import { Effect, Option, Result } from "effect"
import { moneyWeighted, yearBefore } from "#metrics.ts"
import { grownBy, returnGen, sameDateOf } from "#test/metrics.fixtures.ts"

export const yearBeforeIsTheSameDate = property.exhaust(finite(int(0, 3652)), {
	box: "every day from 2019-01-01 through 2028-12-31, three February 29ths among them",
	needs: {},
	situations: ["a February 29", "a year back across a February 29"],
	check: (_resources, c) => (offset) =>
		Effect.sync(() => {
			const { day, civil, back: same } = sameDateOf(offset)
			const { year, month, date } = civil
			const expected = Option.getOrElse(same, () => addDays(day, -366))
			if (Option.isNone(same)) {
				c.note("a February 29")
			}
			if (Option.exists(same, (back) => day - back === 366)) {
				c.note("a year back across a February 29")
			}
			assert.equal(yearBefore(day), expected, "a year back is the same date a year earlier")
			assert.deepEqual(
				civilOf(yearBefore(day)),
				{ year: year - 1, month, date: Option.isNone(same) ? 28 : date },
				"February 29 goes back to February 28"
			)
		}),
	oracle: {
		kind: "specification",
		name: "the civil calendar: a year back is the same month and date"
	},
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/metrics.ts",
			original:
				"\treturn was.month === is.month && was.date === is.date ? back : addDays(day, -366)",
			replacement: "\treturn back",
			why: "A year back from a day after a February 29 lands a day late, and the trailing year loses a day."
		}
	]
})

export const moneyWeightedFindsTheRate = property.explore(returnGen, {
	needs: {},
	situations: ["a rate past +100%", "a rate past −50%", "below the last day's deposit"],
	check:
		(_resources, c) =>
		({ final, rate, flows, value }) =>
			Effect.sync(() => {
				const found = moneyWeighted(flows, value)
				if (final === "below the last day's deposit") {
					c.note("below the last day's deposit")
					assert.ok(Result.isFailure(found), `no rate grows the deposits to ${String(value)}`)
					return
				}
				if (rate > 1) {
					c.note("a rate past +100%")
				}
				if (rate < -0.5) {
					c.note("a rate past −50%")
				}
				const grown = Result.map(found, (at) => grownBy(flows, at))
				assert.ok(
					Result.isSuccess(grown) && Math.abs(grown.success / value - 1) <= 1e-9,
					`the rate found grows the deposits to ${String(value)}, drawn at ${String(rate)}`
				)
			}),
	oracle: { kind: "specification", name: "the deposits grown at the rate they were drawn with" },
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/metrics.ts",
			original: "\twhile (grown(high) < final) {",
			replacement: "\twhile (grown(high) < final && high < 1) {",
			why: "A run growing faster than 100% a year reads as 100%, the bracket's edge, as the old clamp did."
		}
	]
})
