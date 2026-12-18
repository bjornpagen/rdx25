import * as gSchema from "@bjornpagen/grizzle/schema"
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
const Issuer = gSchema.relation("Issuer", { cik: Cik }, (r) => [r.cik])

/** What kind of event an event is: exactly one detail row of that kind holds its facts. */
const Kind = gSchema.unorderedEnumeration("Kind", ["Bought", "Sold", "Adopted", "Split"])

/**
 * One append to the log (§6.1): the instant it was recorded, and how many events it holds, at least one, which grizzle
 * counts. The log's order is its ticks' instants, then each tick's numbering, with no tie.
 */
const Tick = gSchema.relation(
	"Tick",
	{ at: Instant, events: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count) },
	(r) => [r.at]
)

/**
 * One event of the append-only log, named by its place: its tick, and its number in the tick, from 0 with no gap and
 * none past the tick's count; and its kind, whose one detail row, keyed by the same place, holds its facts.
 */
const Event = gSchema.relation(
	"Event",
	{ tick: Instant, seq: gSchema.natural, kind: Kind.one },
	(r) => [r.tick, r.seq]
)

/**
 * A purchase filled for one of the bot's own orders (§5), which opens a lot: its name (the order's event), its trading
 * day, the issuer, the shares filled at their average price, the exact execution notional (sum of each execution's
 * shares times its price), and the fees paid, as the broker states them. A lot opens once, so each order fills once in
 * the log.
 */
const Bought = gSchema.relation(
	"Bought",
	{
		tick: Instant,
		seq: gSchema.natural,
		lot: LotName,
		day: gSchema.date,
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
const Sold = gSchema.relation(
	"Sold",
	{
		tick: Instant,
		seq: gSchema.natural,
		order: OrderId,
		day: gSchema.date,
		cik: Cik,
		price: Price,
		notional: Dollars,
		fees: Fees,
		lots: gSchema.accumulated(gSchema.natural, gSchema.Monoid.count)
	},
	(r) => [r.tick, r.seq]
)

/** One lot a sale relieved, by its name, of the sale's issuer, on the sale's day, and the shares sold from it. */
const Relief = gSchema.relation(
	"Relief",
	{
		tick: Instant,
		seq: gSchema.natural,
		lot: LotName,
		cik: Cik,
		day: gSchema.date,
		shares: Shares
	},
	(r) => [r.tick, r.seq, r.lot]
)

/**
 * A tax lot the account held when the ledger began (adoption, §10), which opens a lot: its name (the broker's lot's
 * event), the day it was acquired, the issuer, and its shares at their whole cost, as the broker states them. It is no
 * order of the bot's.
 */
const Adopted = gSchema.relation(
	"Adopted",
	{
		tick: Instant,
		seq: gSchema.natural,
		lot: LotName,
		acquired: gSchema.date,
		cik: Cik,
		shares: Shares,
		cost: Dollars
	},
	(r) => [r.tick, r.seq]
)

/** Every lot the log opened, by name, with its issuer, opening day, and the kind of event that opened it. */
const Lot = gSchema.relation(
	"Lot",
	{
		id: LotName,
		cik: Cik,
		opened: gSchema.date,
		opening: Kind.only(["Bought", "Adopted"])
	},
	(r) => [r.id]
)

/** A split of an issuer's shares on its day, as the issuer states it: every `surrendered` old shares became `issued`. */
const Split = gSchema.relation(
	"Split",
	{
		tick: Instant,
		seq: gSchema.natural,
		day: gSchema.date,
		cik: Cik,
		issued: Count,
		surrendered: Count
	},
	(r) => [r.tick, r.seq]
)

/** Last year's total tax, as the owner knows it on a day (§8.2's safe harbor): the latest stands. */
const LastYearTax = gSchema.relation(
	"LastYearTax",
	{ year: TaxYear, asOf: gSchema.date, dollars: Holding },
	(r) => [r.year, r.asOf]
)

/** Tax withholding for a year so far, as of a day (§8.2): the latest stands. */
const Withheld = gSchema.relation(
	"Withheld",
	{ year: TaxYear, asOf: gSchema.date, dollars: Holding },
	(r) => [r.year, r.asOf]
)

/**
 * The capital loss of a character the return carries into a year, from the year before's Capital Loss Carryover
 * Worksheet (§4.2), as of a day: the latest stands.
 */
const CarriedIn = gSchema.relation(
	"CarriedIn",
	{ year: TaxYear, character: Character.one, asOf: gSchema.date, dollars: Holding },
	(r) => [r.year, r.character, r.asOf]
)

/**
 * The gains of a character a year has realized outside this account, in the login's other taxable accounts, a loss
 * below zero, as of a day (§4.2): the latest stands.
 */
const RealizedOutside = gSchema.relation(
	"RealizedOutside",
	{ year: TaxYear, character: Character.one, asOf: gSchema.date, dollars: Balance },
	(r) => [r.year, r.character, r.asOf]
)

/** The qualified dividends a year has paid across the return's accounts so far, as of a day: the latest stands. */
const Dividends = gSchema.relation(
	"Dividends",
	{ year: TaxYear, asOf: gSchema.date, dollars: Holding },
	(r) => [r.year, r.asOf]
)

/** The Roth IRA's balance as of a day, counted in net worth (§8.3): the latest stands. */
const Roth = gSchema.relation("Roth", { asOf: gSchema.date, dollars: Holding }, (r) => [r.asOf])

/**
 * An IPO Access request the owner made in the Robinhood app (§5.1): the issuer, the day it was made, the dollars
 * requested and the IPO day. From the day it was made until the IPO its dollars of settled cash are kept out of
 * purchases; for 30 days after it no lot of the issuer is sold.
 */
const IpoRequest = gSchema.relation(
	"IpoRequest",
	{ cik: Cik, made: gSchema.date, ticker: Ticker, dollars: Dollars, ipo: gSchema.date },
	(r) => [r.cik, r.made]
)

/** The events of one kind: the header rows a detail row of that kind mirrors. */
const ofKind = (kind: "Bought" | "Sold" | "Adopted" | "Split") =>
	gSchema.select(Event, (event) => gSchema.eq(event.kind, Kind.value[kind]))

/** The lots one kind of event opened. */
const openedBy = (kind: "Bought" | "Adopted") =>
	gSchema.select(Lot, (lot) => gSchema.eq(lot.opening, Kind.value[kind]))

/**
 * The account (§6.1, §6.2), over SEC's facts and the owner's configuration: the append-only log of every fill, adopted
 * lot and split; the owner's dated facts of the return; the IPO requests; and the grants the bot holds.
 */
export const Account = gSchema.layer(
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
		gSchema.sequence(
			"Tick_events_sequence",
			gSchema.hidden,
			gSchema.on(Event, (x) => [x.tick, x.seq]),
			gSchema.slots(Tick, (o) => o.events),
			() => gSchema.callerWritten
		),

		gSchema.tupleConstraint("TickHoldsEvents", gSchema.hidden, Tick, (tick) =>
			gSchema.ge(tick.events, 1n)
		),
		gSchema.inclusion(
			"Bought_tick_seq_in_ofKind_Bought_tick_seq",
			gSchema.hidden,
			gSchema.on(Bought, (x) => [x.tick, x.seq]),
			gSchema.on(ofKind("Bought"), (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"ofKind_Bought_tick_seq_in_Bought_tick_seq",
			gSchema.hidden,
			gSchema.on(ofKind("Bought"), (x) => [x.tick, x.seq]),
			gSchema.on(Bought, (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"Sold_tick_seq_in_ofKind_Sold_tick_seq",
			gSchema.hidden,
			gSchema.on(Sold, (x) => [x.tick, x.seq]),
			gSchema.on(ofKind("Sold"), (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"ofKind_Sold_tick_seq_in_Sold_tick_seq",
			gSchema.hidden,
			gSchema.on(ofKind("Sold"), (x) => [x.tick, x.seq]),
			gSchema.on(Sold, (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"Adopted_tick_seq_in_ofKind_Adopted",
			gSchema.hidden,
			gSchema.on(Adopted, (x) => [x.tick, x.seq]),
			gSchema.on(ofKind("Adopted"), (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"ofKind_Adopted_tick_seq_in_Adopted_tick_seq",
			gSchema.hidden,
			gSchema.on(ofKind("Adopted"), (x) => [x.tick, x.seq]),
			gSchema.on(Adopted, (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"Split_tick_seq_in_ofKind_Split_tick_seq",
			gSchema.hidden,
			gSchema.on(Split, (x) => [x.tick, x.seq]),
			gSchema.on(ofKind("Split"), (x) => [x.tick, x.seq])
		),
		gSchema.inclusion(
			"ofKind_Split_tick_seq_in_Split_tick_seq",
			gSchema.hidden,
			gSchema.on(ofKind("Split"), (x) => [x.tick, x.seq]),
			gSchema.on(Split, (x) => [x.tick, x.seq])
		),
		gSchema.key(
			"Bought_lot_key",
			gSchema.hidden,
			gSchema.on(Bought, (x) => [x.lot])
		),
		gSchema.key(
			"Adopted_lot_key",
			gSchema.hidden,
			gSchema.on(Adopted, (x) => [x.lot])
		),
		gSchema.key(
			"Sold_order_key",
			gSchema.hidden,
			gSchema.on(Sold, (x) => [x.order])
		),
		gSchema.key(
			"Split_cik_day_key",
			gSchema.hidden,
			gSchema.on(Split, (x) => [x.cik, x.day])
		),
		gSchema.inclusion(
			"Bought_lot_cik_day_in_openedBy_Bought",
			gSchema.hidden,
			gSchema.on(Bought, (x) => [x.lot, x.cik, x.day]),
			gSchema.on(openedBy("Bought"), (x) => [x.id, x.cik, x.opened])
		),
		gSchema.inclusion(
			"openedBy_Bought_id_cik_opened_in_Bought",
			gSchema.hidden,
			gSchema.on(openedBy("Bought"), (x) => [x.id, x.cik, x.opened]),
			gSchema.on(Bought, (x) => [x.lot, x.cik, x.day])
		),
		gSchema.inclusion(
			"Adopted_in_openedBy_Adopted",
			gSchema.hidden,
			gSchema.on(Adopted, (x) => [x.lot, x.cik, x.acquired]),
			gSchema.on(openedBy("Adopted"), (x) => [x.id, x.cik, x.opened])
		),
		gSchema.inclusion(
			"openedBy_Adopted_id_cik_opened_in_Adopted",
			gSchema.hidden,
			gSchema.on(openedBy("Adopted"), (x) => [x.id, x.cik, x.opened]),
			gSchema.on(Adopted, (x) => [x.lot, x.cik, x.acquired])
		),
		gSchema.inclusion(
			"Lot_cik_in_Issuer_cik",
			gSchema.hidden,
			gSchema.on(Lot, (x) => [x.cik]),
			gSchema.on(Issuer, (x) => [x.cik])
		),
		gSchema.inclusion(
			"Sold_cik_in_Issuer_cik",
			gSchema.hidden,
			gSchema.on(Sold, (x) => [x.cik]),
			gSchema.on(Issuer, (x) => [x.cik])
		),
		gSchema.inclusion(
			"Split_cik_in_Issuer_cik",
			gSchema.hidden,
			gSchema.on(Split, (x) => [x.cik]),
			gSchema.on(Issuer, (x) => [x.cik])
		),
		gSchema.counted(
			"Sold_lots_count",
			gSchema.hidden,
			gSchema.on(Relief, (x) => [x.tick, x.seq]),
			gSchema.slots(Sold, (o) => o.lots)
		),
		gSchema.tupleConstraint("SaleRelievesLots", gSchema.hidden, Sold, (sold) =>
			gSchema.ge(sold.lots, 1n)
		),
		gSchema.inclusion(
			"Relief_tick_seq_cik_day_in_Sold_tick_seq_cik_day",
			gSchema.hidden,
			gSchema.on(Relief, (x) => [x.tick, x.seq, x.cik, x.day]),
			gSchema.on(Sold, (x) => [x.tick, x.seq, x.cik, x.day])
		),
		gSchema.inclusion(
			"Relief_lot_cik_in_Lot_id_cik",
			gSchema.hidden,
			gSchema.on(Relief, (x) => [x.lot, x.cik]),
			gSchema.on(Lot, (x) => [x.id, x.cik])
		),
		gSchema.tupleConstraint("SplitSplits", gSchema.hidden, Split, (split) =>
			gSchema.ne(split.issued, split.surrendered)
		),
		gSchema.tupleConstraint("RequestBeforeIpo", gSchema.hidden, IpoRequest, (request) =>
			gSchema.le(request.made, request.ipo)
		)
	]
)
