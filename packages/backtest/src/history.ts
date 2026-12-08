import { gunzipSync } from "node:zlib"
import {
	type Day,
	type Issuer,
	IsoDay,
	isoOf,
	issuerOfTicker,
	Ticker,
	ZERO
} from "@rdx25/core/model"
import type { Filing } from "@rdx25/core/rules"
import {
	Array as Arr,
	BigDecimal,
	Effect,
	FileSystem,
	Option,
	Path,
	Record as Rec,
	Schema,
	SchemaIssue,
	SchemaTransformation,
	String as Str
} from "effect"

/** A history file that could not be read, did not parse as written, or does not hold every row the history needs. */
export class HistoryUnreadable extends Schema.TaggedError<
	HistoryUnreadable,
	{ readonly brand: unique symbol }
>()("HistoryUnreadable", {
	file: Schema.String,
	message: Schema.String
}) {}

/**
 * The decimal a stored binary float stood for: the one with the fewest significant digits that reads back to the same
 * float, tried at one digit, then two, and on. `read` rounds a double to the width the file stored, so a float32
 * widened to a double (`40.560001373291016`) reads as the `40.56` it was written from, and a double as its shortest
 * text. A double reads back from its 17 significant digits, so the search ends for every value of the width.
 */
const shortestDecimal = (read: (value: number) => number, value: number): BigDecimal.BigDecimal => {
	let digits = 1
	while (read(Number(value.toPrecision(digits))) !== value) {
		digits++
	}
	return BigDecimal.fromStringUnsafe(value.toPrecision(digits))
}

/**
 * A positive amount a history file stored as a binary float of the width `read` rounds to, read once as the exact
 * decimal it stood for. A number that is not a float of that width was not written by the file's writer, and is
 * refused.
 */
const storedDecimal = (read: (value: number) => number, width: string) =>
	Schema.Finite.pipe(
		Schema.decodeTo(
			Schema.BigDecimal.check(Schema.isGreaterThanBigDecimal(ZERO)),
			SchemaTransformation.transformEffect({
				decode: (value: number, options) =>
					read(value) === value
						? Effect.succeed(shortestDecimal(read, value))
						: Effect.fail(new SchemaIssue.InvalidValue({ expected: width }, value, options)),
				encode: (decimal: BigDecimal.BigDecimal) =>
					Effect.succeed(read(BigDecimal.toNumberUnsafe(decimal)))
			})
		)
	)

/** A close as the history stores it: a float32 widened to a double, read as the exact price it stood for. */
export const StoredClose = storedDecimal(Math.fround, "a float32")

/** A dividend per share as the history stores it: a double, read as its shortest exact decimal. */
export const StoredDividend = storedDecimal((value) => value, "a double")

const Positive = Schema.Finite.check(Schema.isGreaterThan(0))

const CloseRow = Schema.Struct({ date: IsoDay, close: Schema.Record(Ticker, StoredClose) })
const CapRow = Schema.Struct({ date: IsoDay, cap: Schema.Record(Ticker, Positive) })
const DividendRow = Schema.Struct({ date: IsoDay, div: Schema.Record(Ticker, StoredDividend) })
const QqqRow = Schema.Struct({ date: IsoDay, tr: Positive })
const FilingRow = Schema.Struct({ ticker: Ticker, avail: IsoDay, intensity: Schema.Finite })

const Dollars = Schema.BigDecimalFromString.check(Schema.isGreaterThanBigDecimal(ZERO))

const Account = Schema.Struct({ opened: IsoDay, initial: Dollars, monthly: Dollars })

/** The simulated account (§11): the day it opens with its first deposit, that deposit, and each month's after it. */
export type Account = typeof Account.Type

/** One issuer's prices on a price day: its close, exact, and its total market value, an estimate, on a day it has one. */
export type Quote = Readonly<{ close: BigDecimal.BigDecimal; cap: Option.Option<number> }>

/**
 * One row of the price calendar: its day, its place in the calendar, each quoted issuer's close and cap, the dividends
 * per share paid that day (none for most days), and QQQ's total-return level. An issuer quoted on one price day is
 * quoted on every later one.
 */
export type PriceDay = Readonly<{
	day: Day
	row: number
	quotes: ReadonlyMap<Issuer, Quote>
	dividends: ReadonlyMap<Issuer, BigDecimal.BigDecimal>
	qqq: number
}>

/**
 * The market history, read once and checked whole: the price calendar (one row a trading day from 2015), the days the
 * account trades (every price day from the one it opens on), the r&d filings and the account. Issuers are keyed by
 * ticker, as the files name them, and `tickers` holds each quoted issuer's ticker, in the order first quoted.
 */
export type History = Readonly<{
	prices: ReadonlyArray<PriceDay>
	tickers: ReadonlyMap<Issuer, Ticker>
	days: Arr.NonEmptyReadonlyArray<PriceDay>
	filings: ReadonlyArray<Filing>
	account: Account
}>

/** Every row the history's files hold, each decoded as written. */
export type Files = Readonly<{
	closes: ReadonlyArray<typeof CloseRow.Type>
	caps: ReadonlyArray<typeof CapRow.Type>
	dividends: ReadonlyArray<typeof DividendRow.Type>
	qqq: ReadonlyArray<typeof QqqRow.Type>
	filings: ReadonlyArray<typeof FilingRow.Type>
	account: Account
}>

const historyDirectory = Effect.gen(function* () {
	const path = yield* Path.Path
	const here = yield* path.fromFileUrl(new URL("../history", import.meta.url))
	return here
})

const text = Effect.fn("rdx25.backtest.history.text")(function* (relative: string) {
	const fs = yield* FileSystem.FileSystem
	const path = yield* Path.Path
	const directory = yield* historyDirectory
	const file = path.join(directory, relative)
	const bytes = yield* fs.readFile(file)
	if (!Str.endsWith(".gz")(relative)) {
		return new TextDecoder().decode(bytes)
	}
	return yield* Effect.try({
		try: () => new TextDecoder().decode(gunzipSync(bytes)),
		catch: (cause) => HistoryUnreadable.make({ file: relative, message: String(cause) })
	})
})

const lines = <S extends Schema.Top & { readonly DecodingServices: never }>(
	relative: string,
	row: S
) =>
	Effect.gen(function* () {
		const body = yield* text(relative)
		const decode = Schema.decodeEffect(Schema.fromJsonString(row))
		return yield* Effect.forEach(
			Arr.filter(Str.split("\n")(body), (line) => line.length > 0),
			(line) => decode(line)
		).pipe(
			Effect.mapError((cause) => HistoryUnreadable.make({ file: relative, message: cause.message }))
		)
	})

const one = <S extends Schema.Top & { readonly DecodingServices: never }>(
	relative: string,
	schema: S
) =>
	Effect.gen(function* () {
		const body = yield* text(relative)
		return yield* Schema.decodeEffect(Schema.fromJsonString(schema))(body).pipe(
			Effect.mapError((cause) => HistoryUnreadable.make({ file: relative, message: cause.message }))
		)
	})

/** The first of `problems`, as the history's refusal of `file`, or nothing when there is none. */
const refused = (file: string, problems: ReadonlyArray<string>) =>
	Arr.match(problems, {
		onEmpty: () => Effect.void,
		onNonEmpty: (some) =>
			Effect.fail(HistoryUnreadable.make({ file, message: Arr.headNonEmpty(some) }))
	})

/** The rows of a file kept one a price day that are not on the price day of their place. */
const misaligned = (
	days: ReadonlyArray<Day>,
	rows: ReadonlyArray<Readonly<{ date: Day }>>
): ReadonlyArray<string> =>
	rows.length === days.length
		? Arr.getSomes(
				Arr.zipWith(days, rows, (day, row) =>
					day === row.date
						? Option.none()
						: Option.some(`a row on ${isoOf(row.date)} where the price calendar has ${isoOf(day)}`)
				)
			)
		: [`${String(rows.length)} rows for ${String(days.length)} price days`]

/**
 * The history the files hold, checked whole once, so nothing that reads it finds a row missing: the closes name the
 * price days, in order; the caps and QQQ's level hold one row a price day; every issuer with a cap or a dividend has
 * a close that day; an issuer quoted once is quoted on every later price day; and the account opens on a price day.
 */
export const historyOf = Effect.fn("rdx25.backtest.history.check")(function* (files: Files) {
	const days = Arr.map(files.closes, (row) => row.date)
	yield* refused(
		"inputs/close.jsonl.gz",
		Arr.getSomes(
			Arr.zipWith(days, Arr.drop(days, 1), (before, after) =>
				before < after
					? Option.none()
					: Option.some(`the price days are out of order at ${isoOf(after)}`)
			)
		)
	)
	yield* refused("inputs/cap.jsonl.gz", misaligned(days, files.caps))
	yield* refused("inputs/qqq.jsonl.gz", misaligned(days, files.qqq))
	const quoted = new Set<Ticker>()
	const gaps: Array<string> = []
	for (const [row, cap] of Arr.zip(files.closes, files.caps)) {
		for (const ticker of [...quoted, ...Rec.keys(cap.cap)]) {
			if (Option.isNone(Rec.get(row.close, ticker))) {
				gaps.push(`${ticker} has no close on ${isoOf(row.date)}`)
			}
		}
		for (const ticker of Rec.keys(row.close)) {
			quoted.add(ticker)
		}
	}
	yield* refused("inputs/close.jsonl.gz", gaps)
	const closeOn = new Map(Arr.map(files.closes, (row) => [row.date, row.close] as const))
	yield* refused(
		"inputs/dividends.jsonl.gz",
		Arr.flatMap(files.dividends, (row) =>
			Option.match(Option.fromUndefinedOr(closeOn.get(row.date)), {
				onNone: () => [`dividends on ${isoOf(row.date)}, not a price day`],
				onSome: (closes) =>
					Arr.flatMap(Rec.keys(row.div), (ticker) =>
						Option.isSome(Rec.get(closes, ticker))
							? []
							: [`${ticker} pays a dividend on ${isoOf(row.date)} without a close`]
					)
			})
		)
	)
	const dividendsOn = new Map(
		Arr.map(
			files.dividends,
			(row) =>
				[
					row.date,
					new Map(
						Arr.map(
							Rec.toEntries(row.div),
							([ticker, amount]) => [issuerOfTicker(ticker), amount] as const
						)
					)
				] as const
		)
	)
	const prices = Arr.map(
		Arr.zip(Arr.zip(files.closes, files.caps), files.qqq),
		([[close, cap], qqq], row): PriceDay => ({
			day: close.date,
			row,
			quotes: new Map(
				Arr.map(
					Rec.toEntries(close.close),
					([ticker, price]) =>
						[issuerOfTicker(ticker), { close: price, cap: Rec.get(cap.cap, ticker) }] as const
				)
			),
			dividends: dividendsOn.get(close.date) ?? new Map(),
			qqq: qqq.tr
		})
	)
	const trading = Arr.dropWhile(prices, (price) => price.day !== files.account.opened)
	if (!Arr.isReadonlyArrayNonEmpty(trading)) {
		return yield* HistoryUnreadable.make({
			file: "inputs/account.json",
			message: `the account opens on ${isoOf(files.account.opened)}, not a price day`
		})
	}
	const history: History = {
		prices,
		tickers: new Map(
			Arr.map(Arr.fromIterable(quoted), (ticker) => [issuerOfTicker(ticker), ticker] as const)
		),
		days: trading,
		filings: Arr.map(files.filings, (row) => ({
			issuer: issuerOfTicker(row.ticker),
			available: row.avail,
			intensity: row.intensity
		})),
		account: files.account
	}
	return history
})

/** Reads every history file the replay and the simulation use, and checks the history whole. */
export const loadHistory = Effect.gen(function* () {
	const files: Files = {
		closes: yield* lines("inputs/close.jsonl.gz", CloseRow),
		caps: yield* lines("inputs/cap.jsonl.gz", CapRow),
		dividends: yield* lines("inputs/dividends.jsonl.gz", DividendRow),
		qqq: yield* lines("inputs/qqq.jsonl.gz", QqqRow),
		filings: yield* lines("inputs/rnd.jsonl.gz", FilingRow),
		account: yield* one("inputs/account.json", Account)
	}
	return yield* historyOf(files)
})
