import { robinhoodOf } from "@rdx25/adapters/robinhood"
import type { History, PriceDay } from "@rdx25/backtest/history"
import {
	type Calendar,
	calendarOf,
	type Deposit,
	depositDollars,
	type Session as HistoryDay
} from "@rdx25/backtest/sessions"
import { runDay } from "@rdx25/bot/day"
import { Mailer } from "@rdx25/bot/mail"
import type { Settings } from "@rdx25/bot/settings"
import { LedgerStore } from "@rdx25/bot/store"
import type { World } from "@rdx25/bot/world"
import {
	Cik,
	type Day,
	type Issuer,
	issuerOfCik,
	issuerOfTicker,
	isoOf,
	type LedgerEvent,
	Ticker,
	ZERO
} from "@rdx25/core/model"
import { fold } from "@rdx25/core/tax"
import { type Candidate, type CandidateFiling, universeOf } from "@rdx25/core/universe"
import type { Mail } from "@rdx25/ledger/desk"
import {
	type Answer,
	type DayRecord,
	type DecidedDay,
	eventOf,
	type Membership,
	type PartKey,
	type Pending,
	type Recorded,
	type Run,
	type RunOutcome,
	type Total,
	type Unrecorded,
	type Written
} from "@rdx25/ledger/ledger"
import {
	Array as Arr,
	BigDecimal,
	Cause,
	Clock,
	DateTime,
	Effect,
	Option,
	Order,
	Schema
} from "effect"
import {
	type Broker,
	type BrokerSetup,
	closingOf,
	type Hours,
	makeBroker,
	type Session,
	tickInstantOf
} from "#broker.ts"

/** The Agentic account's number in every simulation. */
export const AGENTIC = "SIM-AGENTIC"

/** A purchase made outside the bot, in another account the broker holds, before the tick runs. */
type OutsidePurchase = Readonly<{ account: string; symbol: Ticker; dollars: BigDecimal.BigDecimal }>

/** An opening option acquisition or equity loss sale made outside the bot in another account before the tick runs. */
type OutsideEvent = Readonly<{ account: string; symbol: Ticker }>

/**
 * One simulated day: the history's day it trades on, the hours the market trades, what it deposits into the Agentic
 * account, and the outside equity purchases, opening option acquisitions, and taxable loss sales made that day.
 */
type ScenarioDay = Readonly<{
	day: HistoryDay
	hours: Hours
	deposit: Deposit
	purchases: ReadonlyArray<OutsidePurchase>
	optionPurchases: ReadonlyArray<OutsideEvent>
	sales: ReadonlyArray<OutsideEvent>
}>

/** The IPO inputs a simulation's tick reads in place of the ledger's: its open requests and the listings it sizes them for. */
export type Ipos = Pick<Settings, "requests" | "listings">

/**
 * One simulation: its days, the broker's setup (whose accounts besides the Agentic one the tick reads as the login's
 * others), whether orders go out, whether a day whose tick crashed is run again (the owner running the tick
 * a second time), and the IPO inputs the tick reads. No account at another institution is declared.
 */
export type Scenario = Readonly<{
	days: Arr.NonEmptyReadonlyArray<ScenarioDay>
	broker: BrokerSetup
	live: boolean
	rerun: boolean
	ipos: Ipos
}>

/**
 * One issuer of the history as the live path knows it: its ticker, the synthetic CIK it is keyed by (ten digits, from
 * 1000000001 in the order the tickers are first quoted), and its r&d filings.
 */
type Listing = Readonly<{
	ticker: Ticker
	cik: Cik
	filings: ReadonlyArray<CandidateFiling>
}>

/**
 * The market every simulation trades in: the history, its calendar, and each of its issuers' listing, keyed by the
 * history's own key of the issuer, its ticker's.
 */
export type Market = Readonly<{
	history: History
	calendar: Calendar
	listings: ReadonlyMap<Issuer, Listing>
}>

/** The first synthetic CIK: the ten-digit number every later one counts up from. */
const FIRST_CIK = 1_000_000_001

/** The market of a history, every lookup made once. */
export const marketOf = (history: History): Market => ({
	history,
	calendar: calendarOf(history),
	listings: new Map(
		Arr.map(Arr.fromIterable(history.tickers), ([issuer, ticker], at) => [
			issuer,
			{
				ticker,
				cik: Cik.make(String(FIRST_CIK + at)),
				filings: Arr.flatMap(history.filings, (filing) =>
					filing.issuer === issuer
						? [{ available: filing.available, intensity: filing.intensity }]
						: []
				)
			}
		])
	)
})

/**
 * The listing of an issuer the history quotes: the market lists every issuer the history quotes, and the history checks
 * that every issuer with a cap or a dividend has a close, so one missing is the market's defect.
 */
const listingIn = (market: Market, issuer: Issuer): Listing =>
	Option.getOrThrowWith(
		Option.fromUndefinedOr(market.listings.get(issuer)),
		() => new RangeError(`the market lists no ${issuer}`)
	)

/** A listing of the market by ticker: the history's key of an issuer is its ticker's. */
const listingOf = (market: Market, ticker: Ticker): Option.Option<Listing> =>
	Option.fromUndefinedOr(market.listings.get(issuerOfTicker(ticker)))

/** One order a tick reports it sent, as its run record and email state it: its ticker, side and the shares it filled. */
type Reported = Readonly<{ ticker: Ticker; side: "buy" | "sell"; filled: BigDecimal.BigDecimal }>

/**
 * How one run of the tick went: it ran the day to its end, with the decision the ledger holds of it (none when the
 * market was shut) and the orders it reports sent (none unless it traded), or it crashed, with why.
 */
type Tick =
	| Readonly<{
			kind: "decided"
			decided: Option.Option<DecidedDay>
			reported: ReadonlyArray<Reported>
	  }>
	| Readonly<{ kind: "crashed"; why: string }>

/** One simulated day: its date, how its ticks went, and the Agentic account's value at the close. */
type SimDay = Readonly<{
	day: Day
	ticks: Arr.NonEmptyReadonlyArray<Tick>
	value: BigDecimal.BigDecimal
}>

/** What a simulation leaves: the broker, with every violation it saw, every day, and the ledger's log and decided days. */
type Simulated = Readonly<{
	broker: Broker
	days: ReadonlyArray<SimDay>
	ledger: ReadonlyArray<Recorded>
	decided: ReadonlyArray<Membership>
}>

/** A clock at the simulated instant whose sleep returns at once, so the tick's waits for its orders cost nothing. */
const clockAt = (instant: DateTime.Utc): Clock.Clock => {
	const millis = DateTime.toEpochMillis(instant)
	const nanos = BigInt(millis) * 1_000_000n
	return {
		currentTimeMillisUnsafe: () => millis,
		currentTimeMillis: Effect.succeed(millis),
		monotonicTimeNanosUnsafe: () => nanos,
		monotonicTimeNanos: Effect.succeed(nanos),
		currentTimeNanosUnsafe: () => nanos,
		currentTimeNanos: Effect.succeed(nanos),
		sleep: () => Effect.void
	}
}

const byDayDescending = Order.flip(
	Order.mapInput(Order.Number, (membership: Membership) => membership.day)
)

/** The key of a recorded event the ledger holds once: a purchase's or an adoption's lot, or a sale's order. */
const keyOf = (recorded: Recorded): Option.Option<string> => {
	switch (recorded.kind) {
		case "Bought":
		case "Adopted":
			return Option.some(`lot ${recorded.lot}`)
		case "Sold":
			return Option.some(`order ${recorded.order}`)
		case "Split":
			return Option.none()
	}
}

/**
 * A write the ledger's keys refuse: a purchase's lot, a sale's order or a decided day already there. The ledger names
 * the installed laws such a write breaks, which only its database holds, so the ledger in memory cannot answer it as
 * the ledger does: it dies with the key, the bot's defect, which ends the tick as a refusal would.
 */
class MemoryLedgerRefused extends Schema.TaggedError<
	MemoryLedgerRefused,
	{ readonly brand: unique symbol }
>()("MemoryLedgerRefused", { key: Schema.String }) {}

/** What the simulated tick never reads from the ledger: the configuration, the owner's facts, SEC data and grants. */
class NotSimulated extends Schema.TaggedError<NotSimulated, { readonly brand: unique symbol }>()(
	"NotSimulated",
	{ read: Schema.String }
) {}

/** A part's key as text, one per part of a day. */
const partOf = (on: Day, key: PartKey): string =>
	`${isoOf(on)} ${key.cik} ${key.side} ${String(key.part)}`

/** Whether an answer is a placed order's, an approval's or a refusal's, as text, one of each per part. */
const answerKindOf = (answer: Answer): string => answer.kind

/**
 * The ledger in memory, holding what the desk and the log hold and their keys: runs, each day's decision, each part's
 * claim and answers, the emails sent, and the log in the order recorded. A write of nothing changes nothing, and the
 * same answer twice is unchanged.
 */
const memoryLedger = () => {
	const events: Array<Recorded> = []
	const runs: Array<{ at: bigint; day: Day; outcome: Option.Option<RunOutcome> }> = []
	const decided = new Map<Day, DecidedDay>()
	const claims = new Map<string, Readonly<{ on: Day; key: PartKey; holder: bigint }>>()
	const answers = new Map<string, Readonly<{ on: Day; key: PartKey; answer: Answer }>>()
	const mailed = new Map<Day, Array<Mail>>()
	const accepted: Written = { kind: "accepted" }
	const unchanged: Written = { kind: "unchanged" }
	const notSimulated = (read: string) => Effect.die(NotSimulated.make({ read }))
	const answersOn = (on: Day) =>
		Arr.flatMap(Arr.fromIterable(answers.values()), (entry) =>
			entry.on === on ? [[entry.key, entry.answer] as const] : []
		)
	const store = LedgerStore.of({
		begin: (day) =>
			Effect.sync(() => {
				const at = BigInt(runs.length + 1)
				runs.push({ at, day, outcome: Option.none() })
				return at
			}),
		finish: (at, outcome) =>
			Effect.sync(() => {
				for (const run of runs) {
					if (run.at === at) {
						run.outcome = Option.some(outcome)
					}
				}
				return accepted
			}),
		decide: (_at, day) =>
			decided.has(day.day)
				? Effect.die(MemoryLedgerRefused.make({ key: `day ${isoOf(day.day)}` }))
				: Effect.sync(() => {
						decided.set(day.day, day)
						return accepted
					}),
		claim: (holder, on, key) =>
			Effect.sync(() => {
				const part = partOf(on, key)
				const held = claims.get(part) ?? { on, key, holder }
				claims.set(part, held)
				return held.holder === holder
			}),
		answer: (on, given) =>
			Effect.sync(() => {
				const fresh = Arr.filter(
					given,
					([key, answer]) => !answers.has(`${partOf(on, key)} ${answerKindOf(answer)}`)
				)
				for (const [key, answer] of fresh) {
					answers.set(`${partOf(on, key)} ${answerKindOf(answer)}`, { on, key, answer })
				}
				return Arr.isReadonlyArrayNonEmpty(fresh) ? accepted : unchanged
			}),
		record: (writing) =>
			Effect.suspend(() => {
				const keys = new Set(Arr.flatMap(events, (event) => Option.toArray(keyOf(event))))
				return Option.match(
					Arr.findFirst(
						Arr.flatMap(writing, (event) => Option.toArray(keyOf(event))),
						(key) => keys.has(key)
					),
					{
						onSome: (key) => Effect.die(MemoryLedgerRefused.make({ key })),
						onNone: () => {
							for (const event of writing) {
								events.push(event)
							}
							return Effect.succeed(Arr.isReadonlyArrayNonEmpty(writing) ? accepted : unchanged)
						}
					}
				)
			}),
		mailed: (on, mail) =>
			Effect.sync(() => {
				const sent = mailed.get(on) ?? []
				mailed.set(on, [...sent, mail])
				return accepted
			}),
		history: Effect.sync(() => [...events]),
		memberships: (through, count) =>
			Effect.sync(() =>
				Arr.take(
					Arr.sort(
						Arr.filter(
							Arr.map(Arr.fromIterable(decided.values()), (day) => day.membership),
							(membership) => membership.day <= through
						),
						byDayDescending
					),
					count
				)
			),
		day: (on) =>
			Effect.sync((): DayRecord => ({
				decided: Option.fromUndefinedOr(decided.get(on)),
				claims: Arr.flatMap(Arr.fromIterable(claims.values()), (claimed) =>
					claimed.on === on ? [{ key: claimed.key, holder: claimed.holder }] : []
				),
				answers: answersOn(on),
				mailed: mailed.get(on) ?? []
			})),
		unrecorded: Effect.sync(() => {
			const sold = new Set(
				Arr.flatMap(events, (event) => (event.kind === "Sold" ? [event.order] : []))
			)
			return Arr.flatMap(Arr.fromIterable(answers.values()), (entry): ReadonlyArray<Unrecorded> => {
				const answer = entry.answer
				return answer.kind === "placed" && entry.key.side === "sell" && !sold.has(answer.order)
					? Option.fromUndefinedOr(decided.get(entry.on)).pipe(
							Option.flatMap((day) =>
								Option.flatMap(
									Arr.findFirst(day.sales, (sale) => sale.cik === entry.key.cik),
									(sale) => Arr.get(sale.parts, entry.key.part)
								)
							),
							Option.map((names) => ({ order: answer.order, on: entry.on, key: entry.key, names })),
							Option.toArray
						)
					: []
			})
		}),
		awaiting: Effect.sync(() =>
			Arr.flatMap(Arr.fromIterable(answers.values()), (entry): ReadonlyArray<Pending> =>
				entry.answer.kind === "awaiting" && !answers.has(`${partOf(entry.on, entry.key)} placed`)
					? [{ approval: entry.answer.approval, on: entry.on, key: entry.key }]
					: []
			)
		),
		runs: (since) =>
			Effect.sync(() =>
				Arr.flatMap(runs, (run): ReadonlyArray<Run> =>
					run.day >= since ? [{ at: run.at, day: run.day, outcome: run.outcome }] : []
				)
			),
		totals: (since) =>
			Effect.sync(() =>
				Arr.flatMap(Arr.fromIterable(decided.values()), (day): ReadonlyArray<Total> =>
					day.day >= since
						? [{ day: day.day, total: day.total, solve: day.solve, verdict: day.verdict }]
						: []
				)
			),
		editions: notSimulated("editions"),
		edition: () => notSimulated("an edition"),
		facts: notSimulated("the owner's facts"),
		refreshes: notSimulated("refreshes"),
		refreshSnapshot: () => notSimulated("a refresh"),
		heldGrant: notSimulated("heldGrant"),
		grant: () => notSimulated("a grant")
	})
	return { events, decided, store }
}

/** The issuer an event of the fold concerns, none for a deposit. */
const issuerOfEvent = (event: LedgerEvent): Option.Option<Issuer> =>
	event.kind === "deposit" ? Option.none() : Option.some(event.issuer)

/**
 * The loss the ledger's fold of an issuer's events washed through a day: each issuer's washes are its own, so its
 * events alone fold to them.
 */
const washedOf = (
	settings: Settings,
	events: ReadonlyArray<Recorded>,
	issuer: Issuer,
	through: Day
): BigDecimal.BigDecimal =>
	fold(
		settings.policy.tax,
		Arr.filter(Arr.map(events, eventOf), (event) => Option.contains(issuerOfEvent(event), issuer)),
		through
	).washed

/**
 * The universe on a day of the history, as the snapshot the tick reads was refreshed after the session before: every
 * ticker quoted that session and today with a market value today, its shares that value over today's close (the history
 * keeps no share counts), its r&d filings, and the configuration's hand intensities matched by ticker. A ticker listing today
 * is not yet in it.
 */
const universeOn = (market: Market, today: PriceDay, before: PriceDay, settings: Settings) =>
	universeOf(
		Arr.flatMap(Arr.fromIterable(today.quotes), ([issuer, quote]) =>
			quote.cap.pipe(
				Option.filter(() => before.quotes.has(issuer)),
				Option.map((cap): Candidate => {
					const listing = listingIn(market, issuer)
					return {
						cik: listing.cik,
						ticker: listing.ticker,
						shares: cap / BigDecimal.toNumberUnsafe(quote.close),
						filings: listing.filings
					}
				}),
				Option.toArray
			)
		),
		settings.hand,
		before.day
	)

/** The trading session before a simulated day: its price day and the instant it closed. */
type Before = Readonly<{ price: PriceDay; closed: DateTime.Utc }>

/**
 * The broker's view of a simulated day: the tick's instant, the hours, the history's closes by ticker, the closes of the
 * trading days before it from a day (none of a day the simulation shut), and the session before.
 */
const sessionOf = (
	market: Market,
	price: PriceDay,
	hours: Hours,
	before: Before,
	shut: ReadonlySet<Day>
): Session => {
	const closeOn = (row: PriceDay) => (symbol: Ticker) =>
		Option.map(
			Option.fromUndefinedOr(row.quotes.get(issuerOfTicker(symbol))),
			(quote) => quote.close
		)
	return {
		day: price.day,
		instant: tickInstantOf(price.day),
		hours,
		close: closeOn(price),
		history: (symbol, since) => {
			const rows: Array<readonly [Day, BigDecimal.BigDecimal]> = []
			for (
				let at = price.row - 1;
				at >= 0 && Arr.getUnsafe(market.calendar.prices, at).day >= since;
				at--
			) {
				const row = Arr.getUnsafe(market.calendar.prices, at)
				for (const close of shut.has(row.day) ? [] : Option.toArray(closeOn(row)(symbol))) {
					rows.push([row.day, close])
				}
			}
			return Arr.reverse(rows)
		},
		before: { day: before.price.day, closed: before.closed, close: closeOn(before.price) }
	}
}

/** Where the simulated day's email goes: it is rendered, as the real day's is, and taken without being sent. */
const SIMULATED_OUTBOX = Mailer.of({ send: () => Effect.void })

/**
 * Runs the bot's real day (bot/day.ts) over days of the history against a simulated broker and an in-memory ledger:
 * each day the broker opens at the history's closes, the day's deposit and dividends land as the backtest's do, the
 * day's outside purchases are made, the tick runs (again when it crashed and the scenario reruns), and the broker
 * closes, expiring and flagging any order left open and any wash it saw of a symbol the ledger recorded no wash of that
 * day.
 */
export const simulate = Effect.fn("rdx25.sim.simulate")(function* (
	market: Market,
	scenario: Scenario,
	settings: Settings
) {
	const ran: Settings = { ...settings, ...scenario.ipos, live: scenario.live }
	const ciks = new Map(
		Arr.map(
			Arr.fromIterable(market.listings.values()),
			(listing) => [listing.ticker, listing.cik] as const
		)
	)
	const broker = makeBroker(scenario.broker, settings.policy.decision.kappa, ciks)
	const ledger = memoryLedger()
	const robinhood = robinhoodOf(broker.port)
	const days: Array<SimDay> = []
	const first = Arr.headNonEmpty(scenario.days).day.price
	const opening = Option.getOrThrowWith(
		Arr.get(market.calendar.prices, first.row - 1),
		() => new RangeError("a simulation starts after the history's first price day")
	)
	let before: Before = { price: opening, closed: closingOf(opening.day, "regular") }
	const shut = new Set<Day>()
	let recorded = 0
	for (const scenarioDay of scenario.days) {
		const price = scenarioDay.day.price
		const today = price.day
		const session = sessionOf(market, price, scenarioDay.hours, before, shut)
		broker.open(session)
		broker.deposit(AGENTIC, depositDollars(market.history.account, scenarioDay.deposit))
		for (const [issuer, perShare] of price.dividends) {
			broker.dividend(listingIn(market, issuer).ticker, perShare)
		}
		for (const purchase of scenarioDay.purchases) {
			broker.outsidePurchase(purchase.account, purchase.symbol, purchase.dollars)
		}
		for (const optionPurchase of scenarioDay.optionPurchases) {
			broker.outsideOptionPurchase(optionPurchase.account, optionPurchase.symbol)
		}
		for (const sale of scenarioDay.sales) {
			broker.outsideLossSale(sale.account, sale.symbol)
		}
		const world: World = {
			day: today,
			now: session.instant,
			robinhood,
			universe: universeOn(market, price, before.price, ran),
			ciks
		}
		const tick = runDay(ran, world).pipe(
			Effect.provideService(LedgerStore, ledger.store),
			Effect.provideService(Mailer, SIMULATED_OUTBOX),
			Effect.provideService(Clock.Clock, clockAt(session.instant)),
			Effect.matchCause({
				onSuccess: (done): Tick => ({
					kind: "decided",
					decided: done.decided,
					reported:
						done.tick.verdict.kind === "traded"
							? Arr.map(done.tick.verdict.orders, (sent) => ({
									ticker: sent.ticker,
									side: sent.side,
									filled: sent.outcome.kind === "filled" ? sent.outcome.fill.shares : ZERO
								}))
							: []
				}),
				onFailure: (cause): Tick => ({ kind: "crashed", why: Cause.pretty(cause) })
			})
		)
		const once = yield* tick
		const ticks: Arr.NonEmptyReadonlyArray<Tick> =
			once.kind === "crashed" && scenario.rerun ? [once, yield* tick] : [once]
		const earlier = Arr.take(ledger.events, recorded)
		broker.close((symbol) =>
			Option.match(listingOf(market, symbol), {
				onNone: () => false,
				onSome: (listing) => {
					const issuer = issuerOfCik(listing.cik)
					return BigDecimal.isGreaterThan(
						washedOf(ran, ledger.events, issuer, today),
						washedOf(ran, earlier, issuer, today)
					)
				}
			})
		)
		recorded = ledger.events.length
		days.push({ day: today, ticks, value: broker.value(AGENTIC) })
		switch (scenarioDay.hours) {
			case "shut":
				shut.add(today)
				break
			case "regular":
			case "early":
				before = { price, closed: closingOf(today, scenarioDay.hours) }
				break
		}
	}
	const simulated: Simulated = {
		broker,
		days,
		ledger: ledger.events,
		decided: Arr.sort(
			Arr.map(Arr.fromIterable(ledger.decided.values()), (day) => day.membership),
			Order.flip(byDayDescending)
		)
	}
	return simulated
}, Effect.scoped)
