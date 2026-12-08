import { array, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, civilOf, type Day, dayOf } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Option } from "effect"
import type { History, PriceDay } from "#history.ts"

const BASE: Day = Option.getOrThrow(dayOf("2015-01-01"))

/**
 * A history's trading days, with no prices: from one to six hundred days, one to five days apart, so a run spans
 * from a day to about six years and its months and years start on any weekday.
 */
export const daysGen: Gen<History> = (source) => {
	const start = addDays(BASE, source.draw(int(0, 2000)))
	const gaps = source.draw(array(int(1, 5), { min: 0, max: 599 }))
	const days = Arr.map(
		Arr.scan(gaps, start, (day, gap) => addDays(day, gap)),
		(day, row): PriceDay => ({ day, row, quotes: new Map(), dividends: new Map(), qqq: 1 })
	)
	return {
		prices: days,
		tickers: new Map(),
		days,
		filings: [],
		account: {
			opened: start,
			initial: BigDecimal.fromBigInt(10_000n),
			monthly: BigDecimal.fromBigInt(1000n)
		}
	}
}

/** A day's month, counted from year 0. */
export const monthOf = (day: Day) => {
	const civil = civilOf(day)
	return civil.year * 12 + civil.month
}
