import * as g from "@bjornpagen/grizzle"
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
} from "#domains.ts"
import { Sec } from "#sec.ts"

/** An issuer the account has known: every fact of the log names one. */
const Issuer = g.relation("Issuer", { cik: Cik }, ["cik"])

/** What kind of event an event is: exactly one detail row of that kind holds its facts. */
const Kind = g.closed.unordered("Kind", ["Bought", "Sold", "Adopted", "Split"])

/**
 * One append to the log (§6.1): the instant it was recorded, and how many events it holds, at least one, which grizzle
 * counts. The log's order is its ticks' instants, then each tick's numbering, with no tie.
 */
const Tick = g.relation("Tick", { at: Instant, events: g.drawn(g.natural) }, ["at"])

/**
 * One event of the append-only log, named by its place: its tick, and its number in the tick, from 0 with no gap and
 * none past the tick's count; and its kind, whose one detail row, keyed by the same place, holds its facts.
 */
const Event = g.relation("Event", { tick: Instant, seq: g.natural, kind: g.closedId(Kind) }, [
	"tick",
	"seq"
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
	["tick", "seq"]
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
		lots: g.drawn(g.natural)
	},
	["tick", "seq"]
)

/** One lot a sale relieved, by its name, of the sale's issuer, on the sale's day, and the shares sold from it. */
const Relief = g.relation(
	"Relief",
	{ tick: Instant, seq: g.natural, lot: LotName, cik: Cik, day: g.date, shares: Shares },
	["tick", "seq", "lot"]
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
	["tick", "seq"]
)

/** Every lot the log opened, by name, with its issuer, opening day, and the kind of event that opened it. */
const Lot = g.relation(
	"Lot",
	{
		id: LotName,
		cik: Cik,
		opened: g.date,
		opening: g.closedId(Kind, { only: ["Bought", "Adopted"] })
	},
	["id"]
)

/** A split of an issuer's shares on its day, as the issuer states it: every `surrendered` old shares became `issued`. */
const Split = g.relation(
	"Split",
	{ tick: Instant, seq: g.natural, day: g.date, cik: Cik, issued: Count, surrendered: Count },
	["tick", "seq"]
)

/** Last year's total tax, as the owner knows it on a day (§8.2's safe harbor): the latest stands. */
const LastYearTax = g.relation("LastYearTax", { year: TaxYear, asOf: g.date, dollars: Holding }, [
	"year",
	"asOf"
])

/** Tax withholding for a year so far, as of a day (§8.2): the latest stands. */
const Withheld = g.relation("Withheld", { year: TaxYear, asOf: g.date, dollars: Holding }, [
	"year",
	"asOf"
])

/**
 * The capital loss of a character the return carries into a year, from the year before's Capital Loss Carryover
 * Worksheet (§4.2), as of a day: the latest stands.
 */
const CarriedIn = g.relation(
	"CarriedIn",
	{ year: TaxYear, character: g.closedId(Character), asOf: g.date, dollars: Holding },
	["year", "character", "asOf"]
)

/**
 * The gains of a character a year has realized outside this account, in the login's other taxable accounts, a loss
 * below zero, as of a day (§4.2): the latest stands.
 */
const RealizedOutside = g.relation(
	"RealizedOutside",
	{ year: TaxYear, character: g.closedId(Character), asOf: g.date, dollars: Balance },
	["year", "character", "asOf"]
)

/** The qualified dividends a year has paid across the return's accounts so far, as of a day: the latest stands. */
const Dividends = g.relation("Dividends", { year: TaxYear, asOf: g.date, dollars: Holding }, [
	"year",
	"asOf"
])

/** The Roth IRA's balance as of a day, counted in net worth (§8.3): the latest stands. */
const Roth = g.relation("Roth", { asOf: g.date, dollars: Holding }, ["asOf"])

/**
 * An IPO Access request the owner made in the Robinhood app (§5.1): the issuer, the day it was made, the dollars
 * requested and the IPO day. From the day it was made until the IPO its dollars of settled cash are kept out of
 * purchases; for 30 days after it no lot of the issuer is sold.
 */
const IpoRequest = g.relation(
	"IpoRequest",
	{ cik: Cik, made: g.date, ticker: Ticker, dollars: Dollars, ipo: g.date },
	["cik", "made"]
)

/** The events of one kind: the header rows a detail row of that kind mirrors. */
const ofKind = (kind: "Bought" | "Sold" | "Adopted" | "Split") =>
	g.select(Event, (event) => g.Logic.eq(event.kind, kind))

/** The lots one kind of event opened. */
const openedBy = (kind: "Bought" | "Adopted") =>
	g.select(Lot, (lot) => g.Logic.eq(lot.opening, kind))

/**
 * The account (§6.1, §6.2), over SEC's facts and the owner's configuration: the append-only log of every fill, adopted
 * lot and split; the owner's dated facts of the return; the IPO requests; and the grants the bot holds.
 */
export const Account = g.schema.extend(
	[Sec],
	"Account",
	[
		Issuer,
		Kind,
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
		g.counted(g.on(Event, "tick"), g.fin(Tick, "events")),
		g.contained(g.on(Event, "tick", g.pred("seq")), g.on(Event, "tick", "seq")),
		g.contained(g.on(Tick, "at", g.pred("events")), g.on(Event, "tick", "seq")),
		g.check("TickHoldsEvents", Tick, (tick) => g.Logic.ge(tick.events, 1n)),
		g.mirrors(g.on(Bought, "tick", "seq"), g.on(ofKind("Bought"), "tick", "seq")),
		g.mirrors(g.on(Sold, "tick", "seq"), g.on(ofKind("Sold"), "tick", "seq")),
		g.mirrors(g.on(Adopted, "tick", "seq"), g.on(ofKind("Adopted"), "tick", "seq")),
		g.mirrors(g.on(Split, "tick", "seq"), g.on(ofKind("Split"), "tick", "seq")),
		g.key(g.on(Bought, "lot")),
		g.key(g.on(Adopted, "lot")),
		g.key(g.on(Sold, "order")),
		g.key(g.on(Split, "cik", "day")),
		g.mirrors(g.on(Bought, "lot", "cik", "day"), g.on(openedBy("Bought"), "id", "cik", "opened")),
		g.mirrors(
			g.on(Adopted, "lot", "cik", "acquired"),
			g.on(openedBy("Adopted"), "id", "cik", "opened")
		),
		g.contained(g.on(Lot, "cik"), g.on(Issuer, "cik")),
		g.contained(g.on(Sold, "cik"), g.on(Issuer, "cik")),
		g.contained(g.on(Split, "cik"), g.on(Issuer, "cik")),
		g.counted(g.on(Relief, "tick", "seq"), g.fin(Sold, "lots")),
		g.check("SaleRelievesLots", Sold, (sold) => g.Logic.ge(sold.lots, 1n)),
		g.contained(g.on(Relief, "tick", "seq", "cik", "day"), g.on(Sold, "tick", "seq", "cik", "day")),
		g.contained(g.on(Relief, "lot", "cik"), g.on(Lot, "id", "cik")),
		g.check("SplitSplits", Split, (split) => g.Logic.ne(split.issued, split.surrendered)),
		g.check("RequestBeforeIpo", IpoRequest, (request) => g.Logic.le(request.made, request.ipo))
	]
)
