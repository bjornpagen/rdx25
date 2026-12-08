import { BigDecimal, Schema } from "effect"
import { ZERO } from "#model.ts"

const Rate = Schema.Finite.check(Schema.isBetween({ minimum: 0, maximum: 1 }))

/** A rate of the tax law, exact as the law writes it, so a tax on exact dollars is exact. */
const LawRate = Schema.BigDecimalFromString.check(
	Schema.isBetweenBigDecimal({ minimum: ZERO, maximum: BigDecimal.fromBigInt(1n) })
)

/** Dollars the tax law names, exact. */
const LawDollars = Schema.BigDecimalFromString.check(Schema.isGreaterThanOrEqualToBigDecimal(ZERO))

const Count = Schema.Int.check(Schema.isGreaterThan(0))

/** The index rule's numbers (§3): the member count, the r&d entry and stay bars, the buffer, the persistence, the ranking window. */
export const IndexRule = Schema.Struct({
	size: Count,
	enter: Rate,
	stay: Rate,
	buffer: Count,
	persist: Count,
	rankWindow: Count
})

export type IndexRule = typeof IndexRule.Type

/**
 * The decision's numbers (§4.3): the tracking weight γ, the trading cost κ per dollar and side, the covariance window in
 * trading days, and what prices a lot's tax (§4.2) besides the year's own law. `cliffFrom` is the age from which a
 * winning short-term lot waits for the long-term line. `basisValue` is what a dollar of basis is worth today: the tax a
 * sale realizes now moves the replacement's basis by as much, and that much tax comes back, or is saved, when the
 * replacement is sold. `carryDiscount` is the yearly rate a capital loss carried forward is discounted at while it
 * waits to be used, and `gainFlow` the gains a year realizes as a share of the account, which with the law's yearly
 * loss offset sets how long it waits.
 */
export const Decision = Schema.Struct({
	gamma: Schema.Finite.check(Schema.isGreaterThan(0)),
	kappa: Rate,
	covarianceWindow: Count,
	cliffFrom: Count,
	basisValue: Rate,
	carryDiscount: Rate,
	gainFlow: Rate
})

export type Decision = typeof Decision.Type

/**
 * The year's tax law (§6.2), every dollar and rate exact: the days after which a lot is long-term, ordinary taxable
 * income beside the account, the top of the 15% long-term bracket, the ordinary rate, the net investment income tax,
 * the long-term rates below and above that top, and the capital loss that offsets ordinary income each year.
 */
export const TaxLaw = Schema.Struct({
	longTermAfter: Count,
	ordinaryTaxable: LawDollars,
	longTermTop: LawDollars,
	ordinary: LawRate,
	niit: LawRate,
	longTermLow: LawRate,
	longTermHigh: LawRate,
	lossOffset: LawDollars
})

export type TaxLaw = typeof TaxLaw.Type

/** Every number of the strategy, read once from the configuration edition in force and parsed here. */
export const Policy = Schema.Struct({ index: IndexRule, decision: Decision, tax: TaxLaw })

export type Policy = typeof Policy.Type
