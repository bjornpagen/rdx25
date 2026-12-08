import { array, boolean, element, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, type Day, dayOf, Ticker } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Option, Record as Rec } from "effect"
import type { Files } from "#history.ts"

/** What a stored number is: a close the history wrote as a float32, or a dividend it wrote as a double. */
const WIDTHS = ["a close", "a dividend"] as const

type Width = (typeof WIDTHS)[number]

/**
 * A positive decimal and the binary float its history file holds for it: a close of at most six significant digits
 * (every such decimal is the shortest that reads back to its float32), or a dividend of at most fifteen (every such
 * decimal is the shortest that reads back to its double).
 */
export const storedGen: Gen<
	Readonly<{ width: Width; decimal: BigDecimal.BigDecimal; stored: number }>
> = (source) => {
	const width = source.draw(element(WIDTHS))
	const decimal =
		width === "a close"
			? BigDecimal.make(BigInt(source.draw(int(1, 999_999))), source.draw(int(0, 6)))
			: BigDecimal.make(BigInt(source.draw(int(1, 999_999_999_999_999))), source.draw(int(0, 18)))
	const double = BigDecimal.toNumberUnsafe(decimal)
	return { width, decimal, stored: width === "a close" ? Math.fround(double) : double }
}

/** A way the history's files can fail to hold every row the history needs, or none. */
export const DEFECTS = [
	"none",
	"a gap in a close",
	"a cap without a close",
	"a cap row off the calendar",
	"a missing level",
	"a dividend off the calendar",
	"a dividend without a close",
	"an opening off the calendar",
	"days out of order"
] as const

type Defect = (typeof DEFECTS)[number]

/** The name quoted from the first price day on. */
const LEADER = Ticker.make("AAA")

const TICKERS: ReadonlyArray<Ticker> = [LEADER, Ticker.make("BBB"), Ticker.make("CCC")]

/** A ticker no row quotes. */
const UNQUOTED = Ticker.make("ZZZ")

const FIRST: Day = Option.getOrThrow(dayOf("2015-01-02"))

const cents = (count: number) => BigDecimal.make(BigInt(count), 2)

/**
 * The history's files from three to twelve price days, two to four days apart, so the day after a price day is never
 * one: AAA quoted from the first day, BBB and CCC from a drawn day on, each quoted name with a cap on most days, a
 * dividend on some, QQQ's level on every day and the account opening on a drawn price day; then one defect, or none:
 * a gap is a day whose rows leave out a name quoted the day before.
 */
export const filesGen: Gen<Readonly<{ defect: Defect; files: Files }>> = (source) => {
	const count = source.draw(int(3, 12))
	const gaps = source.draw(array(int(2, 4), { min: count - 1, max: count - 1 }))
	const days = Arr.scan(gaps, FIRST, (day, gap) => addDays(day, gap))
	const starts = [0, source.draw(int(0, count - 1)), source.draw(int(0, count - 1))]
	const quotedOn = (row: number) => Arr.filter(TICKERS, (_, at) => Arr.getUnsafe(starts, at) <= row)
	const closes = Arr.map(days, (date, row) => ({
		date,
		close: Rec.fromEntries(
			Arr.map(quotedOn(row), (ticker) => [ticker, cents(source.draw(int(100, 100_000)))] as const)
		)
	}))
	const caps = Arr.map(days, (date, row) => ({
		date,
		cap: Rec.fromEntries(
			Arr.flatMap(quotedOn(row), (ticker) =>
				source.draw(int(0, 4)) > 0 ? [[ticker, source.draw(int(1, 1000)) * 1e9] as const] : []
			)
		)
	}))
	const dividends = Arr.flatMap(days, (date, row) =>
		source.draw(boolean)
			? [
					{
						date,
						div: Rec.fromEntries(
							Arr.map(quotedOn(row), (ticker) => [ticker, cents(source.draw(int(1, 300)))] as const)
						)
					}
				]
			: []
	)
	const qqq = Arr.map(days, (date) => ({ date, tr: source.draw(int(50, 500)) }))
	const opened = Arr.getUnsafe(days, source.draw(int(0, count - 1)))
	const files: Files = {
		closes,
		caps,
		dividends,
		qqq,
		filings: [],
		account: { opened, initial: cents(1_000_000), monthly: cents(100_000) }
	}
	const defect = source.draw(element(DEFECTS))
	const at = source.draw(int(1, count - 1))
	const broken = ((): Files => {
		switch (defect) {
			case "none":
				return files
			case "a gap in a close":
				return {
					...files,
					closes: Arr.map(closes, (row, place) =>
						place === at ? { ...row, close: Rec.remove(row.close, LEADER) } : row
					),
					caps: Arr.map(caps, (row, place) =>
						place === at ? { ...row, cap: Rec.remove(row.cap, LEADER) } : row
					)
				}
			case "a cap without a close":
				return {
					...files,
					caps: Arr.map(caps, (row, place) =>
						place === at ? { ...row, cap: Rec.set(row.cap, UNQUOTED, 1e9) } : row
					)
				}
			case "a cap row off the calendar":
				return {
					...files,
					caps: Arr.map(caps, (row, place) =>
						place === at ? { ...row, date: addDays(row.date, 1) } : row
					)
				}
			case "a missing level":
				return { ...files, qqq: Arr.remove(qqq, at) }
			case "a dividend off the calendar":
				return {
					...files,
					dividends: [...dividends, { date: addDays(Arr.getUnsafe(days, at), 1), div: Rec.empty() }]
				}
			case "a dividend without a close":
				return {
					...files,
					dividends: [
						...dividends,
						{ date: Arr.getUnsafe(days, at), div: Rec.singleton(UNQUOTED, cents(10)) }
					]
				}
			case "an opening off the calendar":
				return { ...files, account: { ...files.account, opened: addDays(opened, 1) } }
			case "days out of order":
				return {
					...files,
					closes: Arr.map(closes, (row, place) =>
						place === at ? { ...row, date: Arr.getUnsafe(days, at - 1) } : row
					)
				}
		}
	})()
	return { defect, files: broken }
}
