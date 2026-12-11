import { Array as Arr, BigDecimal, Number as Num, Option, Order } from "effect"

/** Which way an order trades. */
export const SIDES = ["buy", "sell"] as const

export type Side = (typeof SIDES)[number]

/**
 * The §8 gates a decided day can be held by: an account the reconcile cannot match (a symbol it does not know, shares or
 * lots apart from the ledger, an account it could not read, the Agentic account not on limited margin, a purchase not
 * the bot's), a decision it cannot trust (too many membership changes in a week, invalid weights, a cash deficit, a
 * solver status), orders too large (the total sold or one sale past its share of the account), and quotes it cannot
 * trade on (none, or stale).
 */
export const GATES = [
	"unknown-symbol",
	"shares-apart",
	"lots-apart",
	"account-unread",
	"account-not-limited-margin",
	"foreign-buy",
	"membership-churn",
	"weights-invalid",
	"cash-deficit",
	"solver-status",
	"total-sold",
	"single-sale",
	"unquoted",
	"quote-stale"
] as const

export type Gate = (typeof GATES)[number]

/** Basis points in one: a log ratio times this is in bps. */
const BPS = 10_000

/**
 * An order's slippage in log basis points, positive for a cost (§8.2): 10⁴·ln(fill / mid) for a purchase and its
 * negation for a sale, against the 15:30 mid the order was decided at. An estimate, so made in floating point from the
 * exact prices.
 */
export const slippage = (
	side: Side,
	mid: BigDecimal.BigDecimal,
	fill: BigDecimal.BigDecimal
): number => {
	const drift = BPS * Math.log(BigDecimal.toNumberUnsafe(fill) / BigDecimal.toNumberUnsafe(mid))
	return side === "buy" ? drift : -drift
}

/** One filled order as the audit reads it, exactly as it traded: its side, the 15:30 mid, the fill price and its dollars. */
export type Filled = Readonly<{
	side: Side
	mid: BigDecimal.BigDecimal
	fill: BigDecimal.BigDecimal
	dollars: BigDecimal.BigDecimal
}>

/** The execution quality over a window of fills: the dollar-weighted slippage and the worst order's, in log bps. */
export type Quality = Readonly<{ weighted: number; worst: number }>

/** The dollar-weighted average and the worst slippage over some fills, or none when there were none. */
export const quality = (fills: ReadonlyArray<Filled>): Option.Option<Quality> =>
	Arr.match(fills, {
		onEmpty: () => Option.none(),
		onNonEmpty: (some) => {
			const slipped = Arr.map(some, (filled) => slippage(filled.side, filled.mid, filled.fill))
			const weights = Arr.map(some, (filled) => BigDecimal.toNumberUnsafe(filled.dollars))
			const dollars = Num.sumAll(weights)
			const weighted = Arr.reduce(
				Arr.zip(weights, slipped),
				0,
				(sum, [weight, bps]) => sum + weight * bps
			)
			return Option.some({ weighted: weighted / dollars, worst: Arr.max(slipped, Order.Number) })
		}
	})

/**
 * The smallest order the broker takes, either side: a decided order worth less at the decision's price is not made.
 *
 * @limitKind published
 * @owner Robinhood's fractional share trading
 * @unit dollars
 * @scope one order, a purchase in dollars or a sale in shares at the decision's price
 * @constraint hard quota
 * @source https://robinhood.com/us/en/support/articles/fractional-shares/
 * @quote You can buy or sell a fractional share as long as the value of the fractional share is at least $1.
 * @verified 2026-12-03
 */
export const MINIMUM_ORDER = BigDecimal.fromBigInt(1n)

/**
 * The most lots one sale may name: a sale of more goes out in parts, each an order of its own that meets MINIMUM_ORDER.
 *
 * @limitKind published
 * @owner Robinhood's Trading MCP server
 * @unit tax lots
 * @scope the tax_lots of one place_equity_order or review_equity_order call
 * @constraint hard quota
 * @source place_equity_order's published input schema (robinhood-tools.json, as the live server lists it), tax_lots
 * @quote Sell only; at most 30 lots; US accounts only.
 * @verified 2026-12-03
 */
export const LOTS_PER_SALE = 30
