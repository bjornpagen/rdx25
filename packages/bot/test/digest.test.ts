/**
 * The digest's figures over the ledger (digest-figures.ts, §8.1, §8.2): each of the bot's fills the log holds measured
 * against the 15:30 mid its day decided for its issuer and side, a sale over every share its lots gave up, a fill no
 * decision holds not measured; the execution audit over the fills of the last twenty days with fills, naming its worst
 * order; and each target and holding weighed at its price over the account's total. Oracle: the drawn orders, fills,
 * prices and lots, and the window restated over them.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { slippage } from "@rdx25/core/execution"
import { issuerOfCik } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Effect, Option, Order } from "effect"
import { executionOf, fillDaysOf, fillsOf, weightsOf } from "#digest-figures.ts"
import { exact } from "#test/bot.fixtures.ts"
import { filledOf, fillsGen, TICKERS, heldWeightsGen } from "#test/digest.fixtures.ts"

export const fillsMeasuredAgainstTheirMid = property.explore(fillsGen, {
	needs: {},
	situations: [
		"a fill measured",
		"a sale over two lots",
		"a fill no decision holds",
		"two purchases of a day"
	],
	check:
		(_resources, c) =>
		({ orders, history, decided }) =>
			Effect.sync(() => {
				for (const event of history) {
					if (event.kind === "Sold" && event.lots.length > 1) {
						c.note("a sale over two lots")
					}
				}
				const filled = filledOf(orders)
				for (const { order } of filled) {
					c.note(order.decided ? "a fill measured" : "a fill no decision holds")
				}
				if (
					Arr.some(
						decided,
						(day) =>
							day.purchases.length > 1 &&
							Arr.some(filled, ({ order }) => order.day === day.day && order.side === "buy")
					)
				) {
					c.note("two purchases of a day")
				}
				assert.deepEqual(
					Arr.map(fillsOf(history, decided), (measured) => ({
						day: measured.day,
						issuer: measured.issuer,
						side: measured.filled.side,
						mid: exact(measured.filled.mid),
						fill: exact(measured.filled.fill),
						dollars: exact(measured.filled.dollars)
					})),
					Arr.flatMap(filled, ({ order, fill }) =>
						order.decided
							? [
									{
										day: order.day,
										issuer: issuerOfCik(order.cik),
										side: order.side,
										mid: exact(order.mid),
										fill: exact(fill.price),
										dollars: exact(fill.notional)
									}
								]
							: []
					),
					"each fill a decision holds is measured against its day's mid for its issuer and side, over every share it traded"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§8.2: each fill against the 15:30 mid its order was decided at, weighted by its dollars"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "Arr.findFirst(day.sales, (sale) => sale.cik === event.cik)",
			replacement: "Arr.findFirst(day.purchases, (sale) => sale.cik === event.cik)",
			why: "A sale is looked for among the day's purchases, so no sale's slippage is ever measured."
		},
		{
			file: "packages/bot/src/digest-figures.ts",
			original:
				'\t\t\t\t\t\t\t\tside: "sell",\n\t\t\t\t\t\t\t\tmid: sale.mid,\n\t\t\t\t\t\t\t\tfill: event.price,\n\t\t\t\t\t\t\t\tdollars: event.notional',
			replacement:
				'\t\t\t\t\t\t\t\tside: "sell",\n\t\t\t\t\t\t\t\tmid: sale.mid,\n\t\t\t\t\t\t\t\tfill: event.price,\n\t\t\t\t\t\t\t\tdollars: event.price',
			why: "A sale weighs its price per share instead of its notional dollars, so a large sale counts no more than a small one in the weighted slippage."
		},
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "Arr.findFirst(day.purchases, (purchase) => purchase.cik === event.cik)",
			replacement: "Arr.head(day.purchases)",
			why: "A purchase is measured against the mid of the day's first purchase, another issuer's, so its slippage is noise."
		}
	]
})

export const executionOverTheLastTwentyDays = property.explore(fillsGen, {
	needs: {},
	situations: ["more than twenty days with fills", "a day without a fill", "no fill measured"],
	check:
		(_resources, c) =>
		({ orders, history, decided }) =>
			Effect.sync(() => {
				const filled = filledOf(orders)
				const fillDays = Arr.dedupe(Arr.map(filled, ({ order }) => order.day))
				if (fillDays.length > 20) {
					c.note("more than twenty days with fills")
				}
				if (fillDays.length < Arr.dedupe(Arr.map(orders, (order) => order.day)).length) {
					c.note("a day without a fill")
				}
				const window = Arr.take(Arr.reverse(fillDays), 20)
				const read = fillDaysOf(history)
				const execution = executionOf(
					fillsOf(
						history,
						Arr.filter(decided, (day) => Arr.contains(read, day.day))
					),
					TICKERS
				)
				const measured = Arr.flatMap(filled, ({ order, fill }) =>
					order.decided && Arr.contains(window, order.day)
						? [
								[
									Option.getOrThrow(Option.fromUndefinedOr(TICKERS.get(issuerOfCik(order.cik)))),
									slippage(order.side, order.mid, fill.price)
								] as const
							]
						: []
				)
				if (measured.length === 0) {
					c.note("no fill measured")
				}
				assert.equal(
					Option.match(execution, { onNone: () => 0, onSome: (audit) => audit.orders }),
					measured.length,
					"the audit reads every fill a decision holds of the last twenty days with fills, and none before"
				)
				assert.deepEqual(
					Option.map(execution, (audit) => audit.worst.ticker),
					Option.map(
						Arr.head(
							Arr.sort(
								measured,
								Order.flip(
									Order.mapInput(Order.Number, ([, bps]: (typeof measured)[number]) => bps)
								)
							)
						),
						([ticker]) => ticker
					),
					"the worst order named is the one whose slippage is the window's worst"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§8.2: execution over the last 20 trading days with fills, its worst order named"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "\t\t\tOrder.flip(Order.Number)",
			replacement: "\t\t\tOrder.Number",
			why: "The audit reads the oldest twenty days with fills, so a month of bad fills never shows."
		},
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "\t\tSLIPPAGE_DAYS\n",
			replacement: "\t\tSLIPPAGE_DAYS + 1\n",
			why: "The audit reads a day past its twenty, so the slippage the owner compares to the backtest's covers another window."
		},
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "tickers.get(Arr.max(some, bySlippage).issuer)",
			replacement: "tickers.get(Arr.headNonEmpty(some).issuer)",
			why: "The worst order named is the first measured, not the one that slipped most, so the owner chases the wrong ticker."
		}
	]
})

export const weightsAtTheirPrices = property.explore(heldWeightsGen, {
	needs: {},
	situations: ["a holding beside the targets", "an issuer with no price", "a target not held"],
	check:
		(_resources, c) =>
		({ targets, lots, book, prices, total }) =>
			Effect.sync(() => {
				const targeted = new Map(targets)
				const held = Arr.dedupe(Arr.map(lots, (lot) => lot.issuer))
				if (Arr.some(held, (issuer) => !targeted.has(issuer))) {
					c.note("a holding beside the targets")
				}
				if (Arr.some(targets, ([issuer]) => !Arr.contains(held, issuer))) {
					c.note("a target not held")
				}
				const shown = Arr.dedupe([...Arr.map(targets, ([issuer]) => issuer), ...held])
				if (Arr.some(shown, (issuer) => !prices.has(issuer))) {
					c.note("an issuer with no price")
				}
				assert.deepEqual(
					weightsOf(targets, book, prices, TICKERS, total),
					Arr.flatMap(shown, (issuer) =>
						Option.toArray(
							Option.map(Option.fromUndefinedOr(prices.get(issuer)), (price) => ({
								ticker: Option.getOrThrow(Option.fromUndefinedOr(TICKERS.get(issuer))),
								target: targeted.get(issuer) ?? 0,
								held: BigDecimal.toNumberUnsafe(
									BigDecimal.divideUnsafe(
										BigDecimal.multiply(
											BigDecimal.sumAll(
												Arr.flatMap(lots, (lot) => (lot.issuer === issuer ? [lot.shares] : []))
											),
											price
										),
										total
									)
								)
							}))
						)
					),
					"each target and holding with a price weighs its shares at that price over the account's total"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§8.1: target against held weights, the ledger's shares at their prices over the total"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/digest-figures.ts",
			original:
				"\t\t\t\t\t\theld: ratio(BigDecimal.multiply(quantity(book, issuer), price), total)",
			replacement: "\t\t\t\t\t\theld: ratio(quantity(book, issuer), total)",
			why: "A holding's weight reads its share count over the account's dollars, so the digest shows the index wildly off target."
		},
		{
			file: "packages/bot/src/digest-figures.ts",
			original: "\t\tArr.dedupe([...Arr.map(targets, ([issuer]) => issuer), ...holdings(book)]),",
			replacement: "\t\tArr.map(targets, ([issuer]) => issuer),",
			why: "A holding the index no longer targets goes unshown, so the owner never sees what is left to sell."
		}
	]
})
