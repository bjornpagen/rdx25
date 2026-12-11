import { BigDecimal, Duration, Option, Schema } from "effect"

/**
 * An exact decimal as the numeric text Intl formats without passing through a double: BigDecimal's own text, which is
 * always numeric, read once into the type Intl's `format` takes.
 */
const numericOf = Schema.decodeUnknownOption(Schema.TemplateLiteral([Schema.Finite]))

const textOf = (amount: BigDecimal.BigDecimal) =>
	amount.pipe(BigDecimal.format, numericOf, Option.getOrThrow)

/**
 * Dollars to the cent, grouped by thousands, half away from zero, the sign shown as asked and decided on the amount as
 * written: `negative` writes `-$265.00` and never `-$0.00`; `exceptZero` writes `+$10.00`, `-$265.00` and `$0.00`.
 */
const currency = (signDisplay: NonNullable<Intl.NumberFormatOptions["signDisplay"]>) =>
	new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		signDisplay
	})

const lazy = <T>(make: () => T): (() => T) => {
	let cached: T | undefined
	return () => {
		cached ??= make()
		return cached
	}
}

/** Dollars to the cent: `$1,234.56`, `-$265.00`. */
const dollarsFormat = lazy(() => currency("negative"))

/** Dollars to the cent with an explicit sign: `+$10.00`, `-$265.00`, `$0.00`. */
const signedDollarsFormat = lazy(() => currency("exceptZero"))

/** A number to the decimals given, grouped by thousands, its sign shown as asked and decided on the number as written. */
const fixed = (
	decimals: number,
	signDisplay: NonNullable<Intl.NumberFormatOptions["signDisplay"]>
) =>
	new Intl.NumberFormat("en-US", {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals,
		signDisplay
	})

/** A share of the account to a tenth of a point: `14.1%`. */
const percentFormat = lazy(
	() =>
		new Intl.NumberFormat("en-US", {
			style: "percent",
			minimumFractionDigits: 1,
			maximumFractionDigits: 1,
			signDisplay: "negative"
		})
)

/** Shares as the broker and the ledger count them, every digit the ledger keeps: `12.345678`. */
const sharesFormat = lazy(
	() => new Intl.NumberFormat("en-US", { maximumFractionDigits: 9, signDisplay: "negative" })
)

/** A number as near as a double reads it, for an estimate shown whole: `0.999999999`. */
const estimateFormat = lazy(
	() =>
		new Intl.NumberFormat("en-US", {
			maximumFractionDigits: 12,
			signDisplay: "negative"
		})
)

const pointsFormat = lazy(() => fixed(1, "exceptZero"))

const logReturnFormat = lazy(() => fixed(3, "exceptZero"))

const bpsFormat = lazy(() => fixed(1, "negative"))

const wholeFormat = lazy(() => fixed(0, "negative"))

/** Dollars, `-$` before a negative amount. */
export const dollars = (amount: BigDecimal.BigDecimal): string =>
	dollarsFormat().format(textOf(amount))

/** Dollars with an explicit sign, for a gain or loss: `+$10.00`, `-$265.00`, `$0.00` for less than half a cent. */
export const signedDollars = (amount: BigDecimal.BigDecimal): string =>
	signedDollarsFormat().format(textOf(amount))

/** Shares, exactly. */
export const shares = (count: BigDecimal.BigDecimal): string => sharesFormat().format(textOf(count))

/** A weight, a rate or a limit as a percentage. */
export const percent = (share: number): string => percentFormat().format(share)

/** An exact share, the safe harbor's among them, as a percentage: `110.0%`. */
export const exactPercent = (share: BigDecimal.BigDecimal): string =>
	percentFormat().format(textOf(share))

/** A gap between two weights in percentage points, signed: `+1.3`, `-4.1`, `0.0`. */
export const points = (gap: number): string => pointsFormat().format(gap * 100)

/** A log return, signed, to three decimals: `+0.046`, `0.000`. */
export const logReturn = (value: number): string => logReturnFormat().format(value)

/** Slippage in log basis points, positive a cost: `4.2 bp`. */
export const bps = (value: number): string => `${bpsFormat().format(value)} bp`

/** An estimate as a double holds it: `0.999999999`. */
export const estimate = (value: number): string => estimateFormat().format(value)

/** A duration in whole seconds: `75 s`. */
export const seconds = (span: Duration.Duration): string =>
	`${wholeFormat().format(Duration.toSeconds(span))} s`

/** A count of something, singular or plural: `1 order`, `3 orders`. */
export const counted = (count: number, one: string, many: string): string =>
	`${wholeFormat().format(count)} ${count === 1 ? one : many}`
