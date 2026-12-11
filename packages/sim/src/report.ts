import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { loadHistory } from "@rdx25/backtest/history"
import { type Rates, ratesOf } from "@rdx25/backtest/metrics"
import { replay } from "@rdx25/backtest/replay"
import { ownerEnvironment } from "@rdx25/bot/env"
import { settingsToday } from "@rdx25/bot/settings"
import { ledgerStoreLive } from "@rdx25/bot/store"
import { CENT_SCALE, issuerOfTicker, isoOf, NONE } from "@rdx25/core/model"
import { decimalText } from "@rdx25/json"
import { SolverLive } from "@rdx25/qp"
import {
	Array as Arr,
	BigDecimal,
	Console,
	Effect,
	Layer,
	Option,
	Record as Rec,
	Schema
} from "effect"
import { FetchHttpClient } from "effect/http"
import { AGENTIC, type Ipos, marketOf, simulate } from "#simulate.ts"

/** The whole history did not run clean: the broker saw a violation, a tick crashed, a day held or a solve halted. */
class ReportFailed extends Schema.TaggedError<ReportFailed, { readonly brand: unique symbol }>()(
	"ReportFailed",
	{ violations: Schema.Int, crashes: Schema.Int, held: Schema.Int, halts: Schema.Int }
) {}

/**
 * How many items one page of the simulated broker's listings carries: fewer than the 25 names held, so the positions
 * and a busy day's orders span pages and the adapter's paging runs over the whole history. The report's own input, not
 * a limit: Robinhood publishes no page size, and the properties draw theirs.
 */
const PAGE = 10

/**
 * The IPO inputs of the run: none. the owner's requests and the configuration's listings are today's, which no day of the history had, so
 * the history's ticks read no request and no listing.
 */
const NO_IPOS: Ipos = { requests: [], listings: [] }

/** Dollars as the report prints them: to the cent. */
const dollars = (amount: BigDecimal.BigDecimal) =>
	decimalText(CENT_SCALE)(BigDecimal.round(amount, { scale: CENT_SCALE, mode: "half-even" }))

/** A rate as the report prints it: five places. */
const rate = (value: number) => value.toFixed(5)

/** Each §11 rate of a run as the report prints it, by name: every rate the run measures has its line. */
const RATE_TEXT: { readonly [K in keyof Rates]: (rates: Rates) => string } = {
	irrPre: (rates) => rate(rates.irrPre),
	irrAfterLiquidation: (rates) => rate(rates.irrAfterLiquidation),
	irrHold: (rates) => rate(rates.irrHold),
	taxEffect: (rates) => rate(rates.taxEffect),
	trackingError: (rates) => rate(rates.trackingError),
	trailingYear: (rates) => Option.match(rates.trailingYear, { onNone: () => "none", onSome: rate }),
	maxDrawdown: (rates) => rate(rates.maxDrawdown),
	harvested: (rates) => dollars(rates.harvested),
	washed: (rates) => dollars(rates.washed),
	orders: (rates) => String(rates.orders),
	value: (rates) => dollars(rates.value),
	afterTaxLiquidation: (rates) => dollars(rates.afterTaxLiquidation),
	holdForever: (rates) => dollars(rates.holdForever),
	side: (rates) => dollars(rates.side)
}

/**
 * The whole history, run twice under the configuration in force today, as the ledger holds it: the backtest's replay, which fills every order at the
 * close moved against it by κ, and the bot's real day against the simulated Robinhood, which quotes a basis point a
 * side, fills market orders the same way and charges a sale its regulatory fees. The history is the account alone, as
 * the replay's is: the return's loss carried in and its gains outside the account are this year's facts, not any
 * year's of the history. Prints both runs' §11 rates and fails unless the broker saw no violation, no tick crashed, no
 * day held and no solve halted.
 */
const program = Effect.gen(function* () {
	const history = yield* loadHistory
	const read = yield* settingsToday
	const settings = { ...read, tax: { ...read.tax, carriedIn: NONE, realizedOutside: NONE } }
	const run = yield* replay(
		history,
		settings.policy,
		new Map(
			Arr.map(
				Arr.fromIterable(settings.hand),
				([ticker, intensity]) => [issuerOfTicker(ticker), intensity] as const
			)
		)
	)
	const rates = yield* ratesOf(history, run)
	yield* Console.log(
		`replay: ${String(run.marks.length)} days, ${String(run.fills.length)} fills, ${String(run.halts.length)} halted`
	)
	for (const [name, text] of Rec.toEntries(RATE_TEXT)) {
		yield* Console.log(`  ${name} ${text(rates)}`)
	}
	const market = marketOf(history)
	const simulated = yield* simulate(
		market,
		{
			days: Arr.map(market.calendar.sessions, (day) => ({
				day,
				hours: "regular",
				deposit: day.deposit,
				purchases: [],
				optionPurchases: [],
				sales: []
			})),
			broker: {
				fill: { kind: "at-once" },
				approval: { kind: "none" },
				faults: [],
				halfSpread: 0.0001,
				page: PAGE,
				accounts: [
					{
						number: AGENTIC,
						agentic: true,
						type: "limited_margin",
						brokerageAccountType: "individual",
						permanentlyDeactivated: false
					}
				]
			},
			live: true,
			rerun: false,
			ipos: NO_IPOS
		},
		settings
	)
	const ticks = Arr.flatMap(simulated.days, (day) =>
		Arr.map(day.ticks, (tick) => [day.day, tick] as const)
	)
	const crashes = Arr.flatMap(ticks, ([day, tick]) =>
		tick.kind === "crashed" ? [`${isoOf(day)}: ${tick.why}`] : []
	)
	const held = Arr.flatMap(ticks, ([day, tick]) =>
		tick.kind === "decided"
			? Arr.flatMap(Option.toArray(tick.decided), (decided) =>
					Arr.map(decided.held, (gate) => `${isoOf(day)} held: ${gate.line}`)
				)
			: []
	)
	const violations = Arr.map(
		simulated.broker.violations,
		(violation) =>
			`${isoOf(violation.day)} ${violation.kind} ${violation.subject}: ${violation.detail}`
	)
	yield* Console.log(
		`live path: ${String(simulated.days.length)} days, ${String(simulated.broker.placed().length)} orders`
	)
	for (const last of Option.toArray(Arr.last(simulated.days))) {
		yield* Console.log(`  final value ${dollars(last.value)}`)
	}
	for (const line of [...violations, ...crashes, ...held]) {
		yield* Console.log(`  ${line}`)
	}
	if (violations.length + crashes.length + held.length + run.halts.length > 0) {
		return yield* ReportFailed.make({
			violations: violations.length,
			crashes: crashes.length,
			held: held.length,
			halts: run.halts.length
		})
	}
})

NodeRuntime.runMain(
	program.pipe(
		Effect.provide(
			Layer.mergeAll(
				SolverLive,
				ownerEnvironment.pipe(
					Effect.map((env) => ledgerStoreLive(env.ledger)),
					Layer.unwrap
				)
			).pipe(Layer.provideMerge(Layer.merge(NodeServices.layer, FetchHttpClient.layer)))
		)
	)
)
