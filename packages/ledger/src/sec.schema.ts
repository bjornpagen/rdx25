import * as gSchema from "@bjornpagen/grizzle/schema"
import { Config } from "#config.schema.ts"
import { Cik, SecIntensity } from "#domains.schema.ts"

/** The day a refresh read SEC's facts: one refresh a day. */
export const RefreshDay = gSchema.refinement("RefreshDay", gSchema.date)

/** A value SEC's companyfacts reports, as filed: dollars, shares or a count, to the millionth. */
const SecValue = gSchema.refinement("SecValue", gSchema.numericOf(24, 6))

/** The taxonomies the screen reads concepts from: US GAAP, IFRS, and the cover page's own. */
const Taxonomy = gSchema.unorderedEnumeration("Taxonomy", ["us-gaap", "ifrs-full", "dei"])

/** An XBRL concept's name within its taxonomy. */
const Concept = gSchema.str.matching(gSchema.regex("^[A-Za-z][A-Za-z0-9]{0,199}$"))

/** A unit SEC reports a value in: a currency, shares, or a ratio of them. */
const Unit = gSchema.str.matching(gSchema.regex("^[A-Za-z0-9_*/-]{1,60}$"))

/** A form a value was filed on. */
const Form = gSchema.str.matching(gSchema.regex("^[0-9A-Z][0-9A-Z /-]{0,19}$"))

/** An accession number: the filer agent, the year and the filing's sequence. */
const Accession = gSchema.str.matching(gSchema.regex("^[0-9]{10}-[0-9]{2}-[0-9]{6}$"))

/**
 * One refresh of the screen's SEC facts (§3.2, §3.3), whole: the candidates SEC answered for and each candidate's
 * compact observed counts and annual R&D intensities, written once under its sealed RefreshUnit.
 */
const RefreshUnitLockGroup = gSchema.lockGroup(
	"RefreshUnit",
	{ refresh: RefreshDay },
	gSchema.writeOnce,
	gSchema.keyed,
	gSchema.kept
)
const Refresh = gSchema.relationUnder(
	RefreshUnitLockGroup,
	"Refresh",
	{ refresh: RefreshDay, fetched: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count) },
	(r) => [r.refresh]
)

/** A candidate SEC answered for on a refresh. */
const Fetched = gSchema.relationUnder(
	RefreshUnitLockGroup,
	"Fetched",
	{ refresh: RefreshDay, cik: Cik },
	(r) => [r.refresh, r.cik]
)

/** The cover-page share count observed from SEC for a candidate on a refresh. */
const CoverCount = gSchema.relationUnder(
	RefreshUnitLockGroup,
	"CoverCount",
	{ refresh: RefreshDay, cik: Cik, end: gSchema.date, shares: SecValue },
	(r) => [r.refresh, r.cik]
)

/** The weighted-average share count observed from SEC for a candidate on a refresh. */
const WeightedCount = gSchema.relationUnder(
	RefreshUnitLockGroup,
	"WeightedCount",
	{ refresh: RefreshDay, cik: Cik, end: gSchema.date, shares: SecValue },
	(r) => [r.refresh, r.cik]
)

/** One fiscal year's R&D intensity observed from SEC for a candidate on a refresh. */
const AnnualIntensity = gSchema.relationUnder(
	RefreshUnitLockGroup,
	"AnnualIntensity",
	{
		refresh: RefreshDay,
		cik: Cik,
		end: gSchema.date,
		available: gSchema.date,
		intensity: SecIntensity
	},
	(r) => [r.refresh, r.cik, r.end]
)

/**
 * Deduplicated immutable archive of SEC duration facts as filed (stored once globally by natural filing key, never
 * copied per refresh). Overlapping periods within one accession (e.gSchema. 3-month and 9-month weighted shares) are legal.
 */
const Spanned = gSchema.relation(
	"Spanned",
	{
		cik: Cik,
		taxonomy: Taxonomy.one,
		concept: Concept,
		unit: Unit,
		accession: Accession,
		start: gSchema.date,
		end: gSchema.date,
		value: SecValue,
		form: Form,
		filed: gSchema.date
	},
	(r) => [r.cik, r.taxonomy, r.concept, r.unit, r.accession, r.start, r.end]
)

/**
 * Deduplicated immutable archive of SEC point-in-time facts as filed (stored once globally by natural filing key,
 * never copied per refresh).
 */
const Stated = gSchema.relation(
	"Stated",
	{
		cik: Cik,
		taxonomy: Taxonomy.one,
		concept: Concept,
		unit: Unit,
		accession: Accession,
		end: gSchema.date,
		value: SecValue,
		form: Form,
		filed: gSchema.date
	},
	(r) => [r.cik, r.taxonomy, r.concept, r.unit, r.accession, r.end]
)

/**
 * SEC's facts over the owner's configuration: globally deduplicated immutable filing archive (Spanned, Stated) beside
 * each refresh's sealed compact observation snapshot (Refresh, Fetched, CoverCount, WeightedCount, AnnualIntensity), so
 * daily refreshes write only delta filings and liveUniverse reads the whole universe in one query.
 */
export const Sec = gSchema.layer(
	"rdx25_sec",
	[Config],
	[Refresh, Fetched, CoverCount, WeightedCount, AnnualIntensity, Spanned, Stated],
	[
		RefreshUnitLockGroup,
		gSchema.counted(
			"Refresh_fetched_count",
			gSchema.hidden,
			gSchema.on(Fetched, (x) => [x.refresh]),
			gSchema.slots(Refresh, (o) => o.fetched)
		),
		gSchema.inclusion(
			"CoverCount_refresh_cik_in_Fetched_refresh_cik",
			gSchema.hidden,
			gSchema.on(CoverCount, (x) => [x.refresh, x.cik]),
			gSchema.on(Fetched, (x) => [x.refresh, x.cik])
		),
		gSchema.inclusion(
			"WeightedCount_refresh_cik_in_Fetched_refresh_cik",
			gSchema.hidden,
			gSchema.on(WeightedCount, (x) => [x.refresh, x.cik]),
			gSchema.on(Fetched, (x) => [x.refresh, x.cik])
		),
		gSchema.inclusion(
			"AnnualIntensity_refresh_cik_in_Fetched",
			gSchema.hidden,
			gSchema.on(AnnualIntensity, (x) => [x.refresh, x.cik]),
			gSchema.on(Fetched, (x) => [x.refresh, x.cik])
		),
		gSchema.tupleConstraint("SpanEndsAfterStart", gSchema.hidden, Spanned, (s) =>
			gSchema.gt(s.end, s.start)
		)
	]
)
