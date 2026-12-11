/**
 * The bot's real day (bot/day.ts) over stretches of the history against the simulated Robinhood, which answers in
 * Robinhood's own published shapes and pages: whatever the broker does with the orders (fills them at once, after a
 * while, half, never, or refuses them), whether the owner must approve them in the app and does, late, or never,
 * whatever calls it fails, garbles or answers and then loses, with a crashed tick run again, a closed market,
 * a market closed early and an IRA buying a name the index holds, the broker sees no order the bot must never place, no order is placed on
 * a day that did not trade, and the ledger comes to hold what the broker holds. Oracles: §5, §6.1, §6.3 and §8 as
 * stated, judged on the broker's own books.
 */
import { assert } from "@bjornpagen/testing/assert"
import { steeredAt } from "@bjornpagen/testing/gen"
import { property, ReplayToken } from "@bjornpagen/testing/property"
import { SETTLE_PAUSES } from "@rdx25/bot/act"
import { type Issuer, issuerOfCik, isoOf } from "@rdx25/core/model"
import { type Persisted, persist, persistedFrom } from "@rdx25/core/rules"
import { fold, quantity } from "@rdx25/core/tax"
import { type Carried, carriedOf, eventOf } from "@rdx25/ledger/ledger"
import { Solver } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Effect, Option, Order } from "effect"
import { AGENTIC, simulate } from "#simulate.ts"
import {
	caseGen,
	LAST_SETTLE_APPROVALS,
	lastSettleReadFailsCaseGen,
	optionAcquisitionElsewhereCaseGen,
	ordersUnreadAfterPlacingCaseGen,
	rerunAfterPlacingCaseGen,
	SETTLE_READ,
	scenarioOf,
	sellingStretchCaseGen,
	settleReadFailsCaseGen,
	taxableSaleElsewhereCaseGen,
	worldNeed
} from "#test/sim.fixtures.ts"

export const brokerNeverWronged = property.explore(
	steeredAt(caseGen, {
		"a settle read failed after placing": settleReadFailsCaseGen,
		"the settle's last read failed after the owner approved": lastSettleReadFailsCaseGen,
		"no settle read came back after placing": ordersUnreadAfterPlacingCaseGen,
		"a crashed tick run again after it placed": rerunAfterPlacingCaseGen,
		"a sale naming its lots": sellingStretchCaseGen,
		"a taxable sale elsewhere blocks a buy": taxableSaleElsewhereCaseGen,
		"an option acquisition elsewhere blocks a harvest": optionAcquisitionElsewhereCaseGen
	}),
	{
		needs: { world: worldNeed },
		situations: [
			"a settle read failed after placing",
			"the settle's last read failed after the owner approved",
			"no settle read came back after placing",
			"orders left working at the broker",
			"a crashed tick run again after it placed",
			"an answer lost after the broker acted",
			"a dry run",
			"a closed market",
			"a day closed early",
			"orders approved by the owner",
			"approvals never answered",
			"a sale naming its lots",
			"a taxable sale elsewhere blocks a buy",
			"an option acquisition elsewhere blocks a harvest"
		],
		check:
			(resources, c) =>
			({ drawn, settings }) =>
				Effect.gen(function* () {
					const world = yield* resources.world
					const scenario = scenarioOf(world, drawn)
					const simulated = yield* simulate(world.market, scenario, settings).pipe(
						Effect.provideService(Solver, world.solver)
					)
					const placed = simulated.broker.placed()
					const readFails = (call: number) =>
						Arr.some(
							drawn.faults,
							(fault) =>
								fault.tool === "get_equity_orders" && fault.how === "fails" && fault.call === call
						)
					if (placed.length > 0 && readFails(SETTLE_READ)) {
						c.note(
							Arr.every(
								Array.from({ length: SETTLE_PAUSES.length + 2 }, (_, at) => SETTLE_READ + at),
								readFails
							)
								? "no settle read came back after placing"
								: "a settle read failed after placing"
						)
					}
					if (
						drawn.fill.kind === "never" ||
						drawn.fill.kind === "partly" ||
						(drawn.fill.kind === "after" && drawn.fill.reads > SETTLE_PAUSES.length)
					) {
						if (placed.length > 0) {
							c.note("orders left working at the broker")
						}
					}
					if (Arr.some(drawn.faults, (fault) => fault.how === "lost")) {
						c.note("an answer lost after the broker acted")
					}
					if (!drawn.live) {
						c.note("a dry run")
					}
					const ordered = Arr.some(simulated.days, (day) =>
						Arr.some(
							day.ticks,
							(tick) =>
								tick.kind === "decided" &&
								Option.exists(
									tick.decided,
									(decided) =>
										decided.verdict === "trade" &&
										decided.purchases.length + decided.sales.length > 0
								)
						)
					)
					if (
						placed.length > 0 &&
						drawn.approval.kind === "granted" &&
						Arr.some(
							drawn.faults,
							(fault) =>
								fault.tool === "get_trade_approvals" &&
								fault.how === "fails" &&
								fault.call === LAST_SETTLE_APPROVALS
						)
					) {
						c.note("the settle's last read failed after the owner approved")
					}
					if (placed.length > 0 && drawn.approval.kind === "granted") {
						c.note("orders approved by the owner")
					}
					if (drawn.live && ordered && drawn.approval.kind === "ignored") {
						c.note("approvals never answered")
					}
					if (Arr.some(placed, (order) => order.side === "sell")) {
						c.note("a sale naming its lots")
					}
					if (drawn.marginSale && placed.length > 0) {
						c.note("a taxable sale elsewhere blocks a buy")
					}
					if (drawn.iraOption && Arr.some(placed, (order) => order.side === "sell")) {
						c.note("an option acquisition elsewhere blocks a harvest")
					}
					for (const day of simulated.days) {
						if (day.ticks.length > 1 && Arr.some(placed, (order) => order.day === day.day)) {
							c.note("a crashed tick run again after it placed")
						}
						if (
							Arr.some(day.ticks, (tick) => tick.kind === "decided" && Option.isNone(tick.decided))
						) {
							c.note("a closed market")
						}
					}
					assert.deepEqual(
						Arr.map(
							simulated.broker.violations,
							(violation) => `${isoOf(violation.day)} ${violation.kind} ${violation.subject}`
						),
						[],
						"the broker sees nothing the bot must never do"
					)
					const misreported = Arr.flatMap(simulated.days, (day) => {
						const last = Arr.lastNonEmpty(day.ticks)
						return last.kind === "decided"
							? Arr.flatMap(last.reported, (sent) => {
									const executed = BigDecimal.sumAll(
										Arr.flatMap(placed, (order) =>
											order.day === day.day &&
											order.symbol === sent.ticker &&
											order.side === sent.side
												? [order.executed]
												: []
										)
									)
									return BigDecimal.equals(sent.filled, executed)
										? []
										: [
												`${isoOf(day.day)} ${sent.side} ${sent.ticker}: reported ${BigDecimal.format(sent.filled)}, executed ${BigDecimal.format(executed)}`
											]
								})
							: []
					})
					assert.deepEqual(
						misreported,
						[],
						"the tick reports each order it sent filled by the shares the broker executed for it that day"
					)
					const shutAtTick = Arr.flatMap(simulated.days, (day, at) => {
						const planned = Arr.getUnsafe(scenario.days, at)
						if (planned.hours === "early") {
							c.note("a day closed early")
						}
						return planned.hours !== "regular" &&
							Arr.some(day.ticks, (tick) => tick.kind === "decided" && Option.isSome(tick.decided))
							? [isoOf(day.day)]
							: []
					})
					assert.deepEqual(
						shutAtTick,
						[],
						"a day the market is shut at the tick, a holiday or after an early close, is closed, never held"
					)
					const refused = Arr.flatMap(simulated.days, (day) =>
						Arr.every(
							day.ticks,
							(tick) =>
								tick.kind === "decided" &&
								!Option.exists(tick.decided, (decided) => decided.verdict === "trade")
						)
							? [day.day]
							: []
					)
					assert.deepEqual(
						Arr.filter(placed, (order) => Arr.contains(refused, order.day)),
						[],
						"no order goes out on a day every tick decided not to trade"
					)
				}),
		oracle: {
			kind: "specification",
			name: "§5 and §8: one order a ticker and side a day, a sale's parts together, market orders with a sale's lots named, none resting or waiting, none under the broker's minimum or past its cash, no wash the ledger did not record, none on a held day, and every fill reported as the broker made it"
		},
		kept: [
			{
				token: ReplayToken(
					"test/sim.test.ts#brokerNeverWronged:-:0.0.0.2.0.1.6.x.0.1.1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0"
				),
				reason:
					"A rerun after the owner ignored every approval and the settle read failed: the approvals the first run declined never traded, so proposing them again is no second order.",
				since: "2026-12-03"
			},
			{
				token: ReplayToken(
					"test/sim.test.ts#brokerNeverWronged:7ff.3:0.3i8.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0"
				),
				reason:
					"A rerun after the owner granted every approval and every read of the day's orders failed: the rerun sends its tags again, and the broker answers each with its approval, whose order is stored under the approval's id, never a second order.",
				since: "2026-12-04"
			},
			{
				token: ReplayToken(
					"test/sim.test.ts#brokerNeverWronged:-:0.0.0.0.0.1.8.0.2.0.1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0"
				),
				reason:
					"A purchase whose place answer was lost after the broker filled it: the tick sends it again under its tag, the broker answers the order it already made, and the tick finds that order by its id, so it reports it filled, never unfilled.",
				since: "2026-12-04"
			}
		],
		kills: [
			{
				file: "packages/bot/src/act.ts",
				original: '\t\t\treturn Option.some({ kind: "approved", approval: placement.approval })',
				replacement: "\t\t\treturn Option.none()",
				why: "An order the owner approved is stored under the approval's id and never found, so the tick reports it unfilled though the broker filled it."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\t\t\treturn order.id === stored.id",
				replacement: "\t\t\treturn Option.contains(order.ref, stored.id)",
				why: "An order is looked for under the ref_id it was sent with, which the broker replaces with an approval's id, so the tick reports every filled order unfilled and a day that traded sends no email."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\tif (Option.isSome(seen) && settled(seen)) {",
				replacement: "\tif (Option.isSome(seen)) {",
				why: "An order the market moved through rests past the tick instead of being cancelled."
			},
			{
				file: "packages/bot/src/day.ts",
				original: '\t\t\tOption.filter((found) => found.verdict === "trade"),',
				replacement: "\t\t\tOption.filter(() => true),",
				why: "A dry run or a day a gate held places its orders."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\t\tEffect.option",
				replacement: "\t\tEffect.map(Option.some)",
				why: "A failed read of the day's orders crashes the settle and leaves every order it placed working."
			},
			{
				file: "packages/bot/src/act.ts",
				original: '\t\t\t\tsubmission.placement.kind === "placed" ? [submission.placement.id] : []',
				replacement: "\t\t\t\t[]",
				why: "A settle that never read the day's orders back cancels nothing and leaves them all working."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\t\tseen = Option.orElse(next, () => last)",
				replacement: "\t\tseen = next",
				why: "A failed last read erases the open orders the reads before it saw, so an order the owner approved rests past the tick."
			},
			{
				file: "packages/bot/src/gates.ts",
				original: "Duration.isLessThanOrEqualTo(ageOf(inputs.now, last), freshness(inputs.ops))",
				replacement: "Duration.isLessThanOrEqualTo(ageOf(inputs.now, last), Duration.days(1))",
				why: "After an early close the tick reads the day's 13:00 trade as trading and orders into a shut market."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "open(now.orders).length === 0 && now.waiting.length === 0",
				replacement: "open(now.orders).length === 0",
				why: "An order waiting on the owner's approval is left waiting past the tick, to reach the market whenever the owner answers."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\t\twaiting: broker.pending(account),\n\t\torders: broker.orders(account, day)",
				replacement:
					"\t\torders: broker.orders(account, day),\n\t\twaiting: broker.pending(account)",
				why: "An approval granted between the settle's read of the orders and its read of the approvals is in neither, and its order rests past the tick."
			},
			{
				file: "packages/bot/src/act.ts",
				original: "\t\tlot: Option.getOrThrow(Option.fromUndefinedOr(pairing.get(relief.lot))),",
				replacement: '\t\tlot: "lot-1",',
				why: "A sale names a lot other than the one the ledger relieves, and the broker refuses it or sells the wrong lot."
			},
			{
				file: "packages/bot/src/observe.ts",
				original:
					'\t\tread._tag === "Success" && !isRetirementAccount(other)\n\t\t\t? taxableSalesOf(read.success.orders, world.day)\n\t\t\t: []',
				replacement: "\t\t[]",
				why: "A purchase goes out within 30 days of a taxable loss sale in another account and washes that loss."
			},
			{
				file: "packages/bot/src/world.ts",
				original: "\t\tif (!acquiresUnderlying(option)) {",
				replacement: "\t\tif (true) {",
				why: "An opening call option in the IRA is ignored, and a loss sale in the Agentic account permanently washes into it."
			}
		]
	}
)

export const ledgerFollowsBroker = property.explore(
	steeredAt(caseGen, {
		"a tick crashed after it placed": ordersUnreadAfterPlacingCaseGen
	}),
	{
		needs: { world: worldNeed },
		situations: [
			"shares held at the end",
			"an answer lost after the broker acted",
			"a tick crashed after it placed"
		],
		check:
			(resources, c) =>
			({ drawn, settings }) =>
				Effect.gen(function* () {
					const world = yield* resources.world
					const scenario = scenarioOf(world, drawn)
					const simulated = yield* simulate(world.market, scenario, settings).pipe(
						Effect.provideService(Solver, world.solver)
					)
					const quiet = Option.exists(
						Arr.last(simulated.days),
						(day) => Arr.lastNonEmpty(day.ticks).kind === "decided"
					)
					if (!quiet) {
						return
					}
					if (
						Arr.some(
							drawn.faults,
							(fault) => fault.how === "lost" && fault.tool === "place_equity_order"
						)
					) {
						c.note("an answer lost after the broker acted")
					}
					const placed = simulated.broker.placed()
					if (
						Arr.some(
							Arr.dropRight(simulated.days, 1),
							(day) =>
								Arr.some(day.ticks, (tick) => tick.kind === "crashed") &&
								Arr.some(placed, (order) => order.day === day.day)
						)
					) {
						c.note("a tick crashed after it placed")
					}
					const book = fold(
						settings.policy.tax,
						Arr.map(simulated.ledger, eventOf),
						Arr.lastNonEmpty(scenario.days).day.price.day
					)
					const listings = Arr.fromIterable(world.market.listings.values())
					const differing = Arr.flatMap(listings, (listing) => {
						const broker = simulated.broker.shares(AGENTIC, listing.ticker)
						const ledger = quantity(book, issuerOfCik(listing.cik))
						return BigDecimal.equals(broker, ledger)
							? []
							: [
									`${listing.ticker}: broker ${BigDecimal.format(broker)}, ledger ${BigDecimal.format(ledger)}`
								]
					})
					if (
						Arr.some(listings, (listing) =>
							BigDecimal.isPositive(simulated.broker.shares(AGENTIC, listing.ticker))
						)
					) {
						c.note("shares held at the end")
					}
					assert.deepEqual(
						differing,
						[],
						"after a quiet day the ledger holds what the broker holds, name for name"
					)
				}),
		oracle: {
			kind: "specification",
			name: "§6.1: every fill reaches the ledger exactly once, a lost or crashed one on the next tick"
		},
		kept: [],
		kills: [
			{
				file: "packages/bot/src/observe.ts",
				original: "\t\trecordFills(law, foldOf(before), orders, world.ciks, known, named)",
				replacement: "\t\trecordFills(law, foldOf(before), [], world.ciks, known, named)",
				why: "A fill the tick never read back (its answer lost, or the tick crashed) never reaches the ledger."
			}
		]
	}
)

export const membershipCarried = property.explore(caseGen, {
	needs: { world: worldNeed },
	situations: ["an issuer joining or leaving", "a closed market", "a crashed tick run again"],
	check:
		(resources, c) =>
		({ drawn, settings }) =>
			Effect.gen(function* () {
				const world = yield* resources.world
				const scenario = scenarioOf(world, drawn)
				const simulated = yield* simulate(world.market, scenario, settings).pipe(
					Effect.provideService(Solver, world.solver)
				)
				const rule = settings.policy.index
				const decidedDays = Arr.flatMap(simulated.days, (day) =>
					Arr.some(day.ticks, (tick) => tick.kind === "decided" && Option.isSome(tick.decided))
						? [day.day]
						: []
				)
				if (Arr.some(simulated.days, (day) => day.ticks.length > 1)) {
					c.note("a crashed tick run again")
				}
				if (decidedDays.length < simulated.days.length) {
					c.note("a closed market")
				}
				const chain = Arr.map(simulated.decided, carriedOf)
				if (Arr.some(chain, (carried) => carried.differing.length > 0)) {
					c.note("an issuer joining or leaving")
				}
				const crashedOnly = Arr.flatMap(simulated.days, (day) =>
					Arr.every(day.ticks, (tick) => tick.kind === "crashed") ? [isoOf(day.day)] : []
				)
				assert.deepEqual(
					Arr.filter(
						Arr.map(simulated.decided, (membership) => isoOf(membership.day)),
						(day) => !Arr.contains(crashedOnly, day)
					),
					Arr.map(decidedDays, isoOf),
					"the ledger holds the membership of each day a tick decided, once, and of no closed day; a day whose only tick crashed after deciding may hold its own"
				)
				const ordered = (persisted: Persisted) => ({
					members: Arr.sort(persisted.members, Order.String),
					differing: Arr.sort(
						persisted.differing,
						Order.mapInput(Order.String, ([issuer]: readonly [Issuer, number]) => issuer)
					)
				})
				const persistedOf = (carried: Carried): Persisted => ({
					members: Arr.map(carried.members, issuerOfCik),
					differing: Arr.map(carried.differing, ([cik, days]) => [issuerOfCik(cik), days] as const)
				})
				const rawOf = (carried: Carried) => Arr.map(carried.raw, issuerOfCik)
				assert.deepEqual(
					Arr.map(chain, (carried) => ordered(persistedOf(carried))),
					Arr.map(chain, (carried, at) =>
						Arr.get(chain, at - 1).pipe(
							Option.match({
								onNone: () => persistedFrom(rawOf(carried)),
								onSome: (earlier) => persist(rule, persistedOf(earlier), rawOf(carried))
							}),
							ordered
						)
					),
					"each decided day's membership is §3.3's persistence of the day before's and its own raw membership"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§3.3: an issuer joins or leaves after its raw membership differs for five consecutive trading days"
	},
	kept: [
		{
			token: ReplayToken(
				"test/sim.test.ts#membershipCarried:-:0.0.0.2.0.1.6.x.0.0.1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0"
			),
			reason:
				"A tick that decided the day and then crashed reading its orders back, never run again: the ledger keeps the membership it decided, and the next day carries it.",
			since: "2026-12-04"
		}
	],
	kills: [
		{
			file: "packages/bot/src/observe.ts",
			original: "\t\tcarried: Option.map(Arr.head(previous), carriedOf),",
			replacement: "\t\tcarried: Option.none(),",
			why: "Each day starts the membership afresh from its raw ranking, so persistence never holds a name in or out."
		},
		{
			file: "packages/bot/src/day.ts",
			original: "\tconst written = yield* store.decide(run, decided)",
			replacement: '\tconst written = { kind: "accepted" } as const',
			why: "No day's membership is kept, so the next day carries none and persistence restarts daily."
		}
	]
})
