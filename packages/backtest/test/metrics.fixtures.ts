import { array, element, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, civilOf, type Day, dayOf } from "@rdx25/core/model"
import { Array as Arr, Option, String as Str } from "effect"
import type { Flow } from "#metrics.ts"

const BASE: Day = Option.getOrThrow(dayOf("2019-01-01"))

const padded = (value: number, width: number) => Str.padStart(width, "0")(String(value))

/** The day `offset` days from 2019-01-01, and the day of the same month and date a year earlier, none for February 29. */
export const sameDateOf = (offset: number) => {
	const day = addDays(BASE, offset)
	const { year, month, date } = civilOf(day)
	return {
		day,
		civil: { year, month, date },
		back: dayOf(`${padded(year - 1, 4)}-${padded(month, 2)}-${padded(date, 2)}`)
	}
}

/** How a run's final value relates to its deposits: grown at a drawn rate, or below what its last day deposited. */
const FINALS = ["grown at a rate", "below the last day's deposit"] as const

type Final = (typeof FINALS)[number]

/** Deposits grown at `rate` a year, compounded continuously, to the run's end. */
export const grownBy = (flows: ReadonlyArray<Flow>, rate: number) =>
	Arr.reduce(flows, 0, (sum, flow) => sum + flow.dollars * Math.exp((rate * flow.days) / 365.25))

const flowGen =
	(days: Gen<number>): Gen<Flow> =>
	(source) => ({ days: source.draw(days), dollars: source.draw(int(1, 10_000)) })

/**
 * Deposits over up to ten years, one at least a day before the run's end and one on its last day, and a final value:
 * the deposits grown at a rate from −150% to +500% a year, or a share of the last day's deposit, which no rate reaches.
 */
export const returnGen: Gen<
	Readonly<{ final: Final; rate: number; flows: ReadonlyArray<Flow>; value: number }>
> = (source) => {
	const final = source.draw(element(FINALS))
	const flows = [
		source.draw(flowGen(int(1, 3650))),
		source.draw(flowGen(int(0, 0))),
		...source.draw(array(flowGen(int(0, 3650)), { min: 0, max: 20 }))
	]
	const rate = source.draw(int(-150, 500)) / 100
	const lastDay = Arr.reduce(flows, 0, (sum, flow) => (flow.days === 0 ? sum + flow.dollars : sum))
	return {
		final,
		rate,
		flows,
		value:
			final === "grown at a rate"
				? grownBy(flows, rate)
				: (lastDay * source.draw(int(1, 100))) / 100
	}
}
