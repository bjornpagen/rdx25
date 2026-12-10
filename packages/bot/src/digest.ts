import type { Historical } from "@rdx25/adapters/robinhood"
import { marketDayOf } from "@rdx25/adapters/time"
import {
	addDays,
	CENT_SCALE,
	type Day,
	firstOfMonth,
	firstOfYear,
	issuerOfCik,
	type Issuer,
	isoOf,
	EMPTY_YEAR,
	type TaxYear,
	type Ticker,
	weekdayOf,
	yearOf,
	ZERO
} from "@rdx25/core/model"
import { fold, holdings, paid, yearTax } from "@rdx25/core/tax"
import { type Cadence, type Digest, type IpoSuggestion, type Returns } from "@rdx25/emails/payloads"
import { render } from "@rdx25/emails/templates"
import { digestView } from "@rdx25/emails/views"
import { eventOf } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, DateTime, Effect, Option, Order, Schema } from "effect"
import { returnYearOf } from "#decision.ts"
import { executionOf, fillDaysOf, fillsOf, ratio, weightsOf } from "#digest-figures.ts"
import { midOf } from "#gates.ts"
import { recordedAs } from "#identity.ts"
import { Mailer } from "#mail.ts"
import { readSettings, type Settings } from "#settings.ts"
import { LedgerStore } from "#store.ts"
import { cikOfSymbol, type World, worldOf } from "#world.ts"

/** The benchmark the digest's returns are read against. */
const BENCHMARK = "QQQ"

/** How far back a weekly and a monthly digest reach for their period's return, in days. */
const WEEK_DAYS = 7
const MONTH_DAYS = 31

/** No day on or before the digest's day is decided in the ledger: there is no account the tick read to report on. */
class DigestUnfounded extends Schema.TaggedError<
	DigestUnfounded,
	{ readonly brand: unique symbol }
>()("DigestUnfounded", { day: Schema.String }) {}

/** Which digest a day sends, if any. */
type Kind = "weekly" | "monthly"

/**
 * Which digest today sends (§8.1): the monthly one on the month's first trading day (no run of the month before
 * today's), else the weekly one on a Friday, else none.
 */
const cadenceOf = (day: Day, ranEarlierThisMonth: boolean): Option.Option<Kind> =>
	!ranEarlierThisMonth
		? Option.some("monthly")
		: weekdayOf(day) === "friday"
			? Option.some("weekly")
			: Option.none()

/**
 * The tax the account adds to the year's return (§8.2): the return's tax as paid with the account's own year, less as
 * paid without it, both under the loss the return carried in and the gains realized outside the account.
 */
const taxAdded = (settings: Settings, own: TaxYear) => {
	const returnTax = (year: TaxYear) =>
		paid(
			yearTax(
				settings.policy.tax,
				returnYearOf(year, settings.tax.carriedIn, settings.tax.realizedOutside)
			)
		)
	return BigDecimal.subtract(returnTax(own), returnTax(EMPTY_YEAR))
}

/** Each issuer's mid now, from the broker's two-sided books of the tickers given: an estimate the weights price at. */
const pricesOf = Effect.fn("rdx25.bot.digest.prices")(function* (
	world: World,
	tickers: ReadonlyArray<Ticker>
) {
	const quotes = yield* world.robinhood.quotes(tickers)
	return new Map(
		Arr.flatMap(quotes, (quote) => {
			const book = quote.book
			return book.kind === "quoted"
				? Option.toArray(
						Option.map(cikOfSymbol(world.ciks, quote.symbol), (cik) => {
							const issuer = issuerOfCik(cik)
							return [issuer, midOf({ issuer, bid: book.bid, ask: book.ask, at: book.at })] as const
						})
					)
				: []
		})
	)
})

/**
 * IPO Access suggestions (§5.1): each upcoming listing that would rank among the members by its cap at its listing
 * price and passes the entry bar, its weight beside the members' caps at today's prices, and the dollars to request,
 * that weight of the account rounded down to the cent.
 */
const ipoOf = (
	settings: Settings,
	world: World,
	members: ReadonlySet<Issuer>,
	prices: ReadonlyMap<Issuer, BigDecimal.BigDecimal>,
	total: BigDecimal.BigDecimal
): ReadonlyArray<IpoSuggestion> => {
	const ranked = Arr.sort(
		Arr.flatMap(world.universe.candidates, (candidate) =>
			members.has(issuerOfCik(candidate.cik))
				? Option.toArray(
						Option.map(
							Option.fromUndefinedOr(prices.get(issuerOfCik(candidate.cik))),
							(price) => BigDecimal.toNumberUnsafe(price) * candidate.shares
						)
					)
				: []
		),
		Order.flip(Order.Number)
	)
	const size = settings.policy.index.size
	const full = ranked.length >= size
	const kept = full ? Arr.take(ranked, size - 1) : ranked
	return Arr.flatMap(settings.listings, (listing) => {
		const cap = listing.shares * listing.price
		const qualifies =
			listing.intensity >= settings.policy.index.enter &&
			(!full || Option.exists(Arr.last(ranked), (least) => cap > least))
		if (!qualifies) {
			return []
		}
		const weight = cap / (cap + Arr.reduce(kept, 0, (sum, other) => sum + other))
		return [
			{
				ticker: listing.ticker,
				weight,
				request: BigDecimal.floor(
					BigDecimal.multiply(total, BigDecimal.fromNumberUnsafe(weight)),
					CENT_SCALE
				)
			}
		]
	})
}

/**
 * The digest's day, built from the ledger (what the owner reads every Friday and on the month's first trading day): the
 * account's value as the latest decided day stored it, the returns of the decided days' totals against the benchmark,
 * the latest targets against the ledger's holdings at today's mids, execution quality from the log's fills
 * against their decided mids, IPO suggestions, and the tax line.
 */
const digestOf = Effect.fn("rdx25.bot.digest")(function* (
	settings: Settings,
	world: World,
	kind: Kind
) {
	const store = yield* LedgerStore
	const periodStart = addDays(world.day, kind === "weekly" ? -WEEK_DAYS : -MONTH_DAYS)
	const yearStart = firstOfYear(yearOf(world.day))
	const since = periodStart < yearStart ? periodStart : yearStart
	const { stored, read, recorded } = yield* Effect.all(
		{
			stored: store.totals(since),
			read: world.robinhood.historicals([BENCHMARK], since),
			recorded: store.history
		},
		{ concurrency: "unbounded" }
	)
	const totals = Arr.sort(
		Arr.filter(stored, (total) => total.day <= world.day),
		Order.mapInput(Order.Number, (total: Readonly<{ day: Day }>) => total.day)
	)
	const latest = yield* Effect.fromOption(Arr.last(totals)).pipe(
		Effect.mapError(() => DigestUnfounded.make({ day: isoOf(world.day) }))
	)
	const { record, fillRecords } = yield* Effect.all(
		{
			record: store.day(latest.day),
			fillRecords: Effect.forEach(fillDaysOf(recorded), (day) => store.day(day), {
				concurrency: "unbounded"
			})
		},
		{ concurrency: "unbounded" }
	)
	const decided = Option.getOrThrow(record.decided)
	const value = latest.total
	const benchmark = Arr.sort(
		read,
		Order.mapInput(Order.Number, (bar: Historical) => bar.day)
	)
	const returnsSince = (from: Day): Returns => ({
		own: Option.match(
			Arr.findFirst(totals, (total) => total.day >= from),
			{
				onNone: () => 0,
				onSome: (start) => Math.log(ratio(value, start.total))
			}
		),
		qqq: Option.match(
			Option.all([Arr.findFirst(benchmark, (bar) => bar.day >= from), Arr.last(benchmark)]),
			{
				onNone: () => 0,
				onSome: ([start, end]) => Math.log(ratio(end.close, start.close))
			}
		)
	})
	const book = fold(
		settings.policy.tax,
		Arr.map(recorded, (event) => eventOf(recordedAs(settings.identities)(event))),
		world.day
	)
	const tickers = new Map([
		...Arr.map(
			Arr.fromIterable(world.ciks),
			([ticker, cik]) => [issuerOfCik(cik), ticker] as const
		),
		...Arr.map(
			world.universe.candidates,
			(candidate) => [issuerOfCik(candidate.cik), candidate.ticker] as const
		)
	])
	const targets = Arr.map(decided.targets, ([cik, weight]) => [issuerOfCik(cik), weight] as const)
	const members = new Set(Arr.map(targets, ([issuer]) => issuer))
	const priced = Arr.dedupe([...members, ...holdings(book)])
	const prices = yield* pricesOf(
		world,
		Arr.flatMap(priced, (issuer) => Option.toArray(Option.fromUndefinedOr(tickers.get(issuer))))
	)
	const execution = executionOf(
		fillsOf(recorded, Arr.getSomes(Arr.map(fillRecords, (found) => found.decided))),
		tickers
	)
	const cadence: Cadence =
		kind === "weekly"
			? { kind: "weekly" }
			: {
					kind: "monthly",
					tax: {
						shortTerm: book.year.realized.short,
						longTerm: book.year.realized.long,
						qualifiedDividends: book.year.dividends,
						ordinaryDividends: ZERO,
						interest: ZERO,
						added: taxAdded(settings, book.year),
						lastYearTax: settings.tax.lastYearTax,
						withheld: settings.tax.withheld,
						safeHarbor: settings.tax.safeHarbor
					}
				}
	const digest: Digest = {
		day: world.day,
		value,
		period: returnsSince(periodStart),
		yearToDate: returnsSince(yearStart),
		weights: weightsOf(targets, book, prices, tickers, value),
		roth: settings.roth,
		execution,
		ipo: ipoOf(settings, world, members, prices, value),
		cadence,
		limits: settings.alerts
	}
	return digest
})

/**
 * The digest, run after the tick: on the month's first trading day the monthly digest, on a Friday the weekly one,
 * rendered and sent once a day; on any other day it does nothing. The account it reports is the one the ledger holds.
 */
export const digest = Effect.gen(function* () {
	const store = yield* LedgerStore
	const mailer = yield* Mailer
	const now = yield* DateTime.now
	const day = marketDayOf(now)
	const settings = yield* readSettings(day)
	const world = yield* worldOf(now, settings)
	const month = yield* store.runs(firstOfMonth(world.day))
	const cadence = cadenceOf(
		world.day,
		Arr.some(month, (run) => run.day < world.day)
	)
	if (Option.isNone(cadence)) {
		yield* Effect.log(
			`digest ${isoOf(world.day)}: neither a Friday nor the month's first trading day; nothing sent`
		)
		return
	}
	const today = yield* store.day(world.day)
	if (Arr.contains(today.mailed, "digest")) {
		yield* Effect.log(`digest ${isoOf(world.day)}: already sent`)
		return
	}
	const reported = yield* digestOf(settings, world, cadence.value)
	const rendered = yield* render(digestView(reported))
	yield* mailer.send(settings.email.from, settings.email.to, rendered).pipe(
		Effect.andThen(store.mailed(world.day, "digest")),
		Effect.andThen(Effect.log(`digest ${isoOf(world.day)} (${cadence.value}): sent`)),
		Effect.catchTag("GmailFailed", (error) =>
			Effect.logError(
				`digest ${isoOf(world.day)} (${cadence.value}) email failed (${error.step}: ${error.message}): ${rendered.subject}\n${rendered.text}`
			)
		)
	)
})
