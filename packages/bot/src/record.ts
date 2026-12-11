import { type Order as BrokerOrder, notionalOf, orderPhaseOf } from "@rdx25/adapters/robinhood"
import { marketDayOf } from "@rdx25/adapters/time"
import {
	type Book,
	type Cik,
	type Day,
	DOLLAR_SCALE,
	EMPTY_BOOK,
	type Issuer,
	type LedgerEvent,
	type LotId,
	lotOfEvent,
	type Relief,
	type Sold,
	sharesOf,
	type Ticker,
	ZERO
} from "@rdx25/core/model"
import type { TaxLaw } from "@rdx25/core/policy"
import { applyEvent, sellLots, WASH_WINDOW } from "@rdx25/core/tax"
import { eventOf, type Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, DateTime, Option, Order, Result, Schema } from "effect"
import { cikOfSymbol } from "#world.ts"

/**
 * The lots each of the bot's sale orders names, in the order named, by the broker's id of the order: the ledger's lots of
 * the part the order was placed for, directly or through an approval the owner granted. A sale's lots are the bot's own
 * choice, which no read of the broker's orders reports, so they are what the ledger holds the part named.
 */
export type Named = ReadonlyMap<string, Arr.NonEmptyReadonlyArray<Relief>>

/** What the ledger already holds of the bot's fills: the lots its purchases opened and the orders its sales filled. */
export type Known = Readonly<{ lots: ReadonlySet<LotId>; orders: ReadonlySet<string> }>

/** The fills a log holds, by the lot each purchase opened and the broker's id of each sale's order. */
export const knownOf = (history: ReadonlyArray<Recorded>): Known => ({
	lots: new Set(Arr.flatMap(history, (event) => (event.kind === "Bought" ? [event.lot] : []))),
	orders: new Set(Arr.flatMap(history, (event) => (event.kind === "Sold" ? [event.order] : [])))
})

/**
 * A fill of the bot's own order the ledger cannot record: of a symbol the universe does not know, a sale of more shares
 * than its order named, or a sale whose named lots the bot has no record of (its run was lost). Each is the ledger apart
 * from the broker, which the next tick's reconcile names; nothing is recorded until it is mended.
 */
class FillUnrecordable extends Schema.TaggedError<
	FillUnrecordable,
	{ readonly brand: unique symbol }
>()("FillUnrecordable", {
	order: Schema.String,
	symbol: Schema.String,
	why: Schema.Literals(["unknown-symbol", "uncovered", "unnamed"])
}) {}

/** A fill as the ledger records it: a purchase opening its lot, or a sale relieving its lots. */
export type RecordedFill = Extract<Recorded, Readonly<{ kind: "Bought" | "Sold" }>>

/**
 * The lots a sale of `shares` relieved: the lots its order named, in the order named, each taken whole until the last,
 * which gives the rest, so a sale that filled in full relieves exactly what it named; none when it filled more shares
 * than it named.
 */
const reliefOf = (
	named: Arr.NonEmptyReadonlyArray<Relief>,
	shares: BigDecimal.BigDecimal
): Option.Option<Arr.NonEmptyReadonlyArray<Relief>> => {
	const lots: Array<Relief> = []
	let left = shares
	for (const relief of named) {
		if (!BigDecimal.isGreaterThan(left, ZERO)) {
			break
		}
		const taken = BigDecimal.min(left, relief.shares)
		lots.push({ lot: relief.lot, shares: taken })
		left = BigDecimal.subtract(left, taken)
	}
	return BigDecimal.isZero(left) && Arr.isReadonlyArrayNonEmpty(lots)
		? Option.some(lots)
		: Option.none()
}

/** The fold's view of a recorded sale: eventOf reads a Sold as a sale, so anything else is a broken contract, a defect. */
const saleOf = (event: LedgerEvent): Sold =>
	Option.getOrThrow(event.kind === "sold" ? Option.some(event) : Option.none())

const byCreated = Order.mapInput(DateTime.Order, (order: BrokerOrder) => order.created)

/**
 * The fills of the bot's own orders that the broker reports done and the ledger lacks (§6.1), each as the broker states
 * it: every order an agent initiated on the Agentic account whose phase is done with shares filled, recorded on the
 * trading day it was placed, in the order placed. A purchase opens the lot named by the broker's id of its order, its
 * shares at their average price and its fees; a sale relieves the lots its order named (`named`, by its `ref_id`) for
 * the shares it filled, for its average price less its fees. This is today's fills
 * after placing, and, on the next run, any fill a crash between placing and recording left out, so a fill reaches the
 * ledger exactly once whenever the broker reports it.
 */
export const recordFills = (
	law: TaxLaw,
	book: Book,
	orders: ReadonlyArray<BrokerOrder>,
	ciks: ReadonlyMap<Ticker, Cik>,
	known: Known,
	named: Named
): Result.Result<ReadonlyArray<RecordedFill>, FillUnrecordable> => {
	const events: Array<RecordedFill> = []
	let after = book
	for (const order of Arr.sort(orders, byCreated)) {
		if (order.origin.kind !== "agent" || orderPhaseOf(order).kind !== "done") {
			continue
		}
		if (Option.isNone(order.filled)) {
			continue
		}
		const filled = order.filled.value
		const lot = lotOfEvent(order.id)
		if (order.side === "buy" ? known.lots.has(lot) : known.orders.has(order.id)) {
			continue
		}
		const found = cikOfSymbol(ciks, order.symbol)
		if (Option.isNone(found)) {
			return Result.fail(
				FillUnrecordable.make({ order: order.id, symbol: order.symbol, why: "unknown-symbol" })
			)
		}
		const cik = found.value
		const day = marketDayOf(order.created)
		if (order.side === "buy") {
			const bought: RecordedFill = {
				kind: "Bought",
				lot,
				day,
				cik,
				shares: filled.shares,
				price: filled.average,
				notional: notionalOf(filled),
				fees: filled.fees
			}
			events.push(bought)
			after = applyEvent(after, law, eventOf(bought))
			continue
		}
		const names = Option.fromUndefinedOr(named.get(order.id))
		if (Option.isNone(names)) {
			return Result.fail(
				FillUnrecordable.make({ order: order.id, symbol: order.symbol, why: "unnamed" })
			)
		}
		const lots = reliefOf(names.value, filled.shares)
		if (Option.isNone(lots)) {
			return Result.fail(
				FillUnrecordable.make({ order: order.id, symbol: order.symbol, why: "uncovered" })
			)
		}
		const sold: RecordedFill = {
			kind: "Sold",
			order: order.id,
			day,
			cik,
			price: filled.average,
			notional: notionalOf(filled),
			fees: filled.fees,
			lots: lots.value
		}
		events.push(sold)
		after = sellLots(after, law, saleOf(eventOf(sold))).book
	}
	return Result.succeed(events)
}

/**
 * The gain each sale of a log realized, by the broker's id of its order, as core's fold reads it: every event applied
 * in the order recorded, each as `viewOf` reads it (the fold's view under the identities), and a sale's gain the one its lots give up
 * for its proceeds, before any wash.
 */
export const realizedBySale = (
	law: TaxLaw,
	recorded: ReadonlyArray<Recorded>,
	viewOf: (recorded: Recorded) => LedgerEvent
): ReadonlyMap<string, BigDecimal.BigDecimal> => {
	const realized = new Map<string, BigDecimal.BigDecimal>()
	let book = EMPTY_BOOK
	for (const event of recorded) {
		if (event.kind === "Sold") {
			const relieved = sellLots(book, law, saleOf(viewOf(event)))
			realized.set(event.order, relieved.realized)
			book = relieved.book
			continue
		}
		book = applyEvent(book, law, viewOf(event))
	}
	return realized
}

/**
 * Sales of this account in the wash window whose ledger gain on any relieved lot was at most `basisBound`: because
 * Robinhood books fractional-buy `tax_cost_basis` to the cent (up to `BASIS_BOUND` above exact execution notional), a
 * razor-thin ledger gain on a lot can book as a loss on the broker's 1099-B and wash against a buy within 30 days.
 */
export const nearLossSales = (
	law: TaxLaw,
	recorded: ReadonlyArray<Recorded>,
	viewOf: (recorded: Recorded) => LedgerEvent,
	today: Day,
	basisBound: BigDecimal.BigDecimal
): ReadonlyArray<readonly [Issuer, Day]> => {
	const flagged: Array<readonly [Issuer, Day]> = []
	let book = EMPTY_BOOK
	for (const event of recorded) {
		const viewed = viewOf(event)
		if (viewed.kind !== "sold") {
			book = applyEvent(book, law, viewed)
			continue
		}
		if (viewed.day > today || today - viewed.day > WASH_WINDOW) {
			book = sellLots(book, law, viewed).book
			continue
		}
		let shares = sharesOf(viewed)
		let proceeds = viewed.proceeds
		let nearLoss = false
		for (const relief of viewed.lots) {
			const rest = BigDecimal.subtract(shares, relief.shares)
			const kept = BigDecimal.isZero(rest)
				? ZERO
				: BigDecimal.round(
						proceeds.pipe(BigDecimal.multiply(rest), BigDecimal.divideUnsafe(shares)),
						{ scale: DOLLAR_SCALE, mode: "half-even" }
					)
			const part = sellLots(book, law, {
				kind: "sold",
				day: viewed.day,
				issuer: viewed.issuer,
				lots: [relief],
				proceeds: BigDecimal.subtract(proceeds, kept)
			})
			if (BigDecimal.isLessThanOrEqualTo(part.realized, basisBound)) {
				nearLoss = true
			}
			book = part.book
			shares = rest
			proceeds = kept
		}
		if (nearLoss) {
			flagged.push([viewed.issuer, viewed.day])
		}
	}
	return flagged
}
