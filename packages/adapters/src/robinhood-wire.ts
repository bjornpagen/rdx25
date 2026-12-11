import { AjvJsonSchemaValidator } from "@modelcontextprotocol/sdk/validation/ajv"
import { type Day, isoOf, ZERO } from "@rdx25/core/model"
import { decimalText, type Json } from "@rdx25/json"
import { Array as Arr, BigDecimal, DateTime, Option, Record as Rec } from "effect"
import {
	type AccountType,
	type ApprovalState,
	type Book,
	type OptionOrderState,
	type OptionType,
	type OrderSide,
	type OrderState,
	type PositionEffect,
	PUBLISHED_TOOLS,
	type RobinhoodTool
} from "#robinhood.ts"

/**
 * Robinhood's answers written as its server writes them: every field its published output schema requires, decimals as
 * the strings the live server sends (shares and prices to six places, buying power to four, account values and dollar
 * amounts to two), instants as ISO text, the payload under `data` beside the server's `guide`. Every amount comes in
 * exact and is written once, at the broker's scale: a value finer than it is rounded there, half to even, as the broker
 * rounds what it computes (a lot's cost per share, an order's average price). The simulated broker and the adapter's
 * generators write through these, and `conformance` holds every request and answer to the published schemas, so a
 * stand-in never drifts from the wire.
 */

const validator = new AjvJsonSchemaValidator()

const VALIDATORS = Rec.map(PUBLISHED_TOOLS, (tool) => ({
	input: validator.getValidator(tool.inputSchema),
	output: validator.getValidator(tool.outputSchema)
}))

/** Where a value goes against a tool: its arguments in, or its answer out. */
export type Direction = "input" | "output"

/** Why a value breaks the tool's published schema in a direction, or none when it conforms. */
export const conformance = (
	tool: RobinhoodTool,
	direction: Direction,
	value: unknown
): Option.Option<string> => {
	const checked = VALIDATORS[tool][direction](value)
	return checked.valid ? Option.none() : Option.some(checked.errorMessage)
}

/** An amount as the broker writes it to `places`: rounded there, half to even, then written with exactly those places. */
const placesText =
	(places: number) =>
	(value: BigDecimal.BigDecimal): string =>
		decimalText(places)(BigDecimal.round(value, { scale: places, mode: "half-even" }))

/** Shares and prices as the live server writes them: six places. */
const sixPlaces = placesText(6)

/** Buying power as the live server writes it: four places. */
const fourPlaces = placesText(4)

/** Dollar amounts and an account's cash as the live server writes them: two places. */
const twoPlaces = placesText(2)

/**
 * An account's total as the live server writes it: its holdings' fractional shares times their prices and its cash, summed
 * at every place the products leave.
 */
const everyPlace = (value: BigDecimal.BigDecimal): string => decimalText(value.scale)(value)

/** An instant as the live server writes it: ISO text in UTC. */
const instantText = (instant: DateTime.Utc): string => DateTime.formatIso(instant)

/** A tool's answer: its payload, and the server's guide beside it. */
export const answerOf = (data: Json): Json => ({
	data,
	guide: "Simulated: the payload is written to Robinhood's published output schema."
})

/** An account of the login. */
export const accountWire = (
	account: Readonly<{
		number: string
		agentic: boolean
		type: AccountType
		brokerageAccountType: string
		permanentlyDeactivated: boolean
	}>
): Json => ({
	account_number: account.number,
	rhs_account_number: account.number,
	type: account.type,
	unsettled_funds: "0.0000",
	brokerage_account_type: account.brokerageAccountType,
	is_default: false,
	agentic_allowed: account.agentic,
	option_level: "option_level_2",
	management_type: "self_directed",
	state: account.permanentlyDeactivated ? "deactivated" : "active",
	deactivated: account.permanentlyDeactivated,
	permanently_deactivated: account.permanentlyDeactivated
})

/** An account's value: its holdings at the last trade, its cash, and its unleveraged buying power. */
export const portfolioWire = (
	portfolio: Readonly<{
		equity: BigDecimal.BigDecimal
		cash: BigDecimal.BigDecimal
		buyingPower: BigDecimal.BigDecimal
	}>
): Json => ({
	total_value: portfolio.equity.pipe(BigDecimal.sum(portfolio.cash), everyPlace),
	equity_value: twoPlaces(portfolio.equity),
	options_value: "0",
	futures_value: "0",
	event_contracts_value: "0",
	crypto_value: "0",
	cash: twoPlaces(portfolio.cash),
	pending_deposits: "0",
	mutual_funds_value: "0",
	fixed_income_value: "0",
	currency: "USD",
	buying_power: {
		buying_power: fourPlaces(portfolio.buyingPower),
		unleveraged_buying_power: fourPlaces(portfolio.buyingPower),
		display_currency: "USD"
	}
})

/** A long holding: its symbol, shares and the shares filled today, and the shares an open sell holds. */
export const positionWire = (
	position: Readonly<{
		symbol: string
		shares: BigDecimal.BigDecimal
		today: BigDecimal.BigDecimal
		held: BigDecimal.BigDecimal
	}>
): Json => ({
	symbol: position.symbol,
	quantity: sixPlaces(position.shares),
	intraday_quantity: sixPlaces(position.today),
	shares_available_for_sells: position.shares.pipe(BigDecimal.subtract(position.held), sixPlaces),
	shares_held_for_sells: sixPlaces(position.held),
	shares_held_for_stock_grants: sixPlaces(ZERO),
	shares_held_for_options_events: sixPlaces(ZERO),
	shares_held_for_asset_transfer: sixPlaces(ZERO),
	shares_pending_from_options_events: sixPlaces(ZERO),
	type: BigDecimal.isPositive(position.shares) ? "long" : "empty"
})

/**
 * A tax lot: its id, shares and shares not earmarked by an open sell; synced, with its whole cost, its cost per share
 * (that over its shares, which the published schema omits for a lot of no shares) and opening day, or still syncing
 * (bought today), with neither and not selectable.
 */
export const lotWire = (
	lot: Readonly<{
		id: string
		order: string
		shares: BigDecimal.BigDecimal
		available: BigDecimal.BigDecimal
		basis:
			| Readonly<{ kind: "synced"; cost: BigDecimal.BigDecimal; opened: Day }>
			| Readonly<{ kind: "syncing" }>
	}>
): Json => {
	const common = {
		open_lot_id: lot.id,
		open_tran_type: "buy",
		order_id: lot.order,
		quantity: sixPlaces(lot.shares),
		quantity_available: sixPlaces(lot.available)
	}
	switch (lot.basis.kind) {
		case "synced":
			return {
				...common,
				is_selectable: true,
				...lot.basis.cost.pipe(
					BigDecimal.divide(lot.shares),
					Option.match({
						onNone: () => ({}),
						onSome: (perShare) => ({ cost_per_share: sixPlaces(perShare) })
					})
				),
				tax_cost_basis: sixPlaces(lot.basis.cost),
				open_date: isoOf(lot.basis.opened),
				term: "st"
			}
		case "syncing":
			return { ...common, is_selectable: false, open_date: "", term: "" }
	}
}

/** A book's two sides as the broker writes them: each price and when it was taken, zero for a side that is not there. */
const sidesOf = (
	book: Book,
	lastAt: DateTime.Utc
): Readonly<{
	bid: BigDecimal.BigDecimal
	ask: BigDecimal.BigDecimal
	bidAt: DateTime.Utc
	askAt: DateTime.Utc
}> => {
	switch (book.kind) {
		case "quoted":
		case "crossed":
			return { bid: book.bid, ask: book.ask, bidAt: book.at, askAt: book.at }
		case "one-sided":
			return book.side === "bid"
				? { bid: book.price, ask: ZERO, bidAt: book.at, askAt: book.at }
				: { bid: ZERO, ask: book.price, bidAt: book.at, askAt: book.at }
		case "closed":
			return { bid: ZERO, ask: ZERO, bidAt: lastAt, askAt: lastAt }
	}
}

/**
 * One symbol's entry in a quotes answer: the live quote (the last regular-session trade and when, the book, the previous
 * close) and, beside it, the official settled close of the most recent completed session, which is that previous close.
 * A symbol that never had a settled close has no previous close: its `previous_close_date` is null and the close is
 * absent, as the published schema states; its raw and adjusted previous close, which the schema types as strings with
 * no form for none, are written as a zero print.
 */
export const quoteWire = (
	quote: Readonly<{
		symbol: string
		last: BigDecimal.BigDecimal
		lastAt: DateTime.Utc
		book: Book
		previous: Option.Option<Readonly<{ close: BigDecimal.BigDecimal; day: Day }>>
	}>
): Json => {
	const sides = sidesOf(quote.book, quote.lastAt)
	const previousClose = quote.previous.pipe(
		Option.match({ onNone: () => ZERO, onSome: (previous) => previous.close }),
		sixPlaces
	)
	return {
		symbol: quote.symbol,
		quote: {
			symbol: quote.symbol,
			last_trade_price: sixPlaces(quote.last),
			venue_last_trade_time: instantText(quote.lastAt),
			last_non_reg_trade_price: null,
			venue_last_non_reg_trade_time: null,
			adjusted_previous_close: previousClose,
			previous_close: previousClose,
			previous_close_date: quote.previous.pipe(
				Option.map((previous) => isoOf(previous.day)),
				Option.getOrNull
			),
			bid_price: sixPlaces(sides.bid),
			venue_bid_time: instantText(sides.bidAt),
			ask_price: sixPlaces(sides.ask),
			venue_ask_time: instantText(sides.askAt),
			has_traded: true,
			state: "active"
		},
		...Option.match(quote.previous, {
			onNone: () => ({}),
			onSome: (previous) => ({
				close: {
					symbol: quote.symbol,
					date: isoOf(previous.day),
					price: twoPlaces(previous.close),
					interpolated: false,
					source: "sip-list-exchange-close"
				}
			})
		})
	}
}

/**
 * One symbol's daily bars from midnight UTC of each day: open, high, low and close at the day's price, and today's bar,
 * before the day's close is in, synthesized from yesterday's close with no volume.
 */
export const barsWire = (
	symbol: string,
	bars: ReadonlyArray<Readonly<{ day: Day; close: BigDecimal.BigDecimal; interpolated: boolean }>>
): Json => ({
	symbol,
	interval: "day",
	bounds: "regular",
	bars: Arr.map(bars, (bar) => ({
		begins_at: `${isoOf(bar.day)}T00:00:00Z`,
		open_price: sixPlaces(bar.close),
		close_price: sixPlaces(bar.close),
		high_price: sixPlaces(bar.close),
		low_price: sixPlaces(bar.close),
		volume: bar.interpolated ? 0 : 1_000_000,
		session: "reg",
		...(bar.interpolated ? { interpolated: true } : {})
	}))
})

/** How an order came to be: an agent's, the owner's in the app, or a dividend reinvestment. */
export type Placed = "agent" | "owner" | "drip"

/** What a market order asks for: a dollar amount, or a number of shares. */
export type Amount =
	| Readonly<{ kind: "dollars"; dollars: BigDecimal.BigDecimal }>
	| Readonly<{ kind: "shares"; shares: BigDecimal.BigDecimal }>

/** One execution of an order: the shares it filled, at what price, and when. */
export type Fill = Readonly<{
	id: string
	shares: BigDecimal.BigDecimal
	price: BigDecimal.BigDecimal
	at: DateTime.Utc
}>

/**
 * A market order in the regular session, good for the day, and its executions: what it asked, where it stands, what it
 * filled, its fees, and who initiated it. Its filled shares are the executions' sum and its average price their
 * shares' weighted average, written at six places; a dollar amount's shares are what it filled, and none before its
 * first fill. The first execution carries the order's fees.
 */
export const orderWire = (
	order: Readonly<{
		id: string
		ref: Option.Option<string>
		symbol: string
		side: OrderSide
		amount: Amount
		state: OrderState
		fills: ReadonlyArray<Fill>
		fees: BigDecimal.BigDecimal
		placed: Placed
		created: DateTime.Utc
	}>
): Json => {
	const filled = BigDecimal.sumAll(Arr.map(order.fills, (fill) => fill.shares))
	const spent = BigDecimal.sumAll(
		Arr.map(order.fills, (fill) => BigDecimal.multiply(fill.shares, fill.price))
	)
	const average = BigDecimal.divide(spent, filled)
	return {
		id: order.id,
		...Option.match(order.ref, { onNone: () => ({}), onSome: (ref) => ({ ref_id: ref }) }),
		instrument_id: `instrument-${order.symbol}`,
		symbol: order.symbol,
		side: order.side,
		type: "market",
		state: order.state,
		quantity:
			order.amount.kind === "shares"
				? sixPlaces(order.amount.shares)
				: average.pipe(
						Option.map(() => sixPlaces(filled)),
						Option.getOrNull
					),
		cumulative_quantity: sixPlaces(filled),
		price: null,
		stop_price: null,
		average_price: average.pipe(Option.map(sixPlaces), Option.getOrNull),
		fees: sixPlaces(order.fees),
		dollar_based_amount:
			order.amount.kind === "dollars"
				? { amount: twoPlaces(order.amount.dollars), currency_code: "USD" }
				: null,
		time_in_force: "gfd",
		market_hours: "regular_hours",
		trigger: "immediate",
		placed_agent: order.placed === "agent" ? "agentic" : order.placed === "drip" ? "drip" : "user",
		agent_initiated: order.placed === "agent",
		created_at: instantText(order.created),
		last_transaction_at: Arr.last(order.fills).pipe(
			Option.map((fill) => instantText(fill.at)),
			Option.getOrNull
		),
		executions: Arr.map(order.fills, (fill, at) => ({
			id: fill.id,
			price: sixPlaces(fill.price),
			quantity: sixPlaces(fill.shares),
			timestamp: instantText(fill.at),
			fees: sixPlaces(at === 0 ? order.fees : ZERO)
		}))
	}
}

/** A trade approval of a market order: its id, the account, its state and the order it proposes. */
export const approvalWire = (
	approval: Readonly<{
		id: string
		account: string
		state: ApprovalState
		symbol: string
		side: OrderSide
		amount: Amount
		created: DateTime.Utc
	}>
): Json => ({
	approval_id: approval.id,
	account_number: approval.account,
	state: approval.state,
	title: `${approval.symbol} market ${approval.side}`,
	proposed_order: {
		equity: {
			symbol: approval.symbol,
			side: approval.side,
			...(approval.amount.kind === "dollars"
				? { dollar_amount: { amount: twoPlaces(approval.amount.dollars), currency_code: "USD" } }
				: { quantity: sixPlaces(approval.amount.shares) }),
			order_type: { market: {} },
			time_in_force: "gfd",
			market_hours: "regular_hours"
		}
	},
	created_at: instantText(approval.created),
	updated_at: instantText(approval.created)
})

/** An option order on an equity underlying as get_option_orders writes it. */
export const optionOrderWire = (
	order: Readonly<{
		id: string
		symbol: string
		state: OptionOrderState
		quantity: BigDecimal.BigDecimal
		processed: BigDecimal.BigDecimal
		placed: Placed
		created: DateTime.Utc
		legs: ReadonlyArray<
			Readonly<{
				side: OrderSide
				effect: PositionEffect
				optionType: OptionType
				expiration: Day
				strike: BigDecimal.BigDecimal
			}>
		>
	}>
): Json => {
	const pending = BigDecimal.max(ZERO, BigDecimal.subtract(order.quantity, order.processed))
	const isOpen =
		order.state === "queued" ||
		order.state === "unconfirmed" ||
		order.state === "confirmed" ||
		order.state === "partially_filled" ||
		order.state === "pending_cancelled"
	const isCancelled = order.state === "cancelled"
	return {
		id: order.id,
		chain_id: `chain-${order.symbol}`,
		chain_symbol: order.symbol,
		state: order.state,
		type: "limit",
		trigger: "immediate",
		direction: "debit",
		quantity: sixPlaces(order.quantity),
		processed_quantity: sixPlaces(order.processed),
		pending_quantity: sixPlaces(isOpen ? pending : ZERO),
		canceled_quantity: sixPlaces(isCancelled ? pending : ZERO),
		price: twoPlaces(BigDecimal.make(100n, 2)),
		stop_price: null,
		premium: order.quantity.pipe(BigDecimal.multiply(BigDecimal.fromBigInt(100n)), twoPlaces),
		processed_premium: order.processed.pipe(
			BigDecimal.multiply(BigDecimal.fromBigInt(100n)),
			twoPlaces
		),
		trade_value_multiplier: "100.0000",
		time_in_force: "gfd",
		market_hours: "regular_hours",
		opening_strategy: null,
		closing_strategy: null,
		placed_agent: order.placed === "agent" ? "agentic" : order.placed === "drip" ? "drip" : "user",
		agent_initiated: order.placed === "agent",
		created_at: instantText(order.created),
		updated_at: instantText(order.created),
		last_transaction_at: BigDecimal.isPositive(order.processed) ? instantText(order.created) : null,
		is_replaceable: false,
		legs: Arr.map(order.legs, (leg, index) => ({
			id: `leg-${order.id}-${String(index)}`,
			side: leg.side,
			position_effect: leg.effect,
			ratio_quantity: 1,
			expiration_date: isoOf(leg.expiration),
			strike_price: fourPlaces(leg.strike),
			option_type: leg.optionType
		}))
	}
}
