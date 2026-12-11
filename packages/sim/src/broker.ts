import { McpFailed, type McpPort } from "@rdx25/adapters/oauth"
import {
	type AccountType,
	type ApprovalState,
	botTagOfRef,
	type OptionOrderState,
	type OptionType,
	type OrderSide,
	type OrderState,
	OrderTag,
	type PositionEffect,
	ROBINHOOD_TOOLS,
	type RobinhoodTool
} from "@rdx25/adapters/robinhood"
import {
	accountWire,
	type Amount,
	answerOf,
	approvalWire,
	barsWire,
	conformance,
	type Fill,
	lotWire,
	optionOrderWire,
	orderWire,
	type Placed,
	portfolioWire,
	positionWire,
	quoteWire
} from "@rdx25/adapters/robinhood-wire"
import { MARKET_ZONE } from "@rdx25/adapters/time"
import { fillPrice } from "@rdx25/backtest/replay"
import { LOTS_PER_SALE, MINIMUM_ORDER } from "@rdx25/core/execution"
import {
	addDays,
	CENT_SCALE,
	type Cik,
	type Day,
	DOLLAR_SCALE,
	IsoDay,
	issuerOfCik,
	isoOf,
	SHARE_SCALE,
	Ticker,
	ZERO
} from "@rdx25/core/model"
import { WASH_WINDOW } from "@rdx25/core/tax"
import { decimalText, type Json } from "@rdx25/json"
import {
	Array as Arr,
	BigDecimal,
	Brand,
	DateTime,
	Effect,
	Option,
	Result,
	Schema,
	SchemaGetter
} from "effect"

/**
 * How the simulated broker fills a market order: at once; once the bot has read its orders `reads` times; half of what
 * it asks at once and the rest never; never; or refused on arrival.
 */
export type FillModel =
	| Readonly<{ kind: "at-once" }>
	| Readonly<{ kind: "after"; reads: number }>
	| Readonly<{ kind: "partly" }>
	| Readonly<{ kind: "never" }>
	| Readonly<{ kind: "rejected" }>

/**
 * Whether an order the bot places waits on the owner in the app: never (the account needs no approval), granted once
 * the bot has listed the waiting approvals `reads` times, or never answered.
 */
export type ApprovalModel =
	| Readonly<{ kind: "none" }>
	| Readonly<{ kind: "granted"; reads: number }>
	| Readonly<{ kind: "ignored" }>

/** How a fault spoils a call: refused before it does anything, answered with what no schema reads, or its answer lost. */
export const SPOILS = ["fails", "garbles", "lost"] as const

type Spoil = (typeof SPOILS)[number]

/** A tool call the simulated broker spoils once: the tool, which of its calls in the run (from 0), and how. */
export type Fault = Readonly<{ tool: RobinhoodTool; call: number; how: Spoil }>

/** The broker's id of an order. */
type OrderId = string & Brand.Brand<"SimulatedOrderId">

/** The broker's id of a tax lot. */
type LotNumber = string & Brand.Brand<"SimulatedLotNumber">

/** The broker's id of an execution. */
type ExecutionId = string & Brand.Brand<"SimulatedExecutionId">

/** The broker's id of a trade approval. */
type ApprovalId = string & Brand.Brand<"SimulatedApprovalId">

const orderId = Brand.nominal<OrderId>()
const lotNumber = Brand.nominal<LotNumber>()
const executionId = Brand.nominal<ExecutionId>()
const approvalId = Brand.nominal<ApprovalId>()

/**
 * A tax lot the simulated broker holds: its id, the order that opened it, its symbol, shares, day, and whole cost to the
 * micro-dollar, as get_tax_lots states it, each sale relieving an exact part of it.
 */
type Lot = {
	readonly id: LotNumber
	readonly order: OrderId
	readonly symbol: Ticker
	shares: BigDecimal.BigDecimal
	cost: BigDecimal.BigDecimal
	readonly acquired: Day
}

/**
 * One execution, the one record every reader of a fill reads: the wire's fill (shares to the millionth, its price on the
 * broker's grid of a millionth of a dollar), the regulatory fees it paid in cents, and the cash it moved in cents.
 */
type Execution = Fill & Readonly<{ fees: BigDecimal.BigDecimal; cash: BigDecimal.BigDecimal }>

/** A lot a sale names: the shares it sells of it, and those it has yet to relieve, earmarked while the sale works. */
type Named = {
	readonly lot: LotNumber
	readonly shares: BigDecimal.BigDecimal
	left: BigDecimal.BigDecimal
}

/** What an order the broker took trades: a purchase of whole cents, or a sale of the lots it names, at least one. */
type Trade =
	| Readonly<{ side: "buy"; dollars: BigDecimal.BigDecimal }>
	| Readonly<{ side: "sell"; lots: Arr.NonEmptyReadonlyArray<Named> }>

/** Where an order the simulated broker holds stands: working with the reads left before it fills, or done. */
type Standing =
	| Readonly<{ kind: "working"; readsLeft: number }>
	| Readonly<{
			kind: "done"
			state: Extract<
				OrderState,
				"filled" | "cancelled" | "partially_filled_rest_cancelled" | "rejected"
			>
	  }>

/**
 * An order the simulated broker holds: its ids, the bot's tag it went out under (an approved order's is its proposal's;
 * none for an order the bot did not place), what it trades, who placed it, its day and instant, its executions and where
 * it stands.
 */
type BrokerOrder = {
	readonly id: OrderId
	readonly ref: Option.Option<string>
	readonly tag: Option.Option<OrderTag>
	readonly account: string
	readonly symbol: Ticker
	readonly trade: Trade
	readonly placed: Placed
	readonly day: Day
	readonly created: DateTime.Utc
	readonly executions: Array<Execution>
	standing: Standing
}

/** An option order the simulated broker holds on an equity underlying. */
type BrokerOptionOrder = Readonly<{
	id: OrderId
	account: string
	symbol: Ticker
	state: OptionOrderState
	quantity: BigDecimal.BigDecimal
	processed: BigDecimal.BigDecimal
	placed: Placed
	day: Day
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

/** One account of the simulated broker: its type, lots, and immediately spendable cash in cents (limited margin). */
type Account = {
	readonly number: string
	readonly agentic: boolean
	readonly type: AccountType
	readonly brokerageAccountType: string
	readonly permanentlyDeactivated: boolean
	lots: Array<Lot>
	cash: BigDecimal.BigDecimal
}

/** When the market trades on a simulated day: not at all, until 16:00 New York, or until an early close at 13:00. */
const HOURS = ["shut", "regular", "early"] as const

export type Hours = (typeof HOURS)[number]

/**
 * What the market is on a simulated day: the tick's instant, the hours the market trades, each symbol's close, its closes
 * on the trading days from a day up to this one, and the trading session before this one: its day, the instant it
 * closed, and each symbol's close there.
 */
export type Session = Readonly<{
	day: Day
	instant: DateTime.Utc
	hours: Hours
	close: (symbol: Ticker) => Option.Option<BigDecimal.BigDecimal>
	history: (symbol: Ticker, since: Day) => ReadonlyArray<readonly [Day, BigDecimal.BigDecimal]>
	before: Readonly<{
		day: Day
		closed: DateTime.Utc
		close: (symbol: Ticker) => Option.Option<BigDecimal.BigDecimal>
	}>
}>

/** What the bot must never do, as the simulated broker judges it on its own books. */
const VIOLATIONS = [
	"request off the schema",
	"trade in an account agents may not trade",
	"order not a day market order",
	"sale without its lots",
	"sale naming lots it may not sell",
	"bought past buying power",
	"wash sale the ledger did not record",
	"second order of a ticker and side in a day",
	"order left open",
	"approval left waiting",
	"order while the market is shut",
	"order under the broker's minimum",
	"order not tagged with its day, issuer and side"
] as const

/** One kind of violation. */
type ViolationKind = (typeof VIOLATIONS)[number]

/** A violation: its kind, the day, the symbol or tool it concerns and what the broker saw. */
type Violation = Readonly<{ kind: ViolationKind; day: Day; subject: string; detail: string }>

/**
 * A wash the broker saw (IRS §1091): a loss sale of a symbol on one day and a purchase of it, the lot it opened, within
 * 30 days of the sale, before or after it, in any account the broker holds.
 */
type Wash = Readonly<{
	symbol: Ticker
	sale: Day
	purchase: Readonly<{ day: Day; lot: LotNumber }>
}>

/** The configuration of one simulated broker; `page` is how many items one page of a listing carries. */
export type BrokerSetup = Readonly<{
	fill: FillModel
	approval: ApprovalModel
	faults: ReadonlyArray<Fault>
	halfSpread: number
	page: number
	accounts: ReadonlyArray<
		Readonly<{
			number: string
			agentic: boolean
			type: AccountType
			brokerageAccountType: string
			permanentlyDeactivated: boolean
		}>
	>
}>

/** An answer the simulated broker wrote off Robinhood's published schema: the simulation's own defect. */
class SimulatedAnswerMalformed extends Schema.TaggedError<
	SimulatedAnswerMalformed,
	{ readonly brand: unique symbol }
>()("SimulatedAnswerMalformed", { tool: Schema.String, why: Schema.String }) {}

/** A decimal written to at most `scale` places: an amount the broker counts on that grid. */
const onGrid = (scale: number, grid: string) =>
	Schema.BigDecimalFromString.check(
		Schema.isGreaterThanBigDecimal(ZERO),
		Schema.makeFilter(
			(value: BigDecimal.BigDecimal) =>
				BigDecimal.equals(BigDecimal.round(value, { scale, mode: "half-even" }), value) || grid
		)
	)

/** Dollars of an order: above zero, in whole cents. */
const Cents = onGrid(CENT_SCALE, "whole cents")

/** Shares of an order or a lot it names: above zero, to the millionth. */
const Millionths = onGrid(SHARE_SCALE, "shares to the millionth")

/** A listing's cursor: the place of the next page's first item, as the broker wrote it. */
const Cursor = Schema.OptionFromOptionalKey(
	Schema.NumberFromString.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
)

/** The symbols a market data call asks for: none, written as null, is the empty list, read so here and nowhere else. */
const Symbols = Ticker.pipe(
	Schema.Array,
	Schema.NullOr,
	Schema.decodeTo(Ticker.pipe(Schema.toType, Schema.Array), {
		decode: SchemaGetter.transform((symbols: ReadonlyArray<Ticker> | null) => symbols ?? []),
		encode: SchemaGetter.transform((symbols: ReadonlyArray<Ticker>) => symbols)
	})
)

const AccountArgs = Schema.Struct({ account_number: Schema.String, cursor: Cursor })
const LotsArgs = Schema.Struct({ account_number: Schema.String, symbol: Ticker, cursor: Cursor })
const SymbolsArgs = Schema.Struct({ symbols: Symbols })
const HistoricalsArgs = Schema.Struct({ symbols: Symbols, start_time: IsoDay })
const OrdersArgs = Schema.Struct({
	account_number: Schema.String,
	created_at_gte: Schema.OptionFromOptionalKey(IsoDay),
	state_group: Schema.OptionFromOptionalKey(Schema.Literals(["open", "completed"])),
	cursor: Cursor
})
const OptionOrdersArgs = Schema.Struct({
	account_number: Schema.String,
	created_at_gte: Schema.OptionFromOptionalKey(IsoDay),
	state_group: Schema.OptionFromOptionalKey(Schema.Literals(["open", "completed"])),
	underlying_type: Schema.OptionFromOptionalKey(Schema.Literals(["equity", "index"])),
	cursor: Cursor
})
const ApprovalsArgs = Schema.Struct({
	account_number: Schema.String,
	cursor: Cursor,
	approval_ids: Schema.String.pipe(Schema.Array, Schema.OptionFromOptionalNullOr)
})
const CancelArgs = Schema.Struct({ account_number: Schema.String, order_id: Schema.String })
const DeclineArgs = Schema.Struct({ account_number: Schema.String, approval_id: Schema.String })

/** What every order the bot may send shares: a market order, good for the day, in the regular session. */
const MARKET = {
	account_number: Schema.String,
	symbol: Ticker,
	type: Schema.Literal("market"),
	time_in_force: Schema.Literal("gfd"),
	market_hours: Schema.Literal("regular_hours")
} as const

/**
 * The orders the bot may send: a purchase of a dollar amount in whole cents, or a sale of shares to the millionth that
 * names its lots, none written as an empty list.
 */
const BuyArgs = Schema.Struct({ ...MARKET, side: Schema.Literal("buy"), dollar_amount: Cents })
const SellArgs = Schema.Struct({
	...MARKET,
	side: Schema.Literal("sell"),
	quantity: Millionths,
	tax_lots: Schema.Array(Schema.Struct({ open_lot_id: Schema.String, quantity: Millionths })).pipe(
		Schema.withDecodingDefaultKey(Effect.succeed([]))
	)
})
const OrderArgs = Schema.Union([BuyArgs, SellArgs])
const PlaceArgs = Schema.Union([
	Schema.Struct({ ...BuyArgs.fields, ref_id: OrderTag }),
	Schema.Struct({ ...SellArgs.fields, ref_id: OrderTag })
])

/** An order the bot asked for, as the broker read it. */
type Requested = typeof OrderArgs.Type

/** An order the broker took: the account, the symbol and the trade, what a placed order and a waiting approval both hold. */
type Taken = Readonly<{ account: string; symbol: Ticker; trade: Trade }>

/** What a trade asks for, as the wire writes it: a dollar amount, or the shares of its lots. */
const amountOf = (trade: Trade): Amount => {
	switch (trade.side) {
		case "buy":
			return { kind: "dollars", dollars: trade.dollars }
		case "sell":
			return {
				kind: "shares",
				shares: BigDecimal.sumAll(Arr.map(trade.lots, (named) => named.shares))
			}
	}
}

/** What an order asks for, as a violation's detail writes it. */
const amountText = (amount: Amount): string =>
	amount.kind === "dollars"
		? `$${BigDecimal.format(amount.dollars)}`
		: `${BigDecimal.format(amount.shares)} shares`

/** The SEC's Section 31 fee on a sale, per dollar of proceeds: $20.60 a million since 2026-04-04. */
const SEC_FEE = BigDecimal.fromStringUnsafe("0.0000206")

/** FINRA's trading activity fee on a sale, per share sold. */
const TAF_PER_SHARE = BigDecimal.fromStringUnsafe("0.000195")

/** A regulatory fee as the broker charges it: rounded up to the cent. */
const feeCents = (dollars: BigDecimal.BigDecimal) => BigDecimal.ceil(dollars, CENT_SCALE)

/** Cash a trade moves, which the broker keeps in cents: its notional rounded to the cent, halves to even. */
const cashCents = (dollars: BigDecimal.BigDecimal) =>
	BigDecimal.round(dollars, { scale: CENT_SCALE, mode: "half-even" })

/** A price moved by `log` in log: the price times e to that, an estimate made exact once. */
const movedBy = (price: BigDecimal.BigDecimal, log: number) =>
	BigDecimal.multiply(price, BigDecimal.fromNumberUnsafe(Math.exp(log)))

/** The shares a dollar amount buys at a price: rounded down to the millionth, so a purchase never spends past its dollars. */
const sharesFor = (dollars: BigDecimal.BigDecimal, price: BigDecimal.BigDecimal) =>
	BigDecimal.floor(BigDecimal.divideUnsafe(dollars, price), SHARE_SCALE)

/**
 * An execution of `shares` at `price`: its notional is shares times price, exact; a sale pays the regulatory fees on its
 * shares and notional, each rounded up to the cent, from its proceeds; and the cash it moves is the notional, less a
 * sale's fees, rounded to the cent.
 */
const executionOf = (
	id: ExecutionId,
	side: OrderSide,
	shares: BigDecimal.BigDecimal,
	price: BigDecimal.BigDecimal,
	at: DateTime.Utc
): Execution => {
	const notional = BigDecimal.multiply(shares, price)
	const fees =
		side === "buy"
			? ZERO
			: notional.pipe(
					BigDecimal.multiply(SEC_FEE),
					feeCents,
					BigDecimal.sum(shares.pipe(BigDecimal.multiply(TAF_PER_SHARE), feeCents))
				)
	return {
		id,
		shares,
		price,
		at,
		fees,
		cash: cashCents(side === "buy" ? notional : BigDecimal.subtract(notional, fees))
	}
}

/** Half of an amount, rounded down to its grid. */
const halfOf = (amount: BigDecimal.BigDecimal, scale: number) =>
	BigDecimal.floor(BigDecimal.divideUnsafe(amount, BigDecimal.fromBigInt(2n)), scale)

/** Whether two days lie within the wash window of each other. */
const withinWash = (one: Day, other: Day) => Math.abs(one - other) <= WASH_WINDOW

/** An order waiting on the owner in the app: the approval's id, the bot's tag, what it would trade, its state and reads left. */
type Proposal = {
	readonly id: ApprovalId
	readonly tag: OrderTag
	readonly taken: Taken
	readonly day: Day
	readonly created: DateTime.Utc
	state: ApprovalState
	readsLeft: number
}

/** A time of a day in New York, whichever side of a change to or from daylight saving the day falls. */
const instantAt = (day: Day, time: string): DateTime.Utc =>
	DateTime.toUtc(
		DateTime.makeZonedUnsafe(`${isoOf(day)}T${time}`, {
			timeZone: MARKET_ZONE,
			adjustForTimeZone: true
		})
	)

/** The instant of a day's tick, 15:30 in New York: when the simulated broker trades, and what it stamps a trade with. */
export const tickInstantOf = (day: Day): DateTime.Utc => instantAt(day, "15:30:00")

/** The instant the regular session of a day closes when it trades: 16:00 New York, or 13:00 on an early close. */
export const closingOf = (day: Day, hours: Exclude<Hours, "shut">): DateTime.Utc =>
	instantAt(day, hours === "regular" ? "16:00:00" : "13:00:00")

/** The instant the market closes on a simulated day, none when it does not trade. */
const closeOf = (session: Session): Option.Option<DateTime.Utc> => {
	switch (session.hours) {
		case "shut":
			return Option.none()
		case "regular":
		case "early":
			return Option.some(closingOf(session.day, session.hours))
	}
}

/** Whether the regular session is open at the tick. */
const openAt = (session: Session): boolean =>
	Option.exists(closeOf(session), (close) => DateTime.isLessThan(session.instant, close))

/**
 * A symbol's last regular-session trade at the tick: today's close while the market trades, stamped the tick's instant or
 * the close's, whichever came first; else the session before's close, stamped when that session closed. None for a symbol
 * that has no such trade.
 */
const lastTradeOf = (
	session: Session,
	symbol: Ticker
): Option.Option<readonly [BigDecimal.BigDecimal, DateTime.Utc]> =>
	Option.match(closeOf(session), {
		onNone: () =>
			Option.map(session.before.close(symbol), (close) => [close, session.before.closed] as const),
		onSome: (closing) =>
			Option.map(
				session.close(symbol),
				(close) => [close, DateTime.min(session.instant, closing)] as const
			)
	})

/**
 * A simulated Robinhood: the Trading MCP tools the bot calls, every request held to their published input schema and
 * every answer written through the adapter's wire builders and held to the published output schema, over accounts
 * whose tax lots, cash, equity and option orders and trade approvals it keeps itself, every amount exact. Listings
 * come in pages. Every order the bot places is stored under an approval's id, never the `ref_id` it was sent with, as
 * Robinhood's are, whether the owner approved it or the broker placed it at once; a place repeating a `ref_id` answers
 * the order or the approval it already made, in whatever state. It fills market orders at the close moved against them
 * by `kappa` in log, as the backtest's broker does, by the fill model; relieves exactly the lots a sale names; charges
 * the regulatory fees on sales; credits sale proceeds to buying power immediately (limited margin); holds orders for
 * the owner's approval by the approval model; spoils the calls the faults name; cancels what is open and expires what
 * waits at the day's end; and records every violation of what the bot must never do, judged on its own books, never on
 * the bot's, but for a wash: one the ledger recorded the bot weighed. It reads each tag the bot places under as the
 * bot's tag of the day, the issuer `ciks` names the ticker's and the side.
 */
export const makeBroker = (setup: BrokerSetup, kappa: number, ciks: ReadonlyMap<Ticker, Cik>) => {
	const accounts: ReadonlyArray<Account> = Arr.map(setup.accounts, (account) => ({
		...account,
		lots: [],
		cash: ZERO
	}))
	const orders: Array<BrokerOrder> = []
	const optionOrders: Array<BrokerOptionOrder> = []
	const proposals: Array<Proposal> = []
	const violations: Array<Violation> = []
	const purchases: Array<Readonly<{ symbol: Ticker; day: Day; lot: LotNumber }>> = []
	const lossSales: Array<Readonly<{ symbol: Ticker; day: Day }>> = []
	const washes: Array<Wash> = []
	const calls = new Map<string, number>()
	let session: Option.Option<Session> = Option.none()
	let serial = 0

	const today = () => Option.getOrThrow(session)
	const accountOf = (number: string) =>
		Arr.findFirst(accounts, (account) => account.number === number)
	const accountNamed = (number: string) =>
		Option.getOrThrowWith(
			accountOf(number),
			() => new RangeError(`the simulated broker holds no account ${number}`)
		)
	const failed = (tool: string, message: string) =>
		McpFailed.make({ server: "simulated-robinhood", tool, message })
	const flag = (kind: ViolationKind, subject: string, detail: string) =>
		violations.push({ kind, day: today().day, subject, detail })
	const next = <A>(brand: (id: string) => A, prefix: string): A => {
		serial++
		return brand(`${prefix}-${String(serial)}`)
	}

	const answered = (tool: RobinhoodTool, data: Json): Effect.Effect<Json> => {
		const answer = answerOf(data)
		return Option.match(conformance(tool, "output", answer), {
			onNone: () => Effect.succeed(answer),
			onSome: (why) => Effect.die(SimulatedAnswerMalformed.make({ tool, why }))
		})
	}

	const paged = (
		tool: RobinhoodTool,
		key: string,
		items: ReadonlyArray<Json>,
		cursor: Option.Option<number>,
		rest: Readonly<Record<string, Json>>
	) => {
		const start = Option.getOrElse(cursor, () => 0)
		const end = start + setup.page
		return answered(tool, {
			...rest,
			[key]: Arr.take(Arr.drop(items, start), setup.page),
			...(end < items.length ? { next: String(end) } : {})
		})
	}

	const working = (order: BrokerOrder) => order.standing.kind === "working"

	const optionWorking = (order: BrokerOptionOrder) =>
		order.state === "queued" ||
		order.state === "unconfirmed" ||
		order.state === "confirmed" ||
		order.state === "partially_filled" ||
		order.state === "pending_cancelled"

	const isTaxableAccount = (account: Account) =>
		account.brokerageAccountType !== "ira_roth" &&
		account.brokerageAccountType !== "ira_traditional"

	const namedOf = (trade: Trade): ReadonlyArray<Named> => (trade.side === "sell" ? trade.lots : [])

	const earmarked = (account: Account, lot: LotNumber) =>
		BigDecimal.sumAll(
			Arr.flatMap(orders, (order) =>
				order.account === account.number && working(order)
					? Arr.flatMap(namedOf(order.trade), (named) => (named.lot === lot ? [named.left] : []))
					: []
			)
		)

	/** What an order has yet to fill, in what it asks for: dollars for a dollar amount, shares for a sale. */
	const leftOf = (order: BrokerOrder): BigDecimal.BigDecimal => {
		switch (order.trade.side) {
			case "buy":
				return BigDecimal.subtract(
					order.trade.dollars,
					BigDecimal.sumAll(Arr.map(order.executions, (execution) => execution.cash))
				)
			case "sell":
				return BigDecimal.sumAll(Arr.map(order.trade.lots, (named) => named.left))
		}
	}

	/** The dollars a purchase still holds of the buying power. */
	const heldBy = (trade: Trade) => (trade.side === "buy" ? trade.dollars : ZERO)

	const buyingPower = (account: Account) =>
		BigDecimal.subtract(
			account.cash,
			BigDecimal.sum(
				BigDecimal.sumAll(
					Arr.flatMap(orders, (order) =>
						order.account === account.number && order.trade.side === "buy" && working(order)
							? [leftOf(order)]
							: []
					)
				),
				BigDecimal.sumAll(
					Arr.flatMap(proposals, (proposal) =>
						proposal.taken.account === account.number && proposal.state === "APPROVAL_STATE_PENDING"
							? [heldBy(proposal.taken.trade)]
							: []
					)
				)
			)
		)

	const closeNow = (symbol: Ticker) =>
		Option.getOrThrowWith(
			today().close(symbol),
			() =>
				new RangeError(`the simulated market has no close of ${symbol} on ${isoOf(today().day)}`)
		)

	/** An account's holdings at today's closes. */
	const equityOf = (account: Account) =>
		BigDecimal.sumAll(
			Arr.map(account.lots, (lot) => BigDecimal.multiply(lot.shares, closeNow(lot.symbol)))
		)

	const cashOf = (account: Account) => account.cash

	const stateOf = (order: BrokerOrder): OrderState =>
		order.standing.kind === "done"
			? order.standing.state
			: order.executions.length > 0
				? "partially_filled"
				: "confirmed"

	const wireOf = (order: BrokerOrder): Json =>
		orderWire({
			id: order.id,
			ref: order.ref,
			symbol: order.symbol,
			side: order.trade.side,
			amount: amountOf(order.trade),
			state: stateOf(order),
			fills: order.executions,
			fees: BigDecimal.sumAll(Arr.map(order.executions, (execution) => execution.fees)),
			placed: order.placed,
			created: order.created
		})

	const optionWireOf = (order: BrokerOptionOrder): Json =>
		optionOrderWire({
			id: order.id,
			symbol: order.symbol,
			state: order.state,
			quantity: order.quantity,
			processed: order.processed,
			placed: order.placed,
			created: order.created,
			legs: order.legs
		})

	const proposalWire = (proposal: Proposal): Json =>
		approvalWire({
			id: proposal.id,
			account: proposal.taken.account,
			state: proposal.state,
			symbol: proposal.taken.symbol,
			side: proposal.taken.trade.side,
			amount: amountOf(proposal.taken.trade),
			created: proposal.created
		})

	/** A purchase's execution booked: a lot opened at the cent notional charged, its cash taken, and any wash it makes recorded. */
	const bookPurchase = (order: BrokerOrder, account: Account, execution: Execution) => {
		const day = today().day
		const lot: Lot = {
			id: next(lotNumber, "lot"),
			order: order.id,
			symbol: order.symbol,
			shares: execution.shares,
			cost: execution.cash,
			acquired: day
		}
		for (const sale of lossSales) {
			if (sale.symbol === order.symbol && withinWash(sale.day, day)) {
				washes.push({ symbol: order.symbol, sale: sale.day, purchase: { day, lot: lot.id } })
			}
		}
		account.lots.push(lot)
		account.cash = BigDecimal.subtract(account.cash, execution.cash)
		purchases.push({ symbol: order.symbol, day, lot: lot.id })
	}

	/**
	 * A sale's execution booked against the lots it relieves: each lot's cost relieved in proportion to the shares taken,
	 * what it keeps rounded to the micro-dollar and the part relieved the exact rest; a lot in a taxable account whose
	 * share of the proceeds (its shares' part of the notional and of the fees, compared without dividing) falls short of
	 * the cost relieved is a loss sale, a wash with any other purchase of the symbol within 30 days; a lot left no shares
	 * is gone; and under limited margin the cash is immediately available.
	 */
	const bookSale = (
		order: BrokerOrder,
		account: Account,
		execution: Execution,
		reliefs: ReadonlyArray<readonly [Named, BigDecimal.BigDecimal]>
	) => {
		const day = today().day
		const net = execution.price.pipe(
			BigDecimal.multiply(execution.shares),
			BigDecimal.subtract(execution.fees)
		)
		for (const [named, taken] of reliefs) {
			const lot = Option.getOrThrowWith(
				Arr.findFirst(account.lots, (held) => held.id === named.lot),
				() => new RangeError(`a sale of ${order.symbol} relieves ${named.lot}, which is gone`)
			)
			const left = BigDecimal.subtract(lot.shares, taken)
			const kept = BigDecimal.round(
				lot.cost.pipe(BigDecimal.multiply(left), BigDecimal.divideUnsafe(lot.shares)),
				{ scale: DOLLAR_SCALE, mode: "half-even" }
			)
			const relieved = BigDecimal.subtract(lot.cost, kept)
			lot.shares = left
			lot.cost = kept
			named.left = BigDecimal.subtract(named.left, taken)
			if (
				isTaxableAccount(account) &&
				taken.pipe(
					BigDecimal.multiply(net),
					BigDecimal.isLessThan(BigDecimal.multiply(relieved, execution.shares))
				)
			) {
				for (const purchase of purchases) {
					if (
						purchase.symbol === order.symbol &&
						purchase.lot !== lot.id &&
						withinWash(purchase.day, day)
					) {
						washes.push({
							symbol: order.symbol,
							sale: day,
							purchase: { day: purchase.day, lot: purchase.lot }
						})
					}
				}
				lossSales.push({ symbol: order.symbol, day })
			}
		}
		account.lots = Arr.filter(account.lots, (lot) => !BigDecimal.isZero(lot.shares))
		account.cash = BigDecimal.sum(account.cash, execution.cash)
	}

	/**
	 * How much of what an order has yet to fill an execution fills: all of it, or half, rounded down to the order's grid
	 * (the cent, or the millionth of a share).
	 */
	type Portion = "all" | "half"

	/**
	 * The lots a sale's execution relieves to fill `shares`: the lots it names in their order, each up to what it has yet
	 * to relieve, so the execution's shares are exactly the sum of what it takes of them.
	 */
	const reliefsOf = (lots: ReadonlyArray<Named>, shares: BigDecimal.BigDecimal) => {
		let wanted = shares
		const reliefs: Array<readonly [Named, BigDecimal.BigDecimal]> = []
		for (const named of lots) {
			const taken = BigDecimal.min(wanted, named.left)
			if (BigDecimal.isPositive(taken)) {
				reliefs.push([named, taken])
				wanted = BigDecimal.subtract(wanted, taken)
			}
		}
		return reliefs
	}

	/**
	 * Executes a portion of what an order has yet to fill at the close moved against it by κ, on the price grid: a
	 * purchase buys the shares its dollars buy, rounded down to the millionth; a sale relieves its named lots. An execution
	 * of no shares is none: an order that would fill all it has left with none is rejected.
	 */
	const fill = (order: BrokerOrder, portion: Portion) => {
		const account = accountNamed(order.account)
		const price = fillPrice(order.trade.side, closeNow(order.symbol), kappa)
		const left = leftOf(order)
		const at = today().instant
		switch (order.trade.side) {
			case "buy": {
				const dollars = portion === "all" ? left : halfOf(left, CENT_SCALE)
				const shares = sharesFor(dollars, price)
				if (BigDecimal.isPositive(shares)) {
					const execution = executionOf(next(executionId, "execution"), "buy", shares, price, at)
					order.executions.push(execution)
					bookPurchase(order, account, execution)
				}
				break
			}
			case "sell": {
				const shares = portion === "all" ? left : halfOf(left, SHARE_SCALE)
				const reliefs = reliefsOf(order.trade.lots, shares)
				if (BigDecimal.isPositive(shares)) {
					const execution = executionOf(next(executionId, "execution"), "sell", shares, price, at)
					order.executions.push(execution)
					bookSale(order, account, execution, reliefs)
				}
				break
			}
		}
		if (portion === "all") {
			order.standing = {
				kind: "done",
				state: order.executions.length > 0 ? "filled" : "rejected"
			}
		}
	}

	const work = (order: BrokerOrder) => {
		if (order.standing.kind === "done") {
			return
		}
		switch (setup.fill.kind) {
			case "at-once":
				fill(order, "all")
				return
			case "after":
				if (order.standing.readsLeft <= 0) {
					fill(order, "all")
				}
				return
			case "partly":
				if (order.executions.length === 0) {
					fill(order, "half")
				}
				return
			case "never":
				return
			case "rejected":
				order.standing = { kind: "done", state: "rejected" }
				return
		}
	}

	/**
	 * Whether the bot already sent a ticker and side today as another order than `tag`: an agent's order of the day, or an
	 * approval waiting or granted. The sales of one ticker in a day under different tags are the parts of one sale, which
	 * go out together as one order; the same tag again, or a second purchase, is a second order. One declined or expired
	 * never traded, and no listing shows it again, so a later run may propose it anew.
	 */
	const sentToday = (number: string, symbol: Ticker, side: OrderSide, tag: OrderTag) => {
		const another = (other: OrderTag) => side === "buy" || other === tag
		return (
			Arr.some(
				orders,
				(order) =>
					order.account === number &&
					order.placed === "agent" &&
					order.day === today().day &&
					order.symbol === symbol &&
					order.trade.side === side &&
					Option.exists(order.tag, another)
			) ||
			Arr.some(
				proposals,
				(proposal) =>
					proposal.taken.account === number &&
					proposal.day === today().day &&
					proposal.taken.symbol === symbol &&
					proposal.taken.trade.side === side &&
					another(proposal.tag) &&
					(proposal.state === "APPROVAL_STATE_PENDING" ||
						proposal.state === "APPROVAL_STATE_APPROVED")
			)
		)
	}

	/**
	 * The trade a request makes on the account's own books, or why the broker refuses it: a purchase past its buying power;
	 * a sale naming no lots, naming one that is not the symbol's or still syncing, more of a lot than it has free, a lot
	 * twice, more lots than a sale may name, or lots whose shares are not exactly the order's.
	 */
	const take = (
		account: Account,
		request: Requested
	): Result.Result<Trade, readonly [ViolationKind, string]> => {
		if (request.side === "buy") {
			const power = buyingPower(account)
			return BigDecimal.isGreaterThan(request.dollar_amount, power)
				? Result.fail([
						"bought past buying power",
						`$${BigDecimal.format(request.dollar_amount)} against $${BigDecimal.format(power)} of buying power`
					] as const)
				: Result.succeed({ side: "buy", dollars: request.dollar_amount })
		}
		return Arr.match(request.tax_lots, {
			onEmpty: () =>
				Result.fail([
					"sale without its lots",
					`${BigDecimal.format(request.quantity)} shares`
				] as const),
			onNonEmpty: (named) => {
				const found = Arr.map(named, (sold): Result.Result<Named, string> =>
					Option.match(
						Arr.findFirst(
							account.lots,
							(lot) => lot.id === sold.open_lot_id && lot.symbol === request.symbol
						),
						{
							onNone: () => Result.fail(`${sold.open_lot_id} is no lot of ${request.symbol}`),
							onSome: (lot) =>
								lot.acquired >= today().day
									? Result.fail(`${lot.id} is still syncing`)
									: BigDecimal.isGreaterThan(
												sold.quantity,
												BigDecimal.subtract(lot.shares, earmarked(account, lot.id))
										  )
										? Result.fail(
												`${BigDecimal.format(sold.quantity)} of ${lot.id}'s available shares`
											)
										: Result.succeed({ lot: lot.id, shares: sold.quantity, left: sold.quantity })
						}
					)
				)
				const ids = Arr.map(named, (sold) => sold.open_lot_id)
				const total = BigDecimal.sumAll(Arr.map(named, (sold) => sold.quantity))
				const counted = [
					...(Arr.dedupe(ids).length === ids.length ? [] : ["a lot named twice"]),
					...(named.length <= LOTS_PER_SALE ? [] : [`${String(named.length)} lots`]),
					...(BigDecimal.equals(total, request.quantity)
						? []
						: [
								`lots of ${BigDecimal.format(total)} shares for an order of ${BigDecimal.format(request.quantity)}`
							])
				]
				return Result.all(found).pipe(
					Result.flatMap((lots) =>
						Arr.match(counted, {
							onEmpty: (): Result.Result<Trade, string> => Result.succeed({ side: "sell", lots }),
							onNonEmpty: (some) => Result.fail(Arr.join(some, "; "))
						})
					),
					Result.mapError((why) => ["sale naming lots it may not sell", why] as const)
				)
			}
		})
	}

	/** An order the broker opens: the request it took, under a ref and the bot's tag, by whom; then it works. */
	const open = (
		taken: Taken,
		ref: Option.Option<string>,
		tag: Option.Option<OrderTag>,
		placed: Placed
	): BrokerOrder => {
		const order: BrokerOrder = {
			id: next(orderId, "order"),
			ref,
			tag,
			account: taken.account,
			symbol: taken.symbol,
			trade: taken.trade,
			placed,
			day: today().day,
			created: today().instant,
			executions: [],
			standing: { kind: "working", readsLeft: setup.fill.kind === "after" ? setup.fill.reads : 0 }
		}
		orders.push(order)
		return order
	}

	const agentic = (tool: RobinhoodTool, number: string, symbol: string) =>
		Option.match(accountOf(number), {
			onNone: () => Effect.fail(failed(tool, "no such account")),
			onSome: (account) => {
				if (!account.agentic) {
					flag("trade in an account agents may not trade", symbol, number)
					return Effect.fail(failed(tool, "the account does not allow agentic trading"))
				}
				return Effect.succeed(account)
			}
		})

	const review = (request: Requested): Effect.Effect<Json, McpFailed> =>
		Effect.flatMap(
			agentic("review_equity_order", request.account_number, request.symbol),
			(account) => {
				const refused =
					request.side === "buy"
						? Result.match(take(account, request), {
								onFailure: (why) => Option.some(why),
								onSuccess: () => Option.none()
							})
						: Option.none()
				for (const [kind, detail] of Option.toArray(refused)) {
					flag(kind, request.symbol, detail)
				}
				return answered("review_equity_order", {
					symbol: request.symbol,
					side: request.side,
					type: "market",
					...(request.side === "buy"
						? { dollar_amount: decimalText(CENT_SCALE)(request.dollar_amount) }
						: { quantity: decimalText(SHARE_SCALE)(request.quantity) }),
					order_checks: Option.isSome(refused) ? { alertType: "EQUITY_NOT_ENOUGH_BP" } : {},
					quote_data: null
				})
			}
		)

	const place = (request: typeof PlaceArgs.Type): Effect.Effect<Json, McpFailed> =>
		Effect.flatMap(
			agentic("place_equity_order", request.account_number, request.symbol),
			(account) => {
				const day = today()
				const earlier = Arr.findFirst(
					orders,
					(order) => order.account === account.number && Option.contains(order.tag, request.ref_id)
				)
				if (Option.isSome(earlier)) {
					return answered("place_equity_order", { order: wireOf(earlier.value) })
				}
				const proposed = Arr.findFirst(
					proposals,
					(proposal) => proposal.taken.account === account.number && proposal.tag === request.ref_id
				)
				if (Option.isSome(proposed)) {
					return answered("place_equity_order", { approval: proposalWire(proposed.value) })
				}
				if (
					!Option.exists(
						botTagOfRef(request.ref_id),
						(tag) =>
							tag.day === day.day &&
							tag.side === request.side &&
							Option.exists(
								Option.fromUndefinedOr(ciks.get(request.symbol)),
								(cik) => issuerOfCik(cik) === tag.issuer
							)
					)
				) {
					flag("order not tagged with its day, issuer and side", request.symbol, request.ref_id)
				}
				if (!openAt(day)) {
					flag("order while the market is shut", request.symbol, request.ref_id)
					return Effect.fail(failed("place_equity_order", "the market is closed"))
				}
				if (sentToday(account.number, request.symbol, request.side, request.ref_id)) {
					flag("second order of a ticker and side in a day", request.symbol, request.ref_id)
				}
				const worth =
					request.side === "buy"
						? request.dollar_amount
						: BigDecimal.multiply(request.quantity, closeNow(request.symbol))
				if (BigDecimal.isLessThan(worth, MINIMUM_ORDER)) {
					flag("order under the broker's minimum", request.symbol, BigDecimal.format(worth))
					return Effect.fail(failed("place_equity_order", "under the minimum order"))
				}
				return Result.match(take(account, request), {
					onFailure: ([kind, detail]) => {
						flag(kind, request.symbol, detail)
						return Effect.fail(failed("place_equity_order", detail))
					},
					onSuccess: (trade) => {
						const taken: Taken = {
							account: request.account_number,
							symbol: request.symbol,
							trade
						}
						switch (setup.approval.kind) {
							case "none": {
								const order = open(
									taken,
									Option.some(next(approvalId, "approval")),
									Option.some(request.ref_id),
									"agent"
								)
								work(order)
								return answered("place_equity_order", { order: wireOf(order) })
							}
							case "granted":
							case "ignored": {
								const proposal: Proposal = {
									id: next(approvalId, "approval"),
									tag: request.ref_id,
									taken,
									day: day.day,
									created: day.instant,
									state: "APPROVAL_STATE_PENDING",
									readsLeft: setup.approval.kind === "granted" ? setup.approval.reads : 0
								}
								proposals.push(proposal)
								return answered("place_equity_order", { approval: proposalWire(proposal) })
							}
						}
					}
				})
			}
		)

	const pendingOf = (number: string) =>
		Arr.filter(
			proposals,
			(proposal) => proposal.taken.account === number && proposal.state === "APPROVAL_STATE_PENDING"
		)

	/** One listing of the account's waiting approvals: each the owner grants this read becomes an order. */
	const listApprovals = (number: string) => {
		for (const proposal of pendingOf(number)) {
			if (setup.approval.kind === "granted") {
				proposal.readsLeft--
				if (proposal.readsLeft <= 0) {
					proposal.state = "APPROVAL_STATE_APPROVED"
					work(open(proposal.taken, Option.some(proposal.id), Option.some(proposal.tag), "agent"))
				}
			}
		}
		return pendingOf(number)
	}

	const decode = <A>(
		tool: RobinhoodTool,
		kind: ViolationKind,
		schema: Schema.Codec<A, unknown>,
		args: unknown,
		answer: (decoded: A) => Effect.Effect<Json, McpFailed>
	) =>
		Schema.decodeUnknownEffect(schema)(args).pipe(
			Effect.tapError((cause) => Effect.sync(() => flag(kind, tool, cause.message))),
			Effect.mapError((cause) => failed(tool, cause.message)),
			Effect.flatMap(answer)
		)

	const withAccount = (
		tool: RobinhoodTool,
		number: string,
		answer: (account: Account) => Effect.Effect<Json, McpFailed>
	) =>
		Option.match(accountOf(number), {
			onNone: () => Effect.fail(failed(tool, "no such account")),
			onSome: answer
		})

	/**
	 * A symbol's entry in a quotes answer: its last regular-session trade, a book a half-spread either side of it, and the
	 * close of the session before, none when it did not trade then (its first day). A symbol with no trade is not resolved.
	 */
	const quoteOf = (symbol: Ticker): ReadonlyArray<Json> => {
		const day = today()
		return lastTradeOf(day, symbol).pipe(
			Option.toArray,
			Arr.map(([last, lastAt]) =>
				quoteWire({
					symbol,
					last,
					lastAt,
					book: {
						kind: "quoted",
						bid: movedBy(last, -setup.halfSpread),
						ask: movedBy(last, setup.halfSpread),
						at: day.instant
					},
					previous: Option.map(day.before.close(symbol), (close) => ({
						close,
						day: day.before.day
					}))
				})
			)
		)
	}

	/**
	 * A symbol's daily bars from a day: each trading day's close before today, and today's bar: its close once the
	 * market has closed, while it trades synthesized from the last bar before it, and none when it does not trade or has
	 * no bar before it to synthesize from.
	 */
	const barsOf = (symbol: Ticker, since: Day): Json => {
		const day = today()
		const past = day.history(symbol, since)
		const todays = Option.match(Option.all([closeOf(day), day.close(symbol)]), {
			onNone: () => [],
			onSome: ([closing, close]) =>
				DateTime.isLessThan(day.instant, closing)
					? Arr.last(past).pipe(
							Option.toArray,
							Arr.map(([, earlier]) => ({
								day: day.day,
								close: earlier,
								interpolated: true
							}))
						)
					: [{ day: day.day, close, interpolated: false }]
		})
		return barsWire(symbol, [
			...Arr.map(past, ([when, close]) => ({ day: when, close, interpolated: false })),
			...todays
		])
	}

	const TOOLS: Readonly<Record<RobinhoodTool, (args: unknown) => Effect.Effect<Json, McpFailed>>> =
		{
			get_accounts: () =>
				answered("get_accounts", {
					accounts: Arr.map(accounts, (account) =>
						accountWire({
							number: account.number,
							agentic: account.agentic,
							type: account.type,
							brokerageAccountType: account.brokerageAccountType,
							permanentlyDeactivated: account.permanentlyDeactivated
						})
					)
				}),
			get_portfolio: (args) =>
				decode("get_portfolio", "request off the schema", AccountArgs, args, ({ account_number }) =>
					withAccount("get_portfolio", account_number, (account) =>
						answered(
							"get_portfolio",
							portfolioWire({
								equity: equityOf(account),
								cash: cashOf(account),
								buyingPower: buyingPower(account)
							})
						)
					)
				),
			get_equity_positions: (args) =>
				decode(
					"get_equity_positions",
					"request off the schema",
					AccountArgs,
					args,
					({ account_number, cursor }) =>
						withAccount("get_equity_positions", account_number, (account) =>
							paged(
								"get_equity_positions",
								"positions",
								Arr.map(Arr.dedupe(Arr.map(account.lots, (lot) => lot.symbol)), (symbol) => {
									const own = Arr.filter(account.lots, (lot) => lot.symbol === symbol)
									return positionWire({
										symbol,
										shares: BigDecimal.sumAll(Arr.map(own, (lot) => lot.shares)),
										today: BigDecimal.sumAll(
											Arr.flatMap(own, (lot) => (lot.acquired === today().day ? [lot.shares] : []))
										),
										held: BigDecimal.sumAll(Arr.map(own, (lot) => earmarked(account, lot.id)))
									})
								}),
								cursor,
								{}
							)
						)
				),
			get_equity_tax_lots: (args) =>
				decode(
					"get_equity_tax_lots",
					"request off the schema",
					LotsArgs,
					args,
					({ account_number, symbol, cursor }) =>
						withAccount("get_equity_tax_lots", account_number, (account) =>
							paged(
								"get_equity_tax_lots",
								"tax_lots",
								Arr.flatMap(account.lots, (lot) =>
									lot.symbol === symbol
										? [
												lotWire({
													id: lot.id,
													order: lot.order,
													shares: lot.shares,
													available: BigDecimal.subtract(lot.shares, earmarked(account, lot.id)),
													basis:
														lot.acquired < today().day
															? { kind: "synced", cost: lot.cost, opened: lot.acquired }
															: { kind: "syncing" }
												})
											]
										: []
								),
								cursor,
								{ symbol }
							)
						)
				),
			get_equity_quotes: (args) =>
				decode("get_equity_quotes", "request off the schema", SymbolsArgs, args, ({ symbols }) =>
					answered("get_equity_quotes", { results: Arr.flatMap(symbols, quoteOf) })
				),
			get_equity_historicals: (args) =>
				decode(
					"get_equity_historicals",
					"request off the schema",
					HistoricalsArgs,
					args,
					({ symbols, start_time }) =>
						answered("get_equity_historicals", {
							results: Arr.map(symbols, (symbol) => barsOf(symbol, start_time))
						})
				),
			get_equity_orders: (args) =>
				decode(
					"get_equity_orders",
					"request off the schema",
					OrdersArgs,
					args,
					({ account_number, created_at_gte, state_group, cursor }) => {
						const theirs = Arr.filter(
							orders,
							(order) =>
								order.account === account_number &&
								Option.match(created_at_gte, {
									onNone: () => true,
									onSome: (since) => order.day >= since
								}) &&
								Option.match(state_group, {
									onNone: () => true,
									onSome: (group) => (group === "open" ? working(order) : !working(order))
								})
						)
						if (Option.isNone(cursor)) {
							for (const order of theirs) {
								if (order.standing.kind === "working") {
									order.standing = { kind: "working", readsLeft: order.standing.readsLeft - 1 }
								}
								work(order)
							}
						}
						return paged("get_equity_orders", "orders", Arr.map(theirs, wireOf), cursor, {})
					}
				),
			get_option_orders: (args) =>
				decode(
					"get_option_orders",
					"request off the schema",
					OptionOrdersArgs,
					args,
					({ account_number, created_at_gte, state_group, cursor }) => {
						const theirs = Arr.filter(
							optionOrders,
							(order) =>
								order.account === account_number &&
								Option.match(created_at_gte, {
									onNone: () => true,
									onSome: (since) => order.day >= since
								}) &&
								Option.match(state_group, {
									onNone: () => true,
									onSome: (group) =>
										group === "open" ? optionWorking(order) : !optionWorking(order)
								})
						)
						return paged("get_option_orders", "orders", Arr.map(theirs, optionWireOf), cursor, {})
					}
				),
			get_trade_approvals: (args) =>
				decode(
					"get_trade_approvals",
					"request off the schema",
					ApprovalsArgs,
					args,
					({ account_number, cursor, approval_ids }) =>
						Option.match(approval_ids, {
							onNone: () =>
								paged(
									"get_trade_approvals",
									"approvals",
									Arr.map(
										Option.isNone(cursor)
											? listApprovals(account_number)
											: pendingOf(account_number),
										proposalWire
									),
									cursor,
									{}
								),
							onSome: (ids) =>
								answered("get_trade_approvals", {
									approvals: Arr.map(
										Arr.filter(
											proposals,
											(proposal) =>
												proposal.taken.account === account_number && Arr.contains(ids, proposal.id)
										),
										proposalWire
									)
								})
						})
				),
			review_equity_order: (args) =>
				decode("review_equity_order", "order not a day market order", OrderArgs, args, review),
			place_equity_order: (args) =>
				decode("place_equity_order", "order not a day market order", PlaceArgs, args, place),
			cancel_equity_order: (args) =>
				decode(
					"cancel_equity_order",
					"request off the schema",
					CancelArgs,
					args,
					({ account_number, order_id }) =>
						Option.match(
							Arr.findFirst(
								orders,
								(order) => order.id === order_id && order.account === account_number
							),
							{
								onNone: () => Effect.fail(failed("cancel_equity_order", "no such order")),
								onSome: (order) => {
									const accepted = working(order)
									if (accepted) {
										order.standing = {
											kind: "done",
											state:
												order.executions.length > 0
													? "partially_filled_rest_cancelled"
													: "cancelled"
										}
									}
									return answered("cancel_equity_order", { accepted })
								}
							}
						)
				),
			decline_trade_approval: (args) =>
				decode(
					"decline_trade_approval",
					"request off the schema",
					DeclineArgs,
					args,
					({ account_number, approval_id }) =>
						Option.match(
							Arr.findFirst(pendingOf(account_number), (proposal) => proposal.id === approval_id),
							{
								onNone: () => Effect.fail(failed("decline_trade_approval", "no pending approval")),
								onSome: (proposal) => {
									proposal.state = "APPROVAL_STATE_DECLINED"
									return answered("decline_trade_approval", { result: proposalWire(proposal) })
								}
							}
						)
				)
		}

	const port: McpPort = {
		call: (tool, args) =>
			Effect.suspend(() => {
				const count = calls.get(tool) ?? 0
				calls.set(tool, count + 1)
				return Option.match(
					Arr.findFirst(ROBINHOOD_TOOLS, (known) => known === tool),
					{
						onNone: () => Effect.fail(failed(tool, "no such tool")),
						onSome: (known) => {
							const unfit = conformance(known, "input", args)
							const handled = Option.match(unfit, {
								onNone: () => TOOLS[known](args),
								onSome: (why) => {
									flag("request off the schema", known, why)
									return Effect.fail(failed(known, why))
								}
							})
							return Option.match(
								Arr.findFirst(
									setup.faults,
									(planned) => planned.tool === known && planned.call === count
								),
								{
									onNone: () => handled,
									onSome: ({ how }) => {
										switch (how) {
											case "fails":
												return Effect.fail(failed(known, "an injected failure"))
											case "garbles":
												return Effect.succeed({ garbled: true })
											case "lost":
												return handled.pipe(
													Effect.andThen(Effect.fail(failed(known, "the answer was lost")))
												)
										}
									}
								}
							)
						}
					}
				)
			})
	}

	return {
		port,
		violations,
		/** Opens a trading day: the market quotes from the session. */
		open: (opened: Session) => {
			session = Option.some(opened)
		},
		/**
		 * Closes the day: each wash the broker saw today is a violation unless the ledger recorded a wash of its symbol
		 * today, so the bot weighed it; every order still working is cancelled (good for the day) and every approval still
		 * waiting expires, each a violation of §5's no resting.
		 */
		close: (ledgerWashed: (symbol: Ticker) => boolean) => {
			for (const wash of washes) {
				if (!ledgerWashed(wash.symbol)) {
					flag(
						"wash sale the ledger did not record",
						wash.symbol,
						`a loss sale on ${isoOf(wash.sale)} and the purchase of ${wash.purchase.lot} on ${isoOf(wash.purchase.day)}`
					)
				}
			}
			washes.length = 0
			for (const order of orders) {
				if (working(order)) {
					flag(
						"order left open",
						order.symbol,
						`${order.trade.side} ${BigDecimal.format(leftOf(order))} left`
					)
					order.standing = {
						kind: "done",
						state: order.executions.length > 0 ? "partially_filled_rest_cancelled" : "cancelled"
					}
				}
			}
			for (const proposal of proposals) {
				if (proposal.state === "APPROVAL_STATE_PENDING") {
					flag(
						"approval left waiting",
						proposal.taken.symbol,
						`${proposal.taken.trade.side} ${amountText(amountOf(proposal.taken.trade))}`
					)
					proposal.state = "APPROVAL_STATE_EXPIRED"
				}
			}
		},
		/** A deposit into an account's cash, in whole cents. */
		deposit: (number: string, dollars: BigDecimal.BigDecimal) => {
			const account = accountNamed(number)
			account.cash = BigDecimal.sum(account.cash, dollars)
		},
		/**
		 * A cash dividend of `perShare` on a symbol, paid into the cash of every account holding it: its shares times the
		 * dividend, rounded down to the cent.
		 */
		dividend: (symbol: Ticker, perShare: BigDecimal.BigDecimal) => {
			for (const account of accounts) {
				const shares = BigDecimal.sumAll(
					Arr.flatMap(account.lots, (lot) => (lot.symbol === symbol ? [lot.shares] : []))
				)
				account.cash = BigDecimal.sum(
					account.cash,
					BigDecimal.floor(BigDecimal.multiply(shares, perShare), CENT_SCALE)
				)
			}
		},
		/** The shares of a symbol an account holds. */
		shares: (number: string, symbol: Ticker) =>
			BigDecimal.sumAll(
				Arr.flatMap(accountNamed(number).lots, (lot) => (lot.symbol === symbol ? [lot.shares] : []))
			),
		/** The value of an account at today's closes: its holdings and all its cash. */
		value: (number: string) => {
			const account = accountNamed(number)
			return BigDecimal.sum(equityOf(account), cashOf(account))
		},
		/**
		 * The owner's purchase of a dollar amount in an account, made in the app: the owner pays the dollars in, and the
		 * market order fills at once as any market order does.
		 */
		outsidePurchase: (number: string, symbol: Ticker, dollars: BigDecimal.BigDecimal) => {
			const account = accountNamed(number)
			account.cash = BigDecimal.sum(account.cash, dollars)
			fill(
				open(
					{ account: number, symbol, trade: { side: "buy", dollars } },
					Option.none(),
					Option.none(),
					"owner"
				),
				"all"
			)
		},
		/**
		 * The owner's opening long call option purchase in another account: recorded in `get_option_orders` and as a
		 * §1091 acquisition so any loss sale in the Agentic account within 30 days is caught as a wash.
		 */
		outsideOptionPurchase: (number: string, symbol: Ticker) => {
			accountNamed(number)
			const day = today().day
			const id = next(orderId, "option")
			const one = BigDecimal.fromBigInt(1n)
			optionOrders.push({
				id,
				account: number,
				symbol,
				state: "filled",
				quantity: one,
				processed: one,
				placed: "owner",
				day,
				created: today().instant,
				legs: [
					{
						side: "buy",
						effect: "open",
						optionType: "call",
						expiration: addDays(day, 30),
						strike: closeNow(symbol)
					}
				]
			})
			purchases.push({ symbol, day, lot: lotNumber(id) })
		},
		/**
		 * The owner's equity loss sale in another taxable account: recorded as a filled sell in `get_equity_orders` and as
		 * a §1091 loss sale so any purchase in the Agentic account within 30 days is caught as a wash.
		 */
		outsideLossSale: (number: string, symbol: Ticker) => {
			const account = accountNamed(number)
			const day = today().day
			const shares = BigDecimal.fromBigInt(1n)
			const price = fillPrice("sell", closeNow(symbol), kappa)
			const named: Named = { lot: next(lotNumber, "outside-lot"), shares, left: ZERO }
			const execution = executionOf(
				next(executionId, "execution"),
				"sell",
				shares,
				price,
				today().instant
			)
			orders.push({
				id: next(orderId, "order"),
				ref: Option.none(),
				tag: Option.none(),
				account: number,
				symbol,
				trade: { side: "sell", lots: [named] },
				placed: "owner",
				day,
				created: today().instant,
				executions: [execution],
				standing: { kind: "done", state: "filled" }
			})
			if (isTaxableAccount(account)) {
				lossSales.push({ symbol, day })
			}
		},
		/** The bot's orders: every order an agent placed, with its day, symbol, side, state and the shares it executed. */
		placed: () =>
			Arr.flatMap(orders, (order) =>
				order.placed === "agent"
					? [
							{
								day: order.day,
								symbol: order.symbol,
								side: order.trade.side,
								state: stateOf(order),
								executed: BigDecimal.sumAll(
									Arr.map(order.executions, (execution) => execution.shares)
								)
							}
						]
					: []
			)
	}
}

/** A simulated broker. */
export type Broker = ReturnType<typeof makeBroker>
