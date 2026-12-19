import * as g from "@bjornpagen/grizzle/schema"
import {
	Balance,
	Character,
	Cik,
	Count,
	Dollars,
	Fees,
	Holding,
	Instant,
	LotName,
	OrderId,
	Price,
	Shares,
	TaxYear,
	Ticker
} from "#domains.schema.ts"
import { Sec } from "#sec.schema.ts"

/** An issuer the account has known: every fact of the log names one. */
const Issuer = g.relation("Issuer", { cik: Cik }, (r) => [r.cik])

/** What kind of event an event is: exactly one detail row of that kind holds its facts. */
const Kind = g.unorderedEnumeration("Kind", ["Bought", "Sold", "Adopted", "Split"])

/**
 * One append to the log (§6.1): the instant it was recorded, and how many events it holds, at least one, which grizzle
 * counts. The log's order is its ticks' instants, then each tick's numbering, with no tie.
 */
const Tick = g.relation(
	"Tick",
	{ at: Instant, events: g.accumulated(g.natural, g.Monoid.count) },
	(r) => [r.at]
)

/**
 * One event of the append-only log, named by its place: its tick, and its number in the tick, from 0 with no gap and
 * none past the tick's count; and its kind, whose one detail row, keyed by the same place, holds its facts.
 */
const Event = g.relation("Event", { tick: Instant, seq: g.natural, kind: Kind.one }, (r) => [
	r.tick,
	r.seq
])

/**
 * A purchase filled for one of the bot's own orders (§5), which opens a lot: its name (the order's event), its trading
 * day, the issuer, the shares filled at their average price, the exact execution notional (sum of each execution's
 * shares times its price), and the fees paid, as the broker states them. A lot opens once, so each order fills once in
 * the log.
 */
const Bought = g.relation(
	"Bought",
	{
		tick: Instant,
		seq: g.natural,
		lot: LotName,
		day: g.date,
		cik: Cik,
		shares: Shares,
		price: Price,
		notional: Dollars,
		fees: Fees
	},
	(r) => [r.tick, r.seq]
)

/**
 * A sale filled for one of the bot's own orders (§5): the order, its trading day, the issuer, the average price, the
 * exact execution notional (sum of each execution's shares times its price), the fees paid, as the broker states them,
 * and how many lots it relieved, at least one, which grizzle counts. Each order fills once in the log; a sale of more
 * lots than Robinhood takes in one order goes out in parts, each its own order and its own fill.
 */
const Sold = g.relation(
	"Sold",
	{
		tick: Instant,
		seq: g.natural,
		order: OrderId,
		day: g.date,
		cik: Cik,
		price: Price,
		notional: Dollars,
		fees: Fees,
		lots: g.accumulated(g.natural, g.Monoid.count)
	},
	(r) => [r.tick, r.seq]
)

/** One lot a sale relieved, by its name, of the sale's issuer, on the sale's day, and the shares sold from it. */
const Relief = g.relation(
	"Relief",
	{
		tick: Instant,
		seq: g.natural,
		lot: LotName,
		cik: Cik,
		day: g.date,
		shares: Shares
	},
	(r) => [r.tick, r.seq, r.lot]
)

/**
 * A tax lot the account held when the ledger began (adoption, §10), which opens a lot: its name (the broker's lot's
 * event), the day it was acquired, the issuer, and its shares at their whole cost, as the broker states them. It is no
 * order of the bot's.
 */
const Adopted = g.relation(
	"Adopted",
	{
		tick: Instant,
		seq: g.natural,
		lot: LotName,
		acquired: g.date,
		cik: Cik,
		shares: Shares,
		cost: Dollars
	},
	(r) => [r.tick, r.seq]
)

/** Every lot the log opened, by name, with its issuer, opening day, and the kind of event that opened it. */
const Lot = g.relation(
	"Lot",
	{
		id: LotName,
		cik: Cik,
		opened: g.date,
		opening: Kind.only(["Bought", "Adopted"])
	},
	(r) => [r.id]
)

/** A split of an issuer's shares on its day, as the issuer states it: every `surrendered` old shares became `issued`. */
const Split = g.relation(
	"Split",
	{
		tick: Instant,
		seq: g.natural,
		day: g.date,
		cik: Cik,
		issued: Count,
		surrendered: Count
	},
	(r) => [r.tick, r.seq]
)

/** Last year's total tax, as the owner knows it on a day (§8.2's safe harbor): the latest stands. */
const LastYearTax = g.relation(
	"LastYearTax",
	{ year: TaxYear, asOf: g.date, dollars: Holding },
	(r) => [r.year, r.asOf]
)

/** Tax withholding for a year so far, as of a day (§8.2): the latest stands. */
const Withheld = g.relation("Withheld", { year: TaxYear, asOf: g.date, dollars: Holding }, (r) => [
	r.year,
	r.asOf
])

/**
 * The capital loss of a character the return carries into a year, from the year before's Capital Loss Carryover
 * Worksheet (§4.2), as of a day: the latest stands.
 */
const CarriedIn = g.relation(
	"CarriedIn",
	{ year: TaxYear, character: Character.one, asOf: g.date, dollars: Holding },
	(r) => [r.year, r.character, r.asOf]
)

/**
 * The gains of a character a year has realized outside this account, in the login's other taxable accounts, a loss
 * below zero, as of a day (§4.2): the latest stands.
 */
const RealizedOutside = g.relation(
	"RealizedOutside",
	{ year: TaxYear, character: Character.one, asOf: g.date, dollars: Balance },
	(r) => [r.year, r.character, r.asOf]
)

/** The qualified dividends a year has paid across the return's accounts so far, as of a day: the latest stands. */
const Dividends = g.relation(
	"Dividends",
	{ year: TaxYear, asOf: g.date, dollars: Holding },
	(r) => [r.year, r.asOf]
)

/** The Roth IRA's balance as of a day, counted in net worth (§8.3): the latest stands. */
const Roth = g.relation("Roth", { asOf: g.date, dollars: Holding }, (r) => [r.asOf])

/**
 * An IPO Access request the owner made in the Robinhood app (§5.1): the issuer, the day it was made, the dollars
 * requested and the IPO day. From the day it was made until the IPO its dollars of settled cash are kept out of
 * purchases; for 30 days after it no lot of the issuer is sold.
 */
const IpoRequest = g.relation(
	"IpoRequest",
	{ cik: Cik, made: g.date, ticker: Ticker, dollars: Dollars, ipo: g.date },
	(r) => [r.cik, r.made]
)

/** The events of one kind: the header rows a detail row of that kind mirrors. */
const ofKind = (kind: "Bought" | "Sold" | "Adopted" | "Split") =>
	g.select(Event, (event) => g.eq(event.kind, Kind.value[kind]))

/** The lots one kind of event opened. */
const openedBy = (kind: "Bought" | "Adopted") =>
	g.select(Lot, (lot) => g.eq(lot.opening, Kind.value[kind]))

/**
 * The account (§6.1, §6.2), over SEC's facts and the owner's configuration: the append-only log of every fill, adopted
 * lot and split; the owner's dated facts of the return; the IPO requests; and the grants the bot holds.
 */
export const Account = g.layer(
	"rdx25_account",
	[Sec],
	[
		Issuer,
		Tick,
		Event,
		Bought,
		Sold,
		Relief,
		Adopted,
		Lot,
		Split,
		LastYearTax,
		Withheld,
		CarriedIn,
		RealizedOutside,
		Dividends,
		Roth,
		IpoRequest
	],
	[
		g.sequence(
			"Tick_events_sequence",
			g.hidden,
			g.on(Event, (x) => [x.tick, x.seq]),
			g.slots(Tick, (o) => o.events),
			() => g.callerWritten
		),

		g.tupleConstraint("TickHoldsEvents", g.hidden, Tick, (tick) => g.ge(tick.events, 1n)),
		g.inclusion(
			"Bought_tick_seq_in_ofKind_Bought_tick_seq",
			g.hidden,
			g.on(Bought, (x) => [x.tick, x.seq]),
			g.on(ofKind("Bought"), (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"ofKind_Bought_tick_seq_in_Bought_tick_seq",
			g.hidden,
			g.on(ofKind("Bought"), (x) => [x.tick, x.seq]),
			g.on(Bought, (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"Sold_tick_seq_in_ofKind_Sold_tick_seq",
			g.hidden,
			g.on(Sold, (x) => [x.tick, x.seq]),
			g.on(ofKind("Sold"), (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"ofKind_Sold_tick_seq_in_Sold_tick_seq",
			g.hidden,
			g.on(ofKind("Sold"), (x) => [x.tick, x.seq]),
			g.on(Sold, (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"Adopted_tick_seq_in_ofKind_Adopted",
			g.hidden,
			g.on(Adopted, (x) => [x.tick, x.seq]),
			g.on(ofKind("Adopted"), (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"ofKind_Adopted_tick_seq_in_Adopted_tick_seq",
			g.hidden,
			g.on(ofKind("Adopted"), (x) => [x.tick, x.seq]),
			g.on(Adopted, (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"Split_tick_seq_in_ofKind_Split_tick_seq",
			g.hidden,
			g.on(Split, (x) => [x.tick, x.seq]),
			g.on(ofKind("Split"), (x) => [x.tick, x.seq])
		),
		g.inclusion(
			"ofKind_Split_tick_seq_in_Split_tick_seq",
			g.hidden,
			g.on(ofKind("Split"), (x) => [x.tick, x.seq]),
			g.on(Split, (x) => [x.tick, x.seq])
		),
		g.key(
			"Bought_lot_key",
			g.hidden,
			g.on(Bought, (x) => [x.lot])
		),
		g.key(
			"Adopted_lot_key",
			g.hidden,
			g.on(Adopted, (x) => [x.lot])
		),
		g.key(
			"Sold_order_key",
			g.hidden,
			g.on(Sold, (x) => [x.order])
		),
		g.key(
			"Split_cik_day_key",
			g.hidden,
			g.on(Split, (x) => [x.cik, x.day])
		),
		g.inclusion(
			"Bought_lot_cik_day_in_openedBy_Bought",
			g.hidden,
			g.on(Bought, (x) => [x.lot, x.cik, x.day]),
			g.on(openedBy("Bought"), (x) => [x.id, x.cik, x.opened])
		),
		g.inclusion(
			"openedBy_Bought_id_cik_opened_in_Bought",
			g.hidden,
			g.on(openedBy("Bought"), (x) => [x.id, x.cik, x.opened]),
			g.on(Bought, (x) => [x.lot, x.cik, x.day])
		),
		g.inclusion(
			"Adopted_in_openedBy_Adopted",
			g.hidden,
			g.on(Adopted, (x) => [x.lot, x.cik, x.acquired]),
			g.on(openedBy("Adopted"), (x) => [x.id, x.cik, x.opened])
		),
		g.inclusion(
			"openedBy_Adopted_id_cik_opened_in_Adopted",
			g.hidden,
			g.on(openedBy("Adopted"), (x) => [x.id, x.cik, x.opened]),
			g.on(Adopted, (x) => [x.lot, x.cik, x.acquired])
		),
		g.inclusion(
			"Lot_cik_in_Issuer_cik",
			g.hidden,
			g.on(Lot, (x) => [x.cik]),
			g.on(Issuer, (x) => [x.cik])
		),
		g.inclusion(
			"Sold_cik_in_Issuer_cik",
			g.hidden,
			g.on(Sold, (x) => [x.cik]),
			g.on(Issuer, (x) => [x.cik])
		),
		g.inclusion(
			"Split_cik_in_Issuer_cik",
			g.hidden,
			g.on(Split, (x) => [x.cik]),
			g.on(Issuer, (x) => [x.cik])
		),
		g.counted(
			"Sold_lots_count",
			g.hidden,
			g.on(Relief, (x) => [x.tick, x.seq]),
			g.slots(Sold, (o) => o.lots)
		),
		g.tupleConstraint("SaleRelievesLots", g.hidden, Sold, (sold) => g.ge(sold.lots, 1n)),
		g.inclusion(
			"Relief_tick_seq_cik_day_in_Sold_tick_seq_cik_day",
			g.hidden,
			g.on(Relief, (x) => [x.tick, x.seq, x.cik, x.day]),
			g.on(Sold, (x) => [x.tick, x.seq, x.cik, x.day])
		),
		g.inclusion(
			"Relief_lot_cik_in_Lot_id_cik",
			g.hidden,
			g.on(Relief, (x) => [x.lot, x.cik]),
			g.on(Lot, (x) => [x.id, x.cik])
		),
		g.tupleConstraint("SplitSplits", g.hidden, Split, (split) =>
			g.ne(split.issued, split.surrendered)
		),
		g.tupleConstraint("RequestBeforeIpo", g.hidden, IpoRequest, (request) =>
			g.le(request.made, request.ipo)
		)
	]
)
