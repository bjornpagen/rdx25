import {
	CENT_SCALE,
	Cik,
	DOLLAR_SCALE,
	type Day,
	dayOf,
	IsoDay,
	type Issuer,
	issuerOfCik,
	isoOf,
	SHARE_SCALE,
	ZERO
} from "@rdx25/core/model"
import { decimalText, type Json } from "@rdx25/json"
import { regex } from "arkregex"
import {
	Array as Arr,
	BigDecimal,
	Context,
	DateTime,
	Effect,
	Layer,
	Option,
	Record as Rec,
	Schema,
	SchemaGetter,
	String as Str
} from "effect"
import {
	accessToken,
	CONSENT_REDIRECT,
	connect,
	McpFailed,
	type McpPort,
	type McpServer
} from "#oauth.ts"
import PUBLISHED from "#robinhood-tools.json" with { type: "json" }
import { BarDay, Instant, marketDayOf } from "#time.ts"

/**
 * Robinhood's Trading MCP server (§2, §9). Its consent asks for the server's default scope.
 */
export const ROBINHOOD: McpServer = {
	name: "robinhood",
	url: new URL("https://agent.robinhood.com/mcp/trading"),
	resource: new URL("https://agent.robinhood.com/mcp/trading"),
	redirect: CONSENT_REDIRECT
}

/**
 * Robinhood's own published input and output JSON Schema of every tool the bot calls, as the live server lists them:
 * the one statement of the wire shape. The adapter's Schemas read these answers, and the simulated broker's every
 * request and answer is checked against them.
 */
export const PUBLISHED_TOOLS = PUBLISHED

/** One Robinhood tool the bot calls. */
export type RobinhoodTool = keyof typeof PUBLISHED

/** The tools the bot calls (§9). */
export const ROBINHOOD_TOOLS: ReadonlyArray<RobinhoodTool> = Rec.keys(PUBLISHED)

/** Which way an order trades. */
export const ORDER_SIDES = ["buy", "sell"] as const

/** One side of an order. */
export type OrderSide = (typeof ORDER_SIDES)[number]

/** What every tag of the bot's begins with. */
const BOT_PREFIX = "rdx25-"

/** The bot's tag: its day, CIK and side, and a sale's part, each read back by `botTagOfRef`. */
const BOT_TAG = regex("^rdx25-([0-9]{4}-[0-9]{2}-[0-9]{2})-([0-9]{10})-(?:buy|sell-([1-9][0-9]*))$")

/**
 * The bot's idempotency key for one logical order (§5): `rdx25-<date>-<cik>-buy` for a purchase and
 * `rdx25-<date>-<cik>-sell-<part>` for each part of a sale, the CIK ten digits with its leading zeros. It is sent as
 * `ref_id`, so a place sent again with it answers the order or the approval it already made and never places twice. The
 * broker stores every order under an approval's id, never under the tag, so an order is found by the id the place
 * answered with.
 */
export const OrderTag = Schema.String.check(Schema.isPattern(BOT_TAG)).pipe(
	Schema.brand("OrderTag")
)

export type OrderTag = typeof OrderTag.Type

/** One of the bot's orders as it names it: the trading day, the issuer, and a purchase or a sale's part, from 1. */
export type BotTag = Readonly<{ day: Day; issuer: Issuer }> &
	(Readonly<{ side: "buy" }> | Readonly<{ side: "sell"; part: number }>)

/** The tag of the bot's order of an issuer on a trading day: its purchase, or one part of its sale. */
export const tagOf = (tag: BotTag): OrderTag =>
	OrderTag.make(
		`${BOT_PREFIX}${isoOf(tag.day)}-${tag.issuer}-${tag.side === "buy" ? "buy" : `sell-${String(tag.part)}`}`
	)

/**
 * What a tag of the bot's names, the inverse of `tagOf`: its trading day, its issuer and its side, a sale with its
 * part; none for a string that is no tag of the bot's, or whose date names no day.
 */
export const botTagOfRef = (ref: string): Option.Option<BotTag> =>
	Option.flatMap(Option.fromNullOr(BOT_TAG.exec(ref)), (match) =>
		Option.map(
			Option.all({ day: dayOf(match[1]), cik: Schema.decodeOption(Cik)(match[2]) }),
			({ day, cik }): BotTag =>
				match[3] === undefined
					? { day, issuer: issuerOfCik(cik), side: "buy" }
					: { day, issuer: issuerOfCik(cik), side: "sell", part: Number(match[3]) }
		)
	)

/**
 * A decimal the broker writes as a string, read exactly: digits with an optional sign and point, never an exponent, a
 * separator, a word or an empty string.
 */
const Decimal = Schema.String.check(Schema.isPattern(regex("^-?[0-9]+(\\.[0-9]+)?$"))).pipe(
	Schema.decodeTo(Schema.BigDecimalFromString)
)

/** A share count or price the broker writes as a string: above zero. */
const Positive = Decimal.check(Schema.isGreaterThanBigDecimal(ZERO))

/** An amount the broker writes as a string that is never below zero: a cost, a fee, an available quantity, a bid. */
const NonNegative = Decimal.check(Schema.isGreaterThanOrEqualToBigDecimal(ZERO))

/** A quantity the broker writes as a string that is exactly zero: what an order filled before its first fill. */
const Nothing = Decimal.check(
	Schema.makeFilter((value: BigDecimal.BigDecimal) => BigDecimal.isZero(value) || "zero")
)

/** A list the broker writes as null when it has nothing to list, read as the empty list here and nowhere else. */
const listOf = <S extends Schema.Top & { readonly DecodingServices: never }>(item: S) =>
	item.pipe(
		Schema.Array,
		Schema.NullOr,
		Schema.decodeTo(item.pipe(Schema.toType, Schema.Array), {
			decode: SchemaGetter.transform((items: ReadonlyArray<S["Type"]> | null) => items ?? []),
			encode: SchemaGetter.transform((items: ReadonlyArray<S["Type"]>) => items)
		})
	)

/**
 * The cursor of a listing's next page, or none on the last: the broker leaves it out, or writes it empty, which its
 * published schema states is the last page.
 */
const Next = Schema.optionalKey(Schema.String).pipe(
	Schema.decodeTo(Schema.Option(Schema.NonEmptyString), {
		decode: SchemaGetter.transformOptional((next: Option.Option<string>) =>
			next.pipe(Option.filter(Str.isNonEmpty), Option.some)
		),
		encode: SchemaGetter.transformOptional((next: Option.Option<Option.Option<string>>) =>
			Option.flatten(next)
		)
	})
)

/** Every trading-permission type Robinhood reports for a brokerage account. */
export const ACCOUNT_TYPES = ["cash", "margin", "limited_margin"] as const

/** One trading-permission type of a brokerage account. */
export type AccountType = (typeof ACCOUNT_TYPES)[number]

/**
 * An account of the login: its number, its trading-permission type, its brokerage account type, whether an agent may
 * trade it, and whether it is permanently closed.
 */
export const RobinhoodAccount = Schema.Struct({
	account_number: Schema.NonEmptyString,
	type: Schema.Literals(ACCOUNT_TYPES),
	brokerage_account_type: Schema.NonEmptyString,
	agentic_allowed: Schema.Boolean,
	permanently_deactivated: Schema.Boolean
})

export type RobinhoodAccount = typeof RobinhoodAccount.Type

/** Whether an account is a tax-advantaged retirement or ISA account whose sales realize no §1091 deductible loss. */
export const isRetirementAccount = (account: RobinhoodAccount): boolean =>
	Str.startsWith("ira_")(account.brokerage_account_type) ||
	Str.startsWith("isa_")(account.brokerage_account_type)

const AccountsAnswer = Schema.Struct({
	data: Schema.Struct({ accounts: listOf(RobinhoodAccount) })
})

/**
 * What the account is worth and what it may spend now. `total` is its whole value, holdings at their last trade and
 * cash, to the micro-dollar every dollar of the bot and the ledger keeps: the broker sums fractional shares times
 * prices and writes the sum at every place its products leave, past the sixth once the account holds a fraction.
 * `buyingPower` is the unleveraged buying power, the broker's own order-gating figure without margin borrowing: on a
 * limited-margin account it includes unsettled sale proceeds immediately. Negative when the account is in deficit.
 */
export type Portfolio = Readonly<{
	total: BigDecimal.BigDecimal
	buyingPower: BigDecimal.BigDecimal
}>

const PortfolioAnswer = Schema.Struct({
	data: Schema.Struct({
		total_value: Decimal,
		buying_power: Schema.Struct({ unleveraged_buying_power: Decimal })
	})
})

/** A holding: its symbol and shares, exactly as the broker counts them, negative when short. */
export type Position = Readonly<{ symbol: string; shares: BigDecimal.BigDecimal }>

const PositionsAnswer = Schema.Struct({
	data: Schema.Struct({
		positions: listOf(Schema.Struct({ symbol: Schema.NonEmptyString, quantity: Decimal })),
		next: Next
	})
})

/**
 * A tax lot as the broker keeps it (§6.1): its id, which a sale names (§5), its shares and the shares not earmarked by
 * an open sell. Synced, it has its whole cost, `tax_cost_basis` as the broker states it (its cost per share is that over
 * its shares, rounded), and the day its holding period starts, and may be named in a sale; while it syncs (bought today)
 * it has neither and may not.
 */
export type TaxLot = Readonly<{
	id: string
	symbol: string
	shares: BigDecimal.BigDecimal
	available: BigDecimal.BigDecimal
	basis:
		| Readonly<{ kind: "synced"; cost: BigDecimal.BigDecimal; acquired: Day }>
		| Readonly<{ kind: "syncing" }>
}>

/**
 * A lot as the broker writes it, one of two: selectable, with its whole cost and opening day; or still syncing, not
 * selectable, its cost and day not yet in (absent, null or empty as the published schema allows). A selectable lot
 * without its cost or day is neither, and refused.
 */
const LotWire = Schema.Union([
	Schema.Struct({
		open_lot_id: Schema.NonEmptyString,
		quantity: Positive,
		quantity_available: NonNegative,
		is_selectable: Schema.Literal(true),
		tax_cost_basis: NonNegative,
		open_date: IsoDay
	}),
	Schema.Struct({
		open_lot_id: Schema.NonEmptyString,
		quantity: Positive,
		quantity_available: NonNegative,
		is_selectable: Schema.Literal(false),
		tax_cost_basis: NonNegative.pipe(Schema.NullOr, Schema.optionalKey),
		open_date: Schema.optionalKey(Schema.Union([IsoDay, Schema.Literal("")]))
	})
])

const LotsAnswer = Schema.Struct({
	data: Schema.Struct({ symbol: Schema.NonEmptyString, tax_lots: listOf(LotWire), next: Next })
})

const lotOf = (symbol: string, wire: typeof LotWire.Type): TaxLot => ({
	id: wire.open_lot_id,
	symbol,
	shares: wire.quantity,
	available: wire.quantity_available,
	basis: wire.is_selectable
		? { kind: "synced", cost: wire.tax_cost_basis, acquired: wire.open_date }
		: { kind: "syncing" }
})

/** The side of a book that stands alone while the other is empty. */
export type BookSide = "bid" | "ask"

/**
 * The book at the decision (§8), exactly as the broker writes it: quoted, a bid at or below its ask, with when they were
 * taken; crossed, a bid above its ask, as the overnight session and a crossed market leave it; one-sided, one side
 * standing while the broker writes the other as zero; or closed, both written as zero.
 */
export const Book = Schema.Union([
	Schema.Struct({
		kind: Schema.Literal("quoted"),
		bid: Schema.BigDecimal,
		ask: Schema.BigDecimal,
		at: Schema.DateTimeUtc
	}).check(
		Schema.makeFilter(
			(book: { readonly bid: BigDecimal.BigDecimal; readonly ask: BigDecimal.BigDecimal }) =>
				BigDecimal.isLessThanOrEqualTo(book.bid, book.ask) || "a bid at or below its ask"
		)
	),
	Schema.Struct({
		kind: Schema.Literal("crossed"),
		bid: Schema.BigDecimal,
		ask: Schema.BigDecimal,
		at: Schema.DateTimeUtc
	}).check(
		Schema.makeFilter(
			(book: { readonly bid: BigDecimal.BigDecimal; readonly ask: BigDecimal.BigDecimal }) =>
				BigDecimal.isGreaterThan(book.bid, book.ask) || "a bid above its ask"
		)
	),
	Schema.Struct({
		kind: Schema.Literal("one-sided"),
		side: Schema.Literals(["bid", "ask"]),
		price: Schema.BigDecimal,
		at: Schema.DateTimeUtc
	}),
	Schema.Struct({ kind: Schema.Literal("closed") })
])

export type Book = typeof Book.Type

/** The book a quote's two sides make, each a price or zero for none: read once, here, into its kind. */
const bookOf = (wire: {
	readonly bid_price: BigDecimal.BigDecimal
	readonly venue_bid_time: DateTime.Utc
	readonly ask_price: BigDecimal.BigDecimal
	readonly venue_ask_time: DateTime.Utc
}): Book => {
	const bid = Option.liftPredicate(wire.bid_price, BigDecimal.isPositive)
	const ask = Option.liftPredicate(wire.ask_price, BigDecimal.isPositive)
	return Option.match(bid, {
		onNone: () =>
			Option.match(ask, {
				onNone: (): Book => ({ kind: "closed" }),
				onSome: (price): Book => ({
					kind: "one-sided",
					side: "ask",
					price,
					at: wire.venue_ask_time
				})
			}),
		onSome: (bidPrice) =>
			Option.match(ask, {
				onNone: (): Book => ({
					kind: "one-sided",
					side: "bid",
					price: bidPrice,
					at: wire.venue_bid_time
				}),
				onSome: (askPrice): Book => ({
					kind: BigDecimal.isGreaterThan(bidPrice, askPrice) ? "crossed" : "quoted",
					bid: bidPrice,
					ask: askPrice,
					at: DateTime.min(wire.venue_bid_time, wire.venue_ask_time)
				})
			})
	})
}

/** What a quote says at the decision: when the symbol last traded in the regular session, if ever, and its book. */
const QuoteRead = Schema.Struct({ traded: Schema.Option(Schema.DateTimeUtc), book: Book })

/** A live quote as the broker writes it, read once into whether the symbol traded and its book. */
const QuoteWire = Schema.Struct({
	bid_price: NonNegative,
	venue_bid_time: Instant,
	ask_price: NonNegative,
	venue_ask_time: Instant,
	venue_last_trade_time: Instant,
	has_traded: Schema.Boolean
}).pipe(
	Schema.decodeTo(QuoteRead, {
		decode: SchemaGetter.transform(
			(wire: {
				readonly bid_price: BigDecimal.BigDecimal
				readonly venue_bid_time: DateTime.Utc
				readonly ask_price: BigDecimal.BigDecimal
				readonly venue_ask_time: DateTime.Utc
				readonly venue_last_trade_time: DateTime.Utc
				readonly has_traded: boolean
			}) => ({
				traded: wire.has_traded ? Option.some(wire.venue_last_trade_time) : Option.none(),
				book: bookOf(wire)
			})
		),
		encode: SchemaGetter.forbidden(() => "a quote is read from the broker, never written back")
	})
)

/**
 * The official settled close of the most recent completed session, as get_equity_quotes pairs it with a quote: its
 * trading day and price. Robinhood's published schema states that a daily bar's close is the bar's last trade, not this.
 */
export const Close = Schema.Struct({ day: Schema.toType(IsoDay), price: Schema.BigDecimal })

export type Close = typeof Close.Type

/**
 * A close as the broker writes it, read into one or none: a day and a price; or none, as a null price, no close, or a
 * close interpolated from an earlier session, whose price is no close of its date.
 */
const CloseWire = Schema.Union([
	Schema.Struct({
		date: IsoDay,
		price: Positive,
		interpolated: Schema.optionalKey(Schema.Literal(false))
	}).pipe(
		Schema.decodeTo(Schema.Option(Close), {
			decode: SchemaGetter.transform(
				(close: { readonly date: Day; readonly price: BigDecimal.BigDecimal }) =>
					Option.some({ day: close.date, price: close.price })
			),
			encode: SchemaGetter.forbidden(() => "a close is read from the broker, never written back")
		})
	),
	Schema.Union([
		Schema.Struct({ price: Schema.Null }),
		Schema.Struct({ interpolated: Schema.Literal(true) }),
		Schema.Null
	]).pipe(
		Schema.decodeTo(Schema.Option(Close), {
			decode: SchemaGetter.transform(() => Option.none<Close>()),
			encode: SchemaGetter.forbidden(() => "a close is read from the broker, never written back")
		})
	)
]).pipe(Schema.withDecodingDefaultKey(Effect.succeed(null)))

/**
 * A quote at the decision (§8): the last regular-session trade, which says whether the market traded today since
 * extended and overnight sessions keep the book fresh on a holiday; the book; and the official close of the most recent
 * completed session, when the broker pairs one with the quote.
 */
export type Quote = Readonly<{
	symbol: string
	traded: Option.Option<DateTime.Utc>
	book: Book
	close: Option.Option<Close>
}>

const QuotesAnswer = Schema.Struct({
	data: Schema.Struct({
		results: listOf(
			Schema.Struct({
				symbol: Schema.NonEmptyString,
				quote: Schema.NullOr(QuoteWire),
				close: CloseWire
			})
		)
	})
})

/** A daily close of a symbol that traded: the bar's day and its last regular-session trade, exactly as written. */
export type Historical = Readonly<{ symbol: string; day: Day; close: BigDecimal.BigDecimal }>

const HistoricalsAnswer = Schema.Struct({
	data: Schema.Struct({
		results: listOf(
			Schema.Struct({
				symbol: Schema.NonEmptyString,
				bars: listOf(
					Schema.Struct({
						begins_at: BarDay,
						close_price: Positive,
						interpolated: Schema.optionalKey(Schema.Boolean)
					})
				)
			})
		)
	})
})

/**
 * How many symbols one historicals call takes with an interval.
 *
 * @limitKind published
 * @owner Robinhood's Trading MCP server
 * @unit symbols
 * @scope the symbols of one get_equity_historicals call, which always names its interval
 * @constraint hard quota
 * @source get_equity_historicals' published input schema (robinhood-tools.json, as the live server lists it), symbols
 * @quote Up to 75 per call with an interval, or 10 without one.
 * @verified 2026-12-07
 */
const HISTORICALS_PER_CALL = 75

/**
 * How many symbols one quotes call takes and still pairs each quote with its official close: past it the quotes come
 * back without their closes.
 *
 * @limitKind published
 * @owner Robinhood's Trading MCP server
 * @unit symbols
 * @scope the symbols of one get_equity_quotes call
 * @constraint hard quota
 * @source get_equity_quotes' published input schema (robinhood-tools.json, as the live server lists it), symbols
 * @quote Above 20 symbols, quotes still return but closes is omitted with closes_error set.
 * @verified 2026-12-03
 */
const QUOTES_PER_CALL = 20

/** Every state an order reports, as get_equity_orders' published schema lists them. */
export const ORDER_STATES = [
	"new",
	"queued",
	"unconfirmed",
	"confirmed",
	"partially_filled",
	"pending_cancelled",
	"locating",
	"filled",
	"cancelled",
	"partially_filled_rest_cancelled",
	"rejected",
	"failed",
	"locate_failed",
	"voided"
] as const

/** One state of an order. */
export type OrderState = (typeof ORDER_STATES)[number]

/** Where each state stands: still working at the broker, or done for good, with why. */
const PHASES: Readonly<Record<OrderState, OrderPhase>> = {
	new: { kind: "open" },
	queued: { kind: "open" },
	unconfirmed: { kind: "open" },
	confirmed: { kind: "open" },
	partially_filled: { kind: "open" },
	pending_cancelled: { kind: "open" },
	locating: { kind: "open" },
	filled: { kind: "done", reason: "filled" },
	cancelled: { kind: "done", reason: "cancelled" },
	partially_filled_rest_cancelled: { kind: "done", reason: "cancelled" },
	rejected: { kind: "done", reason: "rejected" },
	failed: { kind: "done", reason: "failed" },
	locate_failed: { kind: "done", reason: "failed" },
	voided: { kind: "done", reason: "voided" }
}

/** Where an order is in its life: still working at the broker, or done for good, with why. */
export type OrderPhase =
	| Readonly<{ kind: "open" }>
	| Readonly<{ kind: "done"; reason: "filled" | "cancelled" | "rejected" | "failed" | "voided" }>

/**
 * Who initiated an order: an agent (on the Agentic account, the bot, whether it placed the order or the owner approved
 * its proposal in the app), the owner in the app, dividend reinvestment, a recurring investment, or another source.
 */
export type Origin =
	| Readonly<{ kind: "agent" }>
	| Readonly<{ kind: "owner" }>
	| Readonly<{ kind: "drip" }>
	| Readonly<{ kind: "recurring" }>
	| Readonly<{ kind: "other"; source: string }>

/** One execution of an order as the broker states it: the shares it filled, their price and its fees. */
export type Execution = Readonly<{
	shares: BigDecimal.BigDecimal
	price: BigDecimal.BigDecimal
	fees: BigDecimal.BigDecimal
}>

/**
 * What an order filled, exactly as the broker states it: its shares, their average price (the weighted average over the
 * executions, to the broker's six places), the order's fees, and each execution. A purchase's cash is the executions'
 * shares times their prices plus the fees, a sale's those less the fees; the average times the shares is that only when
 * every execution has one price.
 */
export type Filled = Readonly<{
	shares: BigDecimal.BigDecimal
	average: BigDecimal.BigDecimal
	fees: BigDecimal.BigDecimal
	executions: ReadonlyArray<Execution>
}>

/**
 * The exact dollar notional of a filled order: the sum of each execution's shares times its price (falling back to
 * `shares * average` only when the broker reported no executions), rounded half-even to the ledger's micro-dollar
 * (`DOLLAR_SCALE`). Unlike `shares * average`, this stays within half a micro-dollar of the true execution cash
 * regardless of share count, even when multi-execution `average_price` rounds at the sixth decimal place.
 */
export const notionalOf = (filled: Filled): BigDecimal.BigDecimal =>
	BigDecimal.round(
		Arr.isReadonlyArrayNonEmpty(filled.executions)
			? BigDecimal.sumAll(
					Arr.map(filled.executions, (execution) =>
						BigDecimal.multiply(execution.shares, execution.price)
					)
				)
			: BigDecimal.multiply(filled.shares, filled.average),
		{ scale: DOLLAR_SCALE, mode: "half-even" }
	)

/**
 * An order as the bot reads it: the key the broker stores it under, an approval's id whatever `ref_id` it was placed
 * with, none when it has none; who initiated it, its state, and what it filled, or nothing.
 */
export type Order = Readonly<{
	id: string
	ref: Option.Option<string>
	symbol: string
	side: OrderSide
	state: OrderState
	origin: Origin
	filled: Option.Option<Filled>
	created: DateTime.Utc
}>

/** What every order says of itself, filled or not. */
const ORDER_FIELDS = {
	id: Schema.NonEmptyString,
	ref_id: Schema.optionalKey(Schema.NonEmptyString),
	symbol: Schema.NonEmptyString,
	side: Schema.Literals(ORDER_SIDES),
	state: Schema.Literals(ORDER_STATES),
	fees: NonNegative,
	placed_agent: Schema.String,
	agent_initiated: Schema.Boolean,
	created_at: Instant
} as const

/**
 * An order as the broker writes it, one of two: filled, some shares at an average price with the executions that filled
 * them; or not filled, nothing filled and no price. Shares filled without a price, or a price with nothing filled, is
 * neither, and refused.
 */
const OrderWire = Schema.Union([
	Schema.Struct({
		...ORDER_FIELDS,
		cumulative_quantity: Positive,
		average_price: Positive,
		executions: listOf(Schema.Struct({ quantity: Positive, price: Positive, fees: NonNegative }))
	}),
	Schema.Struct({ ...ORDER_FIELDS, cumulative_quantity: Nothing, average_price: Schema.Null })
])

const OrdersAnswer = Schema.Struct({
	data: Schema.Struct({ orders: listOf(OrderWire), next: Next })
})

const originOf = (wire: Readonly<{ agent_initiated: boolean; placed_agent: string }>): Origin => {
	if (wire.agent_initiated) {
		return { kind: "agent" }
	}
	switch (wire.placed_agent) {
		case "user":
			return { kind: "owner" }
		case "drip":
			return { kind: "drip" }
		case "recurring":
			return { kind: "recurring" }
		default:
			return { kind: "other", source: wire.placed_agent }
	}
}

const orderOf = (wire: typeof OrderWire.Type): Order => ({
	id: wire.id,
	ref: Option.fromUndefinedOr(wire.ref_id),
	symbol: wire.symbol,
	side: wire.side,
	state: wire.state,
	origin: originOf(wire),
	filled:
		wire.average_price === null
			? Option.none()
			: Option.some({
					shares: wire.cumulative_quantity,
					average: wire.average_price,
					fees: wire.fees,
					executions: Arr.map(wire.executions, (execution) => ({
						shares: execution.quantity,
						price: execution.price,
						fees: execution.fees
					}))
				}),
	created: wire.created_at
})

/** Whether an agent initiated an order on a trading day: on the Agentic account, the bot's order of that day. */
export const placedOn =
	(day: Day) =>
	(order: Order): boolean =>
		order.origin.kind === "agent" && marketDayOf(order.created) === day

/** The phase of an order: open while the broker may still fill it, done once it never will again. */
export const orderPhaseOf = (order: Order): OrderPhase => PHASES[order.state]

/** Every state an option order reports, as get_option_orders' published schema lists them. */
export const OPTION_ORDER_STATES = [
	"queued",
	"unconfirmed",
	"confirmed",
	"partially_filled",
	"pending_cancelled",
	"filled",
	"cancelled",
	"rejected",
	"failed",
	"voided"
] as const

/** One state of an option order. */
export type OptionOrderState = (typeof OPTION_ORDER_STATES)[number]

/** The two contract types of an option leg. */
export const OPTION_TYPES = ["call", "put"] as const

/** One contract type of an option leg. */
export type OptionType = (typeof OPTION_TYPES)[number]

/** Whether an option leg opens a new position or closes an existing one. */
export const POSITION_EFFECTS = ["open", "close"] as const

/** One position effect of an option leg. */
export type PositionEffect = (typeof POSITION_EFFECTS)[number]

/** One leg of an option order, as wash-sale detection reads it. */
export type OptionLeg = Readonly<{
	side: OrderSide
	effect: PositionEffect
	optionType: OptionType
}>

/** An option order on an equity underlying, as cross-account wash-sale detection reads it (§6.3). */
export type OptionOrder = Readonly<{
	id: string
	symbol: string
	state: OptionOrderState
	filled: BigDecimal.BigDecimal
	origin: Origin
	created: DateTime.Utc
	legs: ReadonlyArray<OptionLeg>
}>

const OPTION_PHASES: Readonly<Record<OptionOrderState, OrderPhase>> = {
	queued: { kind: "open" },
	unconfirmed: { kind: "open" },
	confirmed: { kind: "open" },
	partially_filled: { kind: "open" },
	pending_cancelled: { kind: "open" },
	filled: { kind: "done", reason: "filled" },
	cancelled: { kind: "done", reason: "cancelled" },
	rejected: { kind: "done", reason: "rejected" },
	failed: { kind: "done", reason: "failed" },
	voided: { kind: "done", reason: "voided" }
}

const OptionLegWire = Schema.Struct({
	side: Schema.Literals(ORDER_SIDES),
	position_effect: Schema.Literals(POSITION_EFFECTS),
	option_type: Schema.Literals(OPTION_TYPES)
})

const OptionOrderWire = Schema.Struct({
	id: Schema.NonEmptyString,
	chain_symbol: Schema.NonEmptyString,
	state: Schema.Literals(OPTION_ORDER_STATES),
	processed_quantity: NonNegative,
	placed_agent: Schema.String,
	agent_initiated: Schema.Boolean,
	created_at: Instant,
	legs: listOf(OptionLegWire)
})

const OptionOrdersAnswer = Schema.Struct({
	data: Schema.Struct({ orders: listOf(OptionOrderWire), next: Next })
})

const optionOrderOf = (wire: typeof OptionOrderWire.Type): OptionOrder => ({
	id: wire.id,
	symbol: wire.chain_symbol,
	state: wire.state,
	filled: wire.processed_quantity,
	origin: originOf(wire),
	created: wire.created_at,
	legs: Arr.map(wire.legs, (leg) => ({
		side: leg.side,
		effect: leg.position_effect,
		optionType: leg.option_type
	}))
})

/** The phase of an option order: open while it may still fill, done once it never will again. */
export const optionOrderPhaseOf = (order: OptionOrder): OrderPhase => OPTION_PHASES[order.state]

/**
 * Whether an option order opens a contract or option to acquire the underlying stock under IRS §1091(a) and Rev. Rul.
 * 85-87: a filled or still-working order containing an opening long call or opening short put leg.
 */
export const acquiresUnderlying = (order: OptionOrder): boolean =>
	(BigDecimal.isPositive(order.filled) || optionOrderPhaseOf(order).kind === "open") &&
	Arr.some(
		order.legs,
		(leg) =>
			leg.effect === "open" &&
			((leg.optionType === "call" && leg.side === "buy") ||
				(leg.optionType === "put" && leg.side === "sell"))
	)

/**
 * Every state a trade approval reports: waiting on the owner, approved, declined, expired, or auto-approved (the
 * account did not require approval, so the order went straight to the market).
 */
export const APPROVAL_STATES = [
	"APPROVAL_STATE_PENDING",
	"APPROVAL_STATE_APPROVED",
	"APPROVAL_STATE_DECLINED",
	"APPROVAL_STATE_EXPIRED",
	"APPROVAL_STATE_AUTO_APPROVED"
] as const

/** One state of a trade approval. */
export type ApprovalState = (typeof APPROVAL_STATES)[number]

/** A trade approval of an equity order: its id, state, and the symbol and side it proposes. */
export type Approval = Readonly<{
	id: string
	state: ApprovalState
	symbol: string
	side: OrderSide
}>

/**
 * A trade approval as the broker writes it, read for the equity order it proposes: every approval the bot reads is of
 * an equity order, so one that names no symbol or side is refused, never passed over.
 */
const ApprovalWire = Schema.Struct({
	approval_id: Schema.NonEmptyString,
	state: Schema.Literals(APPROVAL_STATES),
	proposed_order: Schema.Struct({
		equity: Schema.Struct({
			symbol: Schema.NonEmptyString,
			side: Schema.Literals(ORDER_SIDES)
		})
	})
})

const ApprovalsAnswer = Schema.Struct({
	data: Schema.Struct({ approvals: listOf(ApprovalWire), next: Next })
})

const approvalOf = (wire: typeof ApprovalWire.Type): Approval => ({
	id: wire.approval_id,
	state: wire.state,
	symbol: wire.proposed_order.equity.symbol,
	side: wire.proposed_order.equity.side
})

/**
 * Why an order never reached the market: the alert the broker's pre-trade review raised, verbatim (its published schema
 * says new alert types ship regularly, so the alert is text, never a roster); or the owner declined its approval; or the
 * approval expired.
 */
export const Refusal = Schema.Union([
	Schema.Struct({ kind: Schema.Literal("alert"), alert: Schema.NonEmptyString }),
	Schema.Struct({ kind: Schema.Literal("declined") }),
	Schema.Struct({ kind: Schema.Literal("expired") })
])

export type Refusal = typeof Refusal.Type

/**
 * What became of an order sent: placed, with the broker's order id; waiting on the owner's approval in the app, with
 * the approval's id; or refused before it ever reached the market, with why.
 */
export const Submitted = Schema.Union([
	Schema.Struct({ kind: Schema.Literal("placed"), id: Schema.NonEmptyString }),
	Schema.Struct({ kind: Schema.Literal("awaiting"), approval: Schema.NonEmptyString }),
	Schema.Struct({ kind: Schema.Literal("refused"), refusal: Refusal })
])

export type Submitted = typeof Submitted.Type

/** What an approval a place answers with makes of the order: still waiting, or refused for good. */
const AWAITED: Readonly<Record<ApprovalState, (approval: string) => Submitted>> = {
	APPROVAL_STATE_PENDING: (approval) => ({ kind: "awaiting", approval }),
	APPROVAL_STATE_APPROVED: (approval) => ({ kind: "awaiting", approval }),
	APPROVAL_STATE_AUTO_APPROVED: (approval) => ({ kind: "awaiting", approval }),
	APPROVAL_STATE_DECLINED: () => ({ kind: "refused", refusal: { kind: "declined" } }),
	APPROVAL_STATE_EXPIRED: () => ({ kind: "refused", refusal: { kind: "expired" } })
}

/**
 * The review's pre-trade checks, read into the alert they raise, or none: an empty object, or an alert type with its
 * details, which the live server writes as `alertType` and the published schema as `alert_type`. Any other object is
 * refused, so an alert the adapter cannot read never lets an order through.
 */
const Checks = Schema.Union([
	Schema.Record(Schema.String, Schema.Never).pipe(
		Schema.decodeTo(Schema.Option(Schema.NonEmptyString), {
			decode: SchemaGetter.transform(() => Option.none<string>()),
			encode: SchemaGetter.forbidden(() => "checks are read from the broker, never written back")
		})
	),
	Schema.Struct({ alertType: Schema.NonEmptyString }).pipe(
		Schema.decodeTo(Schema.Option(Schema.NonEmptyString), {
			decode: SchemaGetter.transform((checks: { readonly alertType: string }) =>
				Option.some(checks.alertType)
			),
			encode: SchemaGetter.forbidden(() => "checks are read from the broker, never written back")
		})
	),
	Schema.Struct({ alert_type: Schema.NonEmptyString }).pipe(
		Schema.decodeTo(Schema.Option(Schema.NonEmptyString), {
			decode: SchemaGetter.transform((checks: { readonly alert_type: string }) =>
				Option.some(checks.alert_type)
			),
			encode: SchemaGetter.forbidden(() => "checks are read from the broker, never written back")
		})
	)
])

const ReviewAnswer = Schema.Struct({ data: Schema.Struct({ order_checks: Checks }) })

/**
 * A place's answer, read straight into what became of the order: the order it sent to the market, placed; or the
 * approval it is waiting on in the owner's app, awaiting or refused by its state.
 */
const PlaceAnswer = Schema.Struct({
	data: Schema.Union([
		Schema.Struct({
			order: OrderWire,
			approval: ApprovalWire.pipe(Schema.NullOr, Schema.optionalKey)
		}).pipe(
			Schema.decodeTo(Submitted, {
				decode: SchemaGetter.transform(
					(placed: { readonly order: typeof OrderWire.Type }): Submitted => ({
						kind: "placed",
						id: placed.order.id
					})
				),
				encode: SchemaGetter.forbidden(() => "a place is read from the broker, never written back")
			})
		),
		Schema.Struct({ order: Schema.optionalKey(Schema.Null), approval: ApprovalWire }).pipe(
			Schema.decodeTo(Submitted, {
				decode: SchemaGetter.transform(
					(waiting: { readonly approval: typeof ApprovalWire.Type }): Submitted =>
						AWAITED[waiting.approval.state](waiting.approval.approval_id)
				),
				encode: SchemaGetter.forbidden(() => "a place is read from the broker, never written back")
			})
		)
	])
})

const CancelAnswer = Schema.Struct({ data: Schema.Struct({ accepted: Schema.Boolean }) })

const DeclineAnswer = Schema.Struct({
	data: Schema.Struct({ result: Schema.Struct({ approval_id: Schema.NonEmptyString }) })
})

/** An answer of Robinhood's that did not decode: a field or envelope differs from what its published schema states. */
export class RobinhoodAnswerUnexpected extends Schema.TaggedError<
	RobinhoodAnswerUnexpected,
	{ readonly brand: unique symbol }
>()("RobinhoodAnswerUnexpected", { tool: Schema.String, message: Schema.String }) {}

/** One lot a sale relieves, by the broker's lot id, and the shares it sells from it, already to the broker's millionth. */
export type LotSold = Readonly<{ lot: string; shares: BigDecimal.BigDecimal }>

/**
 * A market order (§5), regular session, good for the day: a purchase of a dollar amount, already in whole cents, or a
 * sale of the lots it names, at most LOTS_PER_SALE, each already to the millionth, its shares their exact sum, so the
 * broker's default lot relief never chooses. The amounts arrive quantized; the order's text writes them as they are.
 */
export type MarketOrder = Readonly<{
	account: string
	symbol: string
	trade:
		| Readonly<{ side: "buy"; dollars: BigDecimal.BigDecimal }>
		| Readonly<{ side: "sell"; lots: Arr.NonEmptyReadonlyArray<LotSold> }>
	tag: OrderTag
}>

/** Everything a Robinhood call can fail with. */
export type RobinhoodFailure = McpFailed | RobinhoodAnswerUnexpected

/** The tool that places an order. */
const PLACE_TOOL: RobinhoodTool = "place_equity_order"

/**
 * Whether a submit failed at its place, so the broker may have made the order or the approval though no answer came
 * back: what it made is known only by sending the same place again, which its ref_id answers with what it already made.
 * A submit that failed at its review placed nothing.
 */
export const placeUnanswered = (failure: RobinhoodFailure): boolean => failure.tool === PLACE_TOOL

/**
 * The bot's view of the broker: its reads, review-then-place of market orders, and undoing what still rests. Its calls
 * may run beside one another: the MCP session they share admits a few at a time (oauth.ts, CALLS_IN_FLIGHT).
 */
export class Robinhood extends Context.Service<
	Robinhood,
	Readonly<{
		accounts: Effect.Effect<ReadonlyArray<RobinhoodAccount>, RobinhoodFailure>
		portfolio: (account: string) => Effect.Effect<Portfolio, RobinhoodFailure>
		positions: (account: string) => Effect.Effect<ReadonlyArray<Position>, RobinhoodFailure>
		taxLots: (
			account: string,
			symbol: string
		) => Effect.Effect<ReadonlyArray<TaxLot>, RobinhoodFailure>
		quotes: (
			symbols: ReadonlyArray<string>
		) => Effect.Effect<ReadonlyArray<Quote>, RobinhoodFailure>
		historicals: (
			symbols: ReadonlyArray<string>,
			since: Day
		) => Effect.Effect<ReadonlyArray<Historical>, RobinhoodFailure>
		orders: (account: string, since: Day) => Effect.Effect<ReadonlyArray<Order>, RobinhoodFailure>
		openOrders: (account: string) => Effect.Effect<ReadonlyArray<Order>, RobinhoodFailure>
		optionOrders: (
			account: string,
			since: Day
		) => Effect.Effect<ReadonlyArray<OptionOrder>, RobinhoodFailure>
		openOptionOrders: (
			account: string
		) => Effect.Effect<ReadonlyArray<OptionOrder>, RobinhoodFailure>
		pending: (account: string) => Effect.Effect<ReadonlyArray<Approval>, RobinhoodFailure>
		approvals: (
			account: string,
			ids: ReadonlyArray<string>
		) => Effect.Effect<ReadonlyArray<Approval>, RobinhoodFailure>
		submit: (order: MarketOrder) => Effect.Effect<Submitted, RobinhoodFailure>
		/**
		 * The place of an order whose submit went unanswered at its place, sent again under the same ref_id without a
		 * second review: the broker answers with the order or the approval it already made of it, in whatever state, and
		 * places it only if it made nothing. A review now would read the account the first place already changed.
		 */
		resend: (order: MarketOrder) => Effect.Effect<Submitted, RobinhoodFailure>
		cancel: (account: string, id: string) => Effect.Effect<boolean, RobinhoodFailure>
		decline: (account: string, approval: string) => Effect.Effect<void, RobinhoodFailure>
	}>
>()("@rdx25/adapters/robinhood") {}

const call = <S extends Schema.Top & { readonly DecodingServices: never }>(
	port: McpPort,
	tool: RobinhoodTool,
	args: Readonly<Record<string, Json>>,
	schema: S
) =>
	port
		.call(tool, args)
		.pipe(
			Effect.flatMap((answer) =>
				Schema.decodeUnknownEffect(schema)(answer).pipe(
					Effect.mapError((cause) =>
						RobinhoodAnswerUnexpected.make({ tool, message: cause.message })
					)
				)
			)
		)

/** One page of a listing: its items, and the cursor of the next page, none on the last. */
type Page<A> = Readonly<{ items: ReadonlyArray<A>; next: Option.Option<string> }>

/** Every page of a listing: the first, then each the broker's `next` names, until it names none. */
const paged = <A>(
	page: (cursor: Option.Option<string>) => Effect.Effect<Page<A>, RobinhoodFailure>
) =>
	Effect.gen(function* () {
		const all: Array<A> = []
		let cursor = Option.none<string>()
		do {
			const { items, next } = yield* page(cursor)
			for (const item of items) {
				all.push(item)
			}
			cursor = next
		} while (Option.isSome(cursor))
		return all
	})

const withCursor = (
	args: Readonly<Record<string, Json>>,
	cursor: Option.Option<string>
): Readonly<Record<string, Json>> =>
	Option.match(cursor, { onNone: () => args, onSome: (next) => ({ ...args, cursor: next }) })

/** Shares as the order writes them: at the millionth core quantizes a sale's lots to, the broker's own scale. */
const sharesText = decimalText(SHARE_SCALE)

/** Dollars as the order writes them: at the cent core quantizes a purchase to, the dollar amount the broker takes. */
const dollarsText = decimalText(CENT_SCALE)

const tradeArgs = (trade: MarketOrder["trade"]): Readonly<Record<string, Json>> => {
	switch (trade.side) {
		case "buy":
			return { dollar_amount: dollarsText(trade.dollars) }
		case "sell":
			return {
				quantity: sharesText(BigDecimal.sumAll(Arr.map(trade.lots, (sold) => sold.shares))),
				tax_lots: Arr.map(trade.lots, (sold) => ({
					open_lot_id: sold.lot,
					quantity: sharesText(sold.shares)
				}))
			}
	}
}

const orderArgs = (order: MarketOrder): Readonly<Record<string, Json>> => ({
	account_number: order.account,
	symbol: order.symbol,
	side: order.trade.side,
	type: "market",
	time_in_force: "gfd",
	market_hours: "regular_hours",
	...tradeArgs(order.trade)
})

/** An order placed under its tag as `ref_id`, read into what became of it. */
const placeOf = (port: McpPort, order: MarketOrder) =>
	call(port, PLACE_TOOL, { ...orderArgs(order), ref_id: order.tag }, PlaceAnswer).pipe(
		Effect.map((placed) => placed.data)
	)

/** The Robinhood service over a port. */
export const robinhoodOf = (port: McpPort): Context.Service.Shape<typeof Robinhood> => ({
	accounts: call(port, "get_accounts", {}, AccountsAnswer).pipe(
		Effect.map((answer) => answer.data.accounts)
	),
	portfolio: (account) =>
		call(port, "get_portfolio", { account_number: account }, PortfolioAnswer).pipe(
			Effect.map((answer) => ({
				total: BigDecimal.round(answer.data.total_value, {
					scale: DOLLAR_SCALE,
					mode: "half-even"
				}),
				buyingPower: answer.data.buying_power.unleveraged_buying_power
			}))
		),
	positions: (account) =>
		paged((cursor) =>
			call(
				port,
				"get_equity_positions",
				withCursor({ account_number: account }, cursor),
				PositionsAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.positions, (position) => ({
						symbol: position.symbol,
						shares: position.quantity
					})),
					next: answer.data.next
				}))
			)
		),
	taxLots: (account, symbol) =>
		paged((cursor) =>
			call(
				port,
				"get_equity_tax_lots",
				withCursor({ account_number: account, symbol }, cursor),
				LotsAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.tax_lots, (lot) => lotOf(answer.data.symbol, lot)),
					next: answer.data.next
				}))
			)
		),
	quotes: (symbols) =>
		Effect.forEach(
			Arr.chunksOf(symbols, QUOTES_PER_CALL),
			(chunk) => call(port, "get_equity_quotes", { symbols: [...chunk] }, QuotesAnswer),
			{ concurrency: "unbounded" }
		).pipe(
			Effect.map((answers) =>
				Arr.flatMap(answers, (answer) =>
					Arr.flatMap(answer.data.results, (result) =>
						Option.fromNullOr(result.quote).pipe(
							Option.map((quote) => ({
								symbol: result.symbol,
								traded: quote.traded,
								book: quote.book,
								close: result.close
							})),
							Option.toArray
						)
					)
				)
			)
		),
	historicals: (symbols, since) =>
		Effect.forEach(
			Arr.chunksOf(symbols, HISTORICALS_PER_CALL),
			(chunk) =>
				call(
					port,
					"get_equity_historicals",
					{ symbols: [...chunk], start_time: isoOf(since), interval: "day", bounds: "regular" },
					HistoricalsAnswer
				),
			{ concurrency: "unbounded" }
		).pipe(
			Effect.map((answers) =>
				Arr.flatMap(answers, (answer) =>
					Arr.flatMap(answer.data.results, (result) =>
						Arr.flatMap(result.bars, (bar) =>
							bar.interpolated === true
								? []
								: [{ symbol: result.symbol, day: bar.begins_at, close: bar.close_price }]
						)
					)
				)
			)
		),
	orders: (account, since) =>
		paged((cursor) =>
			call(
				port,
				"get_equity_orders",
				withCursor({ account_number: account, created_at_gte: isoOf(since) }, cursor),
				OrdersAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.orders, orderOf),
					next: answer.data.next
				}))
			)
		),
	openOrders: (account) =>
		paged((cursor) =>
			call(
				port,
				"get_equity_orders",
				withCursor({ account_number: account, state_group: "open" }, cursor),
				OrdersAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.orders, orderOf),
					next: answer.data.next
				}))
			)
		),
	optionOrders: (account, since) =>
		paged((cursor) =>
			call(
				port,
				"get_option_orders",
				withCursor(
					{ account_number: account, created_at_gte: isoOf(since), underlying_type: "equity" },
					cursor
				),
				OptionOrdersAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.orders, optionOrderOf),
					next: answer.data.next
				}))
			)
		),
	openOptionOrders: (account) =>
		paged((cursor) =>
			call(
				port,
				"get_option_orders",
				withCursor(
					{ account_number: account, state_group: "open", underlying_type: "equity" },
					cursor
				),
				OptionOrdersAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.orders, optionOrderOf),
					next: answer.data.next
				}))
			)
		),
	pending: (account) =>
		paged((cursor) =>
			call(
				port,
				"get_trade_approvals",
				withCursor({ account_number: account, asset_class: "ASSET_CLASS_EQUITY" }, cursor),
				ApprovalsAnswer
			).pipe(
				Effect.map((answer) => ({
					items: Arr.map(answer.data.approvals, approvalOf),
					next: answer.data.next
				}))
			)
		),
	approvals: (account, ids) =>
		call(
			port,
			"get_trade_approvals",
			{ account_number: account, approval_ids: [...ids] },
			ApprovalsAnswer
		).pipe(Effect.map((answer) => Arr.map(answer.data.approvals, approvalOf))),
	submit: Effect.fn("rdx25.adapters.robinhood.submit")(function* (order: MarketOrder) {
		const review = yield* call(port, "review_equity_order", orderArgs(order), ReviewAnswer)
		return yield* Option.match(review.data.order_checks, {
			onSome: (alert) =>
				Effect.succeed<Submitted>({ kind: "refused", refusal: { kind: "alert", alert } }),
			onNone: () => placeOf(port, order)
		})
	}),
	resend: (order) => placeOf(port, order),
	cancel: (account, id) =>
		call(port, "cancel_equity_order", { account_number: account, order_id: id }, CancelAnswer).pipe(
			Effect.map((answer) => answer.data.accepted)
		),
	decline: (account, approval) =>
		call(
			port,
			"decline_trade_approval",
			{ account_number: account, approval_id: approval },
			DeclineAnswer
		).pipe(Effect.asVoid)
})

/** The live Robinhood service for one run: a fresh access token from the kept refresh token and an MCP session. */
export const robinhoodLive = Layer.effect(
	Robinhood,
	Effect.gen(function* () {
		const token = yield* accessToken(ROBINHOOD)
		const port = yield* connect(ROBINHOOD, token)
		return robinhoodOf(port)
	})
)
