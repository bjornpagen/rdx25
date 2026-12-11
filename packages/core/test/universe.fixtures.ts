import { array, boolean, element, type Gen, int, option } from "@bjornpagen/testing/gen"
import { Array as Arr, BigDecimal, Option } from "effect"
import { addDays, Cik, type Day, dayOf, Ticker } from "#model.ts"
import {
	type CandidateFiling,
	type Filed,
	type HandCount,
	RD_TAGS,
	type Refresh,
	REVENUE_TAGS,
	type Screen
} from "#universe.ts"

/** The candidate every drawn company files as. */
const CIK = Cik.make("0000320193")

/** The ticker the drawn candidate trades through. */
const TICKER = Ticker.make("AAPL")

/** The day every drawn refresh read SEC's facts. */
const REFRESHED = Option.getOrThrow(dayOf("2026-12-03"))

/** One drawn fact: whether it reports revenue or r&d, its concept, its span, value, form and filing day. */
type DrawnFact = Readonly<{
	revenue: boolean
	tag: string
	end: Day
	days: number
	value: number
	form: string
	filed: Day
}>

const FIRST_YEAR_END = Option.getOrThrow(dayOf("2019-12-31"))

/**
 * A company's facts over one to four fiscal years: each year's revenue and r&d in one or two concepts, as an annual
 * span or a quarter ending the same day, on an annual form or a quarterly one, filed one to ninety days after the year
 * ends, so a later year is always filed later.
 */
export const companyGen: Gen<ReadonlyArray<DrawnFact>> = (source) => {
	const years = source.draw(int(1, 4))
	return Arr.flatMap(
		Array.from({ length: years }, (_, year) => year),
		(year) => {
			const end = addDays(FIRST_YEAR_END, year * 365)
			const fact = (revenue: boolean) =>
				source.draw(
					array(
						(inner): DrawnFact => ({
							revenue,
							tag: inner.draw(element(revenue ? REVENUE_TAGS : RD_TAGS)),
							end,
							days: inner.draw(element([364, 371, 90, 730])),
							value: inner.draw(int(1, 900)) * 1_000_000,
							form: inner.draw(element(["10-K", "10-K/A", "20-F", "10-Q", "8-K"])),
							filed: addDays(end, inner.draw(int(1, 90)))
						}),
						{ min: revenue ? 1 : 0, max: 2 }
					)
				)
			return [...fact(true), ...fact(false)]
		}
	)
}

/** An accession number of the `index`th drawn fact, one filing each. */
const accessionOf = (index: number): Filed["accession"] =>
	`${1_000_000_000 + index}-26-${100_000 + index}`

/** The screen of the drawn candidate alone, with no override, hand intensity or depositary, and a hand count or none. */
export const screenOf = (hand: Option.Option<HandCount>): Screen => ({
	candidates: [{ cik: CIK, ticker: TICKER }],
	rdOverrides: [],
	hand: new Map(),
	shareCounts: new Map(
		hand.pipe(
			Option.map((count) => [TICKER, count] as const),
			Option.toArray
		)
	),
	depositary: new Map()
})

/** The refresh SEC's answer for the drawn candidate makes: its facts as filed. */
export const refreshOf = (filed: ReadonlyArray<Filed>): Refresh => ({
	day: REFRESHED,
	answered: [[CIK, filed]]
})

/** The rows a refresh keeps of the drawn facts, every fact in USD under us-gaap, each from its own filing. */
export const filedOf = (drawn: ReadonlyArray<DrawnFact>): ReadonlyArray<Filed> =>
	Arr.map(drawn, (fact, index) => ({
		taxonomy: "us-gaap",
		concept: fact.tag,
		unit: "USD",
		accession: accessionOf(index),
		period: { kind: "span", start: addDays(fact.end, -fact.days), end: fact.end },
		value: BigDecimal.fromNumberUnsafe(fact.value),
		form: fact.form,
		filed: fact.filed
	}))

/**
 * The intensities §3.2 reads from the drawn facts, worked out year by year: for each year with an annual revenue on an
 * annual form, the largest such r&d (none counts as 0) over the largest such revenue, available from the later of the
 * first filings of each.
 */
export const expectedFilings = (
	drawn: ReadonlyArray<DrawnFact>
): ReadonlyArray<CandidateFiling> => {
	const annual = Arr.filter(
		drawn,
		(fact) =>
			fact.days > 340 && fact.days < 380 && Arr.contains(["10-K", "10-K/A", "20-F"], fact.form)
	)
	const ends = Arr.dedupe(
		Arr.map(
			Arr.filter(annual, (fact) => fact.revenue),
			(fact) => fact.end
		)
	)
	return Arr.map(ends, (end) => {
		const revenue = Arr.filter(annual, (fact) => fact.revenue && fact.end === end)
		const spent = Arr.filter(annual, (fact) => !fact.revenue && fact.end === end)
		const first = (facts: ReadonlyArray<DrawnFact>) =>
			Arr.reduce(facts, Number.POSITIVE_INFINITY, (least, fact) => Math.min(least, fact.filed))
		const largest = (facts: ReadonlyArray<DrawnFact>) =>
			Arr.reduce(facts, 0, (most, fact) => Math.max(most, fact.value))
		const available = spent.length === 0 ? first(revenue) : Math.max(first(revenue), first(spent))
		return {
			available: addDays(FIRST_YEAR_END, available - FIRST_YEAR_END),
			intensity: largest(spent) / largest(revenue)
		}
	})
}

/** The days a drawn count may be stated as of: few, so two sources often state the same day. */
const COUNT_DAYS = [
	Option.getOrThrow(dayOf("2026-06-30")),
	Option.getOrThrow(dayOf("2026-09-30")),
	Option.getOrThrow(dayOf("2026-10-20"))
] as const

/** One drawn count of shares: the day it is stated as of and how many. */
type DrawnCount = Readonly<{ end: Day; shares: number }>

const countGen: Gen<DrawnCount> = (source) => ({
	end: source.draw(element(COUNT_DAYS)),
	shares: source.draw(int(1, 9)) * 1_000_000
})

/**
 * An issuer's sources of a count of shares: a hand count or none, its cover lines (one per class, on one or two days),
 * and its weighted-average counts over a quarter or a year to date, or none of either.
 */
export const countsGen: Gen<
	Readonly<{
		hand: Option.Option<DrawnCount>
		cover: ReadonlyArray<DrawnCount>
		weighted: ReadonlyArray<DrawnCount & Readonly<{ quarter: boolean }>>
	}>
> = (source) => ({
	hand: source.draw(option(countGen)),
	cover: source.draw(array(countGen, { min: 0, max: 3 })),
	weighted: source.draw(
		array((inner) => ({ ...inner.draw(countGen), quarter: inner.draw(boolean) }), {
			min: 0,
			max: 2
		})
	)
})

/** The rows a refresh keeps of the drawn counts: cover lines as instants, weighted averages as spans ending that day. */
export const countRowsOf = (
	cover: ReadonlyArray<DrawnCount>,
	weighted: ReadonlyArray<DrawnCount & Readonly<{ quarter: boolean }>>
): ReadonlyArray<Filed> => [
	...Arr.map(cover, (count, index): Filed => ({
		taxonomy: "dei",
		concept: "EntityCommonStockSharesOutstanding",
		unit: "shares",
		accession: accessionOf(index),
		period: { kind: "instant", end: count.end },
		value: BigDecimal.fromNumberUnsafe(count.shares),
		form: "10-Q",
		filed: addDays(count.end, 30)
	})),
	...Arr.map(weighted, (count, index): Filed => ({
		taxonomy: "us-gaap",
		concept: "WeightedAverageNumberOfSharesOutstandingBasic",
		unit: "shares",
		accession: accessionOf(cover.length + index),
		period: { kind: "span", start: addDays(count.end, count.quarter ? -91 : -273), end: count.end },
		value: BigDecimal.fromNumberUnsafe(count.shares),
		form: "10-Q",
		filed: addDays(count.end, 30)
	}))
]

/** One candidate's facts and its sources of a count, drawn together: everything a refresh reads of one candidate. */
export const candidateGen: Gen<
	Readonly<{ company: ReadonlyArray<DrawnFact>; counts: ReturnType<typeof countsGen> }>
> = (source) => ({ company: source.draw(companyGen), counts: source.draw(countsGen) })

/** Every row a refresh reads of a drawn candidate, before the screen keeps those a reading reads. */
export const candidateRowsOf = (
	drawn: Readonly<{ company: ReadonlyArray<DrawnFact>; counts: ReturnType<typeof countsGen> }>
): ReadonlyArray<Filed> => [
	...filedOf(drawn.company),
	...countRowsOf(drawn.counts.cover, drawn.counts.weighted)
]
