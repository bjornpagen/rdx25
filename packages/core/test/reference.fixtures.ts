import { type Gen, int, oneOf } from "@bjornpagen/testing/gen"
import { Array as Arr, BigDecimal, Number as Num, Option, Order } from "effect"
import { decide, purchasable } from "#decide.ts"
import { LOTS_PER_SALE, MINIMUM_ORDER } from "#execution.ts"
import {
	type Buy,
	type Issuer,
	type LotId,
	lotOfPurchase,
	type Orders,
	type Relief,
	type Sell,
	ZERO
} from "#model.ts"
import { characterOf, taxPrices } from "#tax.ts"
import {
	bookOf,
	DECISION,
	LAW,
	marketOf,
	type Scenario,
	scenarioGen,
	soldUnseen,
	TODAY
} from "#test/scenarios.fixtures.ts"

/** A lot as §4.1 and §4.4 read it: its issuer and the issuer's place in the problem, its name, shares, value, gain and lock. */
type Placed = Readonly<{
	issuer: Issuer
	k: number
	name: LotId
	shares: BigDecimal.BigDecimal
	value: BigDecimal.BigDecimal
	gain: BigDecimal.BigDecimal
	perDollar: number
	lock: string
}>

/** What §4.4 makes of a decision's answers: its orders, the reason each lot is locked, and how many solves it took. */
type Referenced = Readonly<{
	orders: Orders
	locked: ReadonlyArray<string>
	solves: number
}>

/** A millionth: the solver's noise as a share of the account, and as a lot's sold fraction. */
const MILLIONTH = BigDecimal.make(1n, 6)

/**
 * §4.1's locks and §4.4's post-processing written from the spec, apart from decide.ts, every amount exact: the problem's
 * issuers are the members in the market's order, then any other holding; each holding's lots in the order drawn; a lot is locked by the IPO lock, by a purchase of its issuer in the last 30 days here or in
 * another account of the login, or by a gain 335 to 365 days old, in that precedence; a purchase is forbidden in a
 * blackout, which bounds the problem and not the orders. Each answer's purchases, shares of the account, are clipped at
 * zero and its fractions to [0, 1], each read as the decimal its double is. The side lock (§4.4.1): an issuer both
 * bought and sold, each above a millionth of the account, compares the net purchase (`bought − sold`) against `sold`,
 * keeping the larger side by locking its lots or forbidding its purchase, and the problem is solved again under the new
 * locks, whose answer is read. Then each holding's sold dollars,
 * when above a millionth of the account, go to its open lots cheapest tax per dollar first (the year's price times the
 * lot's gain over its value), whole while they last and the last in part, rounded half-even to the millionth, and every
 * open losing lot whole once any losing lot is sold (§4.4.2–3); the sale, its part-sold lot first, keeps its parts of
 * LOTS_PER_SALE lots up to the first under the broker's $1 minimum; each purchase is its share of the account rounded
 * down to the cent, dropped under the minimum (§4.4.4).
 */
export const referenceOrders = (
	scenario: Scenario,
	answers: ReadonlyArray<ReadonlyArray<number>>
): Referenced => {
	const members = Arr.filter(scenario.issuers, (_, at) =>
		Option.isSome(Arr.getUnsafe(scenario.caps, at))
	)
	const holders = Arr.filter(scenario.issuers, (_, at) =>
		Arr.some(scenario.lots, (lot) => lot.at === at)
	)
	const issuers = Arr.dedupe([...members, ...holders])
	const placeOf = (issuer: Issuer) =>
		Option.getOrThrow(Arr.findFirstIndex(scenario.issuers, (candidate) => candidate === issuer))
	const priceOf = (issuer: Issuer) => Arr.getUnsafe(scenario.prices, placeOf(issuer))
	const account = BigDecimal.sumAll([
		scenario.cash,
		...Arr.map(scenario.lots, (lot) =>
			BigDecimal.multiply(lot.shares, Arr.getUnsafe(scenario.prices, lot.at))
		)
	])
	if (!BigDecimal.isPositive(account)) {
		return { orders: { sells: [], buys: [] }, locked: [], solves: 0 }
	}
	const prices = taxPrices(LAW, DECISION, scenario.year, account)
	const shareOfAccount = (dollars: BigDecimal.BigDecimal) =>
		dollars.pipe(BigDecimal.divideUnsafe(account), BigDecimal.toNumberUnsafe)
	const lots: ReadonlyArray<Placed> = Arr.flatMap(issuers, (issuer, k) => {
		const at = placeOf(issuer)
		const price = priceOf(issuer)
		const drawn = Arr.flatMap(scenario.lots, (lot, place) =>
			lot.at === at ? [{ ...lot, name: lotOfPurchase(place) }] : []
		)
		const washes =
			Arr.some(drawn, (lot) => lot.age <= 30) ||
			Option.exists(Arr.getUnsafe(scenario.unseen, at), (ago) => ago <= 30)
		return Arr.map(drawn, (lot): Placed => {
			const value = BigDecimal.multiply(lot.shares, price)
			const gain = BigDecimal.subtract(value, BigDecimal.multiply(lot.shares, lot.basis))
			return {
				issuer,
				k,
				name: lot.name,
				shares: lot.shares,
				value,
				gain,
				perDollar:
					(prices[characterOf(LAW, lot.age)][BigDecimal.isNegative(gain) ? "loss" : "gain"] *
						shareOfAccount(gain)) /
					shareOfAccount(value),
				lock: Arr.getUnsafe(scenario.flip, at)
					? "flip"
					: washes
						? "wash"
						: !BigDecimal.isNegative(gain) && lot.age >= 335 && lot.age <= 365
							? "cliff"
							: "open"
			}
		})
	})
	const n = issuers.length
	const read = (answer: ReadonlyArray<number>) => ({
		buys: Arr.map(Arr.take(answer, n), (share) => BigDecimal.fromNumberUnsafe(Math.max(share, 0))),
		sold: Arr.map(Arr.take(Arr.drop(answer, n), lots.length), (fraction) =>
			BigDecimal.fromNumberUnsafe(Num.clamp(fraction, { minimum: 0, maximum: 1 }))
		)
	})
	const empty: ReadonlyArray<number> = []
	const first = Arr.head(answers).pipe(
		Option.getOrElse(() => empty),
		read
	)
	const noise = BigDecimal.multiply(MILLIONTH, account)
	let lotLocks = Arr.map(lots, (lot) => lot.lock)
	const buyBlocked = Arr.map(issuers, (issuer) => {
		const at = placeOf(issuer)
		return Arr.getUnsafe(scenario.blackout, at) || soldUnseen(scenario, issuer)
	})
	let clash = false
	for (const [k, issuer] of issuers.entries()) {
		const held = Arr.filter(
			Arr.map(lots, (lot, j) => [lot, j] as const),
			([lot]) => lot.issuer === issuer
		)
		const sold = BigDecimal.sumAll(
			Arr.map(held, ([lot, j]) => BigDecimal.multiply(Arr.getUnsafe(first.sold, j), lot.value))
		)
		const bought = BigDecimal.multiply(Arr.getUnsafe(first.buys, k), account)
		if (
			held.length > 0 &&
			BigDecimal.isGreaterThan(sold, noise) &&
			BigDecimal.isGreaterThan(bought, noise)
		) {
			clash = true
			if (!bought.pipe(BigDecimal.subtract(sold), BigDecimal.isLessThan(sold))) {
				const relocked = new Set(Arr.map(held, ([, j]) => j))
				lotLocks = Arr.map(lotLocks, (lock, j) => (relocked.has(j) ? "side" : lock))
			} else {
				buyBlocked[k] = true
			}
		}
	}
	const solved = clash
		? Arr.get(answers, 1).pipe(
				Option.getOrElse(() => empty),
				read
			)
		: first
	const sells = Arr.flatMap(issuers, (issuer): ReadonlyArray<Sell> => {
		const held = Arr.filter(
			Arr.map(lots, (lot, j) => [lot, j] as const),
			([lot]) => lot.issuer === issuer
		)
		const open = Arr.sort(
			Arr.filter(held, ([, j]) => Arr.getUnsafe(lotLocks, j) === "open"),
			Order.mapInput(Order.Number, ([lot]: readonly [Placed, number]) => lot.perDollar)
		)
		const dollars = BigDecimal.sumAll(
			Arr.map(held, ([lot, j]) => BigDecimal.multiply(Arr.getUnsafe(solved.sold, j), lot.value))
		)
		if (!BigDecimal.isGreaterThan(dollars, noise)) {
			return []
		}
		let left = dollars
		const greedy = Arr.map(open, ([lot]) => {
			const taken = BigDecimal.isGreaterThanOrEqualTo(left, lot.value)
				? lot.shares
				: BigDecimal.round(
						left.pipe(BigDecimal.divideUnsafe(lot.value), BigDecimal.multiply(lot.shares)),
						{
							scale: 6,
							mode: "half-even"
						}
					)
			left = BigDecimal.max(ZERO, BigDecimal.subtract(left, lot.value))
			return [lot, taken] as const
		})
		const harvest = Arr.some(
			greedy,
			([lot, taken]) => BigDecimal.isNegative(lot.gain) && BigDecimal.isPositive(taken)
		)
		const named = Arr.filter(
			Arr.map(greedy, ([lot, taken]) =>
				harvest && BigDecimal.isNegative(lot.gain)
					? ([lot, lot.shares] as const)
					: ([lot, taken] as const)
			),
			([, taken]) => BigDecimal.isPositive(taken)
		)
		const partial = Arr.filter(named, ([lot, taken]) => !BigDecimal.equals(taken, lot.shares))
		const whole = Arr.filter(named, ([lot, taken]) => BigDecimal.equals(taken, lot.shares))
		const kept: Array<Relief> = []
		for (const part of Arr.chunksOf([...partial, ...whole], LOTS_PER_SALE)) {
			const worth = BigDecimal.multiply(
				BigDecimal.sumAll(Arr.map(part, ([, taken]) => taken)),
				priceOf(issuer)
			)
			if (BigDecimal.isLessThan(worth, MINIMUM_ORDER)) {
				break
			}
			for (const [lot, taken] of part) {
				kept.push({ lot: lot.name, shares: taken })
			}
		}
		return Arr.match(kept, {
			onEmpty: () => [],
			onNonEmpty: (sold) => [{ issuer, reason: harvest ? "harvest" : "trim", lots: sold }]
		})
	})
	const buys = Arr.flatMap(issuers, (issuer, k) => {
		if (Arr.getUnsafe(buyBlocked, k)) {
			return []
		}
		const dollars = BigDecimal.floor(BigDecimal.multiply(Arr.getUnsafe(solved.buys, k), account), 2)
		return BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ? [] : [{ issuer, dollars }]
	})
	return {
		orders: { sells, buys },
		locked: Arr.flatMap(lots, (lot, j) => {
			const lock = Arr.getUnsafe(lotLocks, j)
			return lock === "open" ? [] : [`${lot.name} ${lock}`]
		}),
		solves: clash ? 2 : 1
	}
}

/** What decide.ts makes of the same answers, in the reference's terms. */
export const decidedAnswered = (
	scenario: Scenario,
	answers: ReadonlyArray<ReadonlyArray<number>>
): Referenced => {
	let step = decide(DECISION, LAW, bookOf(scenario), marketOf(scenario))
	let solves = 0
	for (const answer of answers) {
		if (step.kind === "decided") {
			break
		}
		step = step.resume(answer)
		solves++
	}
	return step.kind === "decided"
		? {
				orders: step.orders,
				locked: Arr.map(step.locked, (lock) => `${lock.lot.id} ${lock.reason}`),
				solves
			}
		: { orders: { sells: [], buys: [] }, locked: [], solves }
}

/** Two outcomes' differences: orders by issuer and side, exactly, the locked lots as sets, and the solve count. */
export const referenceDifferences = (
	ours: Referenced,
	theirs: Referenced
): ReadonlyArray<string> => {
	const orderLines = (outcome: Referenced) =>
		Arr.sort(
			[
				...Arr.map(
					outcome.orders.sells,
					(sale) =>
						`${sale.issuer} ${sale.reason} ${Arr.join(
							Arr.map(sale.lots, (relief) => `${relief.lot}:${BigDecimal.format(relief.shares)}`),
							" "
						)}`
				),
				...Arr.map(
					outcome.orders.buys,
					(purchase) => `${purchase.issuer} buy ${BigDecimal.format(purchase.dollars)}`
				)
			],
			Order.String
		)
	const mine = [
		...orderLines(ours),
		...Arr.sort(ours.locked, Order.String),
		`${String(ours.solves)} solves`
	]
	const other = [
		...orderLines(theirs),
		...Arr.sort(theirs.locked, Order.String),
		`${String(theirs.solves)} solves`
	]
	return [
		...Arr.map(Arr.difference(mine, other), (line) => `decide: ${line}`),
		...Arr.map(Arr.difference(other, mine), (line) => `spec: ${line}`)
	]
}

/**
 * A day's wanted purchases in cents, one per issuer of a scenario (some under the broker's minimum, some of none), and
 * the settled cash in cents.
 */
export const purchasesGen: Gen<
	Readonly<{ scenario: Scenario; buys: ReadonlyArray<Buy>; settled: BigDecimal.BigDecimal }>
> = (source) => {
	const scenario = source.draw(scenarioGen)
	return {
		scenario,
		buys: Arr.map(scenario.issuers, (issuer) => ({
			issuer,
			dollars: BigDecimal.make(BigInt(source.draw(oneOf([int(0, 99), int(100, 600_000)]))), 2)
		})),
		settled: BigDecimal.make(BigInt(source.draw(oneOf([int(0, 500), int(0, 3_000_000)]))), 2)
	}
}

/**
 * The purchases placed, from §5: when they want more than the buying power, every wanted purchase scaled by the buying
 * power over what they want together, each rounded down to the cent; then any under the broker's $1 minimum, in a
 * blackout, or sold recently in another taxable account dropped.
 */
export const referencePlaced = (
	scenario: Scenario,
	buys: ReadonlyArray<Buy>,
	buyingPower: BigDecimal.BigDecimal
): ReadonlyArray<string> => {
	const wanted = Arr.reduce(buys, ZERO, (sum, purchase) => BigDecimal.sum(sum, purchase.dollars))
	return Arr.flatMap(buys, (purchase) => {
		const dollars = BigDecimal.isGreaterThan(wanted, buyingPower)
			? BigDecimal.floor(
					purchase.dollars.pipe(BigDecimal.multiply(buyingPower), BigDecimal.divideUnsafe(wanted)),
					2
				)
			: purchase.dollars
		const at = Option.getOrThrow(
			Arr.findFirstIndex(scenario.issuers, (issuer) => issuer === purchase.issuer)
		)
		return !BigDecimal.isLessThan(dollars, MINIMUM_ORDER) &&
			!Arr.getUnsafe(scenario.blackout, at) &&
			!soldUnseen(scenario, purchase.issuer)
			? [`${purchase.issuer} ${BigDecimal.format(dollars)}`]
			: []
	})
}

/** The purchases decide.ts's purchasable places, in the reference's terms. */
export const placed = (
	scenario: Scenario,
	buys: ReadonlyArray<Buy>,
	buyingPower: BigDecimal.BigDecimal
): ReadonlyArray<string> =>
	Arr.map(
		purchasable(buys, buyingPower, bookOf(scenario), TODAY, marketOf(scenario).sales),
		(purchase) => `${purchase.issuer} ${BigDecimal.format(purchase.dollars)}`
	)
