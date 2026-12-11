import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
/**
 * The lot fold (tax.ts), every amount exact: a loss carried in is a loss of its character in the year; a year's net
 * capital loss offsets at most $3,000 of ordinary income and carries the rest by the worksheet's characters; a lot's
 * gain is priced at the law's own rate where the year stands, or at what the carry it uses is worth; a purchase within 30 days of a loss sale takes the loss into its cost, held or sold since; a sale
 * relieves exactly the lots it names and conserves every dollar; a split scales shares down to the millionth and keeps
 * the cost; and a statement's wash lands whole on the shares held, or is a defect.
 * Oracles: IRS §1091 and schedule D as §6 states them, and the broker's millionth.
 */
import { Array as Arr, BigDecimal, Effect, Option } from "effect"
import { type Book, type LedgerEvent, lotOfPurchase, NONE, type Relief, ZERO } from "#model.ts"
import {
	applyEvent,
	buy,
	type Direction,
	fold,
	type Open,
	openLots,
	sellLots,
	taxPrices,
	yearTax
} from "#tax.ts"
import {
	boughtLot,
	byCharacter,
	exact,
	FUNDED,
	heldCost,
	ISSUER,
	later,
	millionths,
	namedSaleGen,
	pricedGen,
	settledOf,
	sharesByLot,
	START,
	soldReplacementGen,
	splitGen,
	statementGen,
	washedPart,
	washGen,
	yearGen
} from "#test/core.fixtures.ts"
import { DECISION, LAW } from "#test/scenarios.fixtures.ts"

export const lossCarriesByCharacter = property.explore(yearGen, {
	needs: {},
	situations: [
		"a net gain",
		"a net loss within the offset",
		"a net loss of both characters",
		"a net loss of one character"
	],
	check: (_resources, c) => (year) =>
		Effect.sync(() => {
			const short = BigDecimal.subtract(year.realized.short, year.carried.short)
			const long = BigDecimal.subtract(year.realized.long, year.carried.long)
			const net = BigDecimal.sum(short, long)
			const settled = yearTax(LAW, year)
			if (!BigDecimal.isNegative(net)) {
				c.note("a net gain")
				assert.deepEqual(
					byCharacter(settled.carried),
					byCharacter(NONE),
					"a net gain carries nothing out"
				)
				return
			}
			const loss = BigDecimal.negate(net)
			const offset = BigDecimal.min(loss, LAW.lossOffset)
			const rest = BigDecimal.subtract(loss, offset)
			if (BigDecimal.isZero(rest)) {
				c.note("a net loss within the offset")
			}
			const bothLost = BigDecimal.isNegative(short) && BigDecimal.isNegative(long)
			c.note(bothLost ? "a net loss of both characters" : "a net loss of one character")
			const shortCarry = bothLost
				? BigDecimal.max(ZERO, short.pipe(BigDecimal.negate, BigDecimal.subtract(offset)))
				: BigDecimal.isNegative(short)
					? rest
					: ZERO
			assert.deepEqual(
				settledOf(settled),
				{
					tax: offset.pipe(BigDecimal.multiply(LAW.ordinary), BigDecimal.negate, exact),
					carried: byCharacter({ short: shortCarry, long: BigDecimal.subtract(rest, shortCarry) })
				},
				"a net loss refunds the ordinary rate on at most the offset, the short-term loss takes the offset first, and the rest carries out by character"
			)
		}),
	oracle: {
		kind: "specification",
		name: "schedule D and its Capital Loss Carryover Worksheet: $3,000 of net loss offsets ordinary income, short-term first, and the rest carries out by character"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original:
				"\tconst offset = net.pipe(BigDecimal.negate, positive, BigDecimal.min(law.lossOffset))",
			replacement: "\tconst offset = net.pipe(BigDecimal.negate, positive)",
			why: "The whole net loss offsets ordinary income: the refund is too large and nothing carries out."
		},
		{
			file: "packages/core/src/tax.ts",
			original:
				"\t\t\t\tBigDecimal.subtract(offset.pipe(BigDecimal.subtract(shortLoss), positive)),",
			replacement: "\t\t\t\tBigDecimal.subtract(offset),",
			why: "The offset is taken from the long-term loss too when the short-term loss already absorbed it, so a dollar of loss is lost from the carry."
		}
	]
})

export const carriedLossIsTheYears = property.explore(yearGen, {
	needs: {},
	situations: ["a loss carried in of both characters", "a loss carried in of one character"],
	check: (_resources, c) => (year) =>
		Effect.sync(() => {
			c.note(
				BigDecimal.isPositive(year.carried.short) && BigDecimal.isPositive(year.carried.long)
					? "a loss carried in of both characters"
					: "a loss carried in of one character"
			)
			assert.deepEqual(
				settledOf(yearTax(LAW, year)),
				settledOf(
					yearTax(LAW, {
						realized: {
							short: BigDecimal.subtract(year.realized.short, year.carried.short),
							long: BigDecimal.subtract(year.realized.long, year.carried.long)
						},
						dividends: year.dividends,
						carried: NONE
					})
				),
				"a loss carried in is taxed exactly as the same loss of its character realized this year"
			)
		}),
	oracle: {
		kind: "specification",
		name: "schedule D lines 6 and 14: a carryover is a loss of its character in the new year"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\tconst short = BigDecimal.subtract(year.realized.short, year.carried.short)",
			replacement: "\tconst short = BigDecimal.subtract(year.realized.short, year.carried.long)",
			why: "A long-term carry offsets short-term gains, so the year's short-term gains pay the long-term rate."
		}
	]
})

export const priceIsTheLawsRate = property.explore(pricedGen, {
	needs: {},
	situations: [
		"a gain of each character",
		"a long-term lot at the bracket's top",
		"a year deep in carried loss"
	],
	check:
		(_resources, c) =>
		({ deep, year, account, character, gain }) =>
			Effect.sync(() => {
				const direction: Direction = BigDecimal.isNegative(gain) ? "loss" : "gain"
				const price = taxPrices(LAW, DECISION, year, account)[character][direction]
				const number = BigDecimal.toNumberUnsafe
				if (deep) {
					c.note("a year deep in carried loss")
					const carried = BigDecimal.sumAll([
						year.realized.short,
						year.realized.long,
						BigDecimal.negate(year.carried.long)
					]).pipe(BigDecimal.negate, BigDecimal.subtract(LAW.lossOffset))
					const years =
						number(carried) / (DECISION.gainFlow * number(account) + number(LAW.lossOffset))
					const worth =
						LAW.longTermLow.pipe(BigDecimal.sum(LAW.niit), number) *
						Math.exp(-DECISION.carryDiscount * years)
					assert.deepEqual(
						price,
						worth - DECISION.basisValue,
						"deep past the offset, a dollar of gain or loss moves only the carry, priced at what a carried dollar is worth"
					)
					return
				}
				c.note("a gain of each character")
				const room = BigDecimal.subtract(LAW.longTermTop, LAW.ordinaryTaxable)
				const atTop = BigDecimal.equals(year.realized.long, room)
				if (atTop && character === "long") {
					c.note("a long-term lot at the bracket's top")
				}
				const above = BigDecimal.isNegative(gain)
					? BigDecimal.isGreaterThan(year.realized.long, room)
					: BigDecimal.isGreaterThanOrEqualTo(year.realized.long, room)
				const rate =
					character === "short" ? LAW.ordinary : above ? LAW.longTermHigh : LAW.longTermLow
				assert.deepEqual(
					price,
					rate.pipe(BigDecimal.sum(LAW.niit), number) - DECISION.basisValue,
					"with gains of both characters, a lot's dollar is taxed at its character's rate, read in the direction its sale moves the year"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§4.2: a lot's price is the year's marginal tax of its character, or the carry's worth, less the basis it moves"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\tloss: BigDecimal.make(-1n, DOLLAR_SCALE)",
			replacement: "\tloss: BigDecimal.make(1n, DOLLAR_SCALE)",
			why: "A loss is priced at the rate a gain would pay, so a long-term loss at the bracket's top is credited at 20% it never offsets."
		},
		{
			file: "packages/core/src/tax.ts",
			original:
				"\t\t\tcarryWorth * carriedOut(moved).pipe(BigDecimal.subtract(carriedOut(settled)), perDollar) -",
			replacement:
				"\t\t\tcarryWorth * carriedOut(settled).pipe(BigDecimal.subtract(carriedOut(moved)), perDollar) -",
			why: "Using up a carried loss is counted as a gain of carry, so a year deep in carry sells its winners for a credit."
		},
		{
			file: "packages/core/src/tax.ts",
			original: "\t\tMath.exp(-decision.carryDiscount * years)",
			replacement: "\t\tMath.exp(decision.carryDiscount * years)",
			why: "A carry that waits longer is worth more, not less, and a deep carry prices every gain past its rate."
		}
	]
})

export const washMovesLossIntoCost = property.explore(washGen, {
	needs: {},
	situations: ["every sold share replaced", "some sold shares replaced"],
	check:
		(_resources, c) =>
		({ shares, basis, price, gap, bought, repurchase }) =>
			Effect.sync(() => {
				const cost = BigDecimal.multiply(shares, basis)
				const held = buy(FUNDED, LAW, boughtLot({ shares, cost }, 0))
				const saleDay = later(START, 60)
				const proceeds = BigDecimal.multiply(shares, price)
				const sold = sellLots(held, LAW, {
					kind: "sold",
					day: saleDay,
					issuer: ISSUER,
					lots: [{ lot: lotOfPurchase(0), shares }],
					proceeds
				}).book
				const day = later(saleDay, gap)
				const replacement = BigDecimal.multiply(bought, repurchase)
				const after = buy(sold, LAW, {
					kind: "bought",
					day,
					issuer: ISSUER,
					lot: lotOfPurchase(1),
					shares: bought,
					cost: replacement,
					acquired: day
				})
				const replaced = BigDecimal.min(shares, bought)
				c.note(
					BigDecimal.equals(replaced, shares)
						? "every sold share replaced"
						: "some sold shares replaced"
				)
				const loss = BigDecimal.subtract(cost, proceeds)
				const washed = washedPart(loss, replaced, shares)
				assert.deepEqual(
					{
						washed: exact(after.washed),
						costs: Arr.map(openLots(after, ISSUER), (open) => exact(open.holding.cost)),
						shortTerm: exact(after.year.realized.short)
					},
					{
						washed: exact(washed),
						costs: [replacement.pipe(BigDecimal.sum(washed), exact)],
						shortTerm: loss.pipe(BigDecimal.subtract(washed), BigDecimal.negate, exact)
					},
					"the loss on every replaced share is washed into the replacement's cost, and only the rest stays realized"
				)
			}),
	oracle: {
		kind: "specification",
		name: "IRS §1091: the disallowed loss is added to the replacement's cost basis"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\t\t\tcost: BigDecimal.sum(purchase.cost, disallowed),",
			replacement: "\t\t\tcost: purchase.cost,",
			why: "The disallowed loss vanishes instead of moving into the replacement lot."
		}
	]
})

export const soldReplacementStillWashes = property.explore(soldReplacementGen, {
	needs: {},
	situations: [
		"the replacement kept",
		"the replacement sold in part",
		"the replacement sold whole"
	],
	check:
		(_resources, c) =>
		({ shares, basis, price, bought, repurchase, tenths, gain, held, after }) =>
			Effect.sync(() => {
				const cost = BigDecimal.multiply(shares, basis)
				const old = buy(FUNDED, LAW, boughtLot({ shares, cost }, 0))
				const day = later(START, 60)
				const replacement = BigDecimal.multiply(bought, repurchase)
				const replaced = buy(old, LAW, {
					kind: "bought",
					day,
					issuer: ISSUER,
					lot: lotOfPurchase(1),
					shares: bought,
					cost: replacement,
					acquired: day
				})
				const trim = BigDecimal.floor(
					bought.pipe(
						BigDecimal.multiply(BigDecimal.fromBigInt(BigInt(tenths))),
						BigDecimal.divideUnsafe(BigDecimal.fromBigInt(10n))
					),
					6
				)
				const trimProceeds = BigDecimal.multiply(trim, BigDecimal.sum(repurchase, gain))
				c.note(
					BigDecimal.isZero(trim)
						? "the replacement kept"
						: BigDecimal.equals(trim, bought)
							? "the replacement sold whole"
							: "the replacement sold in part"
				)
				const trimmed = BigDecimal.isZero(trim)
					? replaced
					: sellLots(replaced, LAW, {
							kind: "sold",
							day: later(day, held),
							issuer: ISSUER,
							lots: [{ lot: lotOfPurchase(1), shares: trim }],
							proceeds: trimProceeds
						}).book
				const settled = sellLots(trimmed, LAW, {
					kind: "sold",
					day: later(day, held + after),
					issuer: ISSUER,
					lots: [{ lot: lotOfPurchase(0), shares }],
					proceeds: BigDecimal.multiply(shares, price)
				}).book
				const loss = BigDecimal.multiply(shares, BigDecimal.subtract(basis, price))
				assert.deepEqual(
					exact(settled.washed),
					exact(washedPart(loss, BigDecimal.min(shares, bought), shares)),
					"the loss on every share the purchase bought is washed, held or sold since"
				)
				assert.deepEqual(
					exact(
						BigDecimal.sumAll([
							settled.year.realized.short,
							settled.year.realized.long,
							BigDecimal.negate(heldCost(settled)),
							replacement
						])
					),
					trimProceeds.pipe(BigDecimal.subtract(loss), exact),
					"every dollar of the loss is realized or carried in the held shares' cost, none lost or counted twice"
				)
			}),
	oracle: {
		kind: "specification",
		name: "IRS §1091: a purchase within 30 days before a loss sale replaces it whether or not its shares are still held"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\t\t\tother.id === sold.id ||",
			replacement: "\t\t\tother.id === sold.id || Option.isNone(other.holding) ||",
			why: "A purchase sold since no longer replaces the loss sale, so the ledger misses a wash the broker reports."
		},
		{
			file: "packages/core/src/tax.ts",
			original:
				"\t\t(booked, wash) => realize(booked, law, wash.held, BigDecimal.negate(wash.onSold))",
			replacement: "\t\t(booked) => booked",
			why: "The loss washed onto shares sold since vanishes instead of landing on their sale."
		}
	]
})

export const saleRelievesNamedLots = property.explore(namedSaleGen, {
	needs: {},
	situations: ["one lot named", "several lots named", "a lot sold whole", "a loss"],
	check:
		(_resources, c) =>
		({ lots, named, proceeds }) =>
			Effect.sync(() => {
				const book = Arr.reduce(lots, FUNDED, (held, lot, count) =>
					buy(held, LAW, boughtLot(lot, count))
				)
				const reliefs = Arr.map(named, ([at, permille]): Relief => {
					const lot = Arr.getUnsafe(lots, at)
					return {
						lot: lotOfPurchase(at),
						shares: BigDecimal.max(
							millionths(1),
							BigDecimal.floor(
								lot.shares.pipe(
									BigDecimal.multiply(BigDecimal.fromBigInt(BigInt(permille))),
									BigDecimal.divideUnsafe(BigDecimal.fromBigInt(1000n))
								),
								6
							)
						)
					}
				})
				c.note(reliefs.length === 1 ? "one lot named" : "several lots named")
				const sold = sellLots(book, LAW, {
					kind: "sold",
					day: later(START, 100),
					issuer: ISSUER,
					lots: reliefs,
					proceeds
				})
				if (BigDecimal.isNegative(sold.realized)) {
					c.note("a loss")
				}
				const names = Arr.map(lots, (_, count) => lotOfPurchase(count))
				const expected = Arr.map(lots, (lot, count) => {
					const left = BigDecimal.subtract(
						lot.shares,
						Option.match(
							Arr.findFirst(reliefs, (relief) => relief.lot === lotOfPurchase(count)),
							{ onNone: () => ZERO, onSome: (relief) => relief.shares }
						)
					)
					if (BigDecimal.isZero(left)) {
						c.note("a lot sold whole")
					}
					return [
						lotOfPurchase(count),
						BigDecimal.isZero(left) ? Option.none() : left.pipe(exact, Option.some)
					]
				})
				assert.deepEqual(
					sharesByLot(sold.book, names),
					expected,
					"the sale relieves exactly the lots it names, each of the shares it names"
				)
				assert.deepEqual(
					[
						exact(sold.book.cash),
						sold.realized.pipe(
							BigDecimal.sum(BigDecimal.subtract(heldCost(book), heldCost(sold.book))),
							exact
						)
					],
					[book.cash.pipe(BigDecimal.sum(proceeds), exact), exact(proceeds)],
					"the proceeds reach cash whole, and every dollar of cost relieved is realized against them"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§5 and §6.1: a sale relieves the lots it names, as recorded, and no dollar is lost or counted twice"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\t\tArr.findFirst(lotsOf(book, issuer), (named) => named.id === relief.lot),",
			replacement:
				"\t\tArr.findFirst(lotsOf(book, issuer), (named) => Option.isSome(named.holding)),",
			why: "The fold re-guesses the lots a sale relieved instead of reading the lots it names."
		},
		{
			file: "packages/core/src/tax.ts",
			original: "\t\t\tBigDecimal.subtract(proceeds, kept),",
			replacement: "\t\t\tportion(sale.proceeds, relief.shares, sharesOf(sale)),",
			why: "Each lot's part of the proceeds is rounded on its own, so the parts miss the proceeds by a rounding."
		}
	]
})

export const splitKeepsCost = property.explore(splitGen, {
	needs: {},
	situations: ["a split", "a reverse split", "a lot left under a millionth"],
	check:
		(_resources, c) =>
		({ lots, issued, surrendered }) =>
			Effect.sync(() => {
				c.note(issued > surrendered ? "a split" : "a reverse split")
				const bought = fold(
					LAW,
					Arr.map(lots, (lot, count) => boughtLot(lot, count)),
					later(START, lots.length)
				)
				const event: LedgerEvent = {
					kind: "split",
					day: later(START, 10),
					issuer: ISSUER,
					issued,
					surrendered
				}
				const by = (count: number) => BigDecimal.fromBigInt(BigInt(count))
				const before = openLots(bought, ISSUER)
				if (
					Arr.some(before, (open) =>
						open.holding.shares.pipe(
							BigDecimal.multiply(by(issued)),
							BigDecimal.isLessThan(BigDecimal.multiply(millionths(1), by(surrendered)))
						)
					)
				) {
					c.note("a lot left under a millionth")
					assert.throws(
						() => applyEvent(bought, LAW, event),
						RangeError,
						"a split leaving a lot less than a millionth of a share is a defect"
					)
					return
				}
				const split = applyEvent(bought, LAW, event)
				assert.deepEqual(
					exact(heldCost(split)),
					exact(heldCost(bought)),
					"a split keeps the cost basis"
				)
				assert.deepEqual(
					Arr.flatMap(
						Arr.zip(before, openLots(split, ISSUER)),
						([was, is]: readonly [Open, Open]) => {
							const scaled = BigDecimal.multiply(was.holding.shares, by(issued))
							const floor = BigDecimal.multiply(is.holding.shares, by(surrendered))
							const ceiling = is.holding.shares.pipe(
								BigDecimal.sum(millionths(1)),
								BigDecimal.multiply(by(surrendered))
							)
							return BigDecimal.isLessThanOrEqualTo(floor, scaled) &&
								BigDecimal.isLessThan(scaled, ceiling)
								? []
								: [`${is.lot.id}: ${BigDecimal.format(is.holding.shares)}`]
						}
					),
					[],
					"each lot's shares are its shares times issued over surrendered, rounded down to the millionth"
				)
			}),
	oracle: {
		kind: "specification",
		name: "a split changes the share count, rounded down to the broker's millionth, never the cost basis"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\t\t\tBigDecimal.multiply(BigDecimal.fromBigInt(BigInt(issued))),",
			replacement:
				"\t\t\tBigDecimal.multiply(BigDecimal.round(BigDecimal.divideUnsafe(BigDecimal.fromBigInt(BigInt(issued)), BigDecimal.fromBigInt(BigInt(surrendered))), { scale: 9 })), BigDecimal.multiply(BigDecimal.fromBigInt(BigInt(surrendered))),",
			why: "The split's ratio is kept as a 9-place decimal, so a 1-for-3 turns 3 shares into 0.999999 and the lots never reconcile again."
		}
	]
})

export const statementWashLandsWhole = property.explore(statementGen, {
	needs: {},
	situations: ["a wash within the shares held", "a wash past the shares held", "a sold-out lot"],
	check:
		(_resources, c) =>
		({ lots, thousandths, disallowed }) =>
			Effect.sync(() => {
				const book = fold(
					LAW,
					[
						...Arr.map(lots, ([lot], count) => boughtLot(lot, count)),
						...Arr.flatMap(lots, ([lot, sold], count): ReadonlyArray<LedgerEvent> =>
							sold
								? [
										{
											kind: "sold",
											day: later(START, 10),
											issuer: ISSUER,
											lots: [{ lot: lotOfPurchase(count), shares: lot.shares }],
											proceeds: lot.cost
										}
									]
								: []
						)
					],
					later(START, 10)
				)
				if (Arr.some(lots, ([, sold]) => sold)) {
					c.note("a sold-out lot")
				}
				const held = BigDecimal.sumAll(
					Arr.map(openLots(book, ISSUER), (open) => open.holding.shares)
				)
				const shares = BigDecimal.max(
					millionths(1),
					BigDecimal.floor(
						held.pipe(
							BigDecimal.multiply(BigDecimal.fromBigInt(BigInt(thousandths))),
							BigDecimal.divideUnsafe(BigDecimal.fromBigInt(1000n))
						),
						6
					)
				)
				const event: LedgerEvent = {
					kind: "wash",
					day: later(START, 11),
					issuer: ISSUER,
					shares,
					disallowed
				}
				if (BigDecimal.isGreaterThan(shares, held)) {
					c.note("a wash past the shares held")
					assert.throws(
						() => applyEvent(book, LAW, event),
						RangeError,
						"a wash of more shares than are held is a broken record"
					)
					return
				}
				c.note("a wash within the shares held")
				const washed = applyEvent(book, LAW, event)
				const newestFirst = Arr.reverse(openLots(book, ISSUER))
				const untouched = Arr.flatMap(newestFirst, (open, at) =>
					BigDecimal.isGreaterThanOrEqualTo(
						BigDecimal.sumAll(Arr.map(Arr.take(newestFirst, at), (newer) => newer.holding.shares)),
						shares
					)
						? [open.lot.id]
						: []
				)
				const costs = (of: Book) =>
					Arr.flatMap(openLots(of, ISSUER), (open) =>
						Arr.contains(untouched, open.lot.id) ? [[open.lot.id, exact(open.holding.cost)]] : []
					)
				assert.deepEqual(
					{
						placed: heldCost(washed).pipe(BigDecimal.subtract(heldCost(book)), exact),
						realized: washed.year.realized.short.pipe(
							BigDecimal.subtract(book.year.realized.short),
							exact
						),
						older: costs(washed)
					},
					{ placed: exact(disallowed), realized: exact(disallowed), older: costs(book) },
					"the whole disallowed loss lands on the newest shares held and back in short-term gains, older lots untouched"
				)
			}),
	oracle: {
		kind: "specification",
		name: "IRS §1091: a disallowed loss moves whole into the replacement shares still held"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/tax.ts",
			original: "\tif (!BigDecimal.isZero(left)) {",
			replacement: "\tif (BigDecimal.isNegative(left)) {",
			why: "A statement's wash of more shares than are held drops the uncovered part silently instead of dying."
		},
		{
			file: "packages/core/src/tax.ts",
			original: "\t\t\t\t\tconst placed = BigDecimal.subtract(unplaced, kept)",
			replacement:
				"\t\t\t\t\tconst placed = portion(disallowed, BigDecimal.subtract(left, rest), shares)",
			why: "Each lot's part of the disallowed loss is rounded on its own, so the lots' costs miss the loss by a rounding."
		}
	]
})
