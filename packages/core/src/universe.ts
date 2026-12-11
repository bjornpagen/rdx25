import { regex } from "arkregex"
import { Array as Arr, BigDecimal, Option, Order, Record as Rec, Schema } from "effect"
import type { Cik, Day, Ticker } from "#model.ts"

/** The taxonomies the screen reads concepts from: US GAAP, IFRS, and the cover page's own. */
export const TAXONOMIES = ["us-gaap", "ifrs-full", "dei"] as const

export type Taxonomy = (typeof TAXONOMIES)[number]

const ACCESSION = regex("^[0-9]{10}-[0-9]{2}-[0-9]{6}$")

/** An accession number: the filer agent, the year and the filing's sequence. */
export const Accession = Schema.String.pipe(Schema.refine((value: string) => ACCESSION.test(value)))

export type Accession = typeof Accession.Type

/** The taxonomies a fiscal year's r&d and revenue are read from. */
const FINANCIAL_TAXONOMIES = ["us-gaap", "ifrs-full"] as const satisfies ReadonlyArray<Taxonomy>

/** An XBRL concept within its taxonomy. */
export type Concept = Readonly<{ taxonomy: Taxonomy; concept: string }>

/** The XBRL concepts whose fiscal-year value is r&d: the income-statement line labelled research and development. */
export const RD_TAGS = [
	"ResearchAndDevelopmentExpense",
	"ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost",
	"ResearchAndDevelopmentExpenseSoftwareExcludingAcquiredInProcessCost",
	"ResearchAndDevelopmentExpenseIncludingAcquiredInProcessCost"
] as const

/** The XBRL concepts whose fiscal-year value is revenue: the largest of them is the total-revenue line (§3.2). */
export const REVENUE_TAGS = [
	"Revenues",
	"RevenueFromContractWithCustomerExcludingAssessedTax",
	"RevenueFromContractWithCustomerIncludingAssessedTax",
	"SalesRevenueNet",
	"SalesRevenueGoodsNet",
	"RevenuesNetOfInterestExpense",
	"Revenue"
] as const

/** The forms a fiscal year's numbers count from: annual reports, and a new listing's prospectus until its first one. */
const ANNUAL_FORMS = ["10-K", "20-F", "10-K/A", "20-F/A", "S-1", "S-1/A", "424B4"] as const

/**
 * The cover page's count of shares outstanding. SEC's companyfacts leaves out every fact with a dimension, so a
 * multi-class issuer's per-class cover lines are missing, and its latest plain one may be years old.
 */
const COVER: Concept = { taxonomy: "dei", concept: "EntityCommonStockSharesOutstanding" }

/** The weighted-average basic shares of a period: every class, as earnings per share counts them. */
const WEIGHTED: ReadonlyArray<Concept> = [
	{ taxonomy: "us-gaap", concept: "WeightedAverageNumberOfSharesOutstandingBasic" },
	{ taxonomy: "ifrs-full", concept: "WeightedAverageShares" }
]

/**
 * A fact spans a fiscal year when it covers more than 340 and fewer than 380 days: a 52- or 53-week year passes, a
 * quarter or a two-year span does not.
 */
const YEAR = { above: 340, below: 380 } as const

/** How far an issuer's cover count may stand from its weighted-average count before the owner reviews it (§8). */
const SHARE_COUNT_TOLERANCE = 0.2

/**
 * One value SEC reported, as filed: its taxonomy and concept, its unit, the filing's accession number, the period it
 * covers (a span from its first day to its last, or one day), the value, the form and the day it was filed.
 */
export type Filed = Readonly<{
	taxonomy: Taxonomy
	concept: string
	unit: string
	accession: Accession
	period: Readonly<{ kind: "span"; start: Day; end: Day }> | Readonly<{ kind: "instant"; end: Day }>
	value: BigDecimal.BigDecimal
	form: string
	filed: Day
}>

/** One refresh of SEC's facts, whole: the day it read them, and each candidate SEC answered for with its facts. */
export type Refresh = Readonly<{
	day: Day
	answered: ReadonlyArray<readonly [Cik, ReadonlyArray<Filed>]>
}>

/** A count of shares set by hand for a ticker, and the day it was true. */
export type HandCount = Readonly<{ end: Day; shares: number }>

/**
 * What the screen reads of the edition in force: the candidates by CIK and ticker, the issuers whose r&d is read from
 * other concepts, the hand-classified intensities and the hand counts of shares by ticker, and the ordinary shares one
 * depositary receipt of a ticker stands for.
 */
export type Screen = Readonly<{
	candidates: ReadonlyArray<Readonly<{ cik: Cik; ticker: Ticker }>>
	rdOverrides: ReadonlyArray<Readonly<{ cik: Cik; concepts: ReadonlyArray<string> }>>
	hand: ReadonlyMap<Ticker, number>
	shareCounts: ReadonlyMap<Ticker, HandCount>
	depositary: ReadonlyMap<Ticker, number>
}>

/** One fiscal year's r&d intensity of a candidate, counted from the day its filing was available. */
export type CandidateFiling = Readonly<{ available: Day; intensity: number }>

/**
 * One issuer the screen may rank (§3): its CIK (the issuer key), the ticker it trades through, its shares of every
 * class as filed, and its r&d filings. No source the tick reads states a candidate's total market value, so the tick
 * cross-checks no cap against one: the §8 share-count cross-check is the refresh's, which holds an issuer's cover count
 * to its weighted-average count.
 */
export type Candidate = Readonly<{
	cik: Cik
	ticker: Ticker
	shares: number
	filings: ReadonlyArray<CandidateFiling>
}>

/** The issuers the screen ranks, the hand-classified intensities by CIK, and the day the SEC data was read. */
export type Universe = Readonly<{
	candidates: ReadonlyArray<Candidate>
	hand: ReadonlyMap<Cik, number>
	refreshed: Day
}>

/** An issuer's cover count standing further from its weighted-average count than the tolerance: the owner reviews it. */
export type Disagreement = Readonly<{ cover: number; weighted: number }>

/**
 * What the screen reads of one candidate from a refresh: its r&d filings, its shares in the ticker it trades through
 * (none when no source states a positive count), and its cover count's disagreement with its weighted-average count.
 */
export type Reading = Readonly<{
	cik: Cik
	ticker: Ticker
	shares: Option.Option<number>
	filings: ReadonlyArray<CandidateFiling>
	disagreement: Option.Option<Disagreement>
}>

/** An issuer's cover or weighted-average share count observed from SEC filings on one refresh. */
export type ObservedShareCount = Readonly<{ end: Day; shares: number }>

/** One fiscal year's r&d intensity observed from SEC filings, keyed by its fiscal year-end day. */
export type ObservedAnnualFiling = Readonly<{ end: Day; available: Day; intensity: number }>

/** What one refresh observed from SEC filings for a candidate, before applying edition overrides. */
export type ObservedCandidate = Readonly<{
	cover: Option.Option<ObservedShareCount>
	weighted: Option.Option<ObservedShareCount>
	filings: ReadonlyArray<ObservedAnnualFiling>
}>

/** A count of an issuer's shares of every class, in ordinary shares, the day it is stated as of and who states it. */
type Count = Readonly<{ end: Day; shares: number; source: "hand" | "cover" | "weighted" }>

/** A fiscal year's value of a concept family: its end, its unit, the first day it was filed and the largest value. */
type Annual = Readonly<{ end: Day; unit: string; filed: Day; value: number }>

/** The concepts an issuer's r&d is read from: its override's, or RD_TAGS. */
const rdTagsOf = (screen: Screen, cik: Cik): ReadonlyArray<string> =>
	Option.match(
		Arr.findFirst(screen.rdOverrides, (override) => override.cik === cik),
		{ onNone: () => RD_TAGS, onSome: (override) => override.concepts }
	)

/**
 * The concepts a refresh keeps of a candidate: revenue and r&d (RD_TAGS and its override's own) in both financial
 * taxonomies, the cover page's count and the weighted-average counts.
 */
export const conceptsOf = (screen: Screen, cik: Cik): ReadonlyArray<Concept> => [
	...Arr.flatMap(FINANCIAL_TAXONOMIES, (taxonomy) =>
		Arr.map(Arr.union(Arr.union(REVENUE_TAGS, RD_TAGS), rdTagsOf(screen, cik)), (concept) => ({
			taxonomy,
			concept
		}))
	),
	COVER,
	...WEIGHTED
]

/** The facts of one concept, every unit's. */
const factsOf = (filed: ReadonlyArray<Filed>, concept: Concept): ReadonlyArray<Filed> =>
	Arr.filter(filed, (row) => row.taxonomy === concept.taxonomy && row.concept === concept.concept)

/** A value as the screen's estimates compute with it. */
const numberOf = (row: Filed): number => BigDecimal.toNumberUnsafe(row.value)

/** A fact the screen reads as a fiscal year's value: a span of a year, on an annual form, in a financial taxonomy. */
const isAnnual = (row: Filed): boolean =>
	Arr.contains(FINANCIAL_TAXONOMIES, row.taxonomy) &&
	Arr.contains(ANNUAL_FORMS, row.form) &&
	row.period.kind === "span" &&
	row.period.end - row.period.start > YEAR.above &&
	row.period.end - row.period.start < YEAR.below

/** The latest day any of some facts ends on. */
const latestEndOf = (rows: ReadonlyArray<Filed>): Option.Option<Day> =>
	Arr.last(
		Arr.sort(
			Arr.map(rows, (row) => row.period.end),
			Order.Number
		)
	)

/**
 * The facts of one candidate a reading reads (`readingOf`): its fiscal years' values, and its cover and weighted-average
 * counts of their latest day. A candidate's companyfacts holds every quarter and every count it ever filed, about seven
 * of every eight facts of the concepts the screen reads, which a refresh would otherwise keep: a reading of these is
 * the reading of all.
 */
export const screenedOf = (filed: ReadonlyArray<Filed>): ReadonlyArray<Filed> => {
	const cover = latestEndOf(factsOf(filed, COVER))
	const weighted = latestEndOf(Arr.flatMap(WEIGHTED, (concept) => factsOf(filed, concept)))
	return Arr.filter(
		filed,
		(row) =>
			isAnnual(row) ||
			(row.taxonomy === COVER.taxonomy &&
				row.concept === COVER.concept &&
				Option.contains(cover, row.period.end)) ||
			(Arr.some(
				WEIGHTED,
				(concept) => row.taxonomy === concept.taxonomy && row.concept === concept.concept
			) &&
				Option.contains(weighted, row.period.end))
	)
}

/**
 * Each unit's fiscal-year values of a concept family in the financial taxonomies: the spans of a year on an annual
 * form, one per unit and end, first filed on the earliest of their days, at the largest value.
 */
const annualOf = (
	filed: ReadonlyArray<Filed>,
	tags: ReadonlyArray<string>
): ReadonlyArray<Annual> => {
	const yearly = Arr.flatMap(filed, (row): ReadonlyArray<Annual> =>
		Arr.contains(tags, row.concept) && isAnnual(row)
			? [{ end: row.period.end, unit: row.unit, filed: row.filed, value: numberOf(row) }]
			: []
	)
	return Arr.map(
		Rec.values(Arr.groupBy(yearly, (row) => `${row.unit} ${String(row.end)}`)),
		(same) =>
			Arr.reduce(Arr.tailNonEmpty(same), Arr.headNonEmpty(same), (kept, row): Annual => ({
				...kept,
				filed: row.filed < kept.filed ? row.filed : kept.filed,
				value: Math.max(kept.value, row.value)
			}))
	)
}

/** A unit's annual revenues, most reported first, by unit on a tie. */
const byMostReported = Order.combine(
	Order.mapInput(
		Order.flip(Order.Number),
		([, rows]: readonly [string, ReadonlyArray<Annual>]) => rows.length
	),
	Order.mapInput(Order.String, ([unit]: readonly [string, ReadonlyArray<Annual>]) => unit)
)

/** Filings in the order they became available, a later fiscal year after an earlier one available the same day. */
const byAvailable = Order.combine(
	Order.mapInput(
		Order.Number,
		(filing: Readonly<{ available: Day; end: Day }>) => filing.available
	),
	Order.mapInput(Order.Number, (filing: Readonly<{ available: Day; end: Day }>) => filing.end)
)

/**
 * An issuer's r&d intensity per fiscal year (§3.2), as the screen reads it: for each fiscal year with an annual revenue
 * in its most reported unit, r&d over revenue (no r&d line counts as none), available from the later of the two
 * filings that first reported them. `rdTags` is RD_TAGS, or the issuer's own line where its 10-K puts r&d in another.
 */
const annualFilingsOf = (
	filed: ReadonlyArray<Filed>,
	rdTags: ReadonlyArray<string>
): ReadonlyArray<ObservedAnnualFiling> =>
	Option.match(
		Arr.head(
			Arr.sort(
				Rec.toEntries(Arr.groupBy(annualOf(filed, REVENUE_TAGS), (row) => row.unit)),
				byMostReported
			)
		),
		{
			onNone: () => [],
			onSome: ([unit, revenue]) => {
				const rd = Arr.filter(annualOf(filed, rdTags), (row) => row.unit === unit)
				const filings = Arr.flatMap(revenue, (row) => {
					if (row.value <= 0) {
						return []
					}
					const spent = Arr.findFirst(rd, (found) => found.end === row.end)
					const available = Option.match(spent, {
						onNone: () => row.filed,
						onSome: (found) => (found.filed > row.filed ? found.filed : row.filed)
					})
					const value = Option.match(spent, { onNone: () => 0, onSome: (found) => found.value })
					return [{ end: row.end, available, intensity: value / row.value }]
				})
				return Arr.sort(filings, byAvailable)
			}
		}
	)

/** The cover page's count: the sum of the facts of its latest date, one per class. */
const coverOf = (filed: ReadonlyArray<Filed>): Option.Option<Count> => {
	const reported = factsOf(filed, COVER)
	return Option.map(
		Arr.last(Arr.sort(Arr.dedupe(Arr.map(reported, (row) => row.period.end)), Order.Number)),
		(end) => ({
			end,
			source: "cover" as const,
			shares: BigDecimal.toNumberUnsafe(
				BigDecimal.sumAll(
					Arr.map(
						Arr.filter(reported, (row) => row.period.end === end),
						(row) => row.value
					)
				)
			)
		})
	)
}

/** The day a period starts: none for an instant. */
const startOf = (row: Filed): Option.Option<Day> =>
	row.period.kind === "span" ? Option.some(row.period.start) : Option.none()

/** Weighted-average facts by their period's end, then its start (a shorter period last), the day filed and filing. */
const byLatestPeriod = Order.combine(
	Order.mapInput(Order.Number, (row: Filed) => row.period.end),
	Order.combine(
		Order.mapInput(Option.makeOrder(Order.Number), startOf),
		Order.combine(
			Order.mapInput(Order.Number, (row: Filed) => row.filed),
			Order.mapInput(Order.String, (row: Filed) => row.accession)
		)
	)
)

/**
 * The weighted-average count of the latest period an issuer reports, its shortest period ending then (a quarter over
 * the year to date), as last filed.
 */
const weightedOf = (filed: ReadonlyArray<Filed>): Option.Option<Count> =>
	Option.map(
		Arr.last(
			Arr.sort(
				Arr.flatMap(WEIGHTED, (concept) => factsOf(filed, concept)),
				byLatestPeriod
			)
		),
		(row) => ({ end: row.period.end, shares: numberOf(row), source: "weighted" as const })
	)

/**
 * An issuer's count of shares of every class (§3.3): the most recent of the edition's hand count, its cover page's
 * count and its latest weighted-average basic count, in that order on a tie, so the owner corrects a filer's slip by
 * stating the same day. None when none states one.
 */
const countOf = (counts: ReadonlyArray<Option.Option<Count>>): Option.Option<Count> =>
	Arr.reduce(Arr.getSomes(counts), Option.none<Count>(), (best, count) =>
		Option.exists(best, (kept) => kept.end >= count.end) ? best : Option.some(count)
	)

/**
 * A count in shares of the ticker the issuer trades through: divided by the ordinary shares one depositary receipt of
 * the ticker stands for. None when it is no positive count.
 */
const tradedShares = (count: Count, perReceipt: Option.Option<number>): Option.Option<number> =>
	perReceipt.pipe(
		Option.match({
			onNone: () => count.shares,
			onSome: (ordinary) => count.shares / ordinary
		}),
		Option.some,
		Option.filter((shares) => shares > 0)
	)

/** Distills a candidate's raw SEC facts into the compact observed counts and annual filings stored per refresh. */
export const observeCandidate = (
	screen: Screen,
	candidate: Screen["candidates"][number],
	filed: ReadonlyArray<Filed>
): ObservedCandidate => ({
	cover: Option.map(coverOf(filed), ({ end, shares }) => ({ end, shares })),
	weighted: Option.map(weightedOf(filed), ({ end, shares }) => ({ end, shares })),
	filings: annualFilingsOf(filed, rdTagsOf(screen, candidate.cik))
})

/** Applies the edition's hand counts and depositary ratios to a candidate's stored refresh observation. */
export const readingFromObserved = (
	screen: Screen,
	candidate: Screen["candidates"][number],
	observed: ObservedCandidate
): Reading => {
	const weighted = Option.map(observed.weighted, (w): Count => ({ ...w, source: "weighted" }))
	const cover = Option.map(observed.cover, (c): Count => ({ ...c, source: "cover" }))
	const count = countOf([
		Option.map(
			Option.fromUndefinedOr(screen.shareCounts.get(candidate.ticker)),
			(stated): Count => ({ ...stated, source: "hand" })
		),
		cover,
		weighted
	])
	return {
		cik: candidate.cik,
		ticker: candidate.ticker,
		shares: Option.flatMap(count, (chosen) =>
			tradedShares(chosen, Option.fromUndefinedOr(screen.depositary.get(candidate.ticker)))
		),
		filings: Arr.map(Arr.sort(observed.filings, byAvailable), ({ available, intensity }) => ({
			available,
			intensity
		})),
		disagreement: count.pipe(
			Option.filter((chosen) => chosen.source === "cover"),
			Option.flatMap((chosenCover) =>
				Option.flatMap(weighted, (other) =>
					Math.abs(chosenCover.shares / other.shares - 1) > SHARE_COUNT_TOLERANCE
						? Option.some({ cover: chosenCover.shares, weighted: other.shares })
						: Option.none()
				)
			)
		)
	}
}

/**
 * What the screen reads of one candidate of the edition from its facts in one refresh (§3.2, §3.3): its r&d intensity
 * per fiscal year (its override's concepts applied), its shares of every class (`countOf`) in the ticker it trades
 * through, and whether a cover count it is ranked by stands too far from its weighted-average count.
 */
export const readingOf = (
	screen: Screen,
	candidate: Screen["candidates"][number],
	filed: ReadonlyArray<Filed>
): Reading => readingFromObserved(screen, candidate, observeCandidate(screen, candidate, filed))

/** What the screen reads of each candidate of the edition from one refresh: a candidate SEC did not answer for has no facts. */
export const readingsOf = (screen: Screen, refresh: Refresh): ReadonlyArray<Reading> => {
	const answered = new Map(refresh.answered)
	return Arr.map(screen.candidates, (candidate) =>
		readingOf(screen, candidate, answered.get(candidate.cik) ?? [])
	)
}

/** A universe of `candidates` read on `refreshed`, with the hand intensities matched to them by ticker. */
export const universeOf = (
	candidates: ReadonlyArray<Candidate>,
	hand: ReadonlyMap<Ticker, number>,
	refreshed: Day
): Universe => ({
	candidates,
	refreshed,
	hand: new Map(
		Arr.flatMap(candidates, (candidate) =>
			Option.fromUndefinedOr(hand.get(candidate.ticker)).pipe(
				Option.map((intensity) => [candidate.cik, intensity] as const),
				Option.toArray
			)
		)
	)
})

/**
 * The universe the screen ranks from one refresh's readings under the edition in force: every candidate with a positive
 * count of shares, read on the refresh's day, with the hand intensities matched by ticker.
 */
export const readUniverse = (
	screen: Screen,
	readings: ReadonlyArray<Reading>,
	refreshed: Day
): Universe =>
	universeOf(
		Arr.flatMap(readings, (reading) =>
			reading.shares.pipe(
				Option.map((shares): Candidate => ({
					cik: reading.cik,
					ticker: reading.ticker,
					shares,
					filings: reading.filings
				})),
				Option.toArray
			)
		),
		screen.hand,
		refreshed
	)
