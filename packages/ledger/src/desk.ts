import * as g from "@bjornpagen/grizzle"
import { GATES, SIDES } from "@rdx25/core/execution"
import { SALE_REASONS } from "@rdx25/core/model"
import { Account } from "#account.ts"
import { EditionNo } from "#config.ts"
import {
	ApprovalId,
	BrokerLotId,
	Cik,
	Dollars,
	Fraction,
	Holding,
	Instant,
	LotName,
	OrderId,
	Price,
	Shares,
	Streak
} from "#domains.ts"
import { RefreshDay } from "#sec.ts"

const tradingDayKey = Symbol("TradingDay")

/** A trading day the bot decided: everything decided on it is written once, by the run that decides it. */
export const TradingDay = g.domain(tradingDayKey, "TradingDay", g.date)

/** The ledger's trading day of a calendar day. */
export const tradingDayOf = g.mintOf(tradingDayKey)

/** Derived over Account: every sale relieving a lot occurs on or after the day the lot opened. */
const RelievedLot = g.derived(
	"RelievedLot",
	g.query(Account).rule((r) => {
		const { tick, seq, lot, cik, day: soldDay } = g.v(Account.relations.Relief, "relief")
		const { opened: openedDay } = g.v(Account.relations.Lot, "lot")
		return r
			.match(Account.relations.Relief, { tick, seq, lot, cik, day: soldDay })
			.match(Account.relations.Lot, { id: lot, cik, opened: openedDay })
			.find({ tick, seq, lot, soldDay, openedDay })
	})
)

/** Where a run is: what a run that stopped had reached, so the next run and the owner know how far it got. */
export const STAGES = ["observe", "decide", "place", "settle", "record", "report"] as const

export type Stage = (typeof STAGES)[number]

const StageKind = g.closed.ordered("Stage", STAGES)

/** What a run came to: its day done, the market shut, or stopped at a stage. */
const OutcomeKind = g.closed.unordered("OutcomeKind", ["done", "closed", "crashed"])

const Outcome = g.variant("Outcome", OutcomeKind, {
	done: {},
	closed: {},
	crashed: { stage: g.closedId(StageKind) }
})

/** How a decided day's solve went (§4.4): solved, or never run for want of cash or of a book, or halted. */
export const SOLVES = ["solved", "unfunded", "unpriced", "halted"] as const

export type Solve = (typeof SOLVES)[number]

const Solve = g.closed.unordered("Solve", SOLVES)

/** What a decided day came to (§8): its orders sent, decided but not sent, or held by a gate. */
export const VERDICTS = ["trade", "dry-run", "held"] as const

export type Verdict = (typeof VERDICTS)[number]

const Verdict = g.closed.unordered("Verdict", VERDICTS)

const Gate = g.closed.unordered("Gate", GATES)

/** How an issuer stands in the index once a trading day is decided (§3.3). */
const StandingKind = g.closed.unordered("StandingKind", ["member", "joining", "leaving"])

/**
 * An issuer's standing after a decided day (§3.3): a member the screen still ranks in; joining, ranked in on
 * consecutive days without yet being a member; or leaving, a member ranked out on consecutive days, each of the last two
 * with its streak. The raw membership is the members and the joining, the index the members and the leaving.
 */
const Standing = g.variant("Standing", StandingKind, {
	member: {},
	joining: { days: Streak },
	leaving: { days: Streak }
})

const Side = g.closed.ordered("Side", SIDES)

const SaleReason = g.closed.unordered("SaleReason", SALE_REASONS)

/** Why the broker refused a part: an alert it raised, or a trade approval the owner declined or let expire. */
export const REFUSALS = ["alert", "declined", "expired"] as const

export type Refusal = (typeof REFUSALS)[number]

const RefusalKind = g.closed.unordered("RefusalKind", REFUSALS)

/** An email the bot sends: the day's tick, and the digest. */
export const MAILS = ["tick", "digest"] as const

export type Mail = (typeof MAILS)[number]

const Mail = g.closed.unordered("Mail", MAILS)

/** One run of the bot on a day: the instant it began, from the bot's clock. */
const Run = g.relation("Run", { at: Instant, day: g.date }, ["at"])

/** What a run came to. A run with no outcome stopped where nothing could record it. */
const Finished = g.relation("Finished", { at: Instant, outcome: Outcome }, ["at"])

/**
 * A trading day decided (§1.3, §3.3, §4): the run's instant of decision, the configuration's edition and the SEC
 * refresh it was decided under, the account's value at the decision, how the solve went and what the day came to, and
 * the counts of what it decided, which grizzle draws.
 */
const Decided = g.relation(
	"Decided",
	{
		day: TradingDay,
		at: Instant,
		edition: EditionNo,
		refresh: RefreshDay,
		total: Holding,
		solve: g.closedId(Solve),
		verdict: g.closedId(Verdict),
		standings: g.drawn(g.natural),
		purchases: g.drawn(g.natural),
		sales: g.drawn(g.natural)
	},
	["day"]
)

/** One issuer's standing after a decided day. An issuer neither ranked in nor a member has none. */
const Stood = g.relation("Stood", { day: TradingDay, cik: Cik, standing: Standing }, ["day", "cik"])

/** An issuer's target weight on a decided day (§4.3): a share of the account. */
const Target = g.relation("Target", { day: TradingDay, cik: Cik, weight: Fraction }, ["day", "cik"])

/**
 * A gate's line as the tick email writes it: one line, short enough to key a held day's gate by, under PostgreSQL's
 * 2704-byte B-tree entry with the day and the gate beside it.
 */
const GateLine = g.str.and(g.str.bytes(1000), g.str.regex("^[^\\n]+$", "su"))

/** A gate that held a decided day (§8), and its line as the tick email writes it: what it saw. */
const Held = g.relation("Held", { day: TradingDay, gate: g.closedId(Gate), line: GateLine }, [
	"day",
	"gate",
	"line"
])

/** A purchase decided (§4.4, §5): its dollars, and the issuer's mid at the decision, which its fill is measured against. */
const Purchase = g.relation(
	"Purchase",
	{ day: TradingDay, cik: Cik, dollars: Dollars, mid: Price },
	["day", "cik"]
)

/**
 * A sale decided (§4.4, §5): why, the issuer's mid at the decision, and how many orders it goes out as, at least one,
 * since the broker takes at most LOTS_PER_SALE lots in one.
 */
const Sale = g.relation(
	"Sale",
	{
		day: TradingDay,
		cik: Cik,
		reason: g.closedId(SaleReason),
		mid: Price,
		parts: g.drawn(g.natural)
	},
	["day", "cik"]
)

/** One order of a sale, numbered from 0, and how many lots it names, at least one. */
const Part = g.relation(
	"Part",
	{ day: TradingDay, cik: Cik, part: g.natural, lots: g.drawn(g.natural) },
	["day", "cik", "part"]
)

/** A lot one order of a sale names, and the shares of it sold. */
const Names = g.relation(
	"Names",
	{ day: TradingDay, cik: Cik, part: g.natural, lot: LotName, shares: Shares },
	["day", "cik", "part", "lot"]
)

/**
 * The broker's tax lot a named lot is sold as, on a day whose lots paired (§8): every lot of a day that trades or runs
 * dry pairs with one broker lot, and no broker lot pairs twice. A day held because its lots stand apart pairs none.
 */
const Paired = g.relation(
	"Paired",
	{ day: TradingDay, cik: Cik, part: g.natural, lot: LotName, brokerLot: BrokerLotId },
	["day", "cik", "part", "lot"]
)

/**
 * One order of a decided day claimed by the run that sends it, before it goes out: a purchase as its part 0, or one
 * part of a sale. The first run to claim it holds it and sends it; any other run meets the claim and sends nothing, so
 * no order goes out twice whatever runs at once. A claim the broker never answered is sent again by the next run under
 * the same tag, which the broker answers with what it already made.
 */
const Claim = g.relation(
	"Claim",
	{ on: TradingDay, cik: Cik, side: g.closedId(Side), part: g.natural, holder: Instant },
	["on", "cik", "side", "part"]
)

/** An order the broker made of a claimed part, by its id: placed by the bot under the part's tag, or by an approval. */
const Placed = g.relation(
	"Placed",
	{ order: OrderId, on: TradingDay, cik: Cik, side: g.closedId(Side), part: g.natural },
	["order"]
)

/** A trade approval the broker raised for a claimed part, by its id: the owner grants or declines it. */
const Awaiting = g.relation(
	"Awaiting",
	{ approval: ApprovalId, on: TradingDay, cik: Cik, side: g.closedId(Side), part: g.natural },
	["approval"]
)

/** A claimed part the broker refused, and why. */
const Refused = g.relation(
	"Refused",
	{
		on: TradingDay,
		cik: Cik,
		side: g.closedId(Side),
		part: g.natural,
		refusal: g.closedId(RefusalKind)
	},
	["on", "cik", "side", "part"]
)

/** An email sent for a trading day: a run sends each once. */
const Mailed = g.relation("Mailed", { on: TradingDay, mail: g.closedId(Mail), at: Instant }, [
	"on",
	"mail"
])

/** A server the bot holds a grant from: the broker. Scoped to Desk so owner's Account login never reads OAuth tokens. */
const Server = g.closed.unordered("Server", ["robinhood"])

/** Text an authorization server issued: visible ASCII. */
const Issued = g.str.and(g.str.bytes(8192), g.str.regex("^[\\x21-\\x7e]+$"))

/**
 * A server's standing grant, as the last consent or refresh left it: the authorization server it registered with, the
 * client it registered, and the refresh token, which each refresh replaces.
 */
const Grant = g.relation(
	"Grant",
	{ server: g.closedId(Server), issuer: Issued, client: Issued, refresh: Issued },
	["server"]
)

/** The secret of a grant's registered client, for a server that issued one. */
const ClientSecret = g.relation("ClientSecret", { server: g.closedId(Server), secret: Issued }, [
	"server"
])

/** A scope a grant holds, as the server named it. A grant that names none holds its server's default scope. */
const GrantedScope = g.relation(
	"GrantedScope",
	{ server: g.closedId(Server), scope: g.str.regex("^[\\x21\\x23-\\x5b\\x5d-\\x7e]{1,255}$") },
	["server", "scope"]
)

/** The claims of one side. */
const claimed = (side: (typeof SIDES)[number]) =>
	g.select(Claim, (claim) => g.Logic.eq(claim.side, side))

/**
 * The desk (§1.3, §4, §5, §8), over the account: each run and what it came to; each trading day decided, once and
 * whole, with its membership, targets, gates and orders, each sale's parts and the lots each part names; the claims
 * that send each order once; and what the broker made of each.
 */
export const Desk = g.schema.extend(
	[Account],
	"Desk",
	[
		RelievedLot,
		StageKind,
		OutcomeKind,
		Outcome,
		Solve,
		Verdict,
		Gate,
		StandingKind,
		Standing,
		Side,
		SaleReason,
		RefusalKind,
		Mail,
		Server,
		Run,
		Finished,
		Decided,
		Stood,
		Target,
		Held,
		Purchase,
		Sale,
		Part,
		Names,
		Paired,
		Claim,
		Placed,
		Awaiting,
		Refused,
		Mailed,
		Grant,
		ClientSecret,
		GrantedScope
	],
	[
		g.law(
			{ name: "SoldAfterOpening", source: "Tax Lot Chronology" },
			g.check("SoldAfterOpening", RelievedLot, (r) => g.Logic.ge(r.soldDay, r.openedDay))
		),
		g.law(
			{ name: "DecidedOnOrAfterRefresh", source: "Decision Chronology" },
			g.check("DecidedOnOrAfterRefresh", Decided, (d) =>
				g.Logic.ge(g.Type.base(d.day), g.Type.base(d.refresh))
			)
		),
		g.unit.sealed("DayUnit", { day: TradingDay }),
		g.contained(g.on(Finished, "at"), g.on(Run, "at")),
		g.counted(g.on(Stood, "day"), g.fin(Decided, "standings")),
		g.counted(g.on(Purchase, "day"), g.fin(Decided, "purchases")),
		g.counted(g.on(Sale, "day"), g.fin(Decided, "sales")),
		g.contained(g.on(Target, "day"), g.on(Decided, "day")),
		g.contained(g.on(Held, "day"), g.on(Decided, "day")),
		g.counted(g.on(Part, "day", "cik"), g.fin(Sale, "parts")),
		g.contained(g.on(Part, "day", "cik", g.pred("part")), g.on(Part, "day", "cik", "part")),
		g.check("SaleGoesOut", Sale, (sale) => g.Logic.ge(sale.parts, 1n)),
		g.counted(g.on(Names, "day", "cik", "part"), g.fin(Part, "lots")),
		g.check("PartNamesLots", Part, (part) => g.Logic.ge(part.lots, 1n)),
		g.contained(g.on(Names, "lot"), g.on(Account.relations.Lot, "id")),
		g.contained(
			g.on(Paired, "day", "cik", "part", "lot"),
			g.on(Names, "day", "cik", "part", "lot")
		),
		g.key(g.on(Paired, "day", "brokerLot")),
		g.contained(g.on(claimed("buy"), "on", "cik"), g.on(Purchase, "day", "cik")),
		g.contained(g.on(claimed("sell"), "on", "cik", "part"), g.on(Part, "day", "cik", "part")),
		g.check("PurchaseIsOnePart", Claim, (claim) =>
			g.Logic.or([g.Logic.eq(claim.side, "sell"), g.Logic.eq(claim.part, 0n)])
		),
		g.contained(g.on(Claim, "holder"), g.on(Run, "at")),
		g.contained(
			g.on(Placed, "on", "cik", "side", "part"),
			g.on(Claim, "on", "cik", "side", "part")
		),
		g.contained(
			g.on(Awaiting, "on", "cik", "side", "part"),
			g.on(Claim, "on", "cik", "side", "part")
		),
		g.contained(
			g.on(Refused, "on", "cik", "side", "part"),
			g.on(Claim, "on", "cik", "side", "part")
		),
		g.contained(g.on(Account.relations.Sold, "order"), g.on(Placed, "order")),
		g.race(Claim),
		g.unit("GrantUnit", { server: g.closedId(Server) }),
		g.mutable(Grant),
		g.mutable(ClientSecret),
		g.mutable(GrantedScope),
		g.contained(g.on(GrantedScope, "server"), g.on(Grant, "server")),
		g.contained(g.on(ClientSecret, "server"), g.on(Grant, "server"))
	]
)
