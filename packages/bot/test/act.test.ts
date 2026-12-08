/**
 * The bot's own orders, known by the key the broker stores each under (act.ts, §5): an order the bot placed by the tag
 * it sent as `ref_id`, its place answered or not, one placed from a trade approval by the approval's id, one an earlier
 * run sent as the ledger's answer to it says, and never by its ticker and side; each part claimed in the ledger before
 * it goes out, so a part an earlier run answered is not sent again, and one it left unanswered is sent again under its
 * tag, never reviewed afresh; every answer recorded; and a place whose answer was lost sent again under its tag until
 * the broker answers with what it made of it. Oracle: the orders each drawn part became, where each part stood in the
 * ledger and what the broker answers it, all by construction.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Clock, Effect, Option } from "effect"
import { ordersOfSubmissions, place, settle } from "#act.ts"
import { LedgerStore } from "#store.ts"
import {
	ACCOUNT,
	brokerOf,
	claimedGen,
	DAY,
	expectedOf,
	INSTANT,
	ledgerOf,
	marketOf,
	placingBrokerOf,
	recordedOf,
	RUN,
	shapeOf,
	submittedGen,
	unansweredGen
} from "#test/act.fixtures.ts"

export const ordersFoundByTheirKey = property.explore(submittedGen, {
	needs: {},
	situations: [
		"an order placed directly",
		"an order from an approval",
		"an order an earlier run sent",
		"a decoy of the same ticker and side"
	],
	check:
		(_resources, c) =>
		({ submissions, final, became }) =>
			Effect.sync(() => {
				for (const [submission, ids] of Arr.zip(submissions, became)) {
					if (ids.length > 0) {
						c.note(
							submission.placement.kind === "awaiting"
								? "an order from an approval"
								: submission.placement.kind === "already"
									? "an order an earlier run sent"
									: "an order placed directly"
						)
					}
				}
				if (final.length > Arr.flatten(became).length) {
					c.note("a decoy of the same ticker and side")
				}
				assert.deepEqual(
					Arr.map(ordersOfSubmissions(submissions, final), ([, orders]) =>
						Arr.map(orders, (order) => order.id)
					),
					Arr.map(became, (ids) => Arr.copy(ids)),
					"each part claims exactly the order the broker answered it with, by its id, or the one stored under its approval's id"
				)
			}),
	oracle: {
		kind: "specification",
		name: "get_equity_orders' ref_id: an approval's id, never the ref_id placed with; place_equity_order answers the order's id"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/act.ts",
			original: '\t\t\treturn Option.some({ kind: "approved", approval: placement.approval })',
			replacement: '\t\t\treturn Option.some({ kind: "order", id: submission.market.tag })',
			why: "An order the owner approved is looked for under the tag the bot sent, which it never carries, so its fill goes unreported."
		},
		{
			file: "packages/bot/src/act.ts",
			original: '\t\t\treturn Option.some({ kind: "order", id: placement.id })',
			replacement: '\t\t\treturn Option.some({ kind: "order", id: submission.market.tag })',
			why: "An order the broker placed at once is looked for under the tag the bot sent, which no order carries, so a day that traded reports nothing filled and sends no email."
		},
		{
			file: "packages/bot/src/act.ts",
			original: "\t\t\treturn order.id === stored.id",
			replacement: "\t\t\treturn Option.contains(order.ref, stored.id)",
			why: "An order is looked for by its ref_id, which the broker sets to an approval's id, so no order the broker placed at once is ever found."
		},
		{
			file: "packages/bot/src/act.ts",
			original: '\t\t\treturn Option.some({ kind: "order", id: answer.order })',
			replacement: "\t\t\treturn Option.none()",
			why: "An order an earlier run placed is never found, so a rerun never reports its fill."
		},
		{
			file: "packages/bot/src/act.ts",
			original: '\t\t\treturn Option.some({ kind: "approved", approval: answer.approval })',
			replacement: '\t\t\treturn Option.some({ kind: "order", id: answer.approval })',
			why: "An order the owner approved from an earlier run's part is looked for under the part's tag, so a rerun never reports its fill."
		}
	]
})

export const eachPartSentOnce = property.explore(claimedGen, {
	needs: {},
	situations: [
		"a part no run claimed",
		"a part an earlier run answered",
		"a part an earlier run left unanswered",
		"a later part left unanswered after an earlier one answered",
		"a review that failed",
		"a place whose answer was lost",
		"a sale in parts"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			for (const claimed of drawn.parts) {
				c.note(
					claimed.prior.kind === "unclaimed"
						? "a part no run claimed"
						: claimed.prior.kind === "answered"
							? "a part an earlier run answered"
							: "a part an earlier run left unanswered"
				)
				if (claimed.prior.kind !== "answered" && claimed.reply.kind === "review failed") {
					c.note("a review that failed")
				}
				if (claimed.prior.kind !== "answered" && claimed.reply.kind === "place unanswered") {
					c.note("a place whose answer was lost")
				}
				if (claimed.part.key.part > 0) {
					c.note("a sale in parts")
				}
				if (
					claimed.prior.kind === "unanswered" &&
					Arr.some(
						drawn.parts,
						(other) =>
							other.prior.kind === "answered" &&
							other.part.key.cik === claimed.part.key.cik &&
							other.part.key.part < claimed.part.key.part
					)
				) {
					c.note("a later part left unanswered after an earlier one answered")
				}
			}
			const ledger = ledgerOf(drawn.decided, drawn.parts)
			const broker = placingBrokerOf(drawn.parts)
			const submissions = yield* place(
				broker.broker,
				ACCOUNT,
				DAY,
				RUN,
				ledger.record,
				Arr.map(drawn.parts, (claimed) => claimed.part),
				drawn.decided.pairing
			).pipe(Effect.provideService(LedgerStore, ledger.store))
			assert.deepEqual(
				Arr.map(submissions, (submission) => shapeOf(submission.placement)),
				Arr.map(drawn.parts, expectedOf),
				"a part an earlier run answered keeps its answer, and every other part comes to what the broker answers it"
			)
			assert.deepEqual(
				Arr.map(drawn.parts, (claimed) => broker.calls(claimed.part.tag)),
				Arr.map(drawn.parts, (claimed) => {
					switch (claimed.prior.kind) {
						case "unclaimed":
							return [["submit", marketOf(claimed.part)] as const]
						case "answered":
							return []
						case "unanswered":
							return [["resend", marketOf(claimed.part)] as const]
					}
				}),
				"a part this run claims is reviewed and placed once, one an earlier run left unanswered is sent again under its tag, and one it answered is not sent, each sale naming the broker lots its lots pair with"
			)
			assert.deepEqual(
				ledger.answered(),
				Arr.flatMap(drawn.parts, recordedOf),
				"the ledger records every answer the broker gave this run, and nothing for a part it did not answer"
			)
			const sides = Arr.map(broker.moments(), (moment) => moment.side)
			assert.deepEqual(
				sides,
				[
					...Arr.filter(sides, (side) => side === "sell"),
					...Arr.filter(sides, (side) => side === "buy")
				],
				"every sale is answered before any purchase is sent"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§5 and place_equity_order's ref_id: each part claimed once a day, sent again only under its tag, sells first"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/act.ts",
			original: "\t\t\t\t\t\tEffect.result(held ? broker.submit(market) : broker.resend(market)),",
			replacement: "\t\t\t\t\t\tEffect.result(broker.submit(market)),",
			why: "A part an earlier run sent and never heard back on is reviewed afresh against an account the first place already changed."
		},
		{
			file: "packages/bot/src/act.ts",
			original: "\tone.cik === other.cik && one.side === other.side && one.part === other.part",
			replacement: "\tone.cik === other.cik && one.side === other.side",
			why: "A sale's later part an earlier run left unanswered reads its first part's answer and never goes out."
		},
		{
			file: "packages/bot/src/act.ts",
			original: '\t\t\treturn Option.some({ kind: "refused", refusal: placement.refusal.kind })',
			replacement: "\t\t\treturn Option.none()",
			why: "A refusal goes unrecorded, so the ledger holds a claimed part with no answer and a rerun sends it again."
		},
		{
			file: "packages/bot/src/act.ts",
			original: "\t\tlot: Option.getOrThrow(Option.fromUndefinedOr(pairing.get(relief.lot))),",
			replacement: "\t\tlot: relief.lot,",
			why: "A sale names the ledger's lots, which the broker does not know, so every sale is refused."
		},
		{
			file: "packages/bot/src/act.ts",
			original: '\tconst sold = yield* sideOf("sell")\n\tconst bought = yield* sideOf("buy")',
			replacement:
				'\tconst [sold, bought] = yield* Effect.all([sideOf("sell"), sideOf("buy")], { concurrency: "unbounded" })',
			why: "Purchases go out beside the sales, so the broker reviews a purchase before the day's sales are in (§5: sells first)."
		}
	]
})

export const unansweredPlacesResolved = property.explore(unansweredGen, {
	needs: {},
	situations: [
		"an order placed though its answer was lost",
		"an approval granted though its answer was lost",
		"an approval declined though its answer was lost",
		"nothing made though its answer was lost",
		"a place sent again lost too"
	],
	check: (_resources, c) => (parts) =>
		Effect.gen(function* () {
			for (const part of parts) {
				for (const made of Option.toArray(part.made)) {
					c.note(`${made} though its answer was lost`)
					if (part.lost > 0) {
						c.note("a place sent again lost too")
					}
				}
			}
			const settled = yield* settle(
				brokerOf(parts),
				ACCOUNT,
				DAY,
				Arr.map(parts, (part) => part.submission)
			).pipe(Effect.provideService(Clock.Clock, INSTANT))
			assert.deepEqual(
				Arr.map(ordersOfSubmissions(settled.submissions, settled.orders), ([, orders]) =>
					Arr.map(orders, (order) => order.id)
				),
				Arr.map(parts, (part) => Arr.copy(part.became)),
				"each part claims the order the broker made of it, its place answered or not"
			)
		}),
	oracle: {
		kind: "specification",
		name: "place_equity_order's ref_id: a place sent again answers the order or the approval it already made"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/act.ts",
			original: '\t\tsubmission.placement.kind === "unknown"',
			replacement: "\t\tfalse",
			why: "A place whose answer was lost is never sent again, so an order the owner approved from it is never found and its fill goes unreported."
		},
		{
			file: "packages/bot/src/act.ts",
			original: "\t\tif (settled(seen) && answered(resolved)) {",
			replacement: "\t\tif (settled(seen)) {",
			why: "The settle stops once the orders are done though a place sent again was lost too, so what it made stays unknown."
		},
		{
			file: "packages/bot/src/act.ts",
			original: "\t\t\tplaceUnanswered(failure)",
			replacement: "\t\t\tfalse",
			why: "A place sent again and lost again is read as never sent, so the approval it made is never found."
		}
	]
})
