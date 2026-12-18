import * as gSchema from "@bjornpagen/grizzle/schema"
import { Account } from "#account.schema.ts"
import { EditionNo } from "#config.schema.ts"
import { GATES, SIDES } from "#constants.schema.ts"
import { SALE_REASONS } from "#constants.schema.ts"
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
} from "#domains.schema.ts"

import { RefreshDay } from "#sec.schema.ts"

/** A trading day the bot decided: everything decided on it is written once, by the run that decides it. */
export const TradingDay = gSchema.refinement("TradingDay", gSchema.date)

/** Derived over Account: every sale relieving a lot occurs on or after the day the lot opened. */
const RelievedLot = gSchema.derivedRelation("RelievedLot", (r) => {
	const { tick, seq, lot, cik, day: soldDay } = r.vars({ relief: Account.relations.Relief }).relief
	const { opened: openedDay } = r.vars({ lot: Account.relations.Lot }).lot
	return r
		.atom(Account.relations.Relief, { tick, seq, lot, cik, day: soldDay })
		.atom(Account.relations.Lot, { id: lot, cik, opened: openedDay })
		.project({ tick, seq, lot, soldDay, openedDay })
})

/** Where a run is: what a run that stopped had reached, so the next run and the owner know how far it got. */
export const STAGES = ["observe", "decide", "place", "settle", "record", "report"] as const

export type Stage = (typeof STAGES)[number]

const StageKind = gSchema.enumeration("Stage", STAGES)

/** What a run came to: its day done, the market shut, or stopped at a stage. */
const OutcomeKind = gSchema.unorderedEnumeration("OutcomeKind", ["done", "closed", "crashed"])

const Outcome = gSchema.sum(
	"Outcome",
	OutcomeKind,
	{
		done: {},
		closed: {},
		crashed: { stage: StageKind.one }
	},
	{ done: gSchema.noCheck, closed: gSchema.noCheck, crashed: gSchema.noCheck }
)

/** How a decided day's solve went (§4.4): solved, or never run for want of cash or of a book, or halted. */
export const SOLVES = ["solved", "unfunded", "unpriced", "halted"] as const

export type Solve = (typeof SOLVES)[number]

const Solve = gSchema.unorderedEnumeration("Solve", SOLVES)

/** What a decided day came to (§8): its orders sent, decided but not sent, or held by a gate. */
export const VERDICTS = ["trade", "dry-run", "held"] as const

export type Verdict = (typeof VERDICTS)[number]

const Verdict = gSchema.unorderedEnumeration("Verdict", VERDICTS)

const Gate = gSchema.unorderedEnumeration("Gate", GATES)

/** How an issuer stands in the index once a trading day is decided (§3.3). */
const StandingKind = gSchema.unorderedEnumeration("StandingKind", ["member", "joining", "leaving"])

/**
 * An issuer's standing after a decided day (§3.3): a member the screen still ranks in; joining, ranked in on
 * consecutive days without yet being a member; or leaving, a member ranked out on consecutive days, each of the last two
 * with its streak. The raw membership is the members and the joining, the index the members and the leaving.
 */
const Standing = gSchema.sum(
	"Standing",
	StandingKind,
	{
		member: {},
		joining: { days: Streak },
		leaving: { days: Streak }
	},
	{ member: gSchema.noCheck, joining: gSchema.noCheck, leaving: gSchema.noCheck }
)

export const Side = gSchema.enumeration("Side", SIDES)

const SaleReason = gSchema.unorderedEnumeration("SaleReason", SALE_REASONS)

/** Why the broker refused a part: an alert it raised, or a trade approval the owner declined or let expire. */
export const REFUSALS = ["alert", "declined", "expired"] as const

export type Refusal = (typeof REFUSALS)[number]

const RefusalKind = gSchema.unorderedEnumeration("RefusalKind", REFUSALS)

/** An email the bot sends: the day's tick, and the digest. */
export const MAILS = ["tick", "digest"] as const

export type Mail = (typeof MAILS)[number]

const Mail = gSchema.unorderedEnumeration("Mail", MAILS)

/** One run of the bot on a day: the instant it began, from the bot's clock. */
const Run = gSchema.relation("Run", { at: Instant, day: gSchema.date }, (r) => [r.at])

/** What a run came to. A run with no outcome stopped where nothing could record it. */
const Finished = gSchema.relation("Finished", { at: Instant, outcome: Outcome }, (r) => [r.at])

/**
 * A trading day decided (§1.3, §3.3, §4): the run's instant of decision, the configuration's edition and the SEC
 * refresh it was decided under, the account's value at the decision, how the solve went and what the day came to, and
 * the counts of what it decided, which grizzle draws.
 */
const DayUnitLockGroup = gSchema.lockGroup(
	"DayUnit",
	{ day: TradingDay },
	gSchema.writeOnce,
	gSchema.keyed,
	gSchema.kept
)
const Decided = gSchema.relationUnder(
	DayUnitLockGroup,
	"Decided",
	{
		day: TradingDay,
		at: Instant,
		edition: EditionNo,
		refresh: RefreshDay,
		total: Holding,
		solve: Solve.one,
		verdict: Verdict.one,
		standings: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count),
		purchases: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count),
		sales: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.day]
)

/** One issuer's standing after a decided day. An issuer neither ranked in nor a member has none. */
const Stood = gSchema.relationUnder(
	DayUnitLockGroup,
	"Stood",
	{ day: TradingDay, cik: Cik, standing: Standing },
	(r) => [r.day, r.cik]
)

/** An issuer's target weight on a decided day (§4.3): a share of the account. */
const Target = gSchema.relationUnder(
	DayUnitLockGroup,
	"Target",
	{ day: TradingDay, cik: Cik, weight: Fraction },
	(r) => [r.day, r.cik]
)

/**
 * A gate's line as the tick email writes it: one line, short enough to key a held day's gate by, under PostgreSQL's
 * 2704-byte B-tree entry with the day and the gate beside it.
 */
const GateLine = gSchema.str.matchingWithin(gSchema.regexDotAll("^[^\\n]+$"), 1000)

/** A gate that held a decided day (§8), and its line as the tick email writes it: what it saw. */
const Held = gSchema.relationUnder(
	DayUnitLockGroup,
	"Held",
	{ day: TradingDay, gate: Gate.one, line: GateLine },
	(r) => [r.day, r.gate, r.line]
)

/** A purchase decided (§4.4, §5): its dollars, and the issuer's mid at the decision, which its fill is measured against. */
const Purchase = gSchema.relationUnder(
	DayUnitLockGroup,
	"Purchase",
	{ day: TradingDay, cik: Cik, dollars: Dollars, mid: Price },
	(r) => [r.day, r.cik]
)

/**
 * A sale decided (§4.4, §5): why, the issuer's mid at the decision, and how many orders it goes out as, at least one,
 * since the broker takes at most LOTS_PER_SALE lots in one.
 */
const Sale = gSchema.relationUnder(
	DayUnitLockGroup,
	"Sale",
	{
		day: TradingDay,
		cik: Cik,
		reason: SaleReason.one,
		mid: Price,
		parts: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.day, r.cik]
)

/** One order of a sale, numbered from 0, and how many lots it names, at least one. */
const Part = gSchema.relationUnder(
	DayUnitLockGroup,
	"Part",
	{
		day: TradingDay,
		cik: Cik,
		part: gSchema.natural,
		lots: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.day, r.cik, r.part]
)

/** A lot one order of a sale names, and the shares of it sold. */
const Names = gSchema.relationUnder(
	DayUnitLockGroup,
	"Names",
	{ day: TradingDay, cik: Cik, part: gSchema.natural, lot: LotName, shares: Shares },
	(r) => [r.day, r.cik, r.part, r.lot]
)

/**
 * The broker's tax lot a named lot is sold as, on a day whose lots paired (§8): every lot of a day that trades or runs
 * dry pairs with one broker lot, and no broker lot pairs twice. A day held because its lots stand apart pairs none.
 */
const Paired = gSchema.relationUnder(
	DayUnitLockGroup,
	"Paired",
	{ day: TradingDay, cik: Cik, part: gSchema.natural, lot: LotName, brokerLot: BrokerLotId },
	(r) => [r.day, r.cik, r.part, r.lot]
)

/**
 * One order of a decided day claimed by the run that sends it, before it goes out: a purchase as its part 0, or one
 * part of a sale. The first run to claim it holds it and sends it; any other run meets the claim and sends nothing, so
 * no order goes out twice whatever runs at once. A claim the broker never answered is sent again by the next run under
 * the same tag, which the broker answers with what it already made.
 */
const ClaimLock = gSchema.lockGroup(
	"ClaimLock",
	{ on: TradingDay, cik: Cik, side: Side.one, part: gSchema.natural },
	gSchema.anyFirstInsert,
	gSchema.keyed,
	gSchema.kept
)
const Claim = gSchema.relationUnder(
	ClaimLock,
	"Claim",
	{ on: TradingDay, cik: Cik, side: Side.one, part: gSchema.natural, holder: Instant },
	(r) => [r.on, r.cik, r.side, r.part]
)

/** An order the broker made of a claimed part, by its id: placed by the bot under the part's tag, or by an approval. */
const Placed = gSchema.relation(
	"Placed",
	{ order: OrderId, on: TradingDay, cik: Cik, side: Side.one, part: gSchema.natural },
	(r) => [r.order]
)

/** A trade approval the broker raised for a claimed part, by its id: the owner grants or declines it. */
const Awaiting = gSchema.relation(
	"Awaiting",
	{ approval: ApprovalId, on: TradingDay, cik: Cik, side: Side.one, part: gSchema.natural },
	(r) => [r.approval]
)

/** A claimed part the broker refused, and why. */
const Refused = gSchema.relation(
	"Refused",
	{
		on: TradingDay,
		cik: Cik,
		side: Side.one,
		part: gSchema.natural,
		refusal: RefusalKind.one
	},
	(r) => [r.on, r.cik, r.side, r.part]
)

/** An email sent for a trading day: a run sends each once. */
const Mailed = gSchema.relation("Mailed", { on: TradingDay, mail: Mail.one, at: Instant }, (r) => [
	r.on,
	r.mail
])

/** A server the bot holds a grant from: the broker. Scoped to Desk so owner's Account login never reads OAuth tokens. */
export const Server = gSchema.unorderedEnumeration("Server", ["robinhood"])

/** Text an authorization server issued: visible ASCII. */
const Issued = gSchema.str.matchingWithin(gSchema.regex("^[\\x21-\\x7e]+$"), 8192)

/**
 * A server's standing grant, as the last consent or refresh left it: the authorization server it registered with, the
 * client it registered, and the refresh token, which each refresh replaces.
 */
const GrantUnitLockGroup = gSchema.lockGroup(
	"GrantUnit",
	{ server: Server.one },
	gSchema.anyFirstInsert,
	gSchema.keyed,
	gSchema.kept
)

const Grant = gSchema.mutable(
	GrantUnitLockGroup,
	"Grant",
	{ server: Server.one, issuer: Issued, client: Issued, refresh: Issued },
	(r) => [r.server]
)

/** The secret of a grant's registered client, for a server that issued one. */
const ClientSecret = gSchema.mutable(
	GrantUnitLockGroup,
	"ClientSecret",
	{ server: Server.one, secret: Issued },
	(r) => [r.server]
)

/** A scope a grant holds, as the server named it. A grant that names none holds its server's default scope. */
const GrantedScope = gSchema.mutable(
	GrantUnitLockGroup,
	"GrantedScope",
	{
		server: Server.one,
		scope: gSchema.str.matching(gSchema.regex("^[\\x21\\x23-\\x5b\\x5d-\\x7e]{1,255}$"))
	},
	(r) => [r.server, r.scope]
)

/** The claims of one side. */
const claimed = (side: (typeof SIDES)[number]) =>
	gSchema.select(Claim, (claim) => gSchema.eq(claim.side, Side.value[side]))

/**
 * The desk (§1.3, §4, §5, §8), over the account: each run and what it came to; each trading day decided, once and
 * whole, with its membership, targets, gates and orders, each sale's parts and the lots each part names; the claims
 * that send each order once; and what the broker made of each.
 */
export const Desk = gSchema.layer(
	"rdx25_next",
	[Account],
	[
		RelievedLot,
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
		gSchema.tupleConstraint("SoldAfterOpening", gSchema.hidden, RelievedLot, (r) =>
			gSchema.ge(r.soldDay, r.openedDay)
		),

		gSchema.tupleConstraint("DecidedOnOrAfterRefresh", gSchema.hidden, Decided, (d) =>
			gSchema.ge(gSchema.cast(gSchema.date, d.day), gSchema.cast(gSchema.date, d.refresh))
		),
		DayUnitLockGroup,
		gSchema.inclusion(
			"Finished_at_in_Run_at",
			gSchema.hidden,
			gSchema.on(Finished, (x) => [x.at]),
			gSchema.on(Run, (x) => [x.at])
		),
		gSchema.counted(
			"Decided_standings_count",
			gSchema.hidden,
			gSchema.on(Stood, (x) => [x.day]),
			gSchema.slots(Decided, (o) => o.standings)
		),
		gSchema.counted(
			"Decided_purchases_count",
			gSchema.hidden,
			gSchema.on(Purchase, (x) => [x.day]),
			gSchema.slots(Decided, (o) => o.purchases)
		),
		gSchema.counted(
			"Decided_sales_count",
			gSchema.hidden,
			gSchema.on(Sale, (x) => [x.day]),
			gSchema.slots(Decided, (o) => o.sales)
		),
		gSchema.inclusion(
			"Target_day_in_Decided_day",
			gSchema.hidden,
			gSchema.on(Target, (x) => [x.day]),
			gSchema.on(Decided, (x) => [x.day])
		),
		gSchema.inclusion(
			"Held_day_in_Decided_day",
			gSchema.hidden,
			gSchema.on(Held, (x) => [x.day]),
			gSchema.on(Decided, (x) => [x.day])
		),
		gSchema.counted(
			"Sale_parts_count",
			gSchema.hidden,
			gSchema.on(Part, (x) => [x.day, x.cik]),
			gSchema.slots(Sale, (o) => o.parts)
		),
		gSchema.inclusion(
			"Part_day_cik_pred_part_in_Part_day_cik_part",
			gSchema.hidden,
			gSchema.on(Part, (x) => [x.day, x.cik, gSchema.pred(x.part)]),
			gSchema.on(Part, (x) => [x.day, x.cik, x.part])
		),
		gSchema.tupleConstraint("SaleGoesOut", gSchema.hidden, Sale, (sale) =>
			gSchema.ge(sale.parts, 1n)
		),
		gSchema.counted(
			"Part_lots_count",
			gSchema.hidden,
			gSchema.on(Names, (x) => [x.day, x.cik, x.part]),
			gSchema.slots(Part, (o) => o.lots)
		),
		gSchema.tupleConstraint("PartNamesLots", gSchema.hidden, Part, (part) =>
			gSchema.ge(part.lots, 1n)
		),
		gSchema.inclusion(
			"Names_lot_in_Account_relations_Lot",
			gSchema.hidden,
			gSchema.on(Names, (x) => [x.lot]),
			gSchema.on(Account.relations.Lot, (x) => [x.id])
		),
		gSchema.inclusion(
			"Paired_day_cik_part_lot_in_Names_day_cik_part_lot",
			gSchema.hidden,
			gSchema.on(Paired, (x) => [x.day, x.cik, x.part, x.lot]),
			gSchema.on(Names, (x) => [x.day, x.cik, x.part, x.lot])
		),
		gSchema.key(
			"Paired_day_brokerLot_key",
			gSchema.hidden,
			gSchema.on(Paired, (x) => [x.day, x.brokerLot])
		),
		gSchema.inclusion(
			"claimed_buy_on_cik_in_Purchase_day_cik",
			gSchema.hidden,
			gSchema.on(claimed("buy"), (x) => [x.on, x.cik]),
			gSchema.on(Purchase, (x) => [x.day, x.cik])
		),
		gSchema.inclusion(
			"claimed_sell_on_cik_part_in_Part_day_cik_part",
			gSchema.hidden,
			gSchema.on(claimed("sell"), (x) => [x.on, x.cik, x.part]),
			gSchema.on(Part, (x) => [x.day, x.cik, x.part])
		),
		gSchema.tupleConstraint("PurchaseIsOnePart", gSchema.hidden, Claim, (claim) =>
			gSchema.or(gSchema.eq(claim.side, Side.value.sell), gSchema.eq(claim.part, 0n))
		),
		gSchema.inclusion(
			"Claim_holder_in_Run_at",
			gSchema.hidden,
			gSchema.on(Claim, (x) => [x.holder]),
			gSchema.on(Run, (x) => [x.at])
		),
		gSchema.inclusion(
			"Placed_on_cik_side_part_in_Claim_on_cik_side_part",
			gSchema.hidden,
			gSchema.on(Placed, (x) => [x.on, x.cik, x.side, x.part]),
			gSchema.on(Claim, (x) => [x.on, x.cik, x.side, x.part])
		),
		gSchema.inclusion(
			"Awaiting_on_cik_side_part_in_Claim_on_cik_side_part",
			gSchema.hidden,
			gSchema.on(Awaiting, (x) => [x.on, x.cik, x.side, x.part]),
			gSchema.on(Claim, (x) => [x.on, x.cik, x.side, x.part])
		),
		gSchema.inclusion(
			"Refused_on_cik_side_part_in_Claim_on_cik_side_part",
			gSchema.hidden,
			gSchema.on(Refused, (x) => [x.on, x.cik, x.side, x.part]),
			gSchema.on(Claim, (x) => [x.on, x.cik, x.side, x.part])
		),
		gSchema.inclusion(
			"Account_relations_Sold_order_in_Placed_order",
			gSchema.hidden,
			gSchema.on(Account.relations.Sold, (x) => [x.order]),
			gSchema.on(Placed, (x) => [x.order])
		),
		ClaimLock,
		gSchema.firstWriterWinsKey("FirstClaim", gSchema.hidden, Claim),
		GrantUnitLockGroup,
		gSchema.inclusion(
			"GrantedScope_server_in_Grant_server",
			gSchema.hidden,
			gSchema.on(GrantedScope, (x) => [x.server]),
			gSchema.on(Grant, (x) => [x.server])
		),
		gSchema.inclusion(
			"ClientSecret_server_in_Grant_server",
			gSchema.hidden,
			gSchema.on(ClientSecret, (x) => [x.server]),
			gSchema.on(Grant, (x) => [x.server])
		)
	]
)
