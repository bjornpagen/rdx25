import type * as g from "@bjornpagen/grizzle"
import { type Character, Cik, type Day, Ticker } from "@rdx25/core/model"
import { Array as Arr, type BigDecimal, Option, Order } from "effect"
import { dayOfCalendar, decimalOf } from "#wire.ts"

/** Dollars the owner stated of a tax year as of a day. */
export type YearDollars = Readonly<{ year: number; asOf: Day; dollars: BigDecimal.BigDecimal }>

/** Dollars of one character the owner stated of a tax year as of a day. */
export type CharacterDollars = Readonly<{
	year: number
	character: Character
	asOf: Day
	dollars: BigDecimal.BigDecimal
}>

/**
 * An IPO Access request the owner made (§5.1): the issuer, the day it was made, its ticker, the dollars requested and
 * the IPO day.
 */
export type IpoRequest = Readonly<{
	cik: Cik
	made: Day
	ticker: Ticker
	dollars: BigDecimal.BigDecimal
	ipo: Day
}>

/** Every fact the owner stated of the return, each as of its day, and every IPO request. */
export type Facts = Readonly<{
	lastYearTax: ReadonlyArray<YearDollars>
	withheld: ReadonlyArray<YearDollars>
	carriedIn: ReadonlyArray<CharacterDollars>
	realizedOutside: ReadonlyArray<CharacterDollars>
	dividends: ReadonlyArray<YearDollars>
	roth: ReadonlyArray<Readonly<{ asOf: Day; dollars: BigDecimal.BigDecimal }>>
	requests: ReadonlyArray<IpoRequest>
}>

type YearRow = Readonly<{ year: number; asOf: g.CalendarDate; dollars: g.Numeric }>

type CharacterRow = Readonly<{
	year: number
	character: Character
	asOf: g.CalendarDate
	dollars: g.Numeric
}>

/** The owner's facts as each login's `facts` delivers them. */
type FactRows = Readonly<{
	lastYearTax: ReadonlyArray<YearRow>
	withheld: ReadonlyArray<YearRow>
	carriedIn: ReadonlyArray<CharacterRow>
	realizedOutside: ReadonlyArray<CharacterRow>
	dividends: ReadonlyArray<YearRow>
	roth: ReadonlyArray<Readonly<{ asOf: g.CalendarDate; dollars: g.Numeric }>>
	ipoRequest: ReadonlyArray<
		Readonly<{
			cik: string
			made: g.CalendarDate
			ticker: string
			dollars: g.Numeric
			ipo: g.CalendarDate
		}>
	>
}>

const yearOf = (row: YearRow): YearDollars => ({
	year: row.year,
	asOf: dayOfCalendar(row.asOf),
	dollars: decimalOf(row.dollars)
})

const characterOf = (row: CharacterRow): CharacterDollars => ({
	year: row.year,
	character: row.character,
	asOf: dayOfCalendar(row.asOf),
	dollars: decimalOf(row.dollars)
})

/** The owner's facts as core reads them. */
export const factsOf = (rows: FactRows): Facts => ({
	lastYearTax: Arr.map(rows.lastYearTax, yearOf),
	withheld: Arr.map(rows.withheld, yearOf),
	carriedIn: Arr.map(rows.carriedIn, characterOf),
	realizedOutside: Arr.map(rows.realizedOutside, characterOf),
	dividends: Arr.map(rows.dividends, yearOf),
	roth: Arr.map(rows.roth, (row) => ({
		asOf: dayOfCalendar(row.asOf),
		dollars: decimalOf(row.dollars)
	})),
	requests: Arr.map(rows.ipoRequest, (row) => ({
		cik: Cik.make(row.cik),
		made: dayOfCalendar(row.made),
		ticker: Ticker.make(row.ticker),
		dollars: decimalOf(row.dollars),
		ipo: dayOfCalendar(row.ipo)
	}))
})

const byAsOf = <A extends Readonly<{ asOf: Day }>>() =>
	Order.mapInput(Order.Number, (fact: A) => fact.asOf)

/** The fact that stands on a day: the latest stated on or before it, or none when none was stated by then. */
export const standing = <A extends Readonly<{ asOf: Day }>>(
	facts: ReadonlyArray<A>,
	day: Day
): Option.Option<A> =>
	Arr.last(
		Arr.sort(
			Arr.filter(facts, (fact) => fact.asOf <= day),
			byAsOf<A>()
		)
	)
