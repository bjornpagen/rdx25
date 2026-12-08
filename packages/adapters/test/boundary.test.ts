/**
 * The adapters' boundary fails closed: every answer of a Robinhood tool with one value the adapter reads
 * broken (a share count or price zero, negative, not finite or in an exponent, a string where a number goes or the
 * reverse, a field missing or null, an instant that names no moment, a bar beginning at no UTC midnight, a selectable
 * lot without its cost, a state outside its roster), its shape broken (a fill without a price, a place
 * answering neither an order nor an approval, the answer wrapped, emptied or replaced) or
 * its MCP result broken (a tool error, text that is no JSON) fails the call with the adapter's typed error and yields no
 * value; every well-formed answer, written as Robinhood's live server writes it and conforming to its published schema
 * (giant lists, locked quotes, crossed, one-sided and closed books, official closes, syncing lots, today's synthesized bar and the
 * answers recorded from the live server among them), decodes. Oracles:
 * Robinhood's published tool schemas and the MCP result's own form.
 */
import { assert } from "@bjornpagen/testing/assert"
import { aimed } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Effect, Exit, Option, Schema } from "effect"
import { McpFailed } from "#oauth.ts"
import { conformance } from "#robinhood-wire.ts"
import { placeUnanswered, RobinhoodAnswerUnexpected, robinhoodOf } from "#robinhood.ts"
import {
	answerBroken,
	atOrBelowZero,
	barPastMidnight,
	barPastMidnightGen,
	belowZeroGen,
	brokenResult,
	brokenRobinhoodGen,
	cleanOther,
	crossFieldBroken,
	crossFieldGen,
	portAnswering,
	robinhoodCall,
	unknownApprovalGen,
	unknownState,
	unknownStateGen,
	wholeResult,
	wholeRobinhoodGen
} from "#test/boundary.fixtures.ts"

export const robinhoodFailsClosed = property.explore(
	aimed(brokenRobinhoodGen, [
		["an unknown order state", unknownStateGen],
		["an unknown approval state", unknownApprovalGen],
		["an unpriced fill", crossFieldGen("an unpriced fill")],
		["neither an order nor an approval", crossFieldGen("neither an order nor an approval")],
		["a price or share count at or below zero", belowZeroGen],
		["a bar beginning past midnight", barPastMidnightGen]
	]),
	{
		needs: {},
		situations: [
			"a value broken",
			"a shape broken",
			"an MCP result broken",
			"a price or share count at or below zero",
			"an unknown order state",
			"an unknown approval state",
			"an unpriced fill",
			"neither an order nor an approval",
			"a bar beginning past midnight",
			"a review unanswered",
			"a place unanswered"
		],
		check:
			(_resources, c) =>
			({ tool, built, breaker }) =>
				Effect.gen(function* () {
					c.note(
						breaker.kind === "value"
							? "a value broken"
							: breaker.kind === "shape"
								? "a shape broken"
								: "an MCP result broken"
					)
					for (const roster of Option.toArray(unknownState(breaker))) {
						c.note(roster === "order" ? "an unknown order state" : "an unknown approval state")
					}
					for (const rule of Option.toArray(crossFieldBroken(breaker))) {
						c.note(rule)
					}
					if (atOrBelowZero(breaker)) {
						c.note("a price or share count at or below zero")
					}
					if (barPastMidnight(breaker)) {
						c.note("a bar beginning past midnight")
					}
					const broken = yield* brokenResult(built, breaker)
					const service = robinhoodOf(portAnswering("robinhood", tool, broken, cleanOther))
					const answered = yield* Effect.exit(robinhoodCall(service, tool))
					const failure = Exit.findErrorOption(answered)
					assert.ok(Exit.isFailure(answered), `a broken answer of ${tool} yields no value`)
					assert.ok(
						answerBroken(breaker)
							? Option.exists(failure, Schema.is(RobinhoodAnswerUnexpected))
							: Option.exists(failure, Schema.is(McpFailed)),
						`a broken ${breaker.kind} of ${tool} fails as the adapter's typed error`
					)
					if (tool === "review_equity_order" || tool === "place_equity_order") {
						c.note(tool === "place_equity_order" ? "a place unanswered" : "a review unanswered")
						assert.deepEqual(
							Option.map(failure, placeUnanswered),
							Option.some(tool === "place_equity_order"),
							"a submit broken at its place may have placed the order, one broken at its review placed nothing"
						)
					}
				}),
		oracle: {
			kind: "specification",
			name: "Robinhood's published tool schemas, each share count and price above zero, and MCP's result form"
		},
		kept: [],
		kills: [
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "=> failure.tool === PLACE_TOOL",
				replacement: "=> true",
				why: "A submit whose review failed is read as one the broker may have placed, and its place is sent again without the review."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "=> failure.tool === PLACE_TOOL",
				replacement: "=> false",
				why: "A place whose answer was lost is read as never sent, so an order the broker filled is reported unfilled."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "const Positive = Decimal.check(Schema.isGreaterThanBigDecimal(ZERO))",
				replacement: "const Positive = Decimal",
				why: "A zero or negative share count or price crosses the boundary."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "\tstate: Schema.Literals(ORDER_STATES),",
				replacement: "\tstate: Schema.String,",
				why: "An order state outside the roster is read as if the bot knew what it meant."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "\tstate: Schema.Literals(APPROVAL_STATES),",
				replacement: "\tstate: Schema.String,",
				why: "An approval state outside the roster is read as one the bot knows, and an order waits on it forever."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original: "\t\taverage_price: Positive,",
				replacement: "\t\taverage_price: Schema.NullOr(Positive),",
				why: "A fill without a price is read as no fill, and its shares never reach the ledger."
			},
			{
				file: "packages/adapters/src/robinhood.ts",
				original:
					"\t\tSchema.Struct({ order: Schema.optionalKey(Schema.Null), approval: ApprovalWire }).pipe(",
				replacement:
					"\t\tSchema.Struct({ order: Schema.optionalKey(Schema.Null), approval: Schema.optionalKey(ApprovalWire) }).pipe(",
				why: "A place that answers neither an order nor an approval is read as sent, so the bot waits on nothing."
			},
			{
				file: "packages/adapters/src/time.ts",
				original:
					'DateTime.toEpochMillis(begins) % DAY_MILLIS === 0 || "a bar beginning at a UTC midnight"',
				replacement: 'true || "a bar beginning at a UTC midnight"',
				why: "A bar that begins at New York's midnight is labelled with its UTC date's characters, a day off."
			}
		]
	}
)

export const robinhoodReadsWhole = property.explore(wholeRobinhoodGen, {
	needs: {},
	situations: [
		"a giant list",
		"an empty list",
		"a locked quote",
		"a crossed book",
		"a one-sided book",
		"a closed book",
		"today's bar",
		"a syncing lot",
		"an approval",
		"a review with checks",
		"an answer recorded from the live server"
	],
	check:
		(_resources, c) =>
		({ tool, built, giant }) =>
			Effect.gen(function* () {
				if (giant) {
					c.note("a giant list")
				}
				if (Option.contains(built.items, 0)) {
					c.note("an empty list")
				}
				for (const trait of built.traits) {
					c.note(trait)
				}
				assert.deepEqual(
					conformance(tool, "output", built.answer),
					Option.none(),
					`the drawn answer of ${tool} conforms to Robinhood's published schema`
				)
				const whole = yield* wholeResult(built)
				const service = robinhoodOf(portAnswering("robinhood", tool, whole, cleanOther))
				const answered = yield* Effect.exit(robinhoodCall(service, tool))
				assert.ok(Exit.isSuccess(answered), `a well-formed answer of ${tool} decodes`)
				for (const items of Option.toArray(built.items)) {
					const value = Exit.isSuccess(answered) ? answered.value : null
					assert.equal(
						Arr.isArray(value) ? value.length : -1,
						items,
						"every item the answer lists is read, and only those"
					)
				}
			}),
	oracle: {
		kind: "specification",
		name: "Robinhood's published tool schemas: a well-formed answer is read whole"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "BigDecimal.isLessThanOrEqualTo(book.bid, book.ask) ||",
			replacement: "BigDecimal.isLessThan(book.bid, book.ask) ||",
			why: "A locked quote, bid equal to ask, is refused and the day halts for no reason."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original:
				'\t\t\t\t\tkind: BigDecimal.isGreaterThan(bidPrice, askPrice) ? "crossed" : "quoted",',
			replacement: '\t\t\t\t\tkind: "quoted",',
			why: "A crossed book, which the overnight session leaves, is read as quoted and refused, and the whole tick crashes."
		},
		{
			file: "packages/adapters/src/robinhood.ts",
			original: "\t\t\t\t\t\t\tbar.interpolated === true",
			replacement: "\t\t\t\t\t\t\tfalse",
			why: "Today's bar, synthesized from yesterday's close before the day closes, is read as today's close."
		},
		{
			file: "packages/adapters/src/time.ts",
			original:
				'"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}(:[0-9]{2}(\\\\.[0-9]{1,9})?)?(Z|[+-][0-9]{2}:[0-9]{2})$"',
			replacement:
				'"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}(:[0-9]{2}(\\\\.[0-9]{1,6})?)?(Z|[+-][0-9]{2}:[0-9]{2})$"',
			why: "The server's nanosecond timestamps are refused, so no quote or order reads."
		}
	]
})
