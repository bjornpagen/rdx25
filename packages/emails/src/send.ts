import { addDays, CENT_SCALE, type Day, firstOfYear, yearOf } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Option } from "effect"
import type { TaxLine, Tick } from "#payloads.ts"

/** Whether the rolling slippage is high enough to alert (§8.2): above the ceiling, and not at it. */
export const slippageHigh = (weighted: number, ceiling: number): boolean => weighted > ceiling

/** Whether a tick is loud by what it came to: an order filled, a gate failed, or a dry run decided orders. */
const loud = (tick: Tick): boolean => {
	switch (tick.verdict.kind) {
		case "closed":
			return false
		case "held":
			return true
		case "dry-run":
			return tick.verdict.orders.length > 0
		case "traded":
			return Arr.some(tick.verdict.orders, (order) => order.outcome.kind === "filled")
	}
}

/**
 * The tick email to send (§8.1): one on a day with a fill, a failed gate, a dry run's decided orders or an alert, and
 * none on a quiet day, whatever the tick decided.
 */
export const tickToSend = (tick: Tick): Option.Option<Tick> =>
	loud(tick) || tick.alerts.length > 0 ? Option.some(tick) : Option.none()

/**
 * Where tax withholding stands against the safe harbor (§8.2): the safe harbor's share of last year's tax is required
 * for the year, and the withholding entered so far is taken as paid evenly through it, so by `day` the share of the
 * year gone is due, rounded up to the cent.
 */
export type SafeHarbor = Readonly<{
	required: BigDecimal.BigDecimal
	due: BigDecimal.BigDecimal
	withheld: BigDecimal.BigDecimal
	onPace: boolean
}>

/** The safe-harbor check of a tax line as of a day, exactly. */
export const safeHarbor = (tax: TaxLine, day: Day): SafeHarbor => {
	const start = firstOfYear(yearOf(day))
	const next = firstOfYear(yearOf(day) + 1)
	const gone = BigDecimal.fromBigInt(BigInt(addDays(day, 1) - start))
	const year = BigDecimal.fromBigInt(BigInt(next - start))
	const required = BigDecimal.multiply(tax.safeHarbor, tax.lastYearTax)
	const due = BigDecimal.round(
		required.pipe(BigDecimal.multiply(gone), BigDecimal.divideUnsafe(year)),
		{
			scale: CENT_SCALE,
			mode: "ceil"
		}
	)
	return {
		required,
		due,
		withheld: tax.withheld,
		onPace: BigDecimal.isGreaterThanOrEqualTo(tax.withheld, due)
	}
}
