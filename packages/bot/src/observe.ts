import {
	isRetirementAccount,
	type Order,
	type Robinhood,
	type RobinhoodAccount,
	type TaxLot
} from "@rdx25/adapters/robinhood"
import {
	addDays,
	type Cik,
	type Issuer,
	issuerOfCik,
	type Ticker,
	Ticker as TickerSchema
} from "@rdx25/core/model"
import { blocked, fold, holdings } from "@rdx25/core/tax"
import { carriedOf, eventOf, type Recorded } from "@rdx25/ledger/ledger"
import {
	Array as Arr,
	BigDecimal,
	type Context,
	Effect,
	Option,
	Record as Rec,
	Schema
} from "effect"
import { membershipOn } from "#decision.ts"
import { BASIS_BOUND } from "#gates.ts"
import { cikAs, recordedAs } from "#identity.ts"
import { type BrokerLot, buyingPowerOf, type DecisionInputs } from "#inputs.ts"
import {
	type Known,
	knownOf,
	type Named,
	nearLossSales,
	type RecordedFill,
	recordFills
} from "#record.ts"
import type { Settings } from "#settings.ts"
import { LedgerStore, refusalOf } from "#store.ts"
import { acquisitionsOf, brokerActivity, cikOfSymbol, taxableSalesOf, type World } from "#world.ts"

/** The days after an IPO during which none of the issuer's lots is sold (§4.1, §5.1). */
const FLIP_LOCK = 30

/** The decided days the week's membership changes are counted over, today's included (§8). */
const WEEK = 5

/** Orders and the other accounts' purchases are read back this far: the wash window and its sale's day. */
const LOOKBACK = 31

/**
 * How many calendar days of closes are read for each trading day of the covariance window: a trading day is a weekday
 * the exchange is open, five of seven calendar days less its nine or ten holidays a year, so twice the window in
 * calendar days always holds the window's trading days.
 *
 * @limitKind derived
 * @owner the tick's observation (packages/bot/src/observe.ts)
 * @unit calendar days per trading day
 * @scope the closes one tick reads through get_equity_historicals
 * @derivation 7/5 calendar days per weekday, and at most 10 of a year's 261 weekdays closed: 365 / 251 ≈ 1.45 < 2
 * @from the configuration's covariance window and the NYSE holiday calendar
 */
const CALENDAR_PER_TRADING_DAY = 2

/** The broker holds no account it flags as the Agentic one: the bot has nowhere to trade. */
class AgenticMissing extends Schema.TaggedError<
	AgenticMissing,
	{ readonly brand: unique symbol }
>()("AgenticMissing", { accounts: Schema.Finite }) {}

/** The ledger refused the fills it was missing: the tick halts, since the book could not be brought up to the broker. */
class CatchUpRefused extends Schema.TaggedError<
	CatchUpRefused,
	{ readonly brand: unique symbol }
>()("CatchUpRefused", { detail: Schema.String }) {}

/**
 * What a day observed: its decision's inputs, the Agentic account, its orders, the ledger's log after catching up and
 * the fills it holds, and the fills it recorded on catching up.
 */
export type Observed = Readonly<{
	inputs: DecisionInputs
	account: string
	orders: ReadonlyArray<Order>
	history: ReadonlyArray<Recorded>
	known: Known
	caughtUp: ReadonlyArray<RecordedFill>
}>

/** The broker's tax lots as the reconcile reads them, each under its ticker's issuer; a lot of an unknown ticker is none. */
export const brokerLotsOf = (
	lots: ReadonlyArray<TaxLot>,
	ciks: ReadonlyMap<Ticker, Cik>
): ReadonlyArray<BrokerLot> =>
	Arr.flatMap(lots, (lot) =>
		cikOfSymbol(ciks, lot.symbol).pipe(
			Option.map((cik) => ({
				issuer: issuerOfCik(cik),
				id: lot.id,
				shares: lot.shares,
				basis: lot.basis
			})),
			Option.toArray
		)
	)

/** Every tax lot of the account: those of each symbol it holds shares of, every symbol's read at once. */
export const accountLots = Effect.fn("rdx25.bot.observe.lots")(function* (
	broker: Context.Service.Shape<typeof Robinhood>,
	account: string
) {
	const positions = yield* broker.positions(account)
	const held = Arr.dedupe(
		Arr.flatMap(positions, (position) =>
			BigDecimal.isPositive(position.shares) ? [position.symbol] : []
		)
	)
	const lots = yield* Effect.forEach(held, (symbol) => broker.taxLots(account, symbol), {
		concurrency: "unbounded"
	})
	return Arr.flatten(lots)
})

/** The login's active accounts: the Agentic one, and every other non-permanently-deactivated account. */
const loginAccounts = Effect.fn("rdx25.bot.observe.accounts")(function* (
	broker: Context.Service.Shape<typeof Robinhood>
) {
	const accounts = yield* broker.accounts
	const agentic = yield* Effect.fromOption(
		Arr.findFirst(accounts, (found) => found.agentic_allowed)
	).pipe(Effect.mapError(() => AgenticMissing.make({ accounts: accounts.length })))
	return {
		agentic,
		others: Arr.filter(
			accounts,
			(found): found is RobinhoodAccount => !found.agentic_allowed && !found.permanently_deactivated
		)
	}
})

/** The account the bot trades: the one the broker lets an agent trade. */
export const agenticAccount = Effect.fn("rdx25.bot.observe.account")(function* (
	broker: Context.Service.Shape<typeof Robinhood>
) {
	const accounts = yield* loginAccounts(broker)
	return accounts.agentic.account_number
})

/**
 * The lots each placed sale the log does not hold the fill of yet names, by the broker's id of its order, as the ledger
 * holds them: first each approval the owner granted since, which the broker stores under the approval's id, recorded as
 * the order it became.
 */
export const namedLots = Effect.fn("rdx25.bot.observe.named")(function* (
	orders: ReadonlyArray<Order>
) {
	const store = yield* LedgerStore
	const pending = yield* store.awaiting
	const granted = Arr.flatMap(pending, (waiting) =>
		Arr.flatMap(orders, (order) =>
			Option.contains(order.ref, waiting.approval)
				? [
						[
							waiting.on,
							[waiting.key, { kind: "placed", order: order.id } as const] as const
						] as const
					]
				: []
		)
	)
	yield* Effect.forEach(
		Rec.values(Arr.groupBy(granted, ([on]) => String(on))),
		(answers) =>
			Effect.flatMap(
				store.answer(
					Arr.headNonEmpty(answers)[0],
					Arr.map(answers, ([, answer]) => answer)
				),
				(written) =>
					Option.match(refusalOf(written), {
						onNone: () => Effect.void,
						onSome: (detail) => Effect.fail(CatchUpRefused.make({ detail }))
					})
			),
		{ concurrency: "unbounded", discard: true }
	)
	const placed = yield* store.unrecorded
	const named: Named = new Map(Arr.map(placed, (part) => [part.order, part.names] as const))
	return named
})

/**
 * The day as the bot sees it (§1.3): the Agentic account's lots, unleveraged buying power, total value, recent and
 * open equity and option orders; the recent and open equity and option orders of every other active account of the
 * login; the ledger, first brought up to the broker by the bot's own fills it lacks (a crash between placing and
 * recording leaves them out); the quotes of every candidate and holding; the membership carried from the last decided
 * day before today, as the ledger holds it; and the closes of the issuers the decision prices. Normalized once into
 * the day's DecisionInputs. What needs nothing else read is read at once; the catch-up waits for the orders and the
 * log, the quotes for the holdings it leaves, and the closes for the membership the quotes decide.
 */
export const observe = Effect.fn("rdx25.bot.observe")(function* (settings: Settings, world: World) {
	const store = yield* LedgerStore
	const broker = world.robinhood
	const law = settings.policy.tax
	const login = yield* loginAccounts(broker)
	const account = login.agentic.account_number
	const since = addDays(world.day, -LOOKBACK)
	const issuerOf = (symbol: string): Option.Option<Issuer> =>
		Option.map(cikOfSymbol(world.ciks, symbol), issuerOfCik)
	const tickers = new Map(
		Arr.map(Arr.fromIterable(world.ciks), ([ticker, cik]) => [issuerOfCik(cik), ticker] as const)
	)
	const { lots, portfolio, ownActivity, others, before, decided } = yield* Effect.all(
		{
			lots: accountLots(broker, account),
			portfolio: broker.portfolio(account),
			ownActivity: Effect.all(
				{
					recent: broker.orders(account, since),
					open: broker.openOrders(account),
					recentOptions: broker.optionOrders(account, since),
					openOptions: broker.openOptionOrders(account)
				},
				{ concurrency: "unbounded" }
			),
			others: Effect.forEach(
				login.others,
				(other) =>
					Effect.result(brokerActivity(broker)(other.account_number, since)).pipe(
						Effect.map((read) => [other, read] as const)
					),
				{ concurrency: "unbounded" }
			),
			before: store.history,
			decided: store.memberships(world.day, WEEK + 1)
		},
		{ concurrency: "unbounded" }
	)
	const ownSeen = new Set<string>()
	const orders = Arr.filter([...ownActivity.recent, ...ownActivity.open], (order) => {
		if (ownSeen.has(order.id)) {
			return false
		}
		ownSeen.add(order.id)
		return true
	})
	const ownOptSeen = new Set<string>()
	const ownOptions = Arr.filter(
		[...ownActivity.recentOptions, ...ownActivity.openOptions],
		(opt) => {
			if (ownOptSeen.has(opt.id)) {
				return false
			}
			ownOptSeen.add(opt.id)
			return true
		}
	)
	const foldOf = (events: ReadonlyArray<Recorded>) =>
		fold(
			law,
			Arr.map(events, (recorded) => eventOf(recordedAs(settings.identities)(recorded))),
			world.day
		)
	const known = knownOf(before)
	const named = yield* namedLots(orders)
	const caught = yield* Effect.fromResult(
		recordFills(law, foldOf(before), orders, world.ciks, known, named)
	)
	if (Arr.isReadonlyArrayNonEmpty(caught)) {
		const written = yield* store.record(caught)
		const refused = refusalOf(written)
		if (Option.isSome(refused)) {
			return yield* CatchUpRefused.make({ detail: refused.value })
		}
	}
	const recorded = [...before, ...caught]
	const folded = foldOf(recorded)
	const book = { ...folded, year: { ...folded.year, dividends: settings.tax.dividends } }
	const brokerLots = brokerLotsOf(lots, world.ciks)
	const unknownSymbols = Arr.dedupe(
		Arr.flatMap(lots, (lot) => (Option.isNone(issuerOf(lot.symbol)) ? [lot.symbol] : []))
	)
	const held = Arr.dedupe([...holdings(book), ...Arr.map(brokerLots, (lot) => lot.issuer)])
	const tickerOf = (issuer: Issuer) => Option.fromUndefinedOr(tickers.get(issuer))
	const symbols = Arr.dedupe([
		...Arr.map(world.universe.candidates, (candidate) => candidate.ticker),
		...Arr.flatMap(held, (issuer) => Option.toArray(tickerOf(issuer)))
	])
	const quotes = yield* broker.quotes(symbols)
	const previous = Arr.take(
		Arr.filter(decided, (membership) => membership.day < world.day),
		WEEK
	)
	const purchases = [
		...acquisitionsOf({ orders, options: ownOptions }, world.day),
		...Arr.flatMap(others, ([, read]) =>
			read._tag === "Success" ? acquisitionsOf(read.success, world.day) : []
		)
	]
	const sales = Arr.flatMap(others, ([other, read]) =>
		read._tag === "Success" && !isRetirementAccount(other)
			? taxableSalesOf(read.success.orders, world.day)
			: []
	)
	const heldIssuerOf = (symbol: string) =>
		Option.filter(issuerOf(symbol), (issuer) => Arr.contains(held, issuer))
	const foreignBuys = [
		...Arr.flatMap(orders, (order) =>
			order.side === "buy" && Option.isSome(order.filled) && order.origin.kind !== "agent"
				? heldIssuerOf(order.symbol).pipe(
						Option.map((issuer) => ({
							issuer,
							account,
							order: order.id
						})),
						Option.toArray
					)
				: []
		),
		...Arr.flatMap(others, ([other, read]) =>
			read._tag === "Success"
				? Arr.flatMap(acquisitionsOf(read.success, world.day), (acquisition) =>
						acquisition.filled && acquisition.origin.kind !== "agent"
							? issuerOf(acquisition.symbol).pipe(
									Option.filter(
										(issuer) =>
											(acquisition.origin.kind === "drip" && Arr.contains(held, issuer)) ||
											blocked(book, issuer, world.day)
									),
									Option.map((issuer) => ({
										issuer,
										account: other.account_number,
										order: acquisition.order
									})),
									Option.toArray
								)
							: []
					)
				: []
		)
	]
	const preliminary: DecisionInputs = {
		day: world.day,
		now: world.now,
		live: settings.live,
		account: { number: account, type: login.agentic.type },
		policy: settings.policy,
		ops: settings.ops,
		book,
		carriedIn: settings.tax.carriedIn,
		realizedOutside: settings.tax.realizedOutside,
		buyingPower: buyingPowerOf(portfolio.buyingPower),
		total: portfolio.total,
		brokerLots,
		unknownSymbols,
		quotes: Arr.flatMap(quotes, (quote) =>
			issuerOf(quote.symbol).pipe(
				Option.map((issuer) => ({
					issuer,
					ticker: TickerSchema.make(quote.symbol),
					traded: quote.traded,
					book: quote.book
				})),
				Option.toArray
			)
		),
		closes: [],
		candidates: Arr.map(world.universe.candidates, (candidate) => ({
			cik: candidate.cik,
			ticker: candidate.ticker,
			shares: candidate.shares,
			filings: candidate.filings
		})),
		hand: Arr.fromIterable(world.universe.hand),
		carried: Option.map(Arr.head(previous), carriedOf),
		week: Arr.map(Arr.reverse(previous), (membership) => carriedOf(membership).members),
		reserved: BigDecimal.sumAll(
			Arr.flatMap(settings.requests, (request) =>
				request.made <= world.day && world.day < request.ipo ? [request.dollars] : []
			)
		),
		flipLocked: Arr.flatMap(settings.requests, (request) =>
			request.ipo <= world.day && world.day <= addDays(request.ipo, FLIP_LOCK)
				? [issuerOfCik(cikAs(settings.identities, request.cik))]
				: []
		),
		purchases: Arr.flatMap(purchases, (purchase) =>
			issuerOf(purchase.symbol).pipe(
				Option.map((issuer) => [issuer, purchase.day] as const),
				Option.toArray
			)
		),
		sales: [
			...Arr.flatMap(sales, (sale) =>
				issuerOf(sale.symbol).pipe(
					Option.map((issuer) => [issuer, sale.day] as const),
					Option.toArray
				)
			),
			...nearLossSales(
				law,
				recorded,
				(entry) => eventOf(recordedAs(settings.identities)(entry)),
				world.day,
				BASIS_BOUND
			)
		],
		foreignBuys,
		foreignUnread: Arr.flatMap(others, ([other, read]) =>
			read._tag === "Failure" ? [{ account: other.account_number, why: read.failure }] : []
		)
	}
	const { persisted } = membershipOn(preliminary)
	const priced = Arr.dedupe([...persisted.members, ...held])
	const historicals = yield* broker.historicals(
		Arr.flatMap(priced, (issuer) => Option.toArray(tickerOf(issuer))),
		addDays(world.day, -settings.policy.decision.covarianceWindow * CALENDAR_PER_TRADING_DAY)
	)
	const closes = Arr.flatMap(priced, (issuer) => {
		const series = Arr.flatMap(historicals, (bar) =>
			Option.exists(issuerOf(bar.symbol), (barIssuer) => barIssuer === issuer)
				? [[bar.day, bar.close] as const]
				: []
		)
		return series.length === 0 ? [] : [{ issuer, closes: series }]
	})
	const observed: Observed = {
		inputs: { ...preliminary, closes },
		account,
		orders,
		history: recorded,
		known: knownOf(recorded),
		caughtUp: caught
	}
	return observed
})
