/**
 * The screen's universe from one refresh of SEC's facts (universe.ts): each fiscal year's annual r&d over its annual
 * revenue, quarters, two-year spans and quarterly forms left out, available from the later of the two first filings;
 * and each candidate's count of shares, the most recent of its hand count, its cover lines' sum and its latest
 * weighted average. Oracles: the prototype's rule (rnd.py, one year) worked out year by year, and §3.3's count read
 * source by source.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Effect, Option, Order } from "effect"
import { isoOf } from "#model.ts"
import {
	candidateGen,
	candidateRowsOf,
	companyGen,
	countRowsOf,
	countsGen,
	expectedFilings,
	filedOf,
	refreshOf,
	screenOf
} from "#test/universe.fixtures.ts"
import { readingsOf, screenedOf } from "#universe.ts"

export const intensityIsAnnualRdOverRevenue = property.explore(companyGen, {
	needs: {},
	situations: [
		"a year with no r&d line",
		"a quarter beside the year",
		"a year with no annual revenue"
	],
	check: (_resources, c) => (drawn) =>
		Effect.sync(() => {
			const expected = expectedFilings(drawn)
			if (Arr.some(expected, (filing) => filing.intensity === 0)) {
				c.note("a year with no r&d line")
			}
			if (Arr.some(drawn, (fact) => fact.days === 90)) {
				c.note("a quarter beside the year")
			}
			if (Arr.dedupe(Arr.map(drawn, (fact) => fact.end)).length > expected.length) {
				c.note("a year with no annual revenue")
			}
			assert.deepEqual(
				Arr.flatMap(readingsOf(screenOf(Option.none()), refreshOf(filedOf(drawn))), (reading) =>
					Arr.map(reading.filings, (filing) => [isoOf(filing.available), filing.intensity])
				),
				Arr.map(expected, (filing) => [isoOf(filing.available), filing.intensity]),
				"each fiscal year's annual r&d over its annual revenue, from the later first filing"
			)
		}),
	oracle: { kind: "second-implementation", name: "rnd.py's one-year intensity, year by year" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/universe.ts",
			original: "\trow.period.end - row.period.start > YEAR.above &&",
			replacement: "\trow.period.end - row.period.start > 0 &&",
			why: "A quarter or a two-year span counts as the fiscal year and its value replaces the year's."
		}
	]
})

export const sharesAreTheLatestCount = property.explore(countsGen, {
	needs: {},
	situations: [
		"the hand count ties a filed one",
		"several cover lines on the latest day",
		"a quarter and a year to date end together",
		"no count"
	],
	check: (_resources, c) => (drawn) =>
		Effect.sync(() => {
			const latestCover = Arr.last(
				Arr.sort(
					Arr.map(drawn.cover, (count) => count.end),
					Order.Number
				)
			)
			const cover = Option.map(latestCover, (end) => ({
				end,
				shares: Arr.reduce(
					Arr.filter(drawn.cover, (count) => count.end === end),
					0,
					(sum, count) => sum + count.shares
				)
			}))
			const latestWeighted = Arr.last(
				Arr.sort(
					Arr.map(drawn.weighted, (count) => count.end),
					Order.Number
				)
			)
			const weighted = Option.map(latestWeighted, (end) => {
				const ending = Arr.filter(drawn.weighted, (count) => count.end === end)
				const quarters = Arr.filter(ending, (count) => count.quarter)
				return Option.getOrThrow(Arr.last(quarters.length > 0 ? quarters : ending))
			})
			const sources = Arr.getSomes([drawn.hand, cover, weighted])
			const latest = Arr.last(
				Arr.sort(
					Arr.map(sources, (count) => count.end),
					Order.Number
				)
			)
			const expected = Option.flatMap(latest, (end) =>
				Arr.findFirst(sources, (count) => count.end === end)
			)
			if (
				Option.exists(drawn.hand, (hand) =>
					Arr.some([cover, weighted], (filed) =>
						Option.exists(filed, (other) => other.end === hand.end)
					)
				)
			) {
				c.note("the hand count ties a filed one")
			}
			if (
				Option.exists(
					latestCover,
					(end) => Arr.filter(drawn.cover, (count) => count.end === end).length > 1
				)
			) {
				c.note("several cover lines on the latest day")
			}
			if (
				Option.exists(latestWeighted, (end) => {
					const ending = Arr.filter(drawn.weighted, (count) => count.end === end)
					return (
						Arr.some(ending, (count) => count.quarter) &&
						Arr.some(ending, (count) => !count.quarter)
					)
				})
			) {
				c.note("a quarter and a year to date end together")
			}
			if (Option.isNone(expected)) {
				c.note("no count")
			}
			assert.deepEqual(
				Arr.map(
					readingsOf(screenOf(drawn.hand), refreshOf(countRowsOf(drawn.cover, drawn.weighted))),
					(reading) => Option.getOrNull(reading.shares)
				),
				[
					expected.pipe(
						Option.map((count) => count.shares),
						Option.getOrNull
					)
				],
				"the most recent of the hand count, the cover lines' sum and the latest weighted average, in that order on a tie"
			)
		}),
	oracle: { kind: "specification", name: "§3.3's count of shares, source by source" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/universe.ts",
			original:
				"\t\tOption.exists(best, (kept) => kept.end >= count.end) ? best : Option.some(count)",
			replacement:
				"\t\tOption.exists(best, (kept) => kept.end > count.end) ? best : Option.some(count)",
			why: "A filed count stated the same day as the hand count replaces it, so the owner cannot correct a slip."
		}
	]
})

export const screenedReadsAlike = property.explore(candidateGen, {
	needs: {},
	situations: ["a quarter left out", "an earlier count left out", "no count"],
	check: (_resources, c) => (drawn) =>
		Effect.sync(() => {
			if (Arr.some(drawn.company, (fact) => fact.days === 90)) {
				c.note("a quarter left out")
			}
			const ends = Arr.dedupe(
				Arr.map([...drawn.counts.cover, ...drawn.counts.weighted], (count) => count.end)
			)
			if (ends.length > 1) {
				c.note("an earlier count left out")
			}
			if (ends.length === 0) {
				c.note("no count")
			}
			const filed = candidateRowsOf(drawn)
			const screen = screenOf(drawn.counts.hand)
			assert.deepEqual(
				readingsOf(screen, refreshOf(screenedOf(filed))),
				readingsOf(screen, refreshOf(filed)),
				"a reading of the facts a refresh keeps is the reading of every fact"
			)
		}),
	oracle: {
		kind: "specification",
		name: "readingOf: the facts screenedOf leaves out are read by none of its parts"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/universe.ts",
			original: "\t\t\t\tOption.contains(weighted, row.period.end))",
			replacement: "\t\t\t\tOption.isNone(weighted))",
			why: "The latest weighted-average count is left out of the refresh, so an issuer with no newer cover count goes uncounted."
		},
		{
			file: "packages/core/src/universe.ts",
			original: "\t\t\t\tOption.contains(cover, row.period.end)) ||",
			replacement: "\t\t\t\tOption.isNone(cover)) ||",
			why: "The cover page's latest count is left out of the refresh, so an issuer is counted by an older weighted average."
		}
	]
})
