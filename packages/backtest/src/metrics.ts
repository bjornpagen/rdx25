import { addDays, civilOf, type Day, type Issuer } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Effect, Option, Result, Schema } from "effect"
import type { History } from "#history.ts"
import type { Mark, Run } from "#replay.ts"
import { depositDollars } from "#sessions.ts"

/** Days in a year, for continuous money-weighted compounding. */
const YEAR_DAYS = 365.25

/** Trading days in a year, to annualize the tracking error. */
const TRADING_DAYS = 252

/** No rate grows a run's deposits to its final value: the value is no more than what the last day deposited. */
export class ReturnUnreachable extends Schema.TaggedError<
	ReturnUnreachable,
	{ readonly brand: unique symbol }
>()("ReturnUnreachable", {
	final: Schema.Finite
}) {}

/**
 * The §11 rates of a run: the money-weighted returns, the tax effect, the tracking error, the log return over the last
 * year (none for a run shorter than a year), the maximum drawdown, the orders filled, and the run's dollars, exact.
 */
export type Rates = Readonly<{
	irrPre: number
	irrAfterLiquidation: number
	irrHold: number
	taxEffect: number
	trackingError: number
	trailingYear: Option.Option<number>
	maxDrawdown: number
	harvested: BigDecimal.BigDecimal
	washed: BigDecimal.BigDecimal
	orders: number
	value: BigDecimal.BigDecimal
	afterTaxLiquidation: BigDecimal.BigDecimal
	holdForever: BigDecimal.BigDecimal
	side: BigDecimal.BigDecimal
}>

/** A deposit as the money-weighted return weighs it: the days from it to the run's end, and its dollars. */
export type Flow = Readonly<{ days: number; dollars: number }>

/**
 * The continuous money-weighted rate that grows `flows` to `final` by the run's end. What the flows grow to rises with
 * the rate, so the rate is bracketed by widening from [−1, 1] until the bracket holds it, then halved until the bracket
 * is as narrow as a double can make it. A bracket that stops moving as it widens holds no such rate.
 */
export const moneyWeighted = (
	flows: ReadonlyArray<Flow>,
	final: number
): Result.Result<number, ReturnUnreachable> => {
	const grown = (rate: number) =>
		Arr.reduce(
			flows,
			0,
			(sum, flow) => sum + flow.dollars * Math.exp((rate * flow.days) / YEAR_DAYS)
		)
	let low = -1
	let high = 1
	while (grown(low) >= final) {
		if (grown(2 * low) === grown(low)) {
			return Result.fail(ReturnUnreachable.make({ final }))
		}
		low = 2 * low
	}
	while (grown(high) < final) {
		if (grown(2 * high) === grown(high)) {
			return Result.fail(ReturnUnreachable.make({ final }))
		}
		high = 2 * high
	}
	let rate = (low + high) / 2
	while (rate !== low && rate !== high) {
		if (grown(rate) < final) {
			low = rate
		} else {
			high = rate
		}
		rate = (low + high) / 2
	}
	return Result.succeed(rate)
}

/** Each day's deposit in dollars, as the returns weigh it. */
const flowsOf = (history: History, marks: ReadonlyArray<Mark>): ReadonlyArray<number> =>
	Arr.map(marks, (mark) =>
		BigDecimal.toNumberUnsafe(depositDollars(history.account, mark.session.deposit))
	)

/** Each day's time-weighted log return of the account, net of that day's deposit; zero on the first day. */
const logReturns = (history: History, marks: ReadonlyArray<Mark>): ReadonlyArray<number> =>
	Arr.map(Arr.zip(marks, flowsOf(history, marks)), ([mark, flow], index) =>
		Option.match(Arr.get(marks, index - 1), {
			onNone: () => 0,
			onSome: (before) =>
				Math.log1p(
					(BigDecimal.toNumberUnsafe(mark.value) - flow) / BigDecimal.toNumberUnsafe(before.value) -
						1
				)
		})
	)

/**
 * The rule index's daily return: yesterday's members at yesterday's cap weights, each name's close-to-close return
 * with today's dividend, names without a price either day left out.
 */
const ruleReturns = (marks: ReadonlyArray<Mark>): ReadonlyArray<number> =>
	Arr.map(marks, (mark, index) =>
		Option.match(Arr.get(marks, index - 1), {
			onNone: () => 0,
			onSome: (before) => {
				const yesterday = before.session.price
				const today = mark.session.price
				const caps = Arr.getSomes(
					Arr.map(before.members, (issuer) =>
						Option.flatMap(Option.fromUndefinedOr(yesterday.quotes.get(issuer)), (quote) =>
							Option.map(quote.cap, (cap) => [issuer, cap] as const)
						)
					)
				)
				const total = Arr.reduce(caps, 0, (sum, [, cap]) => sum + cap)
				return Arr.reduce(caps, 0, (sum, [issuer, cap]: readonly [Issuer, number]) =>
					Option.match(
						Option.all([
							Option.fromUndefinedOr(yesterday.quotes.get(issuer)),
							Option.fromUndefinedOr(today.quotes.get(issuer))
						]),
						{
							onNone: () => sum,
							onSome: ([was, is]) => {
								const paid = Option.match(Option.fromUndefinedOr(today.dividends.get(issuer)), {
									onNone: () => 0,
									onSome: BigDecimal.toNumberUnsafe
								})
								return (
									sum +
									(cap / total) *
										((BigDecimal.toNumberUnsafe(is.close) + paid) /
											BigDecimal.toNumberUnsafe(was.close) -
											1)
								)
							}
						}
					)
				)
			}
		})
	)

const standardDeviation = (values: ReadonlyArray<number>): number => {
	const mean = Arr.reduce(values, 0, (sum, value) => sum + value) / values.length
	return Math.sqrt(
		Arr.reduce(values, 0, (sum, value) => sum + (value - mean) ** 2) / (values.length - 1)
	)
}

/**
 * The day a year before `day`: the same month and date of the year before, or February 28 for February 29. A year back
 * is 366 days when a February 29 falls in it, which `day` less 365 then shows by landing a day past that date.
 */
export const yearBefore = (day: Day): Day => {
	const back = addDays(day, -365)
	const was = civilOf(back)
	const is = civilOf(day)
	return was.month === is.month && was.date === is.date ? back : addDays(day, -366)
}

/** The §11 rates of a replayed run. */
export const ratesOf = Effect.fn("rdx25.backtest.rates")(function* (history: History, run: Run) {
	const lastMark = Arr.lastNonEmpty(run.marks)
	const end = lastMark.session.price.day
	const value = lastMark.value
	const side = run.book.side
	const afterTaxLiquidation = BigDecimal.subtract(
		BigDecimal.sum(value, side),
		run.liquidation.sellAll
	)
	const holdForever = BigDecimal.subtract(BigDecimal.sum(value, side), run.liquidation.holdForever)
	const returns = logReturns(history, run.marks)
	const rule = ruleReturns(run.marks)
	const gaps = Arr.drop(
		Arr.zipWith(returns, rule, (own, index) => Math.expm1(own) - index),
		1
	)
	const yearAgo = yearBefore(end)
	const trailingYear = Option.map(
		Arr.findLastIndex(run.marks, (mark) => mark.session.price.day <= yearAgo),
		(from) => Arr.reduce(Arr.drop(returns, from + 1), 0, (sum, logReturn) => sum + logReturn)
	)
	let cumulative = 0
	let peak = 0
	let drawdown = 0
	for (const logReturn of returns) {
		cumulative += logReturn
		peak = Math.max(peak, cumulative)
		drawdown = Math.min(drawdown, cumulative - peak)
	}
	const flows = Arr.filter(
		Arr.zipWith(run.marks, flowsOf(history, run.marks), (mark, dollars): Flow => ({
			days: end - mark.session.price.day,
			dollars
		})),
		(flow) => flow.dollars > 0
	)
	const pre = yield* Effect.fromResult(moneyWeighted(flows, BigDecimal.toNumberUnsafe(value)))
	const hold = yield* Effect.fromResult(
		moneyWeighted(flows, BigDecimal.toNumberUnsafe(holdForever))
	)
	const rates: Rates = {
		irrPre: pre,
		irrAfterLiquidation: yield* Effect.fromResult(
			moneyWeighted(flows, BigDecimal.toNumberUnsafe(afterTaxLiquidation))
		),
		irrHold: hold,
		taxEffect: hold - pre,
		trackingError: standardDeviation(gaps) * Math.sqrt(TRADING_DAYS),
		trailingYear,
		maxDrawdown: drawdown,
		harvested: run.book.harvested,
		washed: run.book.washed,
		orders: run.fills.length,
		value,
		afterTaxLiquidation,
		holdForever,
		side
	}
	return rates
})
