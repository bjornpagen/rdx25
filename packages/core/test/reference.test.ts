/**
 * The decision's locks and post-processing (decide.ts, §4.1 and §4.4) are the spec's for whatever the solver answers,
 * noise included: the same orders to the millionth of a share and the cent, exactly, the same lots locked for the same reasons, and
 * a second solve exactly when the side lock relocks. Oracle: §4.1's locks and §4.4's steps written from the spec in
 * reference.fixtures.ts, apart from decide.ts; and the purchases placed after the sales are §5's: scaled into the
 * settled cash, with dust and blackouts dropped.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, BigDecimal, Effect } from "effect"
import {
	decidedAnswered,
	placed,
	purchasesGen,
	referenceDifferences,
	referenceOrders,
	referencePlaced
} from "#test/reference.fixtures.ts"
import { answeredGen } from "#test/scenarios.fixtures.ts"

export const postProcessingIsTheSpec = property.explore(answeredGen, {
	needs: {},
	situations: ["a side lock", "a harvest", "a locked lot", "a purchase", "a sale"],
	check:
		(_resources, c) =>
		({ scenario, primals }) =>
			Effect.sync(() => {
				const ours = decidedAnswered(scenario, primals)
				const theirs = referenceOrders(scenario, primals)
				if (theirs.solves === 2) {
					c.note("a side lock")
				}
				if (Arr.some(theirs.orders.sells, (sale) => sale.reason === "harvest")) {
					c.note("a harvest")
				}
				if (theirs.locked.length > 0) {
					c.note("a locked lot")
				}
				if (theirs.orders.buys.length > 0) {
					c.note("a purchase")
				}
				if (theirs.orders.sells.length > 0) {
					c.note("a sale")
				}
				assert.deepEqual(
					referenceDifferences(ours, theirs),
					[],
					"decide.ts does what §4.1 and §4.4 say"
				)
			}),
	oracle: { kind: "specification", name: "§4.1's locks and §4.4's steps, written from the spec" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\t\tif (bought.pipe(BigDecimal.subtract(sold), BigDecimal.isGreaterThanOrEqualTo(sold))) {",
			replacement:
				"\t\t\tif (bought.pipe(BigDecimal.subtract(sold), BigDecimal.isLessThan(sold))) {",
			why: "The side lock keeps the smaller side of a clash."
		},
		{
			file: "packages/core/src/decide.ts",
			original: '\t\t\t\t{ scale: SHARE_SCALE, mode: "half-even" }',
			replacement: '\t\t\t\t{ scale: SHARE_SCALE, mode: "ceil" }',
			why: "A lot's part of a sale is rounded up past the dollars the solver sold."
		},
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\t\tOrder.mapInput(Order.Number, (j: number) => seen(j).tax / seen(j).valueShare)",
			replacement:
				"\t\t\tOrder.mapInput(Order.reverse(Order.Number), (j: number) => seen(j).tax / seen(j).valueShare)",
			why: "The lots that cost the most tax per dollar are sold first, and a trim pays tax a cheaper lot would have spared."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\t\twhole: Arr.filter(ranked, (j) => losing(j) || Arr.contains(fill.whole, j)),",
			replacement: "\t\twhole: Arr.filter(ranked, (j) => Arr.contains(fill.whole, j)),",
			why: "A harvest sells only the losing lots the solver's dollars reached, and the rest sit out the timeout unharvested."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\tconst part = Option.filter(fill.part, ([j]) => !losing(j))",
			replacement: "\tconst part = fill.part",
			why: "A harvest names a part-sold losing lot twice, whole and in part, and sells more of it than it holds."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\t\tconst dollars = BigDecimal.floor(",
			replacement: "\t\tconst dollars = BigDecimal.ceil(",
			why: "A purchase is rounded up past its share of the account."
		},
		{
			file: "packages/core/src/decide.ts",
			original: "\t\t\t\t\tBigDecimal.isGreaterThanOrEqualTo(MINIMUM_ORDER)",
			replacement: "\t\t\t\t\tBigDecimal.isGreaterThanOrEqualTo(BigDecimal.fromBigInt(0n))",
			why: "A sale of a few cents goes out, and the broker refuses it."
		}
	]
})

export const placedPurchasesAreTheSpec = property.explore(purchasesGen, {
	needs: {},
	situations: ["purchases scaled down", "a purchase dropped", "a purchase placed"],
	check:
		(_resources, c) =>
		({ scenario, buys, settled }) =>
			Effect.sync(() => {
				const theirs = referencePlaced(scenario, buys, settled)
				if (
					BigDecimal.isGreaterThan(
						BigDecimal.sumAll(Arr.map(buys, (purchase) => purchase.dollars)),
						settled
					)
				) {
					c.note("purchases scaled down")
				}
				if (theirs.length < buys.length) {
					c.note("a purchase dropped")
				}
				if (theirs.length > 0) {
					c.note("a purchase placed")
				}
				assert.deepEqual(placed(scenario, buys, settled), theirs, "the purchases placed are §5's")
			}),
	oracle: {
		kind: "specification",
		name: "§5 and §6.3: purchases scaled into buying power, those under the broker's minimum, in blackouts, or sold recently in another taxable account dropped"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||\n\t\t\tblocked(book, purchase.issuer, today) ||\n\t\t\tsoldLately(sales, purchase.issuer, today)",
			replacement:
				"\t\treturn blocked(book, purchase.issuer, today) ||\n\t\t\tsoldLately(sales, purchase.issuer, today)",
			why: "A purchase scaled under the broker's $1 minimum goes out, and the broker refuses it."
		},
		{
			file: "packages/core/src/decide.ts",
			original:
				"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||\n\t\t\tblocked(book, purchase.issuer, today) ||\n\t\t\tsoldLately(sales, purchase.issuer, today)",
			replacement:
				"\t\treturn BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||\n\t\t\tblocked(book, purchase.issuer, today)",
			why: "A purchase goes out within 30 days of a sale in another taxable account and washes a loss there."
		}
	]
})
