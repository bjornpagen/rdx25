import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { type Need, NeedFailed } from "@bjornpagen/testing/property"
import { ROBINHOOD_TOOLS, type RobinhoodTool } from "@rdx25/adapters/robinhood"
import { loadHistory } from "@rdx25/backtest/history"
import { SETTLE_PAUSES } from "@rdx25/bot/act"
import type { Settings } from "@rdx25/bot/settings"
import { Ticker } from "@rdx25/core/model"
import { LAW } from "@rdx25/core/test/scenarios"
import { Solver, SolverLive } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Context, Effect, Layer, Option, Order } from "effect"
import { type ApprovalModel, type Fault, type FillModel, type Hours, SPOILS } from "#broker.ts"
import { AGENTIC, type Ipos, type Market, marketOf, type Scenario } from "#simulate.ts"

/** The IRA beside the Agentic account in every drawn scenario, which the tick reads as another account of the login. */
const IRA = "SIM-IRA"

/** A second taxable margin account of the login used to test bidirectional cross-account wash protection. */
const MARGIN = "SIM-MARGIN"

/**
 * The IPO inputs every drawn case reads: none. the owner's requests and the configuration's listings are today's, which no day of the
 * history had.
 */
const NO_IPOS: Ipos = { requests: [], listings: [] }

/** What the IRA's owner buys of a name the index holds: $500. */
const IRA_PURCHASE = BigDecimal.fromBigInt(500n)

/** What every simulated case reads: the market and the solver. */
type SimWorld = Readonly<{
	market: Market
	solver: Context.Service.Shape<typeof Solver>
}>

/**
 * Provisional CPU budget for loading market history and the Clarabel WASM solver once per worker.
 *
 * @limitKind provisional
 * @owner @rdx25/sim test fixtures (sim.fixtures.ts)
 * @unit milliseconds of CPU
 * @scope one worker's initial history + WASM solver load
 * @guards runaway simulation fixture startup time
 * @measure tighten to 2x observed need open CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const worldNeedBudget = 60_000

/** The market of the history and the solver. */
export const worldNeed: Need<SimWorld> = {
	key: "rdx25-sim-world",
	budget: worldNeedBudget,
	runNeeds: [],
	open: Effect.gen(function* () {
		const history = yield* loadHistory
		const solver = yield* Layer.build(SolverLive).pipe(
			Effect.map((built) => Context.get(built, Solver))
		)
		const world: SimWorld = { market: marketOf(history), solver }
		return world
	}).pipe(
		Effect.mapBoth({
			onSuccess: (world) => Effect.succeed(world),
			onFailure: (cause) => NeedFailed.make({ need: "rdx25-sim-world", message: cause.message })
		})
	)
}

/** Whole dollars from `least` to `most`, shrinking toward none. */
const dollarsGen =
	(least: number, most: number): Gen<BigDecimal.BigDecimal> =>
	(source) =>
		BigDecimal.fromBigInt(BigInt(source.draw(int(least, most))))

/**
 * A configuration and the owner's facts a simulated stretch runs under. Every number of the strategy is drawn among
 * the edition in force at the cutover's, first, and others an edition may hold, so the properties hold for any sensible
 * configuration rather than for the one the ledger holds today, and a case that draws nothing more, a kept one
 * included, runs under today's. The 2026 law stands, as the law the run's year is taxed by; the owner's facts are drawn
 * from none up. The hand intensities are drawn for the names today's edition sets by hand, so a name with no r&d filing
 * in the history moves in and out of the index. What only the live universe reads (candidates, identities, share
 * counts, depositary receipts, r&d overrides) and the IPO inputs, which no day of the history had, are empty.
 */
const settingsGen: Gen<Settings> = (source) => {
	const size = source.draw(element([25, 10, 40]))
	const enter = source.draw(element([0.04, 0.03, 0.06]))
	return {
		edition: 0n,
		policy: {
			index: {
				size,
				enter,
				stay: source.draw(element([0.03, 0.02, enter])),
				buffer: size + source.draw(element([5, 0, 15])),
				persist: source.draw(element([5, 1, 10])),
				rankWindow: source.draw(element([80, 20, 120]))
			},
			decision: {
				gamma: source.draw(element([10, 1, 100])),
				kappa: source.draw(element([0.0002, 0.0001, 0.005])),
				covarianceWindow: 252,
				cliffFrom: source.draw(element([335, 280])),
				basisValue: source.draw(element([0.07, 0, 0.2])),
				carryDiscount: source.draw(element([0.05, 0, 0.15])),
				gainFlow: source.draw(element([0.0017, 0.05, 0.3]))
			},
			tax: LAW
		},
		live: false,
		roth: source.draw(dollarsGen(0, 500_000)),
		tax: {
			year: 2026,
			lastYearTax: source.draw(dollarsGen(0, 200_000)),
			withheld: source.draw(dollarsGen(0, 200_000)),
			safeHarbor: BigDecimal.make(11n, 1),
			carriedIn: {
				short: source.draw(dollarsGen(0, 50_000)),
				long: source.draw(dollarsGen(0, 50_000))
			},
			realizedOutside: {
				short: source.draw(dollarsGen(-50_000, 50_000)),
				long: source.draw(dollarsGen(-50_000, 50_000))
			},
			dividends: source.draw(dollarsGen(0, 10_000))
		},
		email: { from: "rdx25@example.com", to: ["owner@example.com"] },
		ops: {
			maxSoldShare: source.draw(element([0.3, 0.1, 1])),
			maxSaleShare: source.draw(element([0.1, 0.02, 1])),
			quoteFreshnessSeconds: source.draw(element([60, 15, 600])),
			maxSpread: source.draw(element([0.005, 0.001, 0.05])),
			maxMembershipChangesPerWeek: source.draw(element([5, 1, 25]))
		},
		alerts: { slippageCeiling: 5 },
		candidates: [],
		rdOverrides: [],
		hand: new Map([
			[Ticker.make("AMZN"), source.draw(element([0.14, 0, 0.3]))],
			[Ticker.make("NVS"), source.draw(element([0.2, 0, 0.3]))],
			[Ticker.make("XOM"), source.draw(element([0.003, 0.1]))]
		]),
		shareCounts: new Map(),
		depositary: new Map(),
		identities: { of: new Map(), primary: new Map() },
		requests: [],
		listings: []
	}
}

/** A simulated case: the stretch of the history it plays and the configuration it plays under. */
type SimCase = Readonly<{ drawn: Drawn; settings: Settings }>

/**
 * The cases of a space of stretches, each stretch drawn first and its configuration after it, so a stretch's draws read
 * the same with or without the configuration's.
 */
const configured =
	(stretches: Gen<Drawn>): Gen<SimCase> =>
	(source) => ({ drawn: source.draw(stretches), settings: source.draw(settingsGen) })

/**
 * A drawn simulation, before it meets the market: where in the history's days it starts (a share of the run, in
 * ten-thousandths) and for how many days, the broker's fill and approval models and page size, the calls it spoils, whether a crashed
 * tick runs again, whether orders go out, the days the market is shut or closes early and the days the IRA buys a name
 * the index holds, by position in the scenario.
 */
type Drawn = Readonly<{
	start: number
	length: number
	fill: FillModel
	approval: ApprovalModel
	page: number
	faults: ReadonlyArray<Fault>
	rerun: boolean
	live: boolean
	irregular: ReadonlyArray<Readonly<{ at: number; hours: Exclude<Hours, "regular"> }>>
	ira: ReadonlyArray<Readonly<{ at: number; pick: number }>>
	marginSale: boolean
	iraOption: boolean
}>

/**
 * The tools a fault spoils: every one the bot calls but cancel and decline, whose failure leaves the broker's day end to
 * end an order or an approval.
 */
const SPOILED = Arr.filter(
	ROBINHOOD_TOOLS,
	(tool) => tool !== "cancel_equity_order" && tool !== "decline_trade_approval"
)

const spoiledGen: Gen<RobinhoodTool> = (source) =>
	Arr.getUnsafe(SPOILED, source.draw(int(0, SPOILED.length - 1)))

const fillGen: Gen<FillModel> = (source) => {
	switch (source.draw(element(["at-once", "after", "partly", "never", "rejected"] as const))) {
		case "at-once":
			return { kind: "at-once" }
		case "after":
			return { kind: "after", reads: source.draw(int(1, 2 * SETTLE_PAUSES.length)) }
		case "partly":
			return { kind: "partly" }
		case "never":
			return { kind: "never" }
		case "rejected":
			return { kind: "rejected" }
	}
}

const approvalGen: Gen<ApprovalModel> = (source) => {
	switch (source.draw(element(["none", "granted", "ignored"] as const))) {
		case "none":
			return { kind: "none" }
		case "granted":
			return { kind: "granted", reads: source.draw(int(1, 2 * SETTLE_PAUSES.length)) }
		case "ignored":
			return { kind: "ignored" }
	}
}

/** A scenario of 4 to 10 trading days anywhere in the history, with any fills, approvals, pages, faults and happenings. */
const drawnGen: Gen<Drawn> = (source) => {
	const length = source.draw(int(4, 10))
	return {
		start: source.draw(int(0, 9999)),
		length,
		fill: source.draw(fillGen),
		approval: source.draw(approvalGen),
		page: source.draw(int(1, 30)),
		faults: source.draw(
			array(
				(inner): Fault => ({
					tool: inner.draw(spoiledGen),
					call: inner.draw(int(0, 60)),
					how: inner.draw(element(SPOILS))
				}),
				{ min: 0, max: 3 }
			)
		),
		rerun: source.draw(int(0, 3)) > 0,
		live: source.draw(int(0, 4)) > 0,
		irregular: source.draw(
			array(
				(inner) => ({
					at: inner.draw(int(1, length - 2)),
					hours: inner.draw(element(["shut", "early"] as const))
				}),
				{ min: 0, max: 1 }
			)
		),
		ira: source.draw(
			array((inner) => ({ at: inner.draw(int(0, length - 2)), pick: inner.draw(int(0, 24)) }), {
				min: 0,
				max: source.draw(boolean) ? 1 : 0
			})
		),
		marginSale: false,
		iraOption: false
	}
}

/**
 * A live stretch of 25 to 40 trading days, its orders filled at once with no fault: long enough that an account opened
 * on its first day sells (its first sale comes three to six weeks in), aimed at the lots a sale names.
 */
const sellingStretchGen: Gen<Drawn> = (source) => ({
	...source.draw(drawnGen),
	length: source.draw(int(25, 40)),
	fill: { kind: "at-once" },
	approval: { kind: "none" },
	faults: [],
	live: true,
	irregular: [],
	ira: []
})

/**
 * The first settle read of the first day: get_equity_orders' fifth call of the run, after the tick's recent and open
 * reads of both the Agentic account and the IRA.
 */
export const SETTLE_READ = 4

/**
 * The settle's last read of the approvals, once the owner granted every approval at its first: the settle alone lists
 * them, one call a read when none waits, the first its first read's and one after each of its pauses.
 */
export const LAST_SETTLE_APPROVALS = SETTLE_PAUSES.length

/**
 * A live scenario whose orders go straight to the market and may stay working, with the given reads of
 * get_equity_orders failing.
 */
const ordersUnread = (calls: number, source: Parameters<Gen<Drawn>>[0]): Drawn => ({
	...source.draw(drawnGen),
	fill: { kind: "partly" },
	approval: { kind: "none" },
	faults: Array.from({ length: calls }, (_, at): Fault => ({
		tool: "get_equity_orders",
		call: SETTLE_READ + at,
		how: "fails"
	})),
	rerun: false,
	live: true,
	irregular: []
})

/** The first day's first settle read fails after placing, and the reads after it answer: aimed at the settle's retry. */
const settleReadFailsGen: Gen<Drawn> = (source) => ordersUnread(1, source)

/**
 * Every read of the first day's orders after placing fails, the settle's last included, so the tick crashes and its
 * fills reach the ledger only when the next tick reads them back: aimed at the cancel by id and the catch-up of §6.1.
 */
const ordersUnreadAfterPlacingGen: Gen<Drawn> = (source) =>
	ordersUnread(SETTLE_PAUSES.length + 2, source)

/**
 * The same crash after placing, the tick then run again the same day, its orders approved by the owner at the first
 * read and never filled: aimed at the reading of the day's own orders that keeps the rerun from placing twice, since an
 * approved order carries the approval's id and the broker's `ref_id` no longer finds it. (A day's filled buys open
 * lots still syncing, which hold the rerun at the reconcile before it places.)
 */
const rerunAfterPlacingGen: Gen<Drawn> = (source) => ({
	...ordersUnread(SETTLE_PAUSES.length + 2, source),
	fill: { kind: "never" },
	approval: { kind: "granted", reads: 1 },
	rerun: true
})

/**
 * The first day's orders approved by the owner at the settle's first read and partly filled, the settle's last read
 * failing at its approvals: aimed at the reads before the failed one, which saw the approved orders open, so the
 * cancels find them; forgotten, they rest past the tick.
 */
const lastSettleReadFailsGen: Gen<Drawn> = (source) => ({
	...source.draw(drawnGen),
	fill: { kind: "partly" },
	approval: { kind: "granted", reads: 1 },
	faults: [{ tool: "get_trade_approvals", call: LAST_SETTLE_APPROVALS, how: "fails" }],
	rerun: false,
	live: true,
	irregular: []
})

/** Any stretch, under any configuration. */
export const caseGen = configured(drawnGen)

/** A stretch whose approved orders the settle's last read fails to see, under any configuration. */
export const lastSettleReadFailsCaseGen = configured(lastSettleReadFailsGen)

/** A stretch whose first settle read fails after placing, under any configuration. */
export const settleReadFailsCaseGen = configured(settleReadFailsGen)

/** A stretch whose every read of the first day's orders fails after placing, under any configuration. */
export const ordersUnreadAfterPlacingCaseGen = configured(ordersUnreadAfterPlacingGen)

/** A stretch whose crashed tick runs again after placing, under any configuration. */
export const rerunAfterPlacingCaseGen = configured(rerunAfterPlacingGen)

/** A live stretch where another taxable account sells top members at a loss on day 0, aimed at buy-side cross-account wash protection. */
const taxableSaleElsewhereGen: Gen<Drawn> = (source) => ({
	...source.draw(drawnGen),
	length: 4,
	fill: { kind: "at-once" },
	approval: { kind: "none" },
	faults: [],
	live: true,
	irregular: [],
	ira: [],
	marginSale: true
})

/** A live stretch where the IRA opens long calls on top members before day 0's wash lock lifts, aimed at option acquisition wash protection. */
const optionAcquisitionElsewhereGen: Gen<Drawn> = (source) => ({
	...source.draw(drawnGen),
	length: source.draw(int(26, 36)),
	fill: { kind: "at-once" },
	approval: { kind: "none" },
	faults: [],
	live: true,
	irregular: [],
	ira: [],
	iraOption: true
})

/** A live stretch long enough to sell, under any configuration. */
export const sellingStretchCaseGen = configured(sellingStretchGen)

/** A live stretch where another taxable account sells at a loss on day 0, under any configuration. */
export const taxableSaleElsewhereCaseGen = configured(taxableSaleElsewhereGen)

/** A live stretch where the IRA opens long calls on held members, under any configuration. */
export const optionAcquisitionElsewhereCaseGen = configured(optionAcquisitionElsewhereGen)

/**
 * The scenario a drawn case stands for in the market: its days from the drawn start, the first opening the account with
 * its initial deposit and each later one depositing as the calendar says, a day added at the end on which the market is
 * shut (the tick still reads the broker and records the fills it lacks, so the ledger and the broker can be compared),
 * the IRA's purchase of the drawn name among those quoted that day, and no IPO inputs.
 */
export const scenarioOf = (world: SimWorld, drawn: Drawn): Scenario => {
	const sessions = world.market.calendar.sessions
	const first = Math.floor((drawn.start / 10_000) * (sessions.length - drawn.length - 1))
	const chosen = Arr.take(Arr.drop(sessions, first), drawn.length + 1)
	const topTickersOn = (day: (typeof sessions)[number]): ReadonlyArray<Ticker> => {
		const sized = Arr.flatMap(Arr.fromIterable(day.price.quotes), ([issuer, quote]) =>
			Option.all([quote.cap, Option.fromUndefinedOr(world.market.listings.get(issuer))]).pipe(
				Option.map(([cap, listing]) => ({ ticker: listing.ticker, cap })),
				Option.toArray
			)
		)
		return Arr.map(
			Arr.sort(
				sized,
				Order.flip(Order.mapInput(Order.Number, (entry: Readonly<{ cap: number }>) => entry.cap))
			),
			(entry) => entry.ticker
		)
	}
	const optionDayAt = Math.min(20, drawn.length - 2)
	const days = Arr.map(chosen, (day, at) => {
		const quoted = Arr.flatMap(Arr.fromIterable(day.price.quotes.keys()), (issuer) =>
			Option.toArray(Option.fromUndefinedOr(world.market.listings.get(issuer)))
		)
		return {
			day,
			hours:
				at < drawn.length
					? Option.match(
							Arr.findFirst(drawn.irregular, (irregular) => irregular.at === at),
							{ onNone: (): Hours => "regular", onSome: (irregular): Hours => irregular.hours }
						)
					: "shut",
			deposit: at === 0 ? "initial" : day.deposit,
			purchases: Arr.flatMap(drawn.ira, (purchase) =>
				purchase.at === at
					? [
							{
								account: IRA,
								symbol: Arr.getUnsafe(quoted, purchase.pick % quoted.length).ticker,
								dollars: IRA_PURCHASE
							}
						]
					: []
			),
			optionPurchases:
				drawn.iraOption && at === optionDayAt
					? Arr.map(Arr.take(topTickersOn(day), 10), (symbol) => ({ account: IRA, symbol }))
					: [],
			sales:
				drawn.marginSale && at === 0
					? Arr.map(Arr.take(topTickersOn(day), 3), (symbol) => ({ account: MARGIN, symbol }))
					: []
		}
	})
	return {
		days: Arr.match(days, {
			onEmpty: () => {
				throw new RangeError("a drawn scenario holds at least one day")
			},
			onNonEmpty: (some) => some
		}),
		broker: {
			fill: drawn.fill,
			approval: drawn.approval,
			faults: drawn.faults,
			halfSpread: 0.0001,
			page: drawn.page,
			accounts: [
				{
					number: AGENTIC,
					agentic: true,
					type: "limited_margin",
					brokerageAccountType: "individual",
					permanentlyDeactivated: false
				},
				{
					number: IRA,
					agentic: false,
					type: "cash",
					brokerageAccountType: "ira_roth",
					permanentlyDeactivated: false
				},
				...(drawn.marginSale
					? [
							{
								number: MARGIN,
								agentic: false,
								type: "margin" as const,
								brokerageAccountType: "individual",
								permanentlyDeactivated: false
							}
						]
					: [])
			]
		},
		live: drawn.live,
		rerun: drawn.rerun,
		ipos: NO_IPOS
	}
}
