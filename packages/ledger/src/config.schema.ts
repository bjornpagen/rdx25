import * as g from "@bjornpagen/grizzle/schema"
import {
	Address,
	Cik,
	Count,
	Factor,
	Fraction,
	Holding,
	Prose,
	TaxYear,
	Ticker
} from "#domains.schema.ts"

/** An edition's number: the owner's first configuration is 0, and each change is the next. */
export const EditionNo = g.refinement("EditionNo", g.natural)

/**
 * One edition of the owner's configuration, whole: what it changed and why, the day it was made, and the first trading
 * day it governs. A day is decided under the latest edition in force on it, so a change never reaches a day decided
 * before it, and the editions are the configuration's history. Every row of an edition is written by the transaction
 * that makes it and never changes.
 */
const EditionUnitLockGroup = g.lockGroup(
	"EditionUnit",
	{ edition: EditionNo },
	g.writeOnce,
	g.keyed,
	g.kept
)
const Edition = g.relationUnder(
	EditionUnitLockGroup,
	"Edition",
	{ edition: EditionNo, made: g.date, from: g.date, note: Prose },
	(r) => [r.edition]
)

/** Whether orders go to the broker (§8, §10): turning it on needs the owner. */
const Trading = g.relationUnder(
	EditionUnitLockGroup,
	"Trading",
	{ edition: EditionNo, live: g.bool },
	(r) => [r.edition]
)

/**
 * The decision's numbers (§4.3, §4.2): the tracking weight γ, the trading cost κ per dollar and side, the covariance
 * window in trading days, the age from which a winning short-term lot waits for the long-term line, the worth today of
 * a dollar of basis a sale moves, the yearly discount on a carried loss while it waits, and the gains a year realizes
 * as a share of the account.
 */
const Decision = g.relationUnder(
	EditionUnitLockGroup,
	"Decision",
	{
		edition: EditionNo,
		gamma: Factor,
		kappa: Fraction,
		covarianceWindow: Count,
		cliffFrom: Count,
		basisValue: Fraction,
		carryDiscount: Fraction,
		gainFlow: Fraction
	},
	(r) => [r.edition]
)

/**
 * The index rule's numbers (§3): the member count, the r&d entry and stay bars, the rank an incumbent stays within, the
 * days a change must hold, and the ranking window the screen reads.
 */
const IndexRule = g.relationUnder(
	EditionUnitLockGroup,
	"IndexRule",
	{
		edition: EditionNo,
		size: Count,
		enter: Fraction,
		stay: Fraction,
		buffer: Count,
		persist: Count,
		rankWindow: Count
	},
	(r) => [r.edition]
)

/**
 * The §8 gates: the sales in total and any one sale as a share of the account, the age past which a quote fails, the
 * spread past which a name is skipped for the day, and the membership changes over five trading days past which the
 * day goes to review.
 */
const Operations = g.relationUnder(
	EditionUnitLockGroup,
	"Operations",
	{
		edition: EditionNo,
		maxSoldShare: Fraction,
		maxSaleShare: Fraction,
		quoteFreshnessSeconds: Count,
		maxSpread: Fraction,
		maxMembershipChangesPerWeek: Count
	},
	(r) => [r.edition]
)

/** What the emails alert past (§8.2): rolling execution slippage above its ceiling in basis points. */
const Alerts = g.relationUnder(
	EditionUnitLockGroup,
	"Alerts",
	{ edition: EditionNo, slippageCeiling: Factor },
	(r) => [r.edition]
)

/** Who the emails come from. */
const Sender = g.relationUnder(
	EditionUnitLockGroup,
	"Sender",
	{
		edition: EditionNo,
		from: Address,
		recipients: g.accumulated(g.natural, g.Monoid.count)
	},
	(r) => [r.edition]
)

/** Who the emails go to, each address once. */
const Recipient = g.relationUnder(
	EditionUnitLockGroup,
	"Recipient",
	{ edition: EditionNo, to: Address },
	(r) => [r.edition, r.to]
)

/**
 * A tax year's law (§6.2), every dollar and rate exact: the days after which a lot is long-term, ordinary taxable
 * income beside the account, the top of the 15% long-term bracket, the ordinary rate, the net investment income tax,
 * the long-term rates below and above that top, the capital loss that offsets ordinary income each year, and the
 * multiple of last year's tax that payments must reach for the safe harbor.
 */
const Law = g.relationUnder(
	EditionUnitLockGroup,
	"Law",
	{
		edition: EditionNo,
		year: TaxYear,
		longTermAfter: Count,
		ordinaryTaxable: Holding,
		longTermTop: Holding,
		ordinary: Fraction,
		niit: Fraction,
		longTermLow: Fraction,
		longTermHigh: Fraction,
		lossOffset: Holding,
		safeHarbor: Factor
	},
	(r) => [r.edition, r.year]
)

/** An issuer the screen may rank (§3), by its CIK, and the ticker it is listed under. */
const Candidate = g.relationUnder(
	EditionUnitLockGroup,
	"Candidate",
	{ edition: EditionNo, cik: Cik, ticker: Ticker },
	(r) => [r.edition, r.cik]
)

/**
 * One issuer that is several CIKs (§3.1, §6.3), an ADR and its ordinary shares or a merger's successor: the CIK it is
 * known by and the ticker it trades through. Its other CIKs are its aliases.
 */
const Identity = g.relationUnder(
	EditionUnitLockGroup,
	"Identity",
	{ edition: EditionNo, cik: Cik, primaryTicker: Ticker },
	(r) => [r.edition, r.cik]
)

/** A CIK whose shares are another issuer's for membership and wash sales: each CIK an alias of one identity at most. */
const Alias = g.relationUnder(
	EditionUnitLockGroup,
	"Alias",
	{ edition: EditionNo, cik: Cik, of: Cik },
	(r) => [r.edition, r.cik]
)

/**
 * An issuer whose 10-K puts r&d in another operating-expense line (§3.2), with the 10-K's own sentence, and how many
 * concepts are read as its r&d instead.
 */
const RdOverride = g.relationUnder(
	EditionUnitLockGroup,
	"RdOverride",
	{
		edition: EditionNo,
		cik: Cik,
		sentence: Prose,
		concepts: g.accumulated(g.natural, g.Monoid.count)
	},
	(r) => [r.edition, r.cik]
)

/** One us-gaap or ifrs-full concept read as an overridden issuer's r&d. */
const RdConcept = g.relationUnder(
	EditionUnitLockGroup,
	"RdConcept",
	{
		edition: EditionNo,
		cik: Cik,
		concept: g.str.matching(g.regex("^[A-Za-z][A-Za-z0-9]{0,199}$"))
	},
	(r) => [r.edition, r.cik, r.concept]
)

/** An issuer without usable annual XBRL, its r&d intensity classified by hand from its prospectus or 20-F. */
const HandIntensity = g.relationUnder(
	EditionUnitLockGroup,
	"HandIntensity",
	{ edition: EditionNo, ticker: Ticker, intensity: Fraction, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/**
 * A count of an issuer's shares of every class, in ordinary shares, for an issuer whose SEC facts state none usable or
 * state one wrongly, and the day it is stated as of: the refresh takes the most recent count, this one on a tie.
 */
const HandShares = g.relationUnder(
	EditionUnitLockGroup,
	"HandShares",
	{ edition: EditionNo, ticker: Ticker, shares: Count, asOf: g.date, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/** A ticker that trades as a depositary receipt: how many ordinary shares, as SEC counts them, one receipt stands for. */
const Depositary = g.relationUnder(
	EditionUnitLockGroup,
	"Depositary",
	{ edition: EditionNo, ticker: Ticker, ordinaryPerReceipt: Factor, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/**
 * An upcoming listing to size an IPO Access request for (§5.1): its shares of every class, its expected price and the
 * r&d intensity its financials show, from its S-1 or F-1.
 */
const Listing = g.relationUnder(
	EditionUnitLockGroup,
	"Listing",
	{
		edition: EditionNo,
		cik: Cik,
		ticker: Ticker,
		shares: Count,
		price: Factor,
		intensity: Fraction
	},
	(r) => [r.edition, r.cik]
)

/**
 * The owner's configuration (§3, §4, §6.2, §8): its editions, each whole, every number of the strategy, the year's tax
 * law, the index rule's overrides, the emails' addresses and the listings to size. Every edition holds exactly one row
 * of each setting, and every alias names an identity of its own edition.
 */
export const Config = g.schema(
	"rdx25_config",
	[
		Edition,
		Trading,
		Decision,
		IndexRule,
		Operations,
		Alerts,
		Sender,
		Recipient,
		Law,
		Candidate,
		Identity,
		Alias,
		RdOverride,
		RdConcept,
		HandIntensity,
		HandShares,
		Depositary,
		Listing
	],
	[
		g.denseSequence(
			"EditionSequence",
			g.hidden,
			Edition,
			(x) => x.edition,
			() => g.callerWritten
		),
		EditionUnitLockGroup,
		g.tupleConstraint("EditionGoverns", g.hidden, Edition, (e) => g.ge(e.from, e.made)),
		g.inclusion(
			"Trading_edition_in_Edition_edition",
			g.hidden,
			g.on(Trading, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_Trading_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(Trading, (x) => [x.edition])
		),
		g.inclusion(
			"Decision_edition_in_Edition_edition",
			g.hidden,
			g.on(Decision, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_Decision_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(Decision, (x) => [x.edition])
		),
		g.inclusion(
			"IndexRule_edition_in_Edition_edition",
			g.hidden,
			g.on(IndexRule, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_IndexRule_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(IndexRule, (x) => [x.edition])
		),
		g.inclusion(
			"Operations_edition_in_Edition_edition",
			g.hidden,
			g.on(Operations, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_Operations_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(Operations, (x) => [x.edition])
		),
		g.inclusion(
			"Alerts_edition_in_Edition_edition",
			g.hidden,
			g.on(Alerts, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_Alerts_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(Alerts, (x) => [x.edition])
		),
		g.inclusion(
			"Sender_edition_in_Edition_edition",
			g.hidden,
			g.on(Sender, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Edition_edition_in_Sender_edition",
			g.hidden,
			g.on(Edition, (x) => [x.edition]),
			g.on(Sender, (x) => [x.edition])
		),
		g.counted(
			"Sender_recipients_count",
			g.hidden,
			g.on(Recipient, (x) => [x.edition]),
			g.slots(Sender, (o) => o.recipients)
		),
		g.tupleConstraint("SenderReachesSomeone", g.hidden, Sender, (s) => g.ge(s.recipients, 1n)),
		g.inclusion(
			"Law_edition_in_Edition_edition",
			g.hidden,
			g.on(Law, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Candidate_edition_in_Edition_edition",
			g.hidden,
			g.on(Candidate, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Identity_edition_in_Edition_edition",
			g.hidden,
			g.on(Identity, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Alias_edition_of_in_Identity_edition_cik",
			g.hidden,
			g.on(Alias, (x) => [x.edition, x.of]),
			g.on(Identity, (x) => [x.edition, x.cik])
		),
		g.tupleConstraint("AliasIsAnother", g.hidden, Alias, (a) => g.ne(a.cik, a.of)),
		g.inclusion(
			"RdOverride_edition_in_Edition_edition",
			g.hidden,
			g.on(RdOverride, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.counted(
			"RdOverride_concepts_count",
			g.hidden,
			g.on(RdConcept, (x) => [x.edition, x.cik]),
			g.slots(RdOverride, (o) => o.concepts)
		),
		g.tupleConstraint("OverrideReadsConcepts", g.hidden, RdOverride, (o) => g.ge(o.concepts, 1n)),
		g.inclusion(
			"HandIntensity_edition_in_Edition_edition",
			g.hidden,
			g.on(HandIntensity, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"HandShares_edition_in_Edition_edition",
			g.hidden,
			g.on(HandShares, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Depositary_edition_in_Edition_edition",
			g.hidden,
			g.on(Depositary, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		),
		g.inclusion(
			"Listing_edition_in_Edition_edition",
			g.hidden,
			g.on(Listing, (x) => [x.edition]),
			g.on(Edition, (x) => [x.edition])
		)
	]
)
