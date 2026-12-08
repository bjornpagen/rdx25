import { firstOfMonth, type Issuer, isoOf, yearOf, ZERO } from "@rdx25/core/model"
import { Array as Arr, type BigDecimal, Option } from "effect"
import type { Account, History, PriceDay } from "#history.ts"

/** What a simulated day deposits: the opening deposit on the account's first day, one on each month's first, or none. */
export const DEPOSITS = ["initial", "monthly", "none"] as const

export type Deposit = (typeof DEPOSITS)[number]

/** The dollars a day's deposit puts in: the account's opening or monthly deposit, or nothing. */
export const depositDollars = (account: Account, deposit: Deposit): BigDecimal.BigDecimal => {
	switch (deposit) {
		case "initial":
			return account.initial
		case "monthly":
			return account.monthly
		case "none":
			return ZERO
	}
}

/**
 * One simulated trading day: its prices, what it deposits, and whether it settles the year's tax (each year's last
 * trading day but the run's last).
 */
export type Session = Readonly<{
	price: PriceDay
	deposit: Deposit
	settles: boolean
}>

/** The history's trading days as the replay walks them, each with its prices, deposit and year end. */
export type Calendar = Readonly<{
	prices: ReadonlyArray<PriceDay>
	sessions: Arr.NonEmptyReadonlyArray<Session>
}>

/**
 * The history's calendar, read from its days alone: the first day deposits the opening deposit, the first day of each
 * later month the monthly one, and a day followed by one in another year settles the year.
 */
export const calendarOf = (history: History): Calendar => ({
	prices: history.prices,
	sessions: Arr.map(history.days, (price, index): Session => ({
		price,
		deposit: Option.match(Arr.get(history.days, index - 1), {
			onNone: (): Deposit => "initial",
			onSome: (before) =>
				firstOfMonth(before.day) === firstOfMonth(price.day) ? "none" : "monthly"
		}),
		settles: Option.exists(
			Arr.get(history.days, index + 1),
			(after) => yearOf(after.day) !== yearOf(price.day)
		)
	}))
})

/**
 * An issuer's close on a price day. The history is checked whole at load: an issuer quoted once is quoted on every later
 * price day, so an issuer the replay holds or targets always has one, and a lookup that finds none is a defect.
 */
export const closeOf = (price: PriceDay, issuer: Issuer): BigDecimal.BigDecimal =>
	Option.getOrThrowWith(
		Option.fromUndefinedOr(price.quotes.get(issuer)),
		() => new RangeError(`the history quotes no close for ${issuer} on ${isoOf(price.day)}`)
	).close
