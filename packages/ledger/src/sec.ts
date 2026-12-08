import * as g from "@bjornpagen/grizzle"
import { Config } from "#config.ts"
import { Cik } from "#domains.ts"

const refreshKey = Symbol("RefreshDay")

/** The day a refresh read SEC's facts: one refresh a day. */
export const RefreshDay = g.domain<typeof refreshKey>()("RefreshDay", g.date)

/** The ledger's refresh day of a calendar day. */
export const refreshDayOf = g.mintOf(refreshKey)

const valueKey = Symbol("SecValue")

/** A value SEC's companyfacts reports, as filed: dollars, shares or a count, to the millionth. */
const SecValue = g.domain<typeof valueKey>()("SecValue", g.numeric(24, 6))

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
 * One refresh of the screen's SEC facts (§3.2, §3.3), whole: the candidates of the edition in force that SEC answered
 * for, and of each the facts of every concept the screen reads, as filed. Its count of candidates answered is drawn.
 */
const Refresh = g.relation("Refresh", { refresh: RefreshDay, fetched: g.drawn(g.natural) }, [
	"refresh"
])

/** A candidate SEC answered for on a refresh: its facts are the refresh's rows of its CIK, none or many. */
const Fetched = g.relation("Fetched", { refresh: RefreshDay, cik: Cik }, ["refresh", "cik"])

/**
 * A value reported over a period, as filed: the concept, its unit, the filing it came from, the period's first and last
 * days, the value, the form and the day it was filed. A fiscal year's r&d and revenue are such values.
 */
const Spanned = g.relation(
	"Spanned",
	{
		refresh: RefreshDay,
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
	["refresh", "cik", "taxonomy", "concept", "unit", "accession", "start", "end"]
)

/**
 * A value reported as of one day, as filed: the concept, its unit, the filing it came from, the day, the value, the
 * form and the day it was filed. A cover page's count of shares outstanding is such a value.
 */
const Stated = g.relation(
	"Stated",
	{
		refresh: RefreshDay,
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
	["refresh", "cik", "taxonomy", "concept", "unit", "accession", "end"]
)

/**
 * SEC's facts as the screen reads them, over the owner's configuration: each refresh whole, written once by the
 * transaction that makes it, every value as filed. What the screen derives from them (a year's intensity, an issuer's
 * count of shares) is core's, under the edition in force on the day it ranks.
 */
export const Sec = g.schema.extend(
	[Config],
	"Sec",
	[Taxonomy, Refresh, Fetched, Spanned, Stated],
	[
		g.sealed(g.unit("RefreshUnit", { refresh: RefreshDay })),
		g.counted(g.on(Fetched, "refresh"), g.fin(Refresh, "fetched")),
		g.contained(g.on(Spanned, "refresh", "cik"), g.on(Fetched, "refresh", "cik")),
		g.contained(g.on(Stated, "refresh", "cik"), g.on(Fetched, "refresh", "cik")),
		g.check("SpanEndsAfterStart", Spanned, (s) => s.gt(s.end, s.start))
	]
)
