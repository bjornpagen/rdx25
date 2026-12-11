import * as g from "@bjornpagen/grizzle"
import { Config } from "#config.ts"
import { Cik, SecIntensity } from "#domains.ts"

const refreshKey = Symbol("RefreshDay")

/** The day a refresh read SEC's facts: one refresh a day. */
export const RefreshDay = g.domain(refreshKey, "RefreshDay", g.date)

/** The ledger's refresh day of a calendar day. */
export const refreshDayOf = g.mintOf(refreshKey)

const valueKey = Symbol("SecValue")

/** A value SEC's companyfacts reports, as filed: dollars, shares or a count, to the millionth. */
const SecValue = g.domain(valueKey, "SecValue", g.numeric(24, 6))

/** The ledger's SEC value of an exact decimal SEC reported. */
export const secValueOf = g.mintOf(valueKey)

/** The taxonomies the screen reads concepts from: US GAAP, IFRS, and the cover page's own. */
const Taxonomy = g.closed.unordered("Taxonomy", ["us-gaap", "ifrs-full", "dei"])

/** An XBRL concept's name within its taxonomy. */
const Concept = g.str.regex("^[A-Za-z][A-Za-z0-9]{0,199}$")

/** A unit SEC reports a value in: a currency, shares, or a ratio of them. */
const Unit = g.str.regex("^[A-Za-z0-9_*/-]{1,60}$")

/** A form a value was filed on. */
const Form = g.str.regex("^[0-9A-Z][0-9A-Z /-]{0,19}$")

/** An accession number: the filer agent, the year and the filing's sequence. */
const Accession = g.str.regex("^[0-9]{10}-[0-9]{2}-[0-9]{6}$")

/**
 * One refresh of the screen's SEC facts (§3.2, §3.3), whole: the candidates SEC answered for and each candidate's
 * compact observed counts and annual R&D intensities, written once under its sealed RefreshUnit.
 */
const Refresh = g.relation("Refresh", { refresh: RefreshDay, fetched: g.drawn(g.natural) }, [
	"refresh"
])

/** A candidate SEC answered for on a refresh. */
const Fetched = g.relation("Fetched", { refresh: RefreshDay, cik: Cik }, ["refresh", "cik"])

/** The cover-page share count observed from SEC for a candidate on a refresh. */
const CoverCount = g.relation(
	"CoverCount",
	{ refresh: RefreshDay, cik: Cik, end: g.date, shares: SecValue },
	["refresh", "cik"]
)

/** The weighted-average share count observed from SEC for a candidate on a refresh. */
const WeightedCount = g.relation(
	"WeightedCount",
	{ refresh: RefreshDay, cik: Cik, end: g.date, shares: SecValue },
	["refresh", "cik"]
)

/** One fiscal year's R&D intensity observed from SEC for a candidate on a refresh. */
const AnnualIntensity = g.relation(
	"AnnualIntensity",
	{
		refresh: RefreshDay,
		cik: Cik,
		end: g.date,
		available: g.date,
		intensity: SecIntensity
	},
	["refresh", "cik", "end"]
)

/**
 * Deduplicated immutable archive of SEC duration facts as filed (stored once globally by natural filing key, never
 * copied per refresh). Overlapping periods within one accession (e.g. 3-month and 9-month weighted shares) are legal.
 */
const Spanned = g.relation(
	"Spanned",
	{
		cik: Cik,
		taxonomy: g.closedId(Taxonomy),
		concept: Concept,
		unit: Unit,
		accession: Accession,
		start: g.date,
		end: g.date,
		value: SecValue,
		form: Form,
		filed: g.date
	},
	["cik", "taxonomy", "concept", "unit", "accession", "start", "end"]
)

/**
 * Deduplicated immutable archive of SEC point-in-time facts as filed (stored once globally by natural filing key,
 * never copied per refresh).
 */
const Stated = g.relation(
	"Stated",
	{
		cik: Cik,
		taxonomy: g.closedId(Taxonomy),
		concept: Concept,
		unit: Unit,
		accession: Accession,
		end: g.date,
		value: SecValue,
		form: Form,
		filed: g.date
	},
	["cik", "taxonomy", "concept", "unit", "accession", "end"]
)

/**
 * SEC's facts over the owner's configuration: globally deduplicated immutable filing archive (Spanned, Stated) beside
 * each refresh's sealed compact observation snapshot (Refresh, Fetched, CoverCount, WeightedCount, AnnualIntensity), so
 * daily refreshes write only delta filings and liveUniverse reads the whole universe in one query.
 */
export const Sec = g.schema.extend(
	[Config],
	"Sec",
	[Taxonomy, Refresh, Fetched, CoverCount, WeightedCount, AnnualIntensity, Spanned, Stated],
	[
		g.unit.sealed("RefreshUnit", { refresh: RefreshDay }),
		g.counted(g.on(Fetched, "refresh"), g.fin(Refresh, "fetched")),
		g.contained(g.on(CoverCount, "refresh", "cik"), g.on(Fetched, "refresh", "cik")),
		g.contained(g.on(WeightedCount, "refresh", "cik"), g.on(Fetched, "refresh", "cik")),
		g.contained(g.on(AnnualIntensity, "refresh", "cik"), g.on(Fetched, "refresh", "cik")),
		g.check("SpanEndsAfterStart", Spanned, (s) => g.Logic.gt(s.end, s.start))
	]
)
