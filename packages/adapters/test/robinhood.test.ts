/**
 * The Robinhood adapter against transcripts written as the live server writes them (robinhood.ts, oauth.ts answerOf):
 * every order is reviewed before it is placed and a review's checks abort it (§5); a sale names its lots; the place
 * carries the bot's tag as its idempotency key, and a place sent again goes out under it with no second review; a place answers an order sent or an approval waiting on the owner; the
 * answers recorded from the live server conform to its published schemas and read; a listing is read over every page,
 * its last page saying so by leaving `next` out or writing it empty; a sale's quantity is its lots' shares together,
 * exactly; an order's fill is read as the broker states it, and who initiated it from the server's own fields; and a
 * tool's answer reads the same as structured content or JSON text and fails as a tool error. Oracles: §5's review-then-place rule and tag
 * form, Robinhood's published tool schemas and the answers recorded from its server, and the MCP tool-result shape.
 */
import { assert } from "@bjornpagen/testing/assert"
import { finite } from "@bjornpagen/testing/gen"
import { agree, exact } from "@bjornpagen/testing/oracle"
import { property } from "@bjornpagen/testing/property"
import { DOLLAR_SCALE, dayOf, ZERO } from "@rdx25/core/model"
import { decimalText } from "@rdx25/json"
import { Array as Arr, BigDecimal, Effect, Exit, Option, Schema } from "effect"
import { answerOf } from "#oauth.ts"
import { answerOf as written, conformance, portfolioWire } from "#robinhood-wire.ts"
import { acquiresUnderlying, botTagOfRef, OrderTag, robinhoodOf, tagOf } from "#robinhood.ts"
import { SINCE } from "#test/boundary.fixtures.ts"
import {
	type Call,
	amountOf,
	botTagOf,
	closeAnswerOf,
	closeGen,
	expectedTag,
	filledGen,
	filledWire,
	formGen,
	optionAcquisitionGen,
	optionAcquisitionWire,
	pageOf,
	pagesGen,
	placeAnswerOf,
	portfolioGen,
	pricesOf,
	RECORDED,
	RECORDED_ALERT,
	resultOf,
	reviewAnswerOf,
	scriptedPort,
	submitGen
} from "#test/robinhood.fixtures.ts"

export const reviewComesBeforeEveryPlace = property.explore(submitGen, {
	needs: {},
	situations: ["a clean review", "a review with checks", "a sale", "an approval"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.checked ? "a review with checks" : "a clean review")
			if (drawn.order.trade.side === "sell") {
				c.note("a sale")
			}
			const tag = tagOf(botTagOf(drawn))
			const [placeAnswer, expected] = placeAnswerOf(drawn.order, drawn.placed)
			if (!drawn.checked && drawn.placed !== "order") {
				c.note("an approval")
			}
			const calls: Array<Call> = []
			const submitted = yield* robinhoodOf(
				scriptedPort([reviewAnswerOf(drawn.order, drawn.checked), placeAnswer], calls)
			).submit({ ...drawn.order, tag })
			assert.deepEqual(
				Arr.map(calls, (call) => call.tool),
				drawn.checked ? ["review_equity_order"] : ["review_equity_order", "place_equity_order"],
				"every order is reviewed first, and one the review raised checks on is never placed"
			)
			assert.deepEqual(
				Arr.map(calls, (call) =>
					conformance(
						call.tool === "review_equity_order" ? "review_equity_order" : "place_equity_order",
						"input",
						call.args
					)
				),
				Arr.map(calls, () => Option.none()),
				"the review and the place each send what the tool's published input schema takes"
			)
			assert.deepEqual(
				Arr.map(calls, (call) => call.args["ref_id"] ?? null),
				drawn.checked ? [null] : [null, tag],
				"the place, and only the place, carries the order's tag as its idempotency key"
			)
			assert.deepEqual(
				Arr.map(calls, (call) => call.args["tax_lots"] ?? null),
				Arr.map(calls, () =>
					drawn.order.trade.side === "sell"
						? Arr.map(drawn.order.trade.lots, (sold) => ({
								open_lot_id: sold.lot,
								quantity: decimalText(6)(sold.shares)
							}))
						: null
				),
				"a sale names the lots it relieves, in the review and the place alike; a purchase names none"
			)
			const amount = amountOf(drawn.order)
			assert.deepEqual(
				Arr.map(calls, (call) => [
					call.args["type"] ?? null,
					call.args["dollar_amount"] ?? null,
					call.args["quantity"] ?? null
				]),
				Arr.map(calls, () => [
					"market",
					amount.kind === "dollars" ? decimalText(2)(amount.dollars) : null,
					amount.kind === "shares" ? decimalText(6)(amount.shares) : null
				]),
				"a purchase is a market order for its dollars, a sale one for its lots' shares together"
			)
			assert.deepEqual(
				submitted,
				drawn.checked
					? { kind: "refused", refusal: { kind: "alert", alert: RECORDED_ALERT } }
					: expected,
				"the place answers an order sent, an approval waiting, or one refused"
			)
			const resent: Array<Call> = []
			const again = yield* robinhoodOf(scriptedPort([placeAnswer], resent)).resend({
				...drawn.order,
				tag
			})
			assert.deepEqual(
				Arr.map(resent, (call) => [call.tool, call.args["ref_id"] ?? null]),
				[["place_equity_order", tag]],
				"a place sent again goes out alone under the same tag, never reviewed a second time"
			)
			assert.deepEqual(
				again,
				expected,
				"a place sent again reads its answer as the first place does"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§5: review_equity_order before every place; any check aborts the order; a sale names its lots"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\treturn yield* Option.match(review.data.order_checks, {",
			replacement:
				"\t\treturn yield* Option.match(Option.filter(review.data.order_checks, () => false), {",
			why: "An order the review raised checks on is placed anyway."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\ttax_lots: Arr.map(trade.lots, (sold) => ({",
			replacement: "\t\t\t\ttax_lots: Arr.map(Arr.take(trade.lots, 1), (sold) => ({",
			why: "A sale names only its first lot, so the broker's default relief chooses which of the rest are sold."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "{ ...orderArgs(order), ref_id: order.tag }",
			replacement: "orderArgs(order)",
			why: "A place carries no idempotency key, so a retry of a lost call places the order twice."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\tresend: (order) => placeOf(port, order),",
			replacement:
				'\tresend: (order) =>\n\t\tEffect.andThen(call(port, "review_equity_order", orderArgs(order), ReviewAnswer), placeOf(port, order)),',
			why: "A place sent again after a lost answer is reviewed first against an account the first place already changed, and an order the broker made is read as refused."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: '\tAPPROVAL_STATE_PENDING: (approval) => ({ kind: "awaiting", approval }),',
			replacement:
				'\tAPPROVAL_STATE_PENDING: () => ({ kind: "refused", refusal: { kind: "expired" } }),',
			why: "An order waiting on the owner's approval is read as refused, and never declined at the window's end."
		}
	]
})

export const saleQuantityIsItsLotsTogether = property.explore(submitGen, {
	needs: {},
	situations: ["one lot", "several lots"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			if (drawn.order.trade.side === "buy") {
				return
			}
			const lots = drawn.order.trade.lots
			c.note(lots.length === 1 ? "one lot" : "several lots")
			const calls: Array<Call> = []
			yield* robinhoodOf(scriptedPort([reviewAnswerOf(drawn.order, true)], calls)).submit({
				...drawn.order,
				tag: tagOf(botTagOf(drawn))
			})
			const sent = yield* Schema.decodeUnknownEffect(
				Schema.Struct({
					quantity: Schema.BigDecimalFromString,
					tax_lots: Schema.Array(Schema.Struct({ quantity: Schema.BigDecimalFromString }))
				})
			)(Arr.getUnsafe(calls, 0).args)
			yield* agree(
				[
					["the sale's lots", BigDecimal.sumAll(Arr.map(lots, (sold) => sold.shares))],
					["the quantity sent", sent.quantity],
					[
						"the named lots' quantities",
						BigDecimal.sumAll(Arr.map(sent.tax_lots, (lot) => lot.quantity))
					]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "review_equity_order and place_equity_order: a sale's quantity is the sum of its tax_lots' quantities"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original:
				"\t\t\t\tquantity: sharesText(BigDecimal.sumAll(Arr.map(trade.lots, (sold) => sold.shares))),",
			replacement: "\t\t\t\tquantity: sharesText(Arr.headNonEmpty(trade.lots).shares),",
			why: "A sale asks for another quantity than its lots' shares together, which the broker refuses."
		}
	]
})

export const tagsWellFormed = property.explore(submitGen, {
	needs: {},
	situations: ["a buy", "a sell"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.order.trade.side === "buy" ? "a buy" : "a sell")
			const tag = tagOf(botTagOf(drawn))
			const decoded: string = yield* Schema.decodeEffect(OrderTag)(tag)
			assert.equal(
				decoded,
				expectedTag({ ...drawn, side: drawn.order.trade.side }),
				"the tag is rdx25-<date>-<cik>-buy, or rdx25-<date>-<cik>-sell-<part>"
			)
			assert.deepEqual(
				botTagOfRef(tag),
				Option.some(botTagOf(drawn)),
				"a tag reads back as the day, issuer, side and part it was made of"
			)
			assert.deepEqual(
				[botTagOfRef(`approval-${tag}`), botTagOfRef("rdx25-2026-02-30-0000320193-buy")],
				[Option.none(), Option.none()],
				"a tag whose date names no day, or a key that is no tag of the bot's, reads as none"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§5: tags rdx25-<date>-<cik>-buy and rdx25-<date>-<cik>-sell-<part>"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: 'const BOT_PREFIX = "rdx25-"',
			replacement: 'const BOT_PREFIX = "rdx25"',
			why: "Every tag runs its prefix into its date, so no idempotency key the bot sends is one its own pattern reads."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\tmatch[3] === undefined",
			replacement: "\t\t\t\ttrue",
			why: "Every sale's part reads back as a purchase, so a broker that checks a tag's side is told the wrong one."
		}
	]
})

export const listingsReadOverEveryPage = property.explore(pagesGen, {
	needs: {},
	situations: ["one page", "several pages", "an empty page", "the last page writes next empty"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.pages.length === 1 ? "one page" : "several pages")
			if (Arr.some(drawn.pages, (page) => page.length === 0)) {
				c.note("an empty page")
			}
			if (drawn.last === "empty") {
				c.note("the last page writes next empty")
			}
			const cursors = Arr.map(drawn.pages, (_, at) => `cursor-${String(at)}`)
			const calls: Array<Call> = []
			const broker = robinhoodOf(
				scriptedPort(
					Arr.map(drawn.pages, (names, at) =>
						pageOf(
							drawn.tool,
							names,
							at + 1 < drawn.pages.length ? Arr.get(cursors, at + 1) : Option.none(),
							drawn.last
						)
					),
					calls
				)
			)
			const read = yield* drawn.tool === "get_equity_positions"
				? Effect.map(
						broker.positions("500000000"),
						Arr.map((position) => position.symbol)
					)
				: drawn.tool === "get_equity_orders"
					? Effect.map(
							broker.orders("500000000", SINCE),
							Arr.map((order) => order.id)
						)
					: drawn.tool === "get_option_orders"
						? Effect.map(
								broker.optionOrders("500000000", SINCE),
								Arr.map((order) => order.id)
							)
						: Effect.map(
								broker.pending("500000000"),
								Arr.map((approval) => approval.id)
							)
			assert.deepEqual(read, Arr.flatten(drawn.pages), "every item of every page is read, in order")
			assert.deepEqual(
				Arr.map(calls, (call) => call.args["cursor"] ?? null),
				Arr.map(drawn.pages, (_, at) => (at === 0 ? null : Arr.getUnsafe(cursors, at))),
				"each page after the first is asked for by the cursor the page before named, and none after the last"
			)
		}),
	oracle: {
		kind: "specification",
		name: "the published schemas' next cursor: absent or empty on the last page"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\tcursor = next",
			replacement: "\t\t\tcursor = Option.none()",
			why: "Only the first page of a listing is read, so a lot, an order or an approval past it is never seen."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "onSome: (next) => ({ ...args, cursor: next })",
			replacement: "onSome: () => args",
			why: "Every page asks for the first again, so a listing past one page never ends."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\tnext.pipe(Option.filter(Str.isNonEmpty), Option.some)",
			replacement: "\t\t\tOption.some(next)",
			why: "A last page that writes its cursor empty is read as naming another, so the listing asks past its end."
		}
	]
})

export const ordersReadAsStated = property.explore(filledGen, {
	needs: {},
	situations: [
		"a buy with fees",
		"a sale with fees",
		"several executions",
		"no fill",
		"the agent's",
		"the owner's",
		"a reinvestment",
		"an order with its key",
		"an order without a key"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(
				drawn.placed === "agent"
					? "the agent's"
					: drawn.placed === "owner"
						? "the owner's"
						: "a reinvestment"
			)
			if (drawn.fills.length === 0) {
				c.note("no fill")
			} else if (BigDecimal.isPositive(drawn.fees)) {
				c.note(drawn.side === "buy" ? "a buy with fees" : "a sale with fees")
			}
			if (drawn.fills.length > 1) {
				c.note("several executions")
			}
			const [order] = yield* robinhoodOf(
				scriptedPort([written({ orders: [filledWire(drawn)] })], [])
			).orders("500000000", SINCE)
			assert.equal(
				order?.origin.kind,
				drawn.placed,
				"who initiated an order is read from the server's own fields"
			)
			c.note(Option.isSome(drawn.ref) ? "an order with its key" : "an order without a key")
			assert.deepEqual(
				Option.flatMap(Option.fromUndefinedOr(order), (one) => one.ref),
				drawn.ref,
				"the key an order is stored under is read as the broker writes it, none when it has none"
			)
			const shares = BigDecimal.sumAll(Arr.map(drawn.fills, (fill) => fill.shares))
			const spent = BigDecimal.sumAll(
				Arr.map(drawn.fills, (fill) => BigDecimal.multiply(fill.shares, fill.price))
			)
			yield* agree(
				[
					[
						"the executions",
						shares.pipe(
							Option.liftPredicate(BigDecimal.isPositive),
							Option.map((filled) => ({
								shares: filled,
								average: BigDecimal.round(BigDecimal.divideUnsafe(spent, filled), {
									scale: 6,
									mode: "half-even"
								}),
								fees: drawn.fees,
								executions: Arr.map(drawn.fills, (fill, at) => ({
									shares: fill.shares,
									price: fill.price,
									fees: at === 0 ? drawn.fees : ZERO
								}))
							}))
						)
					],
					["the order read", Option.flatMap(Option.fromUndefinedOr(order), (one) => one.filled)]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "get_equity_orders: cumulative_quantity, average_price, fees and executions, read as the broker writes them"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\t\tfees: wire.fees,",
			replacement: "\t\t\t\t\tfees: ZERO,",
			why: "An order's fees are dropped, so a purchase's basis and a sale's proceeds both leave them out."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\t\tshares: wire.cumulative_quantity,",
			replacement: "\t\t\t\t\tshares: BigDecimal.round(wire.cumulative_quantity, { scale: 2 }),",
			why: "A fill's fractional shares are rounded to the cent, so the ledger's shares drift from the broker's."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\tref: Option.fromUndefinedOr(wire.ref_id),",
			replacement: "\tref: Option.none(),",
			why: "An order's key is never read, so the bot cannot tell which of its orders a run placed and records none of them."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\tif (wire.agent_initiated) {",
			replacement: "\tif (false) {",
			why: "The bot's own orders read as another source's, so its fills never reach the ledger."
		}
	]
})

export const answersReadInEveryForm = property.exhaust(finite(formGen), {
	box: "all 3 MCP tool-result forms (structured content, JSON text content, and tool error)",
	needs: {},
	situations: ["structured", "text", "error"],
	check: (_resources, c) => (form) =>
		Effect.gen(function* () {
			c.note(form)
			const payload = RECORDED.get_equity_quotes
			const result = yield* resultOf(form, payload)
			const read = yield* Effect.exit(answerOf("robinhood", "get_equity_quotes", result))
			if (form === "error") {
				assert.equal(Exit.isFailure(read), true, "a tool error fails the call")
				return
			}
			assert.deepEqual(
				Exit.match(read, {
					onFailure: () => Option.none(),
					onSuccess: (answer) => Option.some(answer)
				}),
				Option.some(payload),
				"structured content and JSON text read as the same answer"
			)
			const quotes = yield* robinhoodOf(scriptedPort([payload], [])).quotes(["AAPL"])
			yield* agree(
				[
					[
						"the recorded answer",
						Arr.map(payload.data.results, (result) => {
							const prices = pricesOf(
								BigDecimal.fromStringUnsafe(result.quote.bid_price),
								BigDecimal.fromStringUnsafe(result.quote.ask_price)
							)
							return [
								result.symbol,
								prices.length === 2 ? "quoted" : prices.length === 1 ? "one-sided" : "closed",
								prices,
								Option.map(dayOf(result.close.date), (day) => [
									day,
									BigDecimal.fromStringUnsafe(result.close.price)
								])
							] as const
						})
					],
					[
						"the quotes read",
						Arr.map(quotes, (quote) => {
							const book = quote.book
							return [
								quote.symbol,
								book.kind,
								book.kind === "quoted"
									? [book.bid, book.ask]
									: book.kind === "one-sided"
										? [book.price]
										: [],
								Option.map(quote.close, (close) => [close.day, close.price])
							] as const
						})
					]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "MCP CallToolResult: structuredContent, else text content; isError fails; get_equity_quotes' close"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/oauth.ts",
			original: "\t\tif (answer.isError === true) {",
			replacement: "\t\tif (answer.isError === undefined) {",
			why: "Every answer without an error flag is read as an error, and a tool error is read as data."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\t\t\t\t\tclose: result.close",
			replacement: "\t\t\t\t\t\t\t\tclose: Option.none()",
			why: "The official close the quotes answer with is dropped, so no session's close is ever read."
		}
	]
})

export const closesReadOfTheirDay = property.explore(closeGen, {
	needs: {},
	situations: ["a close", "an interpolated close", "no close"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(
				Option.match(drawn.close, {
					onNone: () => "no close",
					onSome: (close) => (close.interpolated ? "an interpolated close" : "a close")
				})
			)
			const quotes = yield* robinhoodOf(scriptedPort([closeAnswerOf(drawn)], [])).quotes(["AAPL"])
			yield* agree(
				[
					[
						"the close written",
						Option.flatMap(drawn.close, (close) =>
							close.interpolated
								? Option.none()
								: Option.some({ day: close.day, price: close.price })
						)
					],
					["the close read", Option.flatMap(Arr.head(quotes), (quote) => quote.close)]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "get_equity_quotes: the official settled close of its date, an interpolated one being an earlier date's"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\tinterpolated: Schema.optionalKey(Schema.Literal(false))",
			replacement: "\t\tinterpolated: Schema.optionalKey(Schema.Boolean)",
			why: "A close carried forward from an earlier session is read as the close of the day it is dated."
		}
	]
})

export const totalReadToTheMicroDollar = property.explore(portfolioGen, {
	needs: {},
	situations: ["cash alone", "fractional holdings"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.holdings.length === 0 ? "cash alone" : "fractional holdings")
			const equity = BigDecimal.sumAll(
				Arr.map(drawn.holdings, (holding) => BigDecimal.multiply(holding.shares, holding.price))
			)
			const portfolio = yield* robinhoodOf(
				scriptedPort(
					[written(portfolioWire({ equity, cash: drawn.cash, buyingPower: drawn.cash }))],
					[]
				)
			).portfolio("500000000")
			yield* agree(
				[
					[
						"the broker's total to the micro-dollar",
						BigDecimal.round(BigDecimal.sum(equity, drawn.cash), {
							scale: DOLLAR_SCALE,
							mode: "half-even"
						})
					],
					["the total read", portfolio.total]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "get_portfolio's total_value, the broker's sum of fractional shares times prices, against the ledger's dollars: numeric(18, 6)"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original:
				'\t\t\t\ttotal: BigDecimal.round(answer.data.total_value, {\n\t\t\t\t\tscale: DOLLAR_SCALE,\n\t\t\t\t\tmode: "half-even"\n\t\t\t\t}),',
			replacement: "\t\t\t\ttotal: answer.data.total_value,",
			why: "An account holding fractional shares is valued past the micro-dollar, the ledger refuses the day's decision, and the tick sends no order."
		}
	]
})

export const optionAcquisitionsDetected = property.exhaust(finite(optionAcquisitionGen), {
	box: "all 160 combinations of option order state (10), fill status (2), leg side (2), option type (2), and position effect (2)",
	needs: {},
	situations: [
		"an opening long call",
		"an opening short put",
		"a closing leg",
		"a cancelled unfilled order"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			const open =
				drawn.state === "queued" ||
				drawn.state === "unconfirmed" ||
				drawn.state === "confirmed" ||
				drawn.state === "partially_filled" ||
				drawn.state === "pending_cancelled"
			const rightToAcquire =
				drawn.effect === "open" &&
				((drawn.optionType === "call" && drawn.side === "buy") ||
					(drawn.optionType === "put" && drawn.side === "sell"))
			if (drawn.effect === "close") {
				c.note("a closing leg")
			} else if (drawn.optionType === "call" && drawn.side === "buy") {
				c.note("an opening long call")
			} else if (drawn.optionType === "put" && drawn.side === "sell") {
				c.note("an opening short put")
			}
			if (!open && !drawn.filled) {
				c.note("a cancelled unfilled order")
			}
			const [order] = yield* robinhoodOf(
				scriptedPort([written({ orders: [optionAcquisitionWire(drawn)] })], [])
			).optionOrders("500000000", SINCE)
			assert.equal(
				order !== undefined && acquiresUnderlying(order),
				(drawn.filled || open) && rightToAcquire,
				"an option order acquires the underlying exactly when filled or working with an opening long call or short put"
			)
		}),
	oracle: {
		kind: "specification",
		name: "IRS §1091(a) and Rev. Rul. 85-87: opening long calls and short puts are contracts/options to acquire the underlying"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original:
				'\t\t\t((leg.optionType === "call" && leg.side === "buy") ||\n\t\t\t\t(leg.optionType === "put" && leg.side === "sell"))',
			replacement: '\t\t\t(leg.optionType === "call" && leg.side === "buy")',
			why: "An opening short put is not treated as an acquisition contract, letting a loss sale wash against it."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original:
				'\t(BigDecimal.isPositive(order.filled) || optionOrderPhaseOf(order).kind === "open") &&',
			replacement: "\tBigDecimal.isPositive(order.filled) &&",
			why: "An open working call order is ignored until filled, so a harvest today washes when the option fills."
		}
	]
})
