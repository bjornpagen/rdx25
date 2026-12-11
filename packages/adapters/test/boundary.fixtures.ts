import { boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { type Day, dayOf, ZERO } from "@rdx25/core/model"
import { type Json, jsonTextOf } from "@rdx25/json"
import {
	Array as Arr,
	BigDecimal,
	type Context,
	DateTime,
	Effect,
	Option,
	String as Str
} from "effect"
import { answerOf as resultRead, type McpPort } from "#oauth.ts"
import {
	accountWire,
	answerOf,
	approvalWire,
	barsWire,
	lotWire,
	optionOrderWire,
	orderWire,
	portfolioWire,
	positionWire,
	quoteWire
} from "#robinhood-wire.ts"
import {
	ACCOUNT_TYPES,
	APPROVAL_STATES,
	OPTION_ORDER_STATES,
	OPTION_TYPES,
	ORDER_SIDES,
	ORDER_STATES,
	OrderTag,
	POSITION_EFFECTS,
	type Robinhood,
	type RobinhoodFailure,
	type RobinhoodTool
} from "#robinhood.ts"
import { RECORDED } from "#test/robinhood.fixtures.ts"

/** What a value of an answer must be, as the adapter's Schema reads it. */
type LeafKind =
	| "positive"
	| "nonnegative"
	| "decimal"
	| "instant"
	| "day"
	| "bar-day"
	| "lot-day"
	| "lot-cost"
	| "close-price"
	| "nonempty"
	| "text"
	| "ref"
	| "boolean"
	| "flag"
	| "state"
	| "option-state"
	| "option-type"
	| "position-effect"
	| "account-type"
	| "approval-state"
	| "side"
	| "proposed-symbol"
	| "proposed-side"
	| "positive-or-null"
	| "checks"
	| "finite"

/** Where a value sits in an answer: object keys and array indexes from the top. */
type Path = ReadonlyArray<string | number>

/** One value of a drawn answer and the kind it must be. */
type Leaf = Readonly<{ path: Arr.NonEmptyReadonlyArray<string | number>; kind: LeafKind }>

/** What a drawn answer holds that a property must reach. */
type Trait =
	| "a locked quote"
	| "a crossed book"
	| "a one-sided book"
	| "a closed book"
	| "today's bar"
	| "a syncing lot"
	| "an approval"
	| "a review with checks"
	| "an answer recorded from the live server"

/**
 * A well-formed answer, every value in it that a breaker may break, how many items the adapter yields from it (none for
 * an answer that is not a listing), and what it holds.
 */
type Built = Readonly<{
	answer: Json
	spec: ReadonlyArray<readonly [Path, LeafKind]>
	leaves: ReadonlyArray<Leaf>
	items: Option.Option<number>
	traits: ReadonlyArray<Trait>
}>

/** The marker of a value taken out of its object. */
const DROP = Symbol("dropped")

/** A share count or price written at or below zero: a well-formed decimal the boundary must still refuse. */
const AT_OR_BELOW_ZERO = ["0", "-1.50"] as const

/** Instants a bar may not begin at: well-formed, but no UTC midnight, the second New York's midnight. */
const PAST_MIDNIGHT = ["2026-12-01T15:30:00Z", "2026-12-01T00:00:00-05:00"] as const

/**
 * What a value of each kind is broken into: each one something the kind refuses. A field the published schema leaves
 * optional or nullable, which the adapter reads as a variant when absent, is never dropped or nulled.
 */
const BREAKS: Readonly<Record<LeafKind, Arr.NonEmptyReadonlyArray<Json | typeof DROP>>> = {
	positive: [...AT_OR_BELOW_ZERO, "NaN", "Infinity", "1e3", 12.5, null, DROP, "abc", ""],
	nonnegative: ["-0.01", "NaN", "1e-3", 3, null, DROP],
	decimal: ["NaN", "-Infinity", "1e3", 7, null, DROP, "1,000.00", ""],
	instant: [
		"yesterday",
		"2026-13-45",
		"2026-02-30T25:00:00Z",
		"2026-12-01",
		"2026-12-01T15:30:00",
		1_764_620_999,
		null,
		DROP,
		""
	],
	day: ["2026-13-45", "2026-12-01T15:30:00Z", "12/01/2026", 20_261_201, null, DROP, ""],
	"bar-day": [
		"2026-13-45",
		"12/01/2026",
		"2026-12-01",
		...PAST_MIDNIGHT,
		20_261_201,
		null,
		DROP,
		""
	],
	"lot-day": ["2026-13-45", "2026-12-01T15:30:00Z", "12/01/2026", 20_261_201, null],
	"lot-cost": ["-0.01", "NaN", 3, null, DROP],
	"close-price": [...AT_OR_BELOW_ZERO, "NaN", 12.5, DROP, "abc", ""],
	nonempty: [5, null, DROP, ""],
	text: [5, null, DROP],
	ref: [7, null, ""],
	boolean: ["true", 1, null, DROP],
	flag: ["true", 1, null],
	state: ["pending_cancel", "FILLED", null, DROP, 3],
	"option-state": ["pending_cancel", "FILLED", null, DROP, 3],
	"option-type": ["straddle", "CALL", null, DROP, 3],
	"position-effect": ["exercise", "OPEN", null, DROP, 3],
	"account-type": ["margin_plus", "CASH", null, DROP, 3],
	"approval-state": ["PENDING", "approved", null, DROP, 3],
	side: ["short", null, DROP],
	"proposed-symbol": [5, "", null],
	"proposed-side": ["short", 5, null],
	"positive-or-null": [...AT_OR_BELOW_ZERO, "NaN", 4, DROP],
	checks: [null, DROP, "none", 5],
	finite: ["12.5", null, DROP, true]
}

const cents =
	(lo: number, hi: number): Gen<BigDecimal.BigDecimal> =>
	(source) =>
		BigDecimal.make(BigInt(source.draw(int(lo, hi))), 2)

const two = (value: number): string => Str.padStart(2, "0")(String(value))

const dayText: Gen<string> = (source) =>
	`2026-${two(source.draw(int(1, 12)))}-${two(source.draw(int(1, 28)))}`

const day: Gen<Day> = (source) => Option.getOrThrow(dayOf(source.draw(dayText)))

/** An instant of the year, to the millisecond. */
const instant: Gen<DateTime.Utc> = (source) =>
	DateTime.makeUnsafe(
		`${source.draw(dayText)}T${two(source.draw(int(0, 23)))}:${two(source.draw(int(0, 59)))}:${two(source.draw(int(0, 59)))}.${Str.padStart(3, "0")(String(source.draw(int(0, 999))))}Z`
	)

const symbol: Gen<string> = element(["AAPL", "NVDA", "SPCX", "BRK.B"])

const sharesOf = (units: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(units), 6)

const shares: Gen<BigDecimal.BigDecimal> = (source) => sharesOf(source.draw(int(1, 40_000_000)))

const idOf =
	(prefix: string): Gen<string> =>
	(source) =>
		`${prefix}-${String(source.draw(int(1, 999_999)))}`

/** How many items a listing holds: none to three, or one to three thousand when `giant`. */
const countOf =
	(giant: boolean): Gen<number> =>
	(source) =>
		giant ? source.draw(int(1000, 3000)) : source.draw(int(0, 3))

const drawn =
	<A>(count: number, item: Gen<A>): Gen<ReadonlyArray<A>> =>
	(source) =>
		Array.from({ length: count }, () => source.draw(item))

/** A listing the server writes as null when it has nothing to list, about as often as an empty array. */
const listed =
	(items: ReadonlyArray<Json>): Gen<Json> =>
	(source) =>
		items.length === 0 && source.draw(boolean) ? null : items

/** Whether a JSON value is a list. */
const isList = (json: Json): json is ReadonlyArray<Json> => Arr.isArray(json)

const memberOf = (json: Json, key: string): Option.Option<Json> =>
	typeof json === "object" && json !== null && !isList(json)
		? Option.fromUndefinedOr(json[key])
		: Option.none()

/** Every path in `json` that `pattern` names, "*" standing for each item of a list. */
const pathsOf = (json: Json, pattern: Path, at: Path): ReadonlyArray<Path> => {
	const [head, ...rest] = pattern
	if (head === undefined) {
		return [at]
	}
	if (head === "*") {
		return isList(json)
			? Arr.flatMap(json, (item, index) => pathsOf(item, rest, [...at, index]))
			: []
	}
	return Option.match(memberOf(json, String(head)), {
		onNone: () => [],
		onSome: (inner) => pathsOf(inner, rest, [...at, head])
	})
}

/** The leaves of an answer: every value the adapter reads, as a list of patterns and the kind each must be. */
const leavesOf = (
	answer: Json,
	spec: ReadonlyArray<readonly [Path, LeafKind]>
): ReadonlyArray<Leaf> =>
	Arr.flatMap(spec, ([pattern, kind]) =>
		Arr.flatMap(pathsOf(answer, pattern, []), (path) =>
			Arr.isReadonlyArrayNonEmpty(path) ? [{ path, kind }] : []
		)
	)

const under = (
	prefix: Path,
	spec: ReadonlyArray<readonly [Path, LeafKind]>
): ReadonlyArray<readonly [Path, LeafKind]> =>
	Arr.map(spec, ([pattern, kind]) => [[...prefix, ...pattern], kind] as const)

/** What the adapter reads of an order. */
const ORDER_READ: ReadonlyArray<readonly [Path, LeafKind]> = [
	[["id"], "nonempty"],
	[["ref_id"], "ref"],
	[["symbol"], "nonempty"],
	[["side"], "side"],
	[["state"], "state"],
	[["cumulative_quantity"], "nonnegative"],
	[["average_price"], "positive-or-null"],
	[["fees"], "nonnegative"],
	[["executions", "*", "quantity"], "positive"],
	[["executions", "*", "price"], "positive"],
	[["executions", "*", "fees"], "nonnegative"],
	[["placed_agent"], "text"],
	[["agent_initiated"], "boolean"],
	[["created_at"], "instant"]
]

/** What the adapter reads of a trade approval. */
const APPROVAL_READ: ReadonlyArray<readonly [Path, LeafKind]> = [
	[["approval_id"], "nonempty"],
	[["state"], "approval-state"],
	[["proposed_order", "equity", "symbol"], "proposed-symbol"],
	[["proposed_order", "equity", "side"], "proposed-side"]
]

/**
 * An order as get_equity_orders lists it: a market order for shares or for dollars, filled in up to two executions or
 * not at all.
 */
const orderGen: Gen<Json> = (source) => {
	const quantity = source.draw(int(1, 40_000_000))
	const fills = source.draw(int(0, 2))
	const first = source.draw(int(0, quantity))
	const portions = fills === 0 ? [] : fills === 1 ? [quantity] : [first, quantity - first]
	return orderWire({
		id: source.draw(idOf("order")),
		ref: source.draw(boolean) ? Option.some(source.draw(idOf("ref"))) : Option.none(),
		symbol: source.draw(symbol),
		side: source.draw(element(ORDER_SIDES)),
		amount: source.draw(boolean)
			? { kind: "shares", shares: sharesOf(quantity) }
			: { kind: "dollars", dollars: source.draw(cents(100, 9_999_999)) },
		state: source.draw(element(ORDER_STATES)),
		fills: Arr.map(
			Arr.filter(portions, (portion) => portion > 0),
			(portion) => ({
				id: source.draw(idOf("execution")),
				shares: sharesOf(portion),
				price: source.draw(cents(1, 9_999_999)),
				at: source.draw(instant)
			})
		),
		fees: source.draw(cents(0, 100)),
		placed: source.draw(element(["agent", "owner", "drip"] as const)),
		created: source.draw(instant)
	})
}

/** What the adapter reads of an option order. */
const OPTION_ORDER_READ: ReadonlyArray<readonly [Path, LeafKind]> = [
	[["id"], "nonempty"],
	[["chain_symbol"], "nonempty"],
	[["state"], "option-state"],
	[["processed_quantity"], "nonnegative"],
	[["placed_agent"], "text"],
	[["agent_initiated"], "boolean"],
	[["created_at"], "instant"],
	[["legs", "*", "side"], "side"],
	[["legs", "*", "position_effect"], "position-effect"],
	[["legs", "*", "option_type"], "option-type"]
]

/** An option order on an equity underlying as get_option_orders lists it. */
const optionOrderGen: Gen<Json> = (source) => {
	const quantity = BigDecimal.fromBigInt(BigInt(source.draw(int(1, 5))))
	const filled = source.draw(boolean)
	return optionOrderWire({
		id: source.draw(idOf("option-order")),
		symbol: source.draw(symbol),
		state: source.draw(element(OPTION_ORDER_STATES)),
		quantity,
		processed: filled ? quantity : ZERO,
		placed: source.draw(element(["agent", "owner", "drip"] as const)),
		created: source.draw(instant),
		legs: Array.from({ length: source.draw(int(1, 2)) }, () => ({
			side: source.draw(element(ORDER_SIDES)),
			effect: source.draw(element(POSITION_EFFECTS)),
			optionType: source.draw(element(OPTION_TYPES)),
			expiration: source.draw(day),
			strike: source.draw(cents(100, 99_900))
		}))
	})
}

/** A trade approval of an equity market order, for shares or for dollars, in any state. */
const approvalGen: Gen<Json> = (source) =>
	approvalWire({
		id: source.draw(idOf("approval")),
		account: "500000000",
		state: source.draw(element(APPROVAL_STATES)),
		symbol: source.draw(symbol),
		side: source.draw(element(ORDER_SIDES)),
		amount: source.draw(boolean)
			? { kind: "shares", shares: source.draw(shares) }
			: { kind: "dollars", dollars: source.draw(cents(100, 9_999_999)) },
		created: source.draw(instant)
	})

/** The books a quote is drawn with: a bid below its ask, locked, crossed, one side alone, or closed (zeros). */
const BOOKS = ["open", "locked", "crossed", "one-sided", "closed"] as const

/** A quote and the official close paired with it, now and then none for a symbol never closed, its book any of `BOOKS`. */
const quoteGen: Gen<Readonly<{ wire: Json; book: (typeof BOOKS)[number] }>> = (source) => {
	const bid = source.draw(cents(1, 9_999_999))
	const book = source.draw(element(BOOKS))
	const at = source.draw(instant)
	return {
		book,
		wire: quoteWire({
			symbol: source.draw(symbol),
			last: source.draw(cents(1, 9_999_999)),
			lastAt: source.draw(instant),
			book:
				book === "closed"
					? { kind: "closed" }
					: book === "one-sided"
						? {
								kind: "one-sided",
								side: source.draw(element(["bid", "ask"] as const)),
								price: bid,
								at
							}
						: book === "crossed"
							? {
									kind: "crossed",
									bid: BigDecimal.sum(bid, source.draw(cents(1, 500))),
									ask: bid,
									at
								}
							: {
									kind: "quoted",
									bid,
									ask: book === "locked" ? bid : BigDecimal.sum(bid, source.draw(cents(1, 500))),
									at
								},
			previous:
				source.draw(int(0, 3)) === 0
					? Option.none()
					: Option.some({ close: source.draw(cents(1, 9_999_999)), day: source.draw(day) })
		})
	}
}

const built = (
	data: Json,
	spec: ReadonlyArray<readonly [Path, LeafKind]>,
	items: Option.Option<number>,
	traits: ReadonlyArray<Trait>
): Built => {
	const answer = answerOf(data)
	const read = under(["data"], spec)
	return { answer, spec: read, leaves: leavesOf(answer, read), items, traits }
}

/** The answers recorded from the live server, by tool. */
const ANSWERS_RECORDED: Readonly<Partial<Record<RobinhoodTool, Json>>> = RECORDED

/**
 * A well-formed answer of a Robinhood tool with no next page: one recorded from the live server now and then, where one
 * was, its listing not counted; else one written as the server writes it.
 */
const robinhoodAnswer =
	(tool: RobinhoodTool, giant: boolean): Gen<Built> =>
	(source) => {
		const written = source.draw(writtenAnswer(tool, giant))
		return Option.match(Option.fromUndefinedOr(ANSWERS_RECORDED[tool]), {
			onNone: () => written,
			onSome: (answer): Built =>
				!giant && source.draw(int(0, 3)) === 3
					? {
							answer,
							spec: written.spec,
							leaves: leavesOf(answer, written.spec),
							items: Option.none(),
							traits: ["an answer recorded from the live server"]
						}
					: written
		})
	}

/** A well-formed answer of a Robinhood tool, written as the live server writes it, with no next page. */
const writtenAnswer = (tool: RobinhoodTool, giant: boolean): Gen<Built> => {
	switch (tool) {
		case "get_accounts":
			return (source) => {
				const accounts = source.draw(
					drawn(source.draw(countOf(giant)), (inner) =>
						accountWire({
							number: String(inner.draw(int(500_000_000, 599_999_999))),
							agentic: inner.draw(boolean),
							type: inner.draw(element(ACCOUNT_TYPES)),
							brokerageAccountType: inner.draw(
								element(["individual", "ira_roth", "ira_traditional"] as const)
							),
							permanentlyDeactivated: inner.draw(boolean)
						})
					)
				)
				return built(
					{ accounts: source.draw(listed(accounts)) },
					[
						[["accounts", "*", "account_number"], "nonempty"],
						[["accounts", "*", "type"], "account-type"],
						[["accounts", "*", "brokerage_account_type"], "nonempty"],
						[["accounts", "*", "agentic_allowed"], "boolean"],
						[["accounts", "*", "permanently_deactivated"], "boolean"]
					],
					Option.some(accounts.length),
					[]
				)
			}
		case "get_portfolio":
			return (source) => {
				const buyingPower = source.draw(cents(-10_000, 9_999_999))
				return built(
					portfolioWire({
						equity: source.draw(cents(0, 99_999_999)),
						cash: buyingPower.pipe(
							BigDecimal.max(ZERO),
							BigDecimal.sum(source.draw(cents(0, 100000)))
						),
						buyingPower
					}),
					[
						[["total_value"], "decimal"],
						[["buying_power", "unleveraged_buying_power"], "decimal"]
					],
					Option.none(),
					[]
				)
			}
		case "get_equity_positions":
			return (source) => {
				const positions = source.draw(
					drawn(source.draw(countOf(giant)), (inner) => {
						const held = inner.draw(shares)
						return positionWire({
							symbol: inner.draw(symbol),
							shares: held,
							today: inner.draw(boolean) ? held : ZERO,
							held: ZERO
						})
					})
				)
				return built(
					{ positions: source.draw(listed(positions)) },
					[
						[["positions", "*", "symbol"], "nonempty"],
						[["positions", "*", "quantity"], "decimal"]
					],
					Option.some(positions.length),
					[]
				)
			}
		case "get_equity_tax_lots":
			return (source) => {
				const lots = source.draw(
					drawn(source.draw(countOf(giant)), (inner) => {
						const held = inner.draw(shares)
						const syncing = inner.draw(int(0, 3)) === 0
						return {
							syncing,
							wire: lotWire({
								id: inner.draw(idOf("lot")),
								order: inner.draw(idOf("order")),
								shares: held,
								available: inner.draw(boolean) ? held : ZERO,
								basis: syncing
									? { kind: "syncing" }
									: {
											kind: "synced",
											cost: BigDecimal.multiply(held, inner.draw(cents(1, 9_999_999))),
											opened: inner.draw(day)
										}
							})
						}
					})
				)
				return built(
					{
						symbol: source.draw(symbol),
						tax_lots: source.draw(listed(Arr.map(lots, (lot) => lot.wire)))
					},
					[
						[["symbol"], "nonempty"],
						[["tax_lots", "*", "open_lot_id"], "nonempty"],
						[["tax_lots", "*", "quantity"], "positive"],
						[["tax_lots", "*", "quantity_available"], "nonnegative"],
						[["tax_lots", "*", "is_selectable"], "boolean"],
						[["tax_lots", "*", "tax_cost_basis"], "lot-cost"],
						[["tax_lots", "*", "open_date"], "lot-day"]
					],
					Option.some(lots.length),
					Arr.some(lots, (lot) => lot.syncing) ? ["a syncing lot"] : []
				)
			}
		case "get_equity_quotes":
			return (source) => {
				const quotes = source.draw(
					drawn(source.draw(countOf(giant)), (inner) =>
						inner.draw(int(0, 5)) === 0 ? Option.none() : Option.some(inner.draw(quoteGen))
					)
				)
				const present = Arr.getSomes(quotes)
				return built(
					{
						results: source.draw(
							listed(
								Arr.map(quotes, (quote) =>
									Option.match(quote, {
										onNone: () => ({ symbol: source.draw(symbol), quote: null }),
										onSome: (some) => some.wire
									})
								)
							)
						)
					},
					[
						[["results", "*", "symbol"], "nonempty"],
						[["results", "*", "quote", "bid_price"], "nonnegative"],
						[["results", "*", "quote", "venue_bid_time"], "instant"],
						[["results", "*", "quote", "ask_price"], "nonnegative"],
						[["results", "*", "quote", "venue_ask_time"], "instant"],
						[["results", "*", "quote", "venue_last_trade_time"], "instant"],
						[["results", "*", "quote", "has_traded"], "boolean"],
						[["results", "*", "close", "date"], "day"],
						[["results", "*", "close", "price"], "close-price"],
						[["results", "*", "close", "interpolated"], "flag"]
					],
					Option.some(present.length),
					[
						...(Arr.some(present, (quote) => quote.book === "locked")
							? (["a locked quote"] as const)
							: []),
						...(Arr.some(present, (quote) => quote.book === "crossed")
							? (["a crossed book"] as const)
							: []),
						...(Arr.some(present, (quote) => quote.book === "one-sided")
							? (["a one-sided book"] as const)
							: []),
						...(Arr.some(present, (quote) => quote.book === "closed")
							? (["a closed book"] as const)
							: [])
					]
				)
			}
		case "get_equity_historicals":
			return (source) => {
				const symbols = source.draw(int(1, 3))
				const series = Array.from({ length: symbols }, () => {
					const bars = source.draw(
						drawn(source.draw(countOf(giant)), (inner) => ({
							day: inner.draw(day),
							close: inner.draw(cents(1, 9_999_999)),
							interpolated: false
						}))
					)
					const today = source.draw(int(0, 3)) === 0
					return [
						...bars,
						...(today
							? [
									{
										day: source.draw(day),
										close: source.draw(cents(1, 9_999_999)),
										interpolated: true
									}
								]
							: [])
					]
				})
				const bars = Arr.flatten(series)
				return built(
					{ results: Arr.map(series, (one) => barsWire(source.draw(symbol), one)) },
					[
						[["results", "*", "symbol"], "nonempty"],
						[["results", "*", "bars", "*", "begins_at"], "bar-day"],
						[["results", "*", "bars", "*", "close_price"], "positive"],
						[["results", "*", "bars", "*", "interpolated"], "flag"]
					],
					Option.some(Arr.filter(bars, (bar) => !bar.interpolated).length),
					Arr.some(bars, (bar) => bar.interpolated) ? ["today's bar"] : []
				)
			}
		case "get_equity_orders":
			return (source) => {
				const orders = source.draw(drawn(source.draw(countOf(giant)), orderGen))
				return built(
					{ orders: source.draw(listed(orders)) },
					under(["orders", "*"], ORDER_READ),
					Option.some(orders.length),
					[]
				)
			}
		case "get_option_orders":
			return (source) => {
				const orders = source.draw(drawn(source.draw(countOf(giant)), optionOrderGen))
				return built(
					{ orders: source.draw(listed(orders)) },
					under(["orders", "*"], OPTION_ORDER_READ),
					Option.some(orders.length),
					[]
				)
			}
		case "get_trade_approvals":
			return (source) => {
				const approvals = source.draw(drawn(source.draw(countOf(giant)), approvalGen))
				return built(
					{ approvals: source.draw(listed(approvals)) },
					under(["approvals", "*"], APPROVAL_READ),
					Option.some(approvals.length),
					approvals.length > 0 ? ["an approval"] : []
				)
			}
		case "review_equity_order":
			return (source) => {
				const checked = source.draw(int(0, 3)) === 0
				return built(
					{
						symbol: "AAPL",
						side: "buy",
						type: "market",
						dollar_amount: "100.10",
						order_checks: checked ? { alertType: "EQUITY_NOT_ENOUGH_BP" } : {},
						quote_data: null
					},
					[[["order_checks"], "checks"]],
					Option.none(),
					checked ? ["a review with checks"] : []
				)
			}
		case "place_equity_order":
			return (source) =>
				source.draw(boolean)
					? built({ order: source.draw(orderGen) }, under(["order"], ORDER_READ), Option.none(), [])
					: built(
							{ approval: source.draw(approvalGen) },
							under(["approval"], APPROVAL_READ),
							Option.none(),
							["an approval"]
						)
		case "cancel_equity_order":
			return (source) =>
				built({ accepted: source.draw(boolean) }, [[["accepted"], "boolean"]], Option.none(), [])
		case "decline_trade_approval":
			return (source) =>
				built(
					{ result: source.draw(approvalGen) },
					[[["result", "approval_id"], "nonempty"]],
					Option.none(),
					[]
				)
	}
}

const setAt = (json: Json, path: Path, to: Json | typeof DROP): Json => {
	const [head, ...rest] = path
	if (head === undefined) {
		return to === DROP ? null : to
	}
	if (typeof head === "number" && isList(json)) {
		return Arr.map(json, (item, at) => (at === head ? setAt(item, rest, to) : item))
	}
	if (typeof json === "object" && json !== null && !isList(json) && typeof head === "string") {
		const copy: Record<string, Json> = { ...json }
		if (rest.length === 0 && to === DROP) {
			delete copy[head]
			return copy
		}
		copy[head] = setAt(copy[head] ?? null, rest, to)
		return copy
	}
	return json
}

/**
 * How a drawn answer is broken: one value replaced with something its kind refuses; the answer's shape (a rule across
 * fields broken, the answer wrapped, emptied or replaced); or the MCP result itself (a tool error, text that is no JSON,
 * no content).
 */
type Breaker =
	| Readonly<{ kind: "value"; leaf: Leaf; to: Json | typeof DROP }>
	| Readonly<{ kind: "shape"; to: Json }>
	| Readonly<{ kind: "envelope"; result: Json }>

/** Whether a breaker leaves the MCP result whole, so the adapter's own Schema must refuse what it carries. */
export const answerBroken = (breaker: Breaker): boolean => breaker.kind !== "envelope"

/** A rule across fields a whole answer breaks, every value in it well-formed on its own. */
type CrossField = Readonly<{
	tool: RobinhoodTool
	name: "an unpriced fill" | "neither an order nor an approval"
	answer: Json
}>

const FILLED_ORDER = orderWire({
	id: "order-9",
	ref: Option.some("rdx25-2026-12-01-0000320193-buy"),
	symbol: "AAPL",
	side: "buy",
	amount: { kind: "dollars", dollars: BigDecimal.make(10_005n, 2) },
	state: "filled",
	fills: [
		{
			id: "execution-9",
			shares: BigDecimal.fromBigInt(1n),
			price: BigDecimal.make(10_005n, 2),
			at: DateTime.makeUnsafe("2026-12-01T20:30:01Z")
		}
	],
	fees: ZERO,
	placed: "agent",
	created: DateTime.makeUnsafe("2026-12-01T20:30:00Z")
})

const CROSS_FIELD: Arr.NonEmptyReadonlyArray<CrossField> = [
	{
		tool: "get_equity_orders",
		name: "an unpriced fill",
		answer: answerOf({ orders: [setAt(FILLED_ORDER, ["average_price"], null)] })
	},
	{ tool: "place_equity_order", name: "neither an order nor an approval", answer: answerOf({}) },
	{
		tool: "place_equity_order",
		name: "neither an order nor an approval",
		answer: answerOf({ order: null, approval: null })
	}
]

const shapesOf = (tool: string, whole: Json): Arr.NonEmptyReadonlyArray<Json> => [
	{},
	[],
	null,
	"ok",
	{ data: null },
	{ result: whole },
	...Arr.flatMap(CROSS_FIELD, (cross) => (cross.tool === tool ? [cross.answer] : []))
]

const ENVELOPES: Arr.NonEmptyReadonlyArray<Json> = [
	{ content: [{ type: "text", text: "the broker is unavailable" }], isError: true },
	{ content: [{ type: "text", text: "not json at all" }] },
	{ content: "none" },
	{}
]

const breakerOf =
	(tool: string, whole: Built): Gen<Breaker> =>
	(source) => {
		const kinds = Arr.isReadonlyArrayNonEmpty(whole.leaves)
			? (["value", "value", "shape", "envelope"] as const)
			: (["shape", "envelope"] as const)
		const kind = source.draw(element(kinds))
		if (kind === "value" && Arr.isReadonlyArrayNonEmpty(whole.leaves)) {
			const leaf = source.draw(element(whole.leaves))
			return { kind: "value", leaf, to: source.draw(element(BREAKS[leaf.kind])) }
		}
		if (kind === "envelope") {
			return { kind: "envelope", result: source.draw(element(ENVELOPES)) }
		}
		return { kind: "shape", to: source.draw(element(shapesOf(tool, whole.answer))) }
	}

/** An answer as the MCP result that carries it. */
const resultOf = (answer: Json): Effect.Effect<Json> =>
	Effect.map(jsonTextOf(answer), (text) => ({
		content: [{ type: "text", text }],
		structuredContent: answer
	}))

/** The MCP result a tool sends with a breaker applied: the broken answer as structured content, or a broken result. */
export const brokenResult = (whole: Built, breaker: Breaker): Effect.Effect<Json> => {
	switch (breaker.kind) {
		case "value":
			return resultOf(setAt(whole.answer, breaker.leaf.path, breaker.to))
		case "shape":
			return resultOf(breaker.to)
		case "envelope":
			return Effect.succeed(breaker.result)
	}
}

/** A tool's well-formed answer as the MCP result that carries it. */
export const wholeResult = (whole: Built): Effect.Effect<Json> => resultOf(whole.answer)

/** The Robinhood tools a property drives, each called through one method of the service. */
const ROBINHOOD_CALLED: Arr.NonEmptyReadonlyArray<RobinhoodTool> = [
	"get_accounts",
	"get_portfolio",
	"get_equity_positions",
	"get_equity_tax_lots",
	"get_equity_quotes",
	"get_equity_historicals",
	"get_equity_orders",
	"get_option_orders",
	"get_trade_approvals",
	"review_equity_order",
	"place_equity_order",
	"cancel_equity_order",
	"decline_trade_approval"
]

/** A Robinhood tool, a well-formed answer of it, and a breaker. */
type BrokenDraw = Readonly<{ tool: RobinhoodTool; built: Built; breaker: Breaker }>

/** A Robinhood tool, a well-formed answer of it, and a breaker. */
export const brokenRobinhoodGen: Gen<BrokenDraw> = (source) => {
	const tool = source.draw(element(ROBINHOOD_CALLED))
	const whole = source.draw(robinhoodAnswer(tool, false))
	return { tool, built: whole, breaker: source.draw(breakerOf(tool, whole)) }
}

/** An answer of one of `tools` with a value of one of `kinds` broken into one of `to`: aimed at that value's rule. */
const valueAimed =
	(
		tools: Arr.NonEmptyReadonlyArray<RobinhoodTool>,
		kinds: ReadonlyArray<LeafKind>,
		to: Arr.NonEmptyReadonlyArray<Json>
	): Gen<BrokenDraw> =>
	(source) => {
		const tool = source.draw(element(tools))
		const whole = source.draw(robinhoodAnswer(tool, false))
		return Arr.match(
			Arr.filter(whole.leaves, (leaf) => Arr.contains(kinds, leaf.kind)),
			{
				onEmpty: () => ({ tool, built: whole, breaker: source.draw(breakerOf(tool, whole)) }),
				onNonEmpty: (leaves) => ({
					tool,
					built: whole,
					breaker: {
						kind: "value",
						leaf: source.draw(element(leaves)),
						to: source.draw(element(to))
					}
				})
			}
		)
	}

/** An answer replaced by one that breaks the rule across fields `name`. */
export const crossFieldGen =
	(name: CrossField["name"]): Gen<BrokenDraw> =>
	(source) => {
		const cross = source.draw(
			element(
				Arr.match(
					Arr.filter(CROSS_FIELD, (rule) => rule.name === name),
					{ onEmpty: () => CROSS_FIELD, onNonEmpty: (rules) => rules }
				)
			)
		)
		return {
			tool: cross.tool,
			built: source.draw(robinhoodAnswer(cross.tool, false)),
			breaker: { kind: "shape", to: cross.answer }
		}
	}

/** The rule across fields a breaker breaks, or none. */
export const crossFieldBroken = (breaker: Breaker): Option.Option<CrossField["name"]> =>
	breaker.kind === "shape"
		? Option.map(
				Arr.findFirst(CROSS_FIELD, (cross) => cross.answer === breaker.to),
				(cross) => cross.name
			)
		: Option.none()

/** An order list whose state is one the adapter does not know: aimed at the closed roster. */
export const unknownStateGen: Gen<BrokenDraw> = valueAimed(
	["get_equity_orders", "place_equity_order"],
	["state"],
	["pending_cancel", "FILLED"]
)

/** An approval whose state is one the adapter does not know: aimed at the closed roster. */
export const unknownApprovalGen: Gen<BrokenDraw> = valueAimed(
	["get_trade_approvals", "place_equity_order"],
	["approval-state"],
	["PENDING", "approved"]
)

/** A daily bar that begins at an instant other than a UTC midnight: aimed at the bar's day, read from its instant. */
export const barPastMidnightGen: Gen<BrokenDraw> = valueAimed(
	["get_equity_historicals"],
	["bar-day"],
	PAST_MIDNIGHT
)

/** Whether a breaker writes a bar's beginning as an instant that is no UTC midnight. */
export const barPastMidnight = (breaker: Breaker): boolean =>
	breaker.kind === "value" &&
	breaker.leaf.kind === "bar-day" &&
	Arr.some(PAST_MIDNIGHT, (text) => text === breaker.to)

/** An answer with one share count or price written at or below zero: aimed at the sign every one of them carries. */
export const belowZeroGen: Gen<BrokenDraw> = valueAimed(
	["get_equity_tax_lots", "get_equity_historicals", "get_equity_orders", "place_equity_order"],
	["positive", "positive-or-null"],
	AT_OR_BELOW_ZERO
)

/** Whether a breaker writes a share count or price at or below zero. */
export const atOrBelowZero = (breaker: Breaker): boolean =>
	breaker.kind === "value" &&
	(breaker.leaf.kind === "positive" || breaker.leaf.kind === "positive-or-null") &&
	Arr.some(AT_OR_BELOW_ZERO, (text) => text === breaker.to)

/** Whether a breaker writes a state outside the roster of orders or of approvals, as text. */
export const unknownState = (breaker: Breaker): Option.Option<"order" | "approval"> =>
	breaker.kind === "value" && typeof breaker.to === "string"
		? breaker.leaf.kind === "state"
			? Option.some("order")
			: breaker.leaf.kind === "approval-state"
				? Option.some("approval")
				: Option.none()
		: Option.none()

/** A Robinhood tool and a well-formed answer of it, now and then a giant list. */
export const wholeRobinhoodGen: Gen<
	Readonly<{ tool: RobinhoodTool; built: Built; giant: boolean }>
> = (source) => {
	const tool = source.draw(element(ROBINHOOD_CALLED))
	const giant = source.draw(int(0, 9)) === 0
	return { tool, giant, built: source.draw(robinhoodAnswer(tool, giant)) }
}

/**
 * A port that answers `tool` with `result` read as the live session reads every MCP result, and every other tool with
 * `others`' well-formed answer, so a submit's review or place is the one broken call.
 */
export const portAnswering = (
	server: string,
	tool: string,
	result: Json,
	others: (other: string) => Effect.Effect<Json>
): McpPort => ({
	call: (called) =>
		Effect.flatMap(called === tool ? Effect.succeed(result) : others(called), (answer) =>
			resultRead(server, called, answer)
		)
})

/** The well-formed result a submit's other step answers with: a review with no checks, a placed order. */
export const cleanOther = (other: string): Effect.Effect<Json> =>
	resultOf(
		other === "review_equity_order"
			? answerOf({
					symbol: "AAPL",
					side: "buy",
					type: "market",
					dollar_amount: "100.10",
					order_checks: {},
					quote_data: null
				})
			: answerOf({ order: FILLED_ORDER })
	)

/** The first day a read asks about. */
export const SINCE = Option.getOrThrow(dayOf("2026-11-01"))

const ACCOUNT = "500000000"

const TAG = OrderTag.make("rdx25-2026-12-01-0000320193-buy")

/** The Robinhood method that sends `tool`, its answer dropped: a review and a place are both sent by submit. */
export const robinhoodCall = (
	service: Context.Service.Shape<typeof Robinhood>,
	tool: RobinhoodTool
): Effect.Effect<unknown, RobinhoodFailure> => {
	switch (tool) {
		case "get_accounts":
			return service.accounts
		case "get_portfolio":
			return service.portfolio(ACCOUNT)
		case "get_equity_positions":
			return service.positions(ACCOUNT)
		case "get_equity_tax_lots":
			return service.taxLots(ACCOUNT, "AAPL")
		case "get_equity_quotes":
			return service.quotes(["AAPL"])
		case "get_equity_historicals":
			return service.historicals(["AAPL"], SINCE)
		case "get_equity_orders":
			return service.orders(ACCOUNT, SINCE)
		case "get_option_orders":
			return service.optionOrders(ACCOUNT, SINCE)
		case "get_trade_approvals":
			return service.pending(ACCOUNT)
		case "review_equity_order":
		case "place_equity_order":
			return service.submit({
				account: ACCOUNT,
				symbol: "AAPL",
				trade: { side: "buy", dollars: BigDecimal.make(10_010n, 2) },
				tag: TAG
			})
		case "cancel_equity_order":
			return service.cancel(ACCOUNT, "order-1")
		case "decline_trade_approval":
			return service.decline(ACCOUNT, "approval-1")
	}
}
