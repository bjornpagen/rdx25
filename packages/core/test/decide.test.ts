/**
 * The decision's post-processing (decide.ts, §4.4) holds whatever primal vector the solver answers, noise included:
 * no order is under the broker's minimum, and no sale names a lot §4.1 locks. The problem the solver sees is the same
 * whatever the currency unit, so an account of any size is solved to the same relative accuracy. Oracles: the broker's
 * $1 minimum, the §4.1 locks, and §4.3's objective as a share of the account.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, BigDecimal, Effect } from "effect"
import { decide } from "#decide.ts"
import { LOTS_PER_SALE, MINIMUM_ORDER } from "#execution.ts"
import { sharesOf } from "#model.ts"
import {
	answeredGen,
	DECISION,
	ordersAnswered,
	boughtLately,
	LAW,
	priceIn,
	marketOf,
	bookOf,
	lockedLots,
	numbersOf,
	scaled,
	unitGen
} from "#test/scenarios.fixtures.ts"

export const noOrderUnderMinimum = property.explore(answeredGen, {
	needs: {},
	situations: ["a sale", "a purchase", "no order"],
	check:
		(_resources, c) =>
		({ scenario, primals }) =>
			Effect.sync(() => {
				const orders = ordersAnswered(scenario, primals)
				if (orders.sells.length > 0) {
					c.note("a sale")
				}
				if (orders.buys.length > 0) {
					c.note("a purchase")
				}
				if (orders.sells.length + orders.buys.length === 0) {
					c.note("no order")
				}
				assert.deepEqual(
					[
						...Arr.flatMap(orders.sells, (sale) =>
							Arr.filter(Arr.chunksOf(sale.lots, LOTS_PER_SALE), (part) =>
								BigDecimal.isLessThan(
									BigDecimal.multiply(
										sharesOf({ ...sale, lots: part }),
										priceIn(scenario, sale.issuer)
									),
									MINIMUM_ORDER
								)
							)
						),
						...Arr.filter(orders.buys, (purchase) =>
							BigDecimal.isLessThan(purchase.dollars, MINIMUM_ORDER)
						)
					],
					[],
					"every order, each part of a sale, is at least the broker's minimum"
				)
			}),
	oracle: { kind: "specification", name: "§4.4.4: drop any order the broker refuses as under $1" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\treturn BigDecimal.isGreaterThanOrEqualTo(dollars, MINIMUM_ORDER) ? [{ issuer, dollars }] : []",
			replacement: "\t\treturn BigDecimal.isPositive(dollars) ? [{ issuer, dollars }] : []",
			why: "A purchase of a few cents goes out, and the broker refuses it."
		}
	]
})

export const saleNamesNoLockedLot = property.explore(answeredGen, {
	needs: {},
	situations: ["a sale", "a locked lot"],
	check:
		(_resources, c) =>
		({ scenario, primals }) =>
			Effect.sync(() => {
				const orders = ordersAnswered(scenario, primals)
				const locked = Arr.flatMap(scenario.issuers, (issuer) => lockedLots(scenario, issuer))
				if (locked.length > 0) {
					c.note("a locked lot")
				}
				if (orders.sells.length > 0) {
					c.note("a sale")
				}
				assert.deepEqual(
					Arr.flatMap(orders.sells, (sale) =>
						Arr.filter(sale.lots, (relief) => Arr.contains(locked, relief.lot))
					),
					[],
					"a sale names only lots no lock holds"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§4.1: a locked lot is never sold, whatever the solver answers"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				'\t\t\tArr.filter(group.lots, (j) => Arr.getUnsafe(locks.lots, j).kind === "open"),',
			replacement: "\t\t\tgroup.lots,",
			why: "A lot the solver's noise touches is sold through its lock, and a cliff winner turns short-term gain or a recent purchase washes."
		}
	]
})

export const recentPurchaseLocksSales = property.explore(answeredGen, {
	needs: {},
	situations: ["a holding bought in the last 30 days", "a sale"],
	check:
		(_resources, c) =>
		({ scenario, primals }) =>
			Effect.sync(() => {
				const orders = ordersAnswered(scenario, primals)
				const exposed = Arr.filter(scenario.issuers, (issuer) => boughtLately(scenario, issuer))
				if (exposed.length > 0) {
					c.note("a holding bought in the last 30 days")
				}
				if (orders.sells.length > 0) {
					c.note("a sale")
				}
				assert.deepEqual(
					Arr.filter(orders.sells, (sale) => Arr.contains(exposed, sale.issuer)),
					[],
					"no issuer is sold within 30 days of a purchase of it in any account, so no sale can wash"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§4.1 and §6.3: the wash sell side spans every lot and every purchase, held or not, in every account of the login"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\t\tconst washes = boughtLately(issuer)",
			replacement: "\t\tconst washes = false",
			why: "A purchase in the IRA, or here and sold again, no longer locks the lots, and the harvest washes the loss."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\t\t\t\t\t: washes",
			replacement: "\t\t\t\t\t: BigDecimal.isNegative(gain) && washes",
			why: "A lot at a gain at the quote is sold beside a recent purchase, fills under its cost, and washes."
		}
	]
})

export const problemIsUnitFree = property.explore(unitGen, {
	needs: {},
	situations: ["a problem", "a larger unit", "a smaller unit"],
	check:
		(_resources, c) =>
		({ scenario, factor }) =>
			Effect.sync(() => {
				const before = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
				const after = decide(
					DECISION,
					LAW,
					bookOf(scaled(scenario, factor)),
					marketOf(scaled(scenario, factor))
				)
				c.note(
					BigDecimal.isGreaterThan(factor, BigDecimal.fromBigInt(1n))
						? "a larger unit"
						: "a smaller unit"
				)
				const numbers = (step: typeof before): ReadonlyArray<number> =>
					step.kind === "solve" ? numbersOf(step.problem) : []
				if (before.kind === "solve") {
					c.note("a problem")
				}
				assert.deepEqual(
					numbers(after),
					numbers(before),
					"the solver sees the same problem, to the last bit, in any unit"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§4.3's objective is a share of the account, free of its unit"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original: "\t\t...Array.from({ length: n }, () => decision.kappa),",
			replacement:
				"\t\t...Array.from({ length: n }, () => decision.kappa / BigDecimal.toNumberUnsafe(frame.account)),",
			why: "A purchase's trading cost is counted per dollar of a share of the account, so a large account buys as if trading were free and a small one never buys."
		}
	]
})
