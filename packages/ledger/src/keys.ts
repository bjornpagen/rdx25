import * as gRuntime from "@bjornpagen/grizzle/runtime"

/**
 * Runtime-only domain capability keys and their mints (`gRuntime.mintOf`).
 *
 * Kept separate from `#domains.ts`, `#config.ts`, `#desk.ts`, and `#sec.ts` so runtime Workers and services can mint
 * domain-marked values through `@bjornpagen/grizzle/runtime` without importing or evaluating any schema module,
 * authoring DSL builder, or text-language automaton at startup.
 */

export const cikKey = Symbol("Cik")

/** The ledger's CIK of core's. */
export const cikOf = gRuntime.mintOf(cikKey)

export const tickerKey = Symbol("Ticker")

/** The ledger's ticker of core's. */
export const tickerOf = gRuntime.mintOf(tickerKey)

export const sharesKey = Symbol("Shares")

/** The ledger's shares of an exact decimal the broker stated. */
export const sharesOf = gRuntime.mintOf(sharesKey)

export const priceKey = Symbol("Price")

/** The ledger's price of an exact decimal the broker stated. */
export const priceOf = gRuntime.mintOf(priceKey)

export const dollarsKey = Symbol("Dollars")

/** The ledger's dollars of an exact decimal. */
export const dollarsOf = gRuntime.mintOf(dollarsKey)

export const balanceKey = Symbol("Balance")

/** The ledger's balance of an exact decimal. */
export const balanceOf = gRuntime.mintOf(balanceKey)

export const holdingKey = Symbol("Holding")

/** The ledger's holding of an exact decimal. */
export const holdingOf = gRuntime.mintOf(holdingKey)

export const feesKey = Symbol("Fees")

/** The ledger's fees of an exact decimal the broker stated. */
export const feesOf = gRuntime.mintOf(feesKey)

export const fractionKey = Symbol("Fraction")

/**
 * The places a fraction keeps.
 *
 * @formatConstant a fraction's numeric scale: ten places, a weight of a $10M account to its millionth of a dollar
 */
export const FRACTION_SCALE = 10

/** The ledger's fraction of an exact decimal. */
export const fractionOf = gRuntime.mintOf(fractionKey)

export const secIntensityKey = Symbol("SecIntensity")

/** The ledger's observed SEC R&D intensity of an exact decimal. */
export const secIntensityOf = gRuntime.mintOf(secIntensityKey)

export const factorKey = Symbol("Factor")

/**
 * The places a factor keeps.
 *
 * @formatConstant a factor's numeric scale: six places, the broker's millionth
 */
export const FACTOR_SCALE = 6

/** The ledger's factor of an exact decimal. */
export const factorOf = gRuntime.mintOf(factorKey)

export const countKey = Symbol("Count")

/** The ledger's count of a whole number. */
export const countOf = gRuntime.mintOf(countKey)

export const streakKey = Symbol("Streak")

/** The ledger's streak of a count of decided days. */
export const streakOf = gRuntime.mintOf(streakKey)

export const instantKey = Symbol("Instant")

/** The ledger's instant of a count of microseconds since the epoch. */
export const instantOf = gRuntime.mintOf(instantKey)

export const yearKey = Symbol("TaxYear")

/** The ledger's tax year of a calendar year. */
export const taxYearOf = gRuntime.mintOf(yearKey)

export const editionKey = Symbol("EditionNo")

/** The ledger's edition number of a whole number. */
export const editionOf = gRuntime.mintOf(editionKey)

export const tradingDayKey = Symbol("TradingDay")

/** The ledger's trading day of a calendar day. */
export const tradingDayOf = gRuntime.mintOf(tradingDayKey)

export const refreshKey = Symbol("RefreshDay")

/** The ledger's refresh day of a calendar day. */
export const refreshDayOf = gRuntime.mintOf(refreshKey)

export const valueKey = Symbol("SecValue")

/** The ledger's SEC value of an exact decimal SEC reported. */
export const secValueOf = gRuntime.mintOf(valueKey)
