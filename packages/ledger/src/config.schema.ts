import * as gSchema from "@bjornpagen/grizzle/schema"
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
export const EditionNo = gSchema.refinement("EditionNo", gSchema.natural)

/**
 * One edition of the owner's configuration, whole: what it changed and why, the day it was made, and the first trading
 * day it governs. A day is decided under the latest edition in force on it, so a change never reaches a day decided
 * before it, and the editions are the configuration's history. Every row of an edition is written by the transaction
 * that makes it and never changes.
 */
const EditionUnitLockGroup = gSchema.lockGroup(
	"EditionUnit",
	{ edition: EditionNo },
	gSchema.writeOnce,
	gSchema.keyed,
	gSchema.kept
)
const Edition = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Edition",
	{ edition: EditionNo, made: gSchema.date, from: gSchema.date, note: Prose },
	(r) => [r.edition]
)

/** Whether orders go to the broker (§8, §10): turning it on needs the owner. */
const Trading = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Trading",
	{ edition: EditionNo, live: gSchema.bool },
	(r) => [r.edition]
)

/**
 * The decision's numbers (§4.3, §4.2): the tracking weight γ, the trading cost κ per dollar and side, the covariance
 * window in trading days, the age from which a winning short-term lot waits for the long-term line, the worth today of
 * a dollar of basis a sale moves, the yearly discount on a carried loss while it waits, and the gains a year realizes
 * as a share of the account.
 */
const Decision = gSchema.relationUnder(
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
const IndexRule = gSchema.relationUnder(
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
const Operations = gSchema.relationUnder(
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
const Alerts = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Alerts",
	{ edition: EditionNo, slippageCeiling: Factor },
	(r) => [r.edition]
)

/** Who the emails come from. */
const Sender = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Sender",
	{
		edition: EditionNo,
		from: Address,
		recipients: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.edition]
)

/** Who the emails go to, each address once. */
const Recipient = gSchema.relationUnder(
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
const Law = gSchema.relationUnder(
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
const Candidate = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Candidate",
	{ edition: EditionNo, cik: Cik, ticker: Ticker },
	(r) => [r.edition, r.cik]
)

/**
 * One issuer that is several CIKs (§3.1, §6.3), an ADR and its ordinary shares or a merger's successor: the CIK it is
 * known by and the ticker it trades through. Its other CIKs are its aliases.
 */
const Identity = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Identity",
	{ edition: EditionNo, cik: Cik, primaryTicker: Ticker },
	(r) => [r.edition, r.cik]
)

/** A CIK whose shares are another issuer's for membership and wash sales: each CIK an alias of one identity at most. */
const Alias = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Alias",
	{ edition: EditionNo, cik: Cik, of: Cik },
	(r) => [r.edition, r.cik]
)

/**
 * An issuer whose 10-K puts r&d in another operating-expense line (§3.2), with the 10-K's own sentence, and how many
 * concepts are read as its r&d instead.
 */
const RdOverride = gSchema.relationUnder(
	EditionUnitLockGroup,
	"RdOverride",
	{
		edition: EditionNo,
		cik: Cik,
		sentence: Prose,
		concepts: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.edition, r.cik]
)

/** One us-gaap or ifrs-full concept read as an overridden issuer's r&d. */
const RdConcept = gSchema.relationUnder(
	EditionUnitLockGroup,
	"RdConcept",
	{
		edition: EditionNo,
		cik: Cik,
		concept: gSchema.str.matching(gSchema.regex("^[A-Za-z][A-Za-z0-9]{0,199}$"))
	},
	(r) => [r.edition, r.cik, r.concept]
)

/** An issuer without usable annual XBRL, its r&d intensity classified by hand from its prospectus or 20-F. */
const HandIntensity = gSchema.relationUnder(
	EditionUnitLockGroup,
	"HandIntensity",
	{ edition: EditionNo, ticker: Ticker, intensity: Fraction, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/**
 * A count of an issuer's shares of every class, in ordinary shares, for an issuer whose SEC facts state none usable or
 * state one wrongly, and the day it is stated as of: the refresh takes the most recent count, this one on a tie.
 */
const HandShares = gSchema.relationUnder(
	EditionUnitLockGroup,
	"HandShares",
	{ edition: EditionNo, ticker: Ticker, shares: Count, asOf: gSchema.date, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/** A ticker that trades as a depositary receipt: how many ordinary shares, as SEC counts them, one receipt stands for. */
const Depositary = gSchema.relationUnder(
	EditionUnitLockGroup,
	"Depositary",
	{ edition: EditionNo, ticker: Ticker, ordinaryPerReceipt: Factor, reason: Prose },
	(r) => [r.edition, r.ticker]
)

/**
 * An upcoming listing to size an IPO Access request for (§5.1): its shares of every class, its expected price and the
 * r&d intensity its financials show, from its S-1 or F-1.
 */
const Listing = gSchema.relationUnder(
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
export const Config = gSchema.schema(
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
		gSchema.denseSequence(
			"EditionSequence",
			gSchema.hidden,
			Edition,
			(x) => x.edition,
			() => gSchema.callerWritten
		),
		EditionUnitLockGroup,
		gSchema.tupleConstraint("EditionGoverns", gSchema.hidden, Edition, (e) =>
			gSchema.ge(e.from, e.made)
		),
		gSchema.inclusion(
			"Trading_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Trading, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_Trading_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(Trading, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Decision_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Decision, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_Decision_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(Decision, (x) => [x.edition])
		),
		gSchema.inclusion(
			"IndexRule_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(IndexRule, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_IndexRule_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(IndexRule, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Operations_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Operations, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_Operations_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(Operations, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Alerts_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Alerts, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_Alerts_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(Alerts, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Sender_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Sender, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Edition_edition_in_Sender_edition",
			gSchema.hidden,
			gSchema.on(Edition, (x) => [x.edition]),
			gSchema.on(Sender, (x) => [x.edition])
		),
		gSchema.counted(
			"Sender_recipients_count",
			gSchema.hidden,
			gSchema.on(Recipient, (x) => [x.edition]),
			gSchema.slots(Sender, (o) => o.recipients)
		),
		gSchema.tupleConstraint("SenderReachesSomeone", gSchema.hidden, Sender, (s) =>
			gSchema.ge(s.recipients, 1n)
		),
		gSchema.inclusion(
			"Law_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Law, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Candidate_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Candidate, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Identity_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Identity, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Alias_edition_of_in_Identity_edition_cik",
			gSchema.hidden,
			gSchema.on(Alias, (x) => [x.edition, x.of]),
			gSchema.on(Identity, (x) => [x.edition, x.cik])
		),
		gSchema.tupleConstraint("AliasIsAnother", gSchema.hidden, Alias, (a) =>
			gSchema.ne(a.cik, a.of)
		),
		gSchema.inclusion(
			"RdOverride_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(RdOverride, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.counted(
			"RdOverride_concepts_count",
			gSchema.hidden,
			gSchema.on(RdConcept, (x) => [x.edition, x.cik]),
			gSchema.slots(RdOverride, (o) => o.concepts)
		),
		gSchema.tupleConstraint("OverrideReadsConcepts", gSchema.hidden, RdOverride, (o) =>
			gSchema.ge(o.concepts, 1n)
		),
		gSchema.inclusion(
			"HandIntensity_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(HandIntensity, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"HandShares_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(HandShares, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Depositary_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Depositary, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		),
		gSchema.inclusion(
			"Listing_edition_in_Edition_edition",
			gSchema.hidden,
			gSchema.on(Listing, (x) => [x.edition]),
			gSchema.on(Edition, (x) => [x.edition])
		)
	]
)
