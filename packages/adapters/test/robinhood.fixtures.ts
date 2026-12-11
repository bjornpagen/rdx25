import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { Cik, type Day, dayOf, type Issuer, isoOf, issuerOfCik, ZERO } from "@rdx25/core/model"
import { decimalText, type Json, jsonTextOf } from "@rdx25/json"
import { Array as Arr, BigDecimal, DateTime, Effect, Option, String as Str } from "effect"
import type { McpPort } from "#oauth.ts"
import {
	type Amount,
	answerOf,
	approvalWire,
	type Fill,
	optionOrderWire,
	orderWire,
	type Placed,
	positionWire
} from "#robinhood-wire.ts"
import {
	type BotTag,
	type MarketOrder,
	OPTION_ORDER_STATES,
	OPTION_TYPES,
	ORDER_SIDES,
	type OptionOrderState,
	type OptionType,
	type OrderSide,
	POSITION_EFFECTS,
	type PositionEffect,
	type Submitted
} from "#robinhood.ts"
import ACCOUNTS from "#test/robinhood-answers/get_accounts.json" with { type: "json" }
import HISTORICALS from "#test/robinhood-answers/get_equity_historicals.json" with { type: "json" }
import ORDERS from "#test/robinhood-answers/get_equity_orders.json" with { type: "json" }
import POSITIONS from "#test/robinhood-answers/get_equity_positions.json" with { type: "json" }
import QUOTES from "#test/robinhood-answers/get_equity_quotes.json" with { type: "json" }
import LOTS from "#test/robinhood-answers/get_equity_tax_lots.json" with { type: "json" }
import PORTFOLIO from "#test/robinhood-answers/get_portfolio.json" with { type: "json" }
import APPROVALS from "#test/robinhood-answers/get_trade_approvals.json" with { type: "json" }
import REVIEW from "#test/robinhood-answers/review_equity_order.json" with { type: "json" }

/**
 * Answers recorded from Robinhood's live server, account numbers, ids and amounts replaced: what the adapter must read
 * as the server really writes it.
 */
export const RECORDED = {
	get_accounts: ACCOUNTS,
	get_portfolio: PORTFOLIO,
	get_equity_positions: POSITIONS,
	get_equity_tax_lots: LOTS,
	get_equity_quotes: QUOTES,
	get_equity_historicals: HISTORICALS,
	get_equity_orders: ORDERS,
	get_trade_approvals: APPROVALS,
	review_equity_order: REVIEW
} as const satisfies Readonly<Record<string, Json>>

/** The checks review_equity_order was recorded raising: an order the buying power does not cover. */
const RECORDED_CHECKS: Json = REVIEW.data.order_checks

/** The alert the recorded checks raise, as the live server names it. */
export const RECORDED_ALERT = REVIEW.data.order_checks.alertType

/** How a tool's answer comes over MCP: as structured content, as JSON text, or as a tool error. */
const ANSWER_FORMS = ["structured", "text", "error"] as const

/** One delivery of the recorded quotes in one of the forms. */
export const formGen: Gen<(typeof ANSWER_FORMS)[number]> = element(ANSWER_FORMS)

/** A tool result as the MCP SDK hands it over, carrying `payload` in `form`. */
export const resultOf = (
	form: (typeof ANSWER_FORMS)[number],
	payload: Json
): Effect.Effect<Json> => {
	switch (form) {
		case "structured":
			return Effect.map(jsonTextOf(payload), (text) => ({
				content: [{ type: "text", text }],
				structuredContent: payload
			}))
		case "text":
			return Effect.map(jsonTextOf(payload), (text) => ({ content: [{ type: "text", text }] }))
		case "error":
			return Effect.succeed({
				content: [{ type: "text", text: "quotes are unavailable" }],
				isError: true
			})
	}
}

/** One call a scripted port received. */
export type Call = Readonly<{ tool: string; args: Readonly<Record<string, Json>> }>

/**
 * A port that answers the nth call with `answers`' nth answer, as a decoded MCP answer, and records every call in order;
 * a call past the script answers null, which no answer schema reads.
 */
export const scriptedPort = (answers: ReadonlyArray<Json>, calls: Array<Call>): McpPort => ({
	call: (tool, args) =>
		Effect.sync(() => {
			const answer = Option.getOrNull(Arr.get(answers, calls.length))
			calls.push({ tool, args })
			return answer
		})
})

/** A CIK in full, ten digits with their leading zeros, from one significant digit to ten. */
const cikGen: Gen<Cik> = (source) => {
	const digits = source.draw(int(1, 10))
	return Cik.make(
		Str.padStart(10, "0")(String(source.draw(int(10 ** (digits - 1), 10 ** digits - 1))))
	)
}

const two = (value: number): string => Str.padStart(2, "0")(String(value))

/** An amount in whole units of a scale: `units` of 10^-scale. */
const unitsOf = (units: number, scale: number): BigDecimal.BigDecimal =>
	BigDecimal.make(BigInt(units), scale)

/** The instant every drawn order was created at, and its first execution's. */
const CREATED = DateTime.makeUnsafe("2026-12-01T20:30:00Z")
const EXECUTED = DateTime.makeUnsafe("2026-12-01T20:30:01Z")

/** How the broker answers a place: the order it sent, an approval waiting on the owner, or one the owner declined. */
const PLACE_ANSWERS = ["order", "pending", "declined"] as const

/**
 * An order as the tick sends it, a market order: a purchase of whole cents, or a sale of one to four lots by the
 * millionth, the sale one part of the day's sale of its issuer; on a day of the decade, its CIK from one digit to ten;
 * the review's answer, clean or raising the recorded checks; and how the place answers.
 */
export const submitGen: Gen<
	Readonly<{
		order: Omit<MarketOrder, "tag">
		iso: string
		day: Day
		cik: Cik
		issuer: Issuer
		part: number
		checked: boolean
		placed: (typeof PLACE_ANSWERS)[number]
	}>
> = (source) => {
	const cik = source.draw(cikGen)
	const iso = `20${String(source.draw(int(26, 35)))}-${two(source.draw(int(1, 12)))}-${two(source.draw(int(1, 28)))}`
	const side = source.draw(element(ORDER_SIDES))
	const lots = Array.from({ length: source.draw(int(1, 4)) }, (_, at) => ({
		lot: `lot-${String(at)}`,
		shares: unitsOf(source.draw(int(1, 60_000_000)), 6)
	}))
	const [first, ...rest] = lots
	return {
		order: {
			account: "500000000",
			symbol: source.draw(element(["AAPL", "NVDA", "SPCX", "BRK.B"])),
			trade:
				side === "buy" || first === undefined
					? { side: "buy", dollars: unitsOf(source.draw(int(100, 5_000_000)), 2) }
					: { side: "sell", lots: [first, ...rest] }
		},
		iso,
		day: Option.getOrThrow(dayOf(iso)),
		cik,
		issuer: issuerOfCik(cik),
		part: source.draw(int(1, 3)),
		checked: source.draw(int(0, 2)) === 0,
		placed: source.draw(element(PLACE_ANSWERS))
	}
}

/** The tag an order makes: the form §5 states, spelled out apart from tagOf. */
export const expectedTag = (
	drawn: Readonly<{ iso: string; cik: string; side: OrderSide; part: number }>
): string =>
	`rdx25-${drawn.iso}-${drawn.cik}-${drawn.side === "buy" ? "buy" : `sell-${String(drawn.part)}`}`

/** The bot's name for the order drawn: its purchase, or the drawn part of its sale. */
export const botTagOf = (
	drawn: Readonly<{ order: Omit<MarketOrder, "tag">; day: Day; issuer: Issuer; part: number }>
): BotTag =>
	drawn.order.trade.side === "buy"
		? { day: drawn.day, issuer: drawn.issuer, side: "buy" }
		: { day: drawn.day, issuer: drawn.issuer, side: "sell", part: drawn.part }

/** What an order asks for, as the wire builders take it: its dollars, or its lots' shares together, exactly. */
export const amountOf = (order: Omit<MarketOrder, "tag">): Amount =>
	order.trade.side === "buy"
		? { kind: "dollars", dollars: order.trade.dollars }
		: {
				kind: "shares",
				shares: BigDecimal.sumAll(Arr.map(order.trade.lots, (sold) => sold.shares))
			}

/** The review's answer as the live server writes it: the order echoed, its checks, and the quote it was checked at. */
export const reviewAnswerOf = (order: Omit<MarketOrder, "tag">, checked: boolean): Json => {
	const amount = amountOf(order)
	return answerOf({
		symbol: order.symbol,
		side: order.trade.side,
		type: "market",
		...(amount.kind === "dollars"
			? { dollar_amount: decimalText(2)(amount.dollars) }
			: { quantity: decimalText(6)(amount.shares) }),
		order_checks: checked ? RECORDED_CHECKS : {},
		quote_data: null
	})
}

/** The place's answer, and what the adapter must make of it. */
export const placeAnswerOf = (
	order: Omit<MarketOrder, "tag">,
	placed: (typeof PLACE_ANSWERS)[number]
): readonly [Json, Submitted] => {
	switch (placed) {
		case "order":
			return [
				answerOf({
					order: orderWire({
						id: "order-1",
						ref: Option.some("rdx25"),
						symbol: order.symbol,
						side: order.trade.side,
						amount: amountOf(order),
						state: "queued",
						fills: [],
						fees: ZERO,
						placed: "agent",
						created: CREATED
					})
				}),
				{ kind: "placed", id: "order-1" }
			]
		case "pending":
		case "declined":
			return [
				answerOf({
					approval: approvalWire({
						id: "approval-1",
						account: order.account,
						state: placed === "pending" ? "APPROVAL_STATE_PENDING" : "APPROVAL_STATE_DECLINED",
						symbol: order.symbol,
						side: order.trade.side,
						amount: amountOf(order),
						created: CREATED
					})
				}),
				placed === "pending"
					? { kind: "awaiting", approval: "approval-1" }
					: { kind: "refused", refusal: { kind: "declined" } }
			]
	}
}

/**
 * An order of the account's, as get_equity_orders lists it: the key it is stored under (an approval's id, or none),
 * who placed it, its executions (each to the millionth at a price in
 * cents, the prices of one order the same or not) and its fees.
 */
export const filledGen: Gen<
	Readonly<{
		ref: Option.Option<string>
		side: OrderSide
		placed: Placed
		fills: ReadonlyArray<Fill>
		fees: BigDecimal.BigDecimal
	}>
> = (source) => ({
	ref: source.draw(
		element([
			Option.some("rdx25-2026-12-01-0000320193-sell-1"),
			Option.some("approval-7"),
			Option.none<string>()
		])
	),
	side: source.draw(element(ORDER_SIDES)),
	placed: source.draw(element(["agent", "owner", "drip"] as const)),
	fills: Array.from({ length: source.draw(int(0, 3)) }, (_, at) => ({
		id: `execution-${String(at)}`,
		shares: unitsOf(source.draw(int(1, 40_000_000)), 6),
		price: unitsOf(source.draw(int(1, 9_999_999)), 2),
		at: EXECUTED
	})),
	fees: source.draw(boolean) ? unitsOf(source.draw(int(1, 2_000)), 3) : ZERO
})

/** The order `filledGen` drew, as the server writes it. */
export const filledWire = (drawn: typeof filledGen extends Gen<infer A> ? A : never): Json =>
	orderWire({
		id: "order-1",
		ref: drawn.ref,
		symbol: "AAPL",
		side: drawn.side,
		amount: {
			kind: "shares",
			shares: BigDecimal.sum(
				BigDecimal.sumAll(Arr.map(drawn.fills, (fill) => fill.shares)),
				BigDecimal.fromBigInt(1n)
			)
		},
		state: Arr.isReadonlyArrayNonEmpty(drawn.fills) ? "filled" : "cancelled",
		fills: drawn.fills,
		fees: drawn.fees,
		placed: drawn.placed,
		created: CREATED
	})

/** The listings that page: positions, equity orders, option orders and pending approvals. */
const PAGED = [
	"get_equity_positions",
	"get_equity_orders",
	"get_option_orders",
	"get_trade_approvals"
] as const

/** How a listing's last page says it is the last: by leaving `next` out, or by writing it empty. */
const LAST_PAGES = ["absent", "empty"] as const

/** A listing split over pages, each naming the next until the last, which says it is the last one way or the other. */
export const pagesGen: Gen<
	Readonly<{
		tool: (typeof PAGED)[number]
		pages: Arr.NonEmptyReadonlyArray<ReadonlyArray<string>>
		last: (typeof LAST_PAGES)[number]
	}>
> = (source) => {
	const tool = source.draw(element(PAGED))
	const page = (at: number): ReadonlyArray<string> =>
		Array.from({ length: source.draw(int(0, 3)) }, (_, item) => `${String(at)}-${String(item)}`)
	return {
		tool,
		pages: [page(0), ...Array.from({ length: source.draw(int(0, 3)) }, (_, at) => page(at + 1))],
		last: source.draw(element(LAST_PAGES))
	}
}

/**
 * One page of a listing as the server writes it: its items, each named by `name`, and the cursor of the next page, or,
 * on the last, `next` left out or written empty.
 */
export const pageOf = (
	tool: (typeof PAGED)[number],
	names: ReadonlyArray<string>,
	next: Option.Option<string>,
	last: (typeof LAST_PAGES)[number]
): Json => {
	const cursor = Option.match(next, {
		onNone: () => (last === "empty" ? { next: "" } : {}),
		onSome: (text) => ({ next: text })
	})
	switch (tool) {
		case "get_equity_positions":
			return answerOf({
				positions: Arr.map(names, (name) =>
					positionWire({ symbol: name, shares: BigDecimal.fromBigInt(1n), today: ZERO, held: ZERO })
				),
				...cursor
			})
		case "get_equity_orders":
			return answerOf({
				orders: Arr.map(names, (name) =>
					orderWire({
						id: name,
						ref: Option.none(),
						symbol: "AAPL",
						side: "buy",
						amount: { kind: "dollars", dollars: BigDecimal.fromBigInt(100n) },
						state: "queued",
						fills: [],
						fees: ZERO,
						placed: "agent",
						created: CREATED
					})
				),
				...cursor
			})
		case "get_option_orders":
			return answerOf({
				orders: Arr.map(names, (name) =>
					optionOrderWire({
						id: name,
						symbol: "AAPL",
						state: "filled",
						quantity: BigDecimal.fromBigInt(1n),
						processed: BigDecimal.fromBigInt(1n),
						placed: "owner",
						created: CREATED,
						legs: [
							{
								side: "buy",
								effect: "open",
								optionType: "call",
								expiration: Option.getOrThrow(dayOf("2026-12-18")),
								strike: BigDecimal.fromBigInt(200n)
							}
						]
					})
				),
				...cursor
			})
		case "get_trade_approvals":
			return answerOf({
				approvals: Arr.map(names, (name) =>
					approvalWire({
						id: name,
						account: "500000000",
						state: "APPROVAL_STATE_PENDING",
						symbol: "AAPL",
						side: "buy",
						amount: { kind: "dollars", dollars: BigDecimal.fromBigInt(100n) },
						created: CREATED
					})
				),
				...cursor
			})
	}
}

/** The prices a book of the broker's two sides holds: each side that is above zero, bid first. */
export const pricesOf = (
	bid: BigDecimal.BigDecimal,
	ask: BigDecimal.BigDecimal
): ReadonlyArray<BigDecimal.BigDecimal> => Arr.filter([bid, ask], BigDecimal.isPositive)

/**
 * An account as the live server values it: up to six holdings, each fractional shares to the millionth at a price to
 * the cent, and cash to the cent.
 */
export const portfolioGen: Gen<
	Readonly<{
		holdings: ReadonlyArray<
			Readonly<{ shares: BigDecimal.BigDecimal; price: BigDecimal.BigDecimal }>
		>
		cash: BigDecimal.BigDecimal
	}>
> = (source) => ({
	holdings: source.draw(
		array(
			(holding) => ({
				shares: unitsOf(holding.draw(int(1, 99_999_999)), 6),
				price: unitsOf(holding.draw(int(1, 9_999_999)), 2)
			}),
			{ min: 0, max: 6 }
		)
	),
	cash: unitsOf(source.draw(int(0, 99_999_999)), 2)
})

/**
 * One quote of the recorded answer with the close paired with it drawn: its day and price, interpolated from an
 * earlier session or not, or none at all.
 */
export const closeGen: Gen<
	Readonly<{
		close: Option.Option<
			Readonly<{ day: Day; price: BigDecimal.BigDecimal; interpolated: boolean }>
		>
	}>
> = (source) => ({
	close:
		source.draw(int(0, 3)) === 0
			? Option.none()
			: Option.some({
					day: Option.getOrThrow(dayOf(`2026-11-${two(source.draw(int(1, 28)))}`)),
					price: unitsOf(source.draw(int(1, 9_999_999)), 2),
					interpolated: source.draw(boolean)
				})
})

/** One drawn option order for wash-sale acquisition classification. */
export const optionAcquisitionGen: Gen<
	Readonly<{
		state: OptionOrderState
		filled: boolean
		side: OrderSide
		effect: PositionEffect
		optionType: OptionType
	}>
> = (source) => ({
	state: source.draw(element(OPTION_ORDER_STATES)),
	filled: source.draw(boolean),
	side: source.draw(element(ORDER_SIDES)),
	effect: source.draw(element(POSITION_EFFECTS)),
	optionType: source.draw(element(OPTION_TYPES))
})

/** The drawn option order as get_option_orders writes it. */
export const optionAcquisitionWire = (
	drawn: typeof optionAcquisitionGen extends Gen<infer A> ? A : never
): Json =>
	optionOrderWire({
		id: "opt-1",
		symbol: "AAPL",
		state: drawn.state,
		quantity: BigDecimal.fromBigInt(1n),
		processed: drawn.filled ? BigDecimal.fromBigInt(1n) : ZERO,
		placed: "owner",
		created: CREATED,
		legs: [
			{
				side: drawn.side,
				effect: drawn.effect,
				optionType: drawn.optionType,
				expiration: Option.getOrThrow(dayOf("2026-12-18")),
				strike: BigDecimal.fromBigInt(200n)
			}
		]
	})

/** The recorded quotes answer, its first quote alone, paired with the close drawn. */
export const closeAnswerOf = (drawn: typeof closeGen extends Gen<infer A> ? A : never): Json =>
	answerOf({
		results: Arr.map(Arr.take(QUOTES.data.results, 1), (first) => ({
			symbol: first.symbol,
			quote: first.quote,
			...Option.match(drawn.close, {
				onNone: () => ({}),
				onSome: (close) => ({
					close: {
						symbol: first.symbol,
						date: isoOf(close.day),
						price: decimalText(2)(close.price),
						interpolated: close.interpolated,
						source: "sip-list-exchange-close"
					}
				})
			})
		}))
	})
