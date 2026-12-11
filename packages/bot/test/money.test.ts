/**
 * The tick's money path, pure (decision.ts, gates.ts, record.ts): a market shut at the tick (a holiday, or the hours
 * after an early close) decides nothing; purchases never spend past the settled cash less the IPO reserve, and a
 * deficit buys nothing and holds the day; every sale names the broker lots its ledger lots pair with, at the broker's
 * precision, and a sale filled in full is recorded relieving exactly the lots it named; the reconcile pairs lot by lot
 * exactly when a pairing exists; a fill of the bot's own reaches the ledger exactly once; and a recorded sale realizes
 * its proceeds less its lots' cost. Oracles: §5, §6.1 and §8 as stated, each restated over the drawn case.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { orderPhaseOf } from "@rdx25/adapters/robinhood"
import {
	addDays,
	dayOf,
	DOLLAR_SCALE,
	EMPTY_BOOK,
	lotOfEvent,
	type LotId,
	sharesOf,
	ZERO
} from "@rdx25/core/model"
import { applyEvent } from "@rdx25/core/tax"
import { eventOf } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Effect, Option, Result } from "effect"
import { BASIS_BOUND, lotsReconciled } from "#gates.ts"
import type { BrokerLot } from "#inputs.ts"
import { type Known, nearLossSales, realizedBySale, recordFills } from "#record.ts"
import { bookOf, brokerLotOf, CIKS, cents, exact, ISSUERS } from "#test/bot.fixtures.ts"
import {
	adoptedOf,
	DEEP_LOTS,
	DEEP_BOOK,
	decided,
	filledOf,
	inputsGen,
	lotsGen,
	multiExecGen,
	multiFilledOf,
	nearLossGen,
	NOTHING_KNOWN,
	orderings,
	ordersGen,
	orderOf,
	ordersOf,
	POLICY,
	placesOf,
	reliefsOf,
	saleGen,
	sameLot,
	CASH_DEFICIT,
	solverNeed,
	TICKERS
} from "#test/money.fixtures.ts"

export const closedDayDecidesNothing = property.explore(inputsGen, {
	needs: { solver: solverNeed },
	situations: ["a holiday", "a day closed early", "an open day"],
	check:
		(resources, c) =>
		({ inputs, traded }) =>
			Effect.gen(function* () {
				const solver = yield* resources.solver
				const decision = yield* decided(solver, inputs)
				c.note(
					traded === "open"
						? "an open day"
						: traded === "holiday"
							? "a holiday"
							: "a day closed early"
				)
				assert.equal(
					decision.kind,
					traded === "open" ? "decided" : "closed",
					"a day the market traded at the tick is decided; one shut at the tick is closed, with no gate and no order"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§3.3 and §8: a day is decided only when the market traded within the freshness limit of the tick"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/decision.ts",
			original: "\tif (!trading(inputs)) {",
			replacement: "\tif (false) {",
			why: "A holiday is decided as a trading day: its stale quotes advance the membership and price orders."
		},
		{
			file: "packages/bot/src/gates.ts",
			original:
				"\t\t\tDuration.isLessThanOrEqualTo(ageOf(inputs.now, last), freshness(inputs.ops))",
			replacement: "\t\t\tDuration.isLessThanOrEqualTo(ageOf(inputs.now, last), Duration.days(1))",
			why: "After an early close the tick reads the day's 13:00 trades as trading and holds the day on its stale quotes, a false alarm."
		}
	]
})

export const ordersFitTheAccount = property.explore(inputsGen, {
	needs: { solver: solverNeed },
	situations: ["a sale", "a purchase", "a purchase with cash reserved"],
	check:
		(resources, c) =>
		({ inputs }) =>
			Effect.gen(function* () {
				const solver = yield* resources.solver
				const decision = yield* decided(solver, inputs)
				const orders = ordersOf(decision)
				const lots = Arr.flatMap(orders, (order) => (order.kind === "sell" ? order.lots : []))
				const bought = Arr.flatMap(orders, (order) => (order.kind === "buy" ? [order.dollars] : []))
				if (lots.length > 0) {
					c.note("a sale")
				}
				if (bought.length > 0) {
					c.note(
						BigDecimal.isPositive(inputs.reserved) ? "a purchase with cash reserved" : "a purchase"
					)
				}
				assert.deepEqual(
					[
						...Arr.filter(lots, (relief) => placesOf(relief.shares) > 6),
						...Arr.filter(bought, (dollars) => placesOf(dollars) > 2)
					],
					[],
					"a lot's shares are to the millionth and a purchase's dollars to the cent, as the broker takes them"
				)
				const soldProceeds = BigDecimal.sumAll(
					Arr.flatMap(orders, (order) =>
						order.kind === "sell"
							? [
									BigDecimal.round(
										sharesOf(order).pipe(
											BigDecimal.multiply(order.mid),
											BigDecimal.multiply(
												BigDecimal.fromNumberUnsafe(Math.exp(-inputs.policy.decision.kappa))
											)
										),
										{ scale: DOLLAR_SCALE, mode: "half-even" }
									)
								]
							: []
					)
				)
				const spendable =
					inputs.buyingPower.kind === "available"
						? inputs.buyingPower.dollars.pipe(
								BigDecimal.sum(soldProceeds),
								BigDecimal.subtract(inputs.reserved),
								BigDecimal.max(ZERO)
							)
						: ZERO
				assert.ok(
					BigDecimal.isLessThanOrEqualTo(BigDecimal.sumAll(bought), spendable),
					`purchases of ${BigDecimal.format(BigDecimal.sumAll(bought))} stay within ${BigDecimal.format(spendable)} available buying power plus sale proceeds less the IPO reserve`
				)
			}),
	oracle: {
		kind: "specification",
		name: "§5: buy with unleveraged buying power plus limited-margin sale proceeds less the IPO reserve, at the broker's precision"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/decision.ts",
			original:
				"): BigDecimal.BigDecimal => BigDecimal.subtract(cash, BigDecimal.min(reserved, cash))",
			replacement: "): BigDecimal.BigDecimal => cash",
			why: "Purchases spend the cash an IPO request holds back, and the request goes unfunded."
		}
	]
})

export const deficitHoldsTheDay = property.explore(inputsGen, {
	needs: { solver: solverNeed },
	situations: ["a deficit", "available buying power"],
	check:
		(resources, c) =>
		({ inputs }) =>
			Effect.gen(function* () {
				const solver = yield* resources.solver
				const decision = yield* decided(solver, inputs)
				if (decision.kind === "closed") {
					return
				}
				c.note(inputs.buyingPower.kind === "deficit" ? "a deficit" : "available buying power")
				const owed = Arr.flatMap(
					decision.verdict.kind === "held" ? decision.verdict.gates : [],
					(failure) => (failure.gate === CASH_DEFICIT ? [exact(failure.owed)] : [])
				)
				assert.deepEqual(
					owed,
					inputs.buyingPower.kind === "deficit" ? [exact(inputs.buyingPower.owed)] : [],
					"a day that owes buying power is held on the deficit, naming what it owes exactly, and only such a day"
				)
				if (inputs.buyingPower.kind === "deficit") {
					assert.deepEqual(decision.orders, [], "a day that owes buying power decides no order")
				}
			}),
	oracle: {
		kind: "specification",
		name: "§5.1: a deficit is never spendable buying power; the day holds on it, plainly, until it is cleared"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/decision.ts",
			original: '\t\t\treturn [{ gate: "cash-deficit", owed: solved.owed }]',
			replacement: "\t\t\treturn []",
			why: "A day that owes cash passes every gate with nothing decided, and the deficit goes unreported."
		}
	]
})

export const salesNameTheirLots = property.explore(inputsGen, {
	needs: { solver: solverNeed },
	situations: ["a sale of one lot", "a sale across lots", "an issuer of several lots paired"],
	check:
		(resources, c) =>
		({ inputs }) =>
			Effect.gen(function* () {
				const solver = yield* resources.solver
				const decision = yield* decided(solver, inputs)
				if (decision.kind === "closed" || decision.verdict.kind === "held") {
					return
				}
				const pairing = decision.verdict.pairing
				const broker = new Map<string, BrokerLot>(
					Arr.map(inputs.brokerLots, (lot) => [lot.id, lot] as const)
				)
				const drawn = Arr.flatMap(inputs.book.positions, (position) =>
					Arr.flatMap(position.lots, (lot) =>
						lot.holding.pipe(
							Option.map((holding) => ({
								id: lot.id,
								issuer: position.issuer,
								holding
							})),
							Option.toArray
						)
					)
				)
				if (
					Arr.some(
						drawn,
						(lot) => Arr.filter(drawn, (other) => other.issuer === lot.issuer).length > 1
					)
				) {
					c.note("an issuer of several lots paired")
				}
				const partnerOf = (lot: LotId) =>
					Option.flatMap(Option.fromUndefinedOr(pairing.get(lot)), (id) =>
						Option.fromUndefinedOr(broker.get(id))
					)
				assert.deepEqual(
					Arr.map(drawn, (lot) =>
						Option.map(partnerOf(lot.id), (partner) => [
							partner.issuer,
							partner.basis.kind === "synced" ? partner.basis.acquired : 0,
							exact(partner.shares),
							partner.basis.kind === "synced" ? exact(partner.basis.cost) : exact(ZERO)
						])
					),
					Arr.map(drawn, (lot) =>
						Option.some([
							lot.issuer,
							lot.holding.acquired,
							exact(lot.holding.shares),
							exact(lot.holding.cost)
						])
					),
					"every open ledger lot pairs with the broker lot that is it: its issuer, day, shares and cost"
				)
				assert.equal(
					Arr.dedupe(Arr.fromIterable(pairing.values())).length,
					pairing.size,
					"no two ledger lots pair with one broker lot"
				)
				for (const order of decision.orders) {
					if (order.kind === "buy") {
						continue
					}
					c.note(order.lots.length === 1 ? "a sale of one lot" : "a sale across lots")
					assert.deepEqual(
						Arr.filter(order.lots, (relief) =>
							Option.match(partnerOf(relief.lot), {
								onNone: () => true,
								onSome: (partner) => BigDecimal.isGreaterThan(relief.shares, partner.shares)
							})
						),
						[],
						"a sale asks each broker lot it names for no more shares than the lot holds"
					)
					const at = Arr.findFirstIndex(CIKS, (cik) => TICKERS.get(order.ticker) === cik)
					const fill = orderOf(
						"sale",
						Option.getOrThrow(at),
						"sell",
						Option.some(filledOf(sharesOf(order), order.mid, cents(0)))
					)
					const recorded = Result.getOrThrow(
						recordFills(
							POLICY.tax,
							inputs.book,
							[fill],
							TICKERS,
							NOTHING_KNOWN,
							new Map([["sale", order.lots]])
						)
					)
					assert.deepEqual(
						Arr.flatMap(recorded, (event) => (event.kind === "Sold" ? reliefsOf(event.lots) : [])),
						reliefsOf(order.lots),
						"a sale filled in full is recorded relieving exactly the lots it named"
					)
				}
			}),
	oracle: {
		kind: "specification",
		name: "§5 and §6.1: every sale names its lots, the broker's own, and the ledger records the lots it named"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t\t\t\tArr.getUnsafe(theirs, at).id",
			replacement: "\t\t\t\t\tArr.getUnsafe(theirs, 0).id",
			why: "Every lot a sale relieves is named as the issuer's first broker lot, so the broker sells another lot than the ledger records."
		}
	]
})

export const lotsReconcile = property.explore(lotsGen, {
	needs: {},
	situations: [
		"the same lots",
		"costs rounded apart",
		"another lot relieved",
		"a share apart",
		"lots tied on cost per share",
		"a chain only an augmenting path pairs",
		"a lot opened another day",
		"a lot still syncing"
	],
	check:
		(_resources, c) =>
		({ lots, broker, change }) =>
			Effect.sync(() => {
				switch (change) {
					case "same":
						c.note("the same lots")
						break
					case "rounded":
						c.note("costs rounded apart")
						break
					case "relieved otherwise":
						c.note("another lot relieved")
						break
					case "a share apart":
						c.note("a share apart")
						break
					case "tied":
						c.note("lots tied on cost per share")
						break
					case "chain":
						c.note("a chain only an augmenting path pairs")
						break
					case "another day":
						c.note("a lot opened another day")
						break
					case "syncing":
						c.note("a lot still syncing")
						break
				}
				const pairs = Arr.some(orderings(broker), (ordered) =>
					Arr.every(Arr.zip(lots, ordered), ([lot, other]) => sameLot(lot, other))
				)
				const reconciled = lotsReconciled(bookOf(lots, cents(0)), broker)
				assert.equal(
					reconciled.apart.length,
					pairs ? 0 : 1,
					"the issuer is apart exactly when no pairing makes every ledger lot one of the broker's"
				)
				const byId = new Map(Arr.map(broker, (other) => [other.id, other] as const))
				assert.deepEqual(
					Arr.filter(lots, (lot) =>
						Option.match(Option.fromUndefinedOr(reconciled.pairs.get(lot.id)), {
							onNone: () => pairs,
							onSome: (id) =>
								!Option.exists(Option.fromUndefinedOr(byId.get(id)), (other) => sameLot(lot, other))
						})
					),
					[],
					"every ledger lot of an issuer that reconciles pairs with a broker lot that is it"
				)
				assert.equal(
					Arr.dedupe(Arr.fromIterable(reconciled.pairs.values())).length,
					reconciled.pairs.size,
					"no two ledger lots pair with one broker lot"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§6.1: the ledger's lots and the broker's pair one for one, by day, shares exactly and cost within a cent"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t\t\tmine.day === theirs.basis.acquired &&",
			replacement: "\t\t\t\ttrue &&",
			why: "Two lots of one size bought on different days cross, so each sale names the other's lot and its basis is wrong."
		},
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t\t\tBigDecimal.equals(mine.shares, theirs.shares) &&",
			replacement: "\t\t\t\ttrue &&",
			why: "A broker lot a millionth of a share short pairs, and the sale naming it asks for shares it lacks."
		},
		{
			file: "packages/bot/src/gates.ts",
			original: "const BASIS_BOUND = BigDecimal.make(1n, CENT_SCALE)",
			replacement: "const BASIS_BOUND = BigDecimal.make(1n, 0)",
			why: "A broker that relieved another lot a few cents apart reconciles, and every later tax decision stands on the wrong basis."
		},
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t\tconst free = holder === undefined || claim(holder, seen)",
			replacement: "\t\t\tconst free = holder === undefined",
			why: "A lot that took the partner another lot needs keeps it, so lots that pair fail to and every later day is held."
		}
	]
})

export const fillsRecordedOnce = property.explore(ordersGen, {
	needs: {},
	situations: ["a fill recorded", "a fill already recorded", "an open order filled in part"],
	check:
		(_resources, c) =>
		({ orders, recorded }) =>
			Effect.sync(() => {
				const drawn = Arr.map(orders, (order, at) => ({ order, held: Arr.getUnsafe(recorded, at) }))
				const known: Known = {
					lots: new Set(
						Arr.flatMap(drawn, ({ order, held }) =>
							held && order.side === "buy" ? [lotOfEvent(order.id)] : []
						)
					),
					orders: new Set(
						Arr.flatMap(drawn, ({ order, held }) =>
							held && order.side === "sell" ? [order.id] : []
						)
					)
				}
				const ours = Arr.filter(
					drawn,
					({ order }) => order.origin.kind === "agent" && Option.isSome(order.filled)
				)
				if (Arr.some(ours, ({ order }) => orderPhaseOf(order).kind === "open")) {
					c.note("an open order filled in part")
				}
				if (Arr.some(ours, ({ order, held }) => held && orderPhaseOf(order).kind === "done")) {
					c.note("a fill already recorded")
				}
				const expected = Arr.flatMap(ours, ({ order, held }) =>
					!held && orderPhaseOf(order).kind === "done" ? [[order.side, order.id] as const] : []
				)
				if (expected.length > 0) {
					c.note("a fill recorded")
				}
				const named = new Map(
					Arr.flatMap(orders, (order) =>
						order.side === "sell" ? [[order.id, DEEP_LOTS] as const] : []
					)
				)
				const events = Result.getOrThrow(
					recordFills(POLICY.tax, DEEP_BOOK, orders, TICKERS, known, named)
				)
				assert.deepEqual(
					Arr.map(events, (event) =>
						event.kind === "Bought"
							? (["buy", event.lot] as const)
							: (["sell", event.order] as const)
					),
					Arr.map(expected, ([side, id]) =>
						side === "buy" ? (["buy", lotOfEvent(id)] as const) : (["sell", id] as const)
					),
					"exactly the bot's finished, filled, unrecorded orders are recorded, in the order placed"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§6.1: each fill of the bot's reaches the ledger exactly once"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/record.ts",
			original: '\t\tif (order.origin.kind !== "agent" || orderPhaseOf(order).kind !== "done") {',
			replacement: '\t\tif (order.origin.kind !== "agent") {',
			why: "A partly filled order still open is recorded now, and the rest of its fill never reaches the ledger."
		},
		{
			file: "packages/bot/src/record.ts",
			original:
				'\t\tif (order.side === "buy" ? known.lots.has(lot) : known.orders.has(order.id)) {',
			replacement: "\t\tif (known.lots.has(lot)) {",
			why: "A sale already recorded is recorded again on the next run, and its lots are relieved twice."
		}
	]
})

export const saleRealizesItsLots = property.explore(saleGen, {
	needs: {},
	situations: ["a sale of one lot", "a sale of several lots", "a gain", "a loss"],
	check:
		(_resources, c) =>
		({ lots, sold, price, fees }) =>
			Effect.sync(() => {
				const named = Arr.map(Arr.take(Arr.reverse(lots), sold), (lot) => ({ lot }))
				c.note(sold === 1 ? "a sale of one lot" : "a sale of several lots")
				const adopted = adoptedOf(lots)
				const book = Arr.reduce(adopted, EMPTY_BOOK, (before, event) =>
					applyEvent(before, POLICY.tax, eventOf(event))
				)
				const shares = BigDecimal.sumAll(Arr.map(named, (entry) => entry.lot.shares))
				const recorded = Result.getOrThrow(
					recordFills(
						POLICY.tax,
						book,
						[orderOf("sale", 0, "sell", Option.some(filledOf(shares, price, fees)))],
						TICKERS,
						NOTHING_KNOWN,
						new Map([
							[
								"sale",
								Option.getOrThrow(
									Arr.match(
										Arr.map(named, (entry) => ({ lot: entry.lot.id, shares: entry.lot.shares })),
										{ onEmpty: () => Option.none(), onNonEmpty: Option.some }
									)
								)
							]
						])
					)
				)
				assert.deepEqual(
					Arr.flatMap(recorded, (event) => (event.kind === "Sold" ? reliefsOf(event.lots) : [])),
					Arr.map(named, (entry) => [entry.lot.id, exact(entry.lot.shares)] as const),
					"a sale filled in full relieves each lot its order named, whole, in the order named"
				)
				const proceeds = BigDecimal.round(BigDecimal.multiply(shares, price), {
					scale: 6,
					mode: "half-even"
				})
				const gain = proceeds.pipe(
					BigDecimal.subtract(fees),
					BigDecimal.subtract(BigDecimal.sumAll(Arr.map(named, (entry) => entry.lot.cost)))
				)
				c.note(BigDecimal.isNegative(gain) ? "a loss" : "a gain")
				const realized = realizedBySale(POLICY.tax, [...adopted, ...recorded], eventOf)
				assert.deepEqual(
					Arr.map(Arr.fromIterable(realized), ([order, amount]) => [order, exact(amount)] as const),
					[["sale", exact(gain)]],
					"the sale realizes its proceeds less its fees and its lots' whole cost"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§6.1: a sale relieves the lots it named and realizes proceeds less basis"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/record.ts",
			original: "\t\tconst taken = BigDecimal.min(left, relief.shares)",
			replacement: "\t\tconst taken = left",
			why: "The first lot a sale named is recorded relieving every share the sale filled, more than it holds, so the ledger and the broker part."
		},
		{
			file: "packages/bot/src/record.ts",
			original: "\t\t\trealized.set(event.order, relieved.realized)",
			replacement: "\t\t\trealized.set(event.order, ZERO)",
			why: "Every sale's realized gain reads as nothing, so the tick's email and the digest report no gain or loss."
		}
	]
})

export const multiExecutionFillsKeepExactNotional = property.explore(multiExecGen, {
	needs: {},
	situations: [
		"multi-execution buy drifting past a cent on average_price",
		"multi-execution sale drifting past a cent on average_price",
		"multi-execution fill within a cent"
	],
	check:
		(_resources, c) =>
		({ side, executions, fees }) =>
			Effect.sync(() => {
				const filled = multiFilledOf(executions, fees)
				const exactNotional = BigDecimal.round(
					BigDecimal.sumAll(Arr.map(executions, (e) => BigDecimal.multiply(e.shares, e.price))),
					{ scale: 6, mode: "half-even" }
				)
				const approx = BigDecimal.multiply(filled.shares, filled.average)
				const drifts = exactNotional.pipe(
					BigDecimal.subtract(approx),
					BigDecimal.abs,
					BigDecimal.isGreaterThan(cents(1))
				)
				if (drifts) {
					c.note(
						side === "buy"
							? "multi-execution buy drifting past a cent on average_price"
							: "multi-execution sale drifting past a cent on average_price"
					)
				} else {
					c.note("multi-execution fill within a cent")
				}
				const issuer = Arr.getUnsafe(ISSUERS, 0)
				if (side === "buy") {
					const recorded = Result.getOrThrow(
						recordFills(
							POLICY.tax,
							EMPTY_BOOK,
							[orderOf("buy-multi", 0, "buy", Option.some(filled))],
							TICKERS,
							NOTHING_KNOWN,
							new Map()
						)
					)
					const book = Arr.reduce(recorded, EMPTY_BOOK, (before, event) =>
						applyEvent(before, POLICY.tax, eventOf(event))
					)
					const lot = Option.getOrThrow(
						Arr.head(
							Arr.flatMap(book.positions, (pos) =>
								Arr.flatMap(pos.lots, (open) =>
									open.holding.pipe(
										Option.map((holding) => ({
											id: open.id,
											issuer: pos.issuer,
											bought: open.bought,
											shares: holding.shares,
											cost: holding.cost
										})),
										Option.toArray
									)
								)
							)
						)
					)
					const expectedCost = BigDecimal.sum(exactNotional, fees)
					assert.deepEqual(
						exact(lot.cost),
						exact(expectedCost),
						"multi-execution purchase basis uses exact execution notional, not shares * rounded average_price"
					)
					const brokerCost = BigDecimal.round(expectedCost, { scale: 2, mode: "half-even" })
					const reconciled = lotsReconciled(book, [brokerLotOf(lot, brokerCost)])
					assert.deepEqual(
						reconciled.apart,
						[],
						"multi-execution purchase reconciles cleanly against broker cent-rounded tax_cost_basis"
					)
					return
				}
				const openingCost = BigDecimal.multiply(filled.shares, cents(500))
				const adopted = adoptedOf([
					{
						id: lotOfEvent("adopted-multi"),
						issuer,
						bought: Option.getOrThrow(dayOf("2025-01-02")),
						shares: filled.shares,
						cost: openingCost
					}
				])
				const book = Arr.reduce(adopted, EMPTY_BOOK, (before, event) =>
					applyEvent(before, POLICY.tax, eventOf(event))
				)
				const recorded = Result.getOrThrow(
					recordFills(
						POLICY.tax,
						book,
						[orderOf("sell-multi", 0, "sell", Option.some(filled))],
						TICKERS,
						NOTHING_KNOWN,
						new Map([["sell-multi", [{ lot: lotOfEvent("adopted-multi"), shares: filled.shares }]]])
					)
				)
				const realized = realizedBySale(POLICY.tax, [...adopted, ...recorded], eventOf)
				const expectedGain = exactNotional.pipe(
					BigDecimal.subtract(fees),
					BigDecimal.subtract(openingCost)
				)
				assert.deepEqual(
					Arr.map(Arr.fromIterable(realized), ([order, amount]) => [order, exact(amount)] as const),
					[["sell-multi", exact(expectedGain)]],
					"multi-execution sale realizes exact execution notional less fees and basis"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§6.1: multi-execution fills record sum(exec.shares * exec.price) so basis and proceeds never drift with average_price rounding"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/record.ts",
			original:
				"\t\t\t\tshares: filled.shares,\n\t\t\t\tprice: filled.average,\n\t\t\t\tnotional: notionalOf(filled),",
			replacement:
				'\t\t\t\tshares: filled.shares,\n\t\t\t\tprice: filled.average,\n\t\t\t\tnotional: BigDecimal.round(BigDecimal.multiply(filled.shares, filled.average), { scale: 6, mode: "half-even" }),',
			why: "A multi-execution purchase computes shares * rounded average_price instead of summing executions, breaking lot reconciliation past BASIS_BOUND."
		},
		{
			file: "packages/bot/src/record.ts",
			original: "\t\t\tcik,\n\t\t\tprice: filled.average,\n\t\t\tnotional: notionalOf(filled),",
			replacement:
				'\t\t\tcik,\n\t\t\tprice: filled.average,\n\t\t\tnotional: BigDecimal.round(BigDecimal.multiply(filled.shares, filled.average), { scale: 6, mode: "half-even" }),',
			why: "A multi-execution sale computes shares * rounded average_price instead of summing executions, drifting realized gain past a cent."
		}
	]
})

export const nearLossSalesFlagged = property.explore(nearLossGen, {
	needs: {},
	situations: [
		"loss inside wash window",
		"razor-thin gain inside basis bound",
		"clear gain past basis bound",
		"stale sale past wash window"
	],
	check: (_resources, c) => (drawn) =>
		Effect.sync(() => {
			const recent = drawn.ageDays <= 30
			const withinBound = drawn.gainMillis <= 10
			c.note(
				!recent
					? "stale sale past wash window"
					: drawn.gainMillis < 0
						? "loss inside wash window"
						: withinBound
							? "razor-thin gain inside basis bound"
							: "clear gain past basis bound"
			)
			const today = Option.getOrThrow(dayOf("2026-06-01"))
			const saleDay = addDays(today, -drawn.ageDays)
			const buyDay = addDays(saleDay, -40)
			const issuer = Arr.getUnsafe(ISSUERS, 0)
			const cik = Arr.getUnsafe(CIKS, 0)
			const lot = lotOfEvent("near-loss-lot")
			const cost = BigDecimal.fromBigInt(100n)
			const proceeds = BigDecimal.sum(cost, BigDecimal.make(BigInt(drawn.gainMillis), 3))
			const recorded = [
				...adoptedOf([
					{ id: lot, issuer, bought: buyDay, shares: BigDecimal.fromBigInt(1n), cost }
				]),
				{
					kind: "Sold" as const,
					order: "near-loss-sale",
					day: saleDay,
					cik,
					price: proceeds,
					notional: proceeds,
					fees: ZERO,
					lots: [{ lot, shares: BigDecimal.fromBigInt(1n) }] as const
				}
			]
			const flagged = nearLossSales(POLICY.tax, recorded, eventOf, today, BASIS_BOUND)
			assert.deepEqual(
				flagged,
				recent && withinBound ? [[issuer, saleDay]] : [],
				"a recent sale whose per-lot gain is within BASIS_BOUND of a loss is flagged so buys stay blocked for 30 days"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§6.1 and §6.3: a recent sale within BASIS_BOUND of zero gain can book as a broker 1099-B loss and blocks buys for 30 days"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/record.ts",
			original: "\t\t\tif (BigDecimal.isLessThanOrEqualTo(part.realized, basisBound)) {",
			replacement: "\t\t\tif (BigDecimal.isNegative(part.realized)) {",
			why: "A razor-thin sub-cent ledger gain that books as a broker cent-rounded loss is not flagged, and a buy within 30 days triggers a 1099-B wash."
		}
	]
})
