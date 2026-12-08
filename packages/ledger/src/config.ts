import * as g from "@bjornpagen/grizzle"
import {
	Character,
	Cik,
	Count,
	Factor,
	Fraction,
	Holding,
	Mailbox,
	Prose,
	TaxYear,
	Ticker
} from "#domains.ts"

const editionKey = Symbol("EditionNo")

/** An edition's number: the owner's first configuration is 0, and each change is the next. */
export const EditionNo = g.domain<typeof editionKey>()("EditionNo", g.int8, (v) =>
	g.Logic.ge(v, 0n)
)

/** The ledger's edition number of a whole number. */
export const editionOf = g.mintOf(editionKey)

/**
 * One edition of the owner's configuration, whole: what it changed and why, the day it was made, and the first trading
 * day it governs. A day is decided under the latest edition in force on it, so a change never reaches a day decided
 * before it, and the editions are the configuration's history. Every row of an edition is written by the transaction
 * that makes it and never changes.
 */
const Edition = g.relation(
	"Edition",
	{ edition: EditionNo, made: g.date, from: g.date, note: Prose },
	["edition"]
)

/** Whether orders go to the broker (§8, §10): turning it on needs the owner. */
const Trading = g.relation("Trading", { edition: EditionNo, live: g.bool }, ["edition"])

/**
 * The decision's numbers (§4.3, §4.2): the tracking weight γ, the trading cost κ per dollar and side, the covariance
 * window in trading days, the age from which a winning short-term lot waits for the long-term line, the worth today of
 * a dollar of basis a sale moves, the yearly discount on a carried loss while it waits, and the gains a year realizes
 * as a share of the account.
 */
const Decision = g.relation(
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
	["edition"]
)

/**
 * The index rule's numbers (§3): the member count, the r&d entry and stay bars, the rank an incumbent stays within, the
 * days a change must hold, and the ranking window the screen reads.
 */
const IndexRule = g.relation(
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
	["edition"]
)

/**
 * The §8 gates: the sales in total and any one sale as a share of the account, the age past which a quote fails, the
 * spread past which a name is skipped for the day, and the membership changes over five trading days past which the
 * day goes to review.
 */
const Operations = g.relation(
	"Operations",
	{
		edition: EditionNo,
		maxSoldShare: Fraction,
		maxSaleShare: Fraction,
		quoteFreshnessSeconds: Count,
		maxSpread: Fraction,
		maxMembershipChangesPerWeek: Count
	},
	["edition"]
)

/** What the emails alert past (§8.2): rolling execution slippage above its ceiling in basis points. */
const Alerts = g.relation("Alerts", { edition: EditionNo, slippageCeiling: Factor }, ["edition"])

/** Who the emails come from. */
const Sender = g.relation(
	"Sender",
	{ edition: EditionNo, from: Mailbox, recipients: g.drawn(g.natural) },
	["edition"]
)

/** Who the emails go to, each address once. */
const Recipient = g.relation(
	"Recipient",
	{ edition: EditionNo, to: g.str.bytes(320, g.str.regex("^[^\\n<>@ ]+@[^\\n<>@ ]+$", "su")) },
	["edition", "to"]
)

/**
 * A tax year's law (§6.2), every dollar and rate exact: the days after which a lot is long-term, ordinary taxable
 * income beside the account, the top of the 15% long-term bracket, the ordinary rate, the net investment income tax,
 * the long-term rates below and above that top, the capital loss that offsets ordinary income each year, and the
 * multiple of last year's tax that payments must reach for the safe harbor.
 */
const Law = g.relation(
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
	["edition", "year"]
)

/** An issuer the screen may rank (§3), by its CIK, and the ticker it is listed under. */
const Candidate = g.relation("Candidate", { edition: EditionNo, cik: Cik, ticker: Ticker }, [
	"edition",
	"cik"
])

/**
 * One issuer that is several CIKs (§3.1, §6.3), an ADR and its ordinary shares or a merger's successor: the CIK it is
 * known by and the ticker it trades through. Its other CIKs are its aliases.
 */
const Identity = g.relation("Identity", { edition: EditionNo, cik: Cik, primaryTicker: Ticker }, [
	"edition",
	"cik"
])

/** A CIK whose shares are another issuer's for membership and wash sales: each CIK an alias of one identity at most. */
const Alias = g.relation("Alias", { edition: EditionNo, cik: Cik, of: Cik }, ["edition", "cik"])

/**
 * An issuer whose 10-K puts r&d in another operating-expense line (§3.2), with the 10-K's own sentence, and how many
 * concepts are read as its r&d instead.
 */
const RdOverride = g.relation(
	"RdOverride",
	{ edition: EditionNo, cik: Cik, sentence: Prose, concepts: g.drawn(g.natural) },
	["edition", "cik"]
)

/** One us-gaap or ifrs-full concept read as an overridden issuer's r&d. */
const RdConcept = g.relation(
	"RdConcept",
	{ edition: EditionNo, cik: Cik, concept: g.str.regex("^[A-Za-z][A-Za-z0-9]{0,199}$") },
	["edition", "cik", "concept"]
)

/** An issuer without usable annual XBRL, its r&d intensity classified by hand from its prospectus or 20-F. */
const HandIntensity = g.relation(
	"HandIntensity",
	{ edition: EditionNo, ticker: Ticker, intensity: Fraction, reason: Prose },
	["edition", "ticker"]
)

/**
 * A count of an issuer's shares of every class, in ordinary shares, for an issuer whose SEC facts state none usable or
 * state one wrongly, and the day it is stated as of: the refresh takes the most recent count, this one on a tie.
 */
const HandShares = g.relation(
	"HandShares",
	{ edition: EditionNo, ticker: Ticker, shares: Count, asOf: g.date, reason: Prose },
	["edition", "ticker"]
)

/** A ticker that trades as a depositary receipt: how many ordinary shares, as SEC counts them, one receipt stands for. */
const Depositary = g.relation(
	"Depositary",
	{ edition: EditionNo, ticker: Ticker, ordinaryPerReceipt: Factor, reason: Prose },
	["edition", "ticker"]
)

/**
 * An upcoming listing to size an IPO Access request for (§5.1): its shares of every class, its expected price and the
 * r&d intensity its financials show, from its S-1 or F-1.
 */
const Listing = g.relation(
	"Listing",
	{
		edition: EditionNo,
		cik: Cik,
		ticker: Ticker,
		shares: Count,
		price: Factor,
		intensity: Fraction
	},
	["edition", "cik"]
)

/**
 * The owner's configuration (§3, §4, §6.2, §8): its editions, each whole, every number of the strategy, the year's tax
 * law, the index rule's overrides, the emails' addresses and the listings to size. Every edition holds exactly one row
 * of each setting, and every alias names an identity of its own edition.
 */
export const Config = g.schema(
	"Config",
	[
		Character,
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
		g.series(Edition),
		g.sealed(g.unit("EditionUnit", { edition: EditionNo })),
		g.check("EditionGoverns", Edition, (e) => e.ge(e.from, e.made)),
		g.mirrors(g.on(Trading, "edition"), g.on(Edition, "edition")),
		g.mirrors(g.on(Decision, "edition"), g.on(Edition, "edition")),
		g.mirrors(g.on(IndexRule, "edition"), g.on(Edition, "edition")),
		g.mirrors(g.on(Operations, "edition"), g.on(Edition, "edition")),
		g.mirrors(g.on(Alerts, "edition"), g.on(Edition, "edition")),
		g.mirrors(g.on(Sender, "edition"), g.on(Edition, "edition")),
		g.counted(g.on(Recipient, "edition"), g.fin(Sender, "recipients")),
		g.check("SenderReachesSomeone", Sender, (s) => s.ge(s.recipients, 1n)),
		g.contained(g.on(Law, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(Candidate, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(Identity, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(Alias, "edition", "of"), g.on(Identity, "edition", "cik")),
		g.check("AliasIsAnother", Alias, (a) => a.ne(a.cik, a.of)),
		g.contained(g.on(RdOverride, "edition"), g.on(Edition, "edition")),
		g.counted(g.on(RdConcept, "edition", "cik"), g.fin(RdOverride, "concepts")),
		g.check("OverrideReadsConcepts", RdOverride, (o) => o.ge(o.concepts, 1n)),
		g.contained(g.on(HandIntensity, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(HandShares, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(Depositary, "edition"), g.on(Edition, "edition")),
		g.contained(g.on(Listing, "edition"), g.on(Edition, "edition"))
	]
)
