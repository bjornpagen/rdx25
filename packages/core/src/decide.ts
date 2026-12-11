import { Array as Arr, BigDecimal, Number as Num, Option, Order } from "effect"
import { LOTS_PER_SALE, MINIMUM_ORDER } from "#execution.ts"
import { at, cholesky, type Matrix } from "#linear.ts"
import {
	type Buy,
	type Book,
	CENT_SCALE,
	type Day,
	type Holding,
	type Issuer,
	type Lot,
	type Orders,
	SHARE_SCALE,
	type Sell,
	type TaxYear
} from "#model.ts"
import type { Decision, TaxLaw } from "#policy.ts"
import {
	blocked,
	characterOf,
	directionOf,
	holdings,
	openLots,
	quantity,
	taxPrices,
	WASH_WINDOW
} from "#tax.ts"

/**
 * A sparse matrix in compressed sparse column form, as Clarabel reads it: for each column, the start of its entries in
 * `rows` and `values`, and one past the last column's end.
 */
export type Csc = Readonly<{
	rows: number
	columns: number
	starts: ReadonlyArray<number>
	indices: ReadonlyArray<number>
	values: ReadonlyArray<number>
}>

/** A block of constraint rows and the cone their slacks lie in: equalities, or inequalities `A z ≤ b`. */
export type Cone = Readonly<{ kind: "zero" | "nonnegative"; dimension: number }>

/**
 * A convex QP in Clarabel's standard form: minimize ½ zᵀPz + qᵀz subject to Az + s = b, s in the cones, block by
 * block in order. P holds its upper triangle.
 */
export type Problem = Readonly<{
	p: Csc
	q: ReadonlyArray<number>
	a: Csc
	b: ReadonlyArray<number>
	cones: ReadonlyArray<Cone>
}>

/**
 * Where the decision is: it needs a problem solved and resumes from the solver's primal vector, or it has decided. A
 * solver status other than solved or almost solved is the caller's to halt on; the decision never sees it.
 */
export type Step =
	| Readonly<{ kind: "solve"; problem: Problem; resume: (primal: ReadonlyArray<number>) => Step }>
	| Readonly<{ kind: "decided"; orders: Orders; locked: ReadonlyArray<Locked> }>

/**
 * Why a lot may not be sold today (§4.1, §4.4.1): the issuer was bought in the last 30 days in an account of the login,
 * so a sale that fills at a loss would wash, whatever the lot's gain at the quote; a winning lot is in the 30 days before
 * it turns long-term; the issuer is under the IPO flipping lock; or the same-day side lock kept the issuer's purchase.
 * A lot's gain at the quote is never what its sale realizes (the fill moves against it, the broker takes its fees), so
 * the wash lock reads the purchases, never the gain: a self-inflicted wash cannot be decided.
 */
export const LOCK_REASONS = ["wash", "cliff", "flip", "side"] as const

export type LockReason = (typeof LOCK_REASONS)[number]

/** Why an issuer may not be bought today: a loss sale in the last 31 days (§4.1), or the side lock kept its sale. */
export const BLOCK_REASONS = ["blackout", "side"] as const

export type BlockReason = (typeof BLOCK_REASONS)[number]

/** A lot the day's decision could not sell, and why: what the tick reports beside its orders. */
export type Locked = Readonly<{ issuer: Issuer; lot: Lot; reason: LockReason }>

/**
 * What the decision reads of the day besides the book: the day, each issuer's exact price at the tick, the target
 * weights, the annualized covariance of any list of issuers, the buying power a purchase may spend before today's sales
 * (the account's unleveraged buying power less any open IPO reserve), the issuers under the IPO flipping lock, every
 * purchase or option acquisition of an issuer in every account of the login, this one included, by day (§6.3: a loss
 * sale washes against any of them in the 30 days before it, whether or not its shares are still held), every equity
 * sale in another taxable account of the login by day (§6.3: a purchase within 30 days after it may wash a loss there),
 * and the tax year of the whole return before today's sales (§4.2), every account's gains and the loss carried in,
 * which prices each lot's gain.
 */
export type Market = Readonly<{
	today: Day
	price: (issuer: Issuer) => BigDecimal.BigDecimal
	targets: ReadonlyArray<readonly [Issuer, number]>
	covariance: (issuers: ReadonlyArray<Issuer>) => Matrix
	spendable: BigDecimal.BigDecimal
	flipLocked: ReadonlyArray<Issuer>
	purchases: ReadonlyArray<readonly [Issuer, Day]>
	sales: ReadonlyArray<readonly [Issuer, Day]>
	year: TaxYear
}>

/**
 * A lot as the decision sees it: its issuer and the issuer's place among the decision's issuers, its lot and what it
 * holds, its value and unrealized gain at today's price, exact, and as shares of the account for the solver, and the
 * tax its whole sale realizes at the day's price for its character and direction (§4.2), as a share of the account.
 */
type Seen = Readonly<{
	issuer: Issuer
	k: number
	lot: Lot
	holding: Holding
	value: BigDecimal.BigDecimal
	gain: BigDecimal.BigDecimal
	valueShare: number
	gainShare: number
	tax: number
}>

/** Whether a lot may be sold today, and when not, why. */
type LotLock = Readonly<{ kind: "open" }> | Readonly<{ kind: "locked"; reason: LockReason }>

/** Whether an issuer may be bought today, and when not, why. */
type BuyLock = Readonly<{ kind: "open" }> | Readonly<{ kind: "blocked"; reason: BlockReason }>

const OPEN = { kind: "open" } as const

/** One held issuer: its place among the issuers and its lots' places. */
type Group = Readonly<{ issuer: Issuer; k: number; lots: ReadonlyArray<number> }>

/** The diagonal added to Σ before its factor is taken, so a numerically semidefinite Σ still factors. */
const JITTER = 1e-10

/** A decision variable below this share of the account is the solver's noise, not a trade (§4.4 side lock). */
const NOISE_SHARE = BigDecimal.make(1n, 6)

const cscOf = (
	rows: number,
	columns: number,
	triplets: ReadonlyArray<readonly [number, number, number]>
): Csc => {
	const sorted = Arr.sort(
		triplets,
		Order.combine(
			Order.mapInput(Order.Number, (triplet: readonly [number, number, number]) => triplet[1]),
			Order.mapInput(Order.Number, (triplet: readonly [number, number, number]) => triplet[0])
		)
	)
	const starts = Array.from({ length: columns + 1 }, () => 0)
	for (const [, column] of sorted) {
		starts[column + 1] = Arr.getUnsafe(starts, column + 1) + 1
	}
	for (let column = 0; column < columns; column++) {
		starts[column + 1] = Arr.getUnsafe(starts, column + 1) + Arr.getUnsafe(starts, column)
	}
	return {
		rows,
		columns,
		starts,
		indices: Arr.map(sorted, ([row]) => row),
		values: Arr.map(sorted, ([, , value]) => value)
	}
}

/** The frame of one day's problem: what both solves share, and the locks the side lock may tighten. */
type Frame = Readonly<{
	issuers: ReadonlyArray<Issuer>
	lots: ReadonlyArray<Seen>
	groups: ReadonlyArray<Group>
	held: ReadonlyArray<number>
	targets: ReadonlyArray<number>
	factor: Matrix
	account: BigDecimal.BigDecimal
	spendable: number
}>

/** The locks a solve runs under: each lot's, by its place, and each issuer's purchase, by its place. */
type Locks = Readonly<{ lots: ReadonlyArray<LotLock>; buys: ReadonlyArray<BuyLock> }>

/** A lot's largest sellable fraction under its lock: all of it, or none. */
const sellableShare = (lock: LotLock): number => (lock.kind === "open" ? 1 : 0)

/** An issuer's largest purchase under its lock, as a share of the account: all of it, or none. */
const buyableShare = (lock: BuyLock): number => (lock.kind === "open" ? 1 : 0)

/**
 * The day's QP (§4.3) in Clarabel's standard form over z = [u, x, t]: purchases u per issuer as shares of the account
 * (b = uV dollars), the sold fraction x of each lot, and t = Lᵀd, the tracking gap through Σ's Cholesky factor, so
 * γ‖t‖² is γ dᵀΣd. The tax and trading-cost terms are linear in u and x. Constraints: t = Lᵀd; u ≥ 0; u ≤ 1 for buyable
 * issuers and 0 otherwise; Σu − e⁻ᵏ Σ vⱼ xⱼ ≤ spendable buying power over V (limited margin: today's expected sale
 * proceeds are immediately spendable without borrowing); 0 ≤ x ≤ its lock. Which lots a sale takes is the solver's own
 * choice, each lot at its own price, since every sale names its lots (§5). Purchases are shares of V, not dollars, so
 * every coefficient is of order one whatever the account's size: in dollars the trading cost's κ/V falls below the
 * solver's tolerances on an account of a few hundred thousand dollars, and the solver stops seeing it.
 */
const problemOf = (decision: Decision, frame: Frame, locks: Locks): Problem => {
	const n = frame.issuers.length
	const m = frame.lots.length
	const bAt = (k: number) => k
	const xAt = (j: number) => n + j
	const tAt = (i: number) => n + m + i
	const columns = 2 * n + m
	const factor = (row: number, column: number) => at(frame.factor.values, row * n + column)
	const triplets: Array<readonly [number, number, number]> = []
	const b: Array<number> = []
	const cones: Array<Cone> = []
	for (let i = 0; i < n; i++) {
		triplets.push([i, tAt(i), 1])
		let rhs = 0
		for (let k = i; k < n; k++) {
			const weight = factor(k, i)
			triplets.push([i, bAt(k), -weight])
			rhs += weight * (Arr.getUnsafe(frame.held, k) - Arr.getUnsafe(frame.targets, k))
		}
		b.push(rhs)
	}
	for (const [j, seen] of frame.lots.entries()) {
		for (let i = 0; i <= seen.k; i++) {
			triplets.push([i, xAt(j), factor(seen.k, i) * seen.valueShare])
		}
	}
	cones.push({ kind: "zero", dimension: n })
	let row = n
	for (let k = 0; k < n; k++) {
		triplets.push([row, bAt(k), -1])
		b.push(0)
		row++
	}
	for (let k = 0; k < n; k++) {
		triplets.push([row, bAt(k), 1])
		b.push(buyableShare(Arr.getUnsafe(locks.buys, k)))
		row++
	}
	const proceedsFactor = Math.exp(-decision.kappa)
	for (let k = 0; k < n; k++) {
		triplets.push([row, bAt(k), 1])
	}
	for (const [j, seen] of frame.lots.entries()) {
		triplets.push([row, xAt(j), -proceedsFactor * seen.valueShare])
	}
	b.push(frame.spendable)
	row++
	for (let j = 0; j < m; j++) {
		triplets.push([row, xAt(j), -1])
		b.push(0)
		row++
	}
	for (let j = 0; j < m; j++) {
		triplets.push([row, xAt(j), 1])
		b.push(sellableShare(Arr.getUnsafe(locks.lots, j)))
		row++
	}
	cones.push({ kind: "nonnegative", dimension: row - n })
	const q = [
		...Array.from({ length: n }, () => decision.kappa),
		...Arr.map(frame.lots, (seen) => seen.tax + decision.kappa * seen.valueShare),
		...Array.from({ length: n }, () => 0)
	]
	const p = cscOf(
		columns,
		columns,
		Array.from({ length: n }, (_, i) => [tAt(i), tAt(i), 2 * decision.gamma] as const)
	)
	return { p, q, a: cscOf(row, columns, triplets), b, cones }
}

/**
 * A solution read back, as exact decimals of the solver's doubles: each issuer's purchase as a share of the account and
 * each lot's sold fraction, clipped to their bounds.
 */
type Solved = Readonly<{
	buys: ReadonlyArray<BigDecimal.BigDecimal>
	sold: ReadonlyArray<BigDecimal.BigDecimal>
}>

const solvedOf = (frame: Frame, primal: ReadonlyArray<number>): Solved => {
	const n = frame.issuers.length
	return {
		buys: Array.from({ length: n }, (_, k) =>
			BigDecimal.fromNumberUnsafe(Math.max(Arr.getUnsafe(primal, k), 0))
		),
		sold: Array.from({ length: frame.lots.length }, (_, j) =>
			BigDecimal.fromNumberUnsafe(
				Num.clamp(Arr.getUnsafe(primal, n + j), { minimum: 0, maximum: 1 })
			)
		)
	}
}

/** The dollars a solution sells of one issuer's lots: each lot's sold fraction of its value. */
const soldDollars = (frame: Frame, solved: Solved, lots: ReadonlyArray<number>) =>
	BigDecimal.sumAll(
		Arr.map(lots, (j) =>
			BigDecimal.multiply(Arr.getUnsafe(solved.sold, j), Arr.getUnsafe(frame.lots, j).value)
		)
	)

/**
 * The same-day side lock (§4.4.1): an issuer both bought and sold keeps whichever side is more dollars once the
 * wash-sale roundtrip is stripped out — comparing the net purchase (`bought − sold`) against `sold`, locking its lots
 * when the net purchase is at least as large as the sale and forbidding its purchase otherwise, since any sale may fill
 * at a loss once κ moves its price and a purchase beside it would wash that loss. None when no issuer clashes.
 */
const sideLocked = (frame: Frame, locks: Locks, solved: Solved): Option.Option<Locks> => {
	const lots = [...locks.lots]
	const buys = [...locks.buys]
	const noise = BigDecimal.multiply(NOISE_SHARE, frame.account)
	let clash = false
	for (const group of frame.groups) {
		const bought = BigDecimal.multiply(Arr.getUnsafe(solved.buys, group.k), frame.account)
		const sold = soldDollars(frame, solved, group.lots)
		if (BigDecimal.isGreaterThan(sold, noise) && BigDecimal.isGreaterThan(bought, noise)) {
			clash = true
			if (bought.pipe(BigDecimal.subtract(sold), BigDecimal.isGreaterThanOrEqualTo(sold))) {
				for (const j of group.lots) {
					lots[j] = { kind: "locked", reason: "side" }
				}
			} else {
				buys[group.k] = { kind: "blocked", reason: "side" }
			}
		}
	}
	return clash ? Option.some({ lots, buys }) : Option.none()
}

/**
 * A sale's lots as §4.4.2 fills it: the lots it takes whole, cheapest tax per dollar first, and at most one it takes
 * in part, the next, its shares rounded half-even to the broker's millionth. Each is a lot's place in the frame.
 */
type Fill = Readonly<{
	whole: ReadonlyArray<number>
	part: Option.Option<readonly [number, BigDecimal.BigDecimal]>
}>

/** The fill of `dollars` from `ranked`, cheapest first: each lot whole while the dollars last, then the rest in part. */
const fillOf = (
	frame: Frame,
	ranked: ReadonlyArray<number>,
	dollars: BigDecimal.BigDecimal
): Fill => {
	const whole: Array<number> = []
	let left = dollars
	for (const j of ranked) {
		const seen = Arr.getUnsafe(frame.lots, j)
		if (BigDecimal.isLessThan(left, seen.value)) {
			const shares = BigDecimal.round(
				left.pipe(BigDecimal.divideUnsafe(seen.value), BigDecimal.multiply(seen.holding.shares)),
				{ scale: SHARE_SCALE, mode: "half-even" }
			)
			return {
				whole,
				part: BigDecimal.isPositive(shares) ? Option.some([j, shares] as const) : Option.none()
			}
		}
		whole.push(j)
		left = BigDecimal.subtract(left, seen.value)
	}
	return { whole, part: Option.none() }
}

/**
 * The fill of a harvest (§4.4.3): once any losing lot is in it, every open losing lot is taken whole, so the issuer
 * takes one 31-day timeout; a part-sold losing lot is taken whole with them.
 */
const harvested = (frame: Frame, ranked: ReadonlyArray<number>, fill: Fill): Fill => {
	const losing = (j: number) => BigDecimal.isNegative(Arr.getUnsafe(frame.lots, j).gain)
	const part = Option.filter(fill.part, ([j]) => !losing(j))
	return {
		whole: Arr.filter(ranked, (j) => losing(j) || Arr.contains(fill.whole, j)),
		part
	}
}

/**
 * The orders a solution makes (§4.4.2–4). The solver decides how many dollars of each issuer to sell, none when no more
 * than its noise; which lots they come from is then exact, since each lot's tax is linear in its sold fraction: its
 * open lots cheapest tax per dollar first (in the order bought on a tie), each whole while the dollars last and the last
 * in part, and every open losing lot whole once any losing lot is in the fill. The sale names its part-sold lot first,
 * so every part the broker takes it in (LOTS_PER_SALE lots each) after the first is whole lots, and keeps its parts up
 * to the first under the broker's minimum. Each purchase is its share of the account, rounded down to the cent, and
 * dropped under the broker's minimum.
 */
const ordersOf = (market: Market, frame: Frame, locks: Locks, solved: Solved): Orders => {
	const noise = BigDecimal.multiply(NOISE_SHARE, frame.account)
	const sells = Arr.flatMap(frame.groups, (group): ReadonlyArray<Sell> => {
		const dollars = soldDollars(frame, solved, group.lots)
		if (!BigDecimal.isGreaterThan(dollars, noise)) {
			return []
		}
		const seen = (j: number) => Arr.getUnsafe(frame.lots, j)
		const ranked = Arr.sort(
			Arr.filter(group.lots, (j) => Arr.getUnsafe(locks.lots, j).kind === "open"),
			Order.mapInput(Order.Number, (j: number) => seen(j).tax / seen(j).valueShare)
		)
		const filled = fillOf(frame, ranked, dollars)
		const harvest = Arr.some(
			[
				...filled.whole,
				...filled.part.pipe(
					Option.map(([j]) => j),
					Option.toArray
				)
			],
			(j) => BigDecimal.isNegative(seen(j).gain)
		)
		const fill = harvest ? harvested(frame, ranked, filled) : filled
		const named = [
			...Option.toArray(fill.part),
			...Arr.map(fill.whole, (j) => [j, seen(j).holding.shares] as const)
		]
		const lots = Arr.flatten(
			Arr.takeWhile(Arr.chunksOf(named, LOTS_PER_SALE), (part) =>
				BigDecimal.sumAll(Arr.map(part, ([, shares]) => shares)).pipe(
					BigDecimal.multiply(market.price(group.issuer)),
					BigDecimal.isGreaterThanOrEqualTo(MINIMUM_ORDER)
				)
			)
		)
		return Arr.match(lots, {
			onEmpty: () => [],
			onNonEmpty: (sold) => [
				{
					issuer: group.issuer,
					reason: harvest ? "harvest" : "trim",
					lots: Arr.map(sold, ([j, shares]) => ({ lot: seen(j).lot.id, shares }))
				}
			]
		})
	})
	const buys: ReadonlyArray<Buy> = Arr.flatMap(frame.issuers, (issuer, k) => {
		if (Arr.getUnsafe(locks.buys, k).kind !== "open") {
			return []
		}
		const dollars = BigDecimal.floor(
			BigDecimal.multiply(Arr.getUnsafe(solved.buys, k), frame.account),
			CENT_SCALE
		)
		return BigDecimal.isGreaterThanOrEqualTo(dollars, MINIMUM_ORDER) ? [{ issuer, dollars }] : []
	})
	return { sells, buys }
}

/**
 * Dollars as a share of the account, the solver's unit: the exact quotient, rounded once to the nearest double. Every
 * number the solver sees is one of these, so an account in any currency unit is the same problem to the last bit.
 */
const shareOfAccount = (dollars: BigDecimal.BigDecimal, account: BigDecimal.BigDecimal): number =>
	dollars.pipe(BigDecimal.divideUnsafe(account), BigDecimal.toNumberUnsafe)

/** Whether an issuer was sold in another taxable account within the wash window: buying it now may wash a loss there. */
export const soldLately = (
	sales: ReadonlyArray<readonly [Issuer, Day]>,
	issuer: Issuer,
	today: Day
): boolean =>
	Arr.some(sales, ([sold, day]) => sold === issuer && day <= today && today - day <= WASH_WINDOW)

/**
 * The day's decision (§4): the locks of §4.1, the QP of §4.3 with each lot's gain priced by the year's tax (§4.2),
 * then §4.4's side lock (with one re-solve), whole-name harvest and the broker's minimum order. Issuers are the targets
 * in their order, then any other holding in the order first bought; each holding's lots in the order bought. The
 * book and the market are exact; the solver's doubles are made from them here, as shares of the account, and only
 * fractions come back. An account worth nothing (no shares and no cash) has nothing to decide: every weight of the QP is
 * a share of V.
 */
export const decide = (decision: Decision, law: TaxLaw, book: Book, market: Market): Step => {
	const today = market.today
	const held = holdings(book)
	const issuers = Arr.dedupe([...Arr.map(market.targets, ([issuer]) => issuer), ...held])
	const valueOf = (issuer: Issuer) =>
		BigDecimal.multiply(quantity(book, issuer), market.price(issuer))
	const account = BigDecimal.sumAll([book.cash, ...Arr.map(held, valueOf)])
	if (!BigDecimal.isPositive(account)) {
		return { kind: "decided", orders: { sells: [], buys: [] }, locked: [] }
	}
	const boughtLately = (issuer: Issuer) =>
		Arr.some(
			market.purchases,
			([bought, day]) => bought === issuer && day <= today && today - day <= WASH_WINDOW
		)
	const prices = taxPrices(law, decision, market.year, account)
	const lots: Array<Seen> = []
	const lotLocks: Array<LotLock> = []
	const groups: Array<Group> = []
	for (const [k, issuer] of issuers.entries()) {
		if (!Arr.contains(held, issuer)) {
			continue
		}
		const price = market.price(issuer)
		const washes = boughtLately(issuer)
		const flipping = Arr.contains(market.flipLocked, issuer)
		const places: Array<number> = []
		for (const { lot, holding } of openLots(book, issuer)) {
			const value = BigDecimal.multiply(holding.shares, price)
			const gain = BigDecimal.subtract(value, holding.cost)
			const age = today - holding.acquired
			places.push(lots.length)
			lots.push({
				issuer,
				k,
				lot,
				holding,
				value,
				gain,
				valueShare: shareOfAccount(value, account),
				gainShare: shareOfAccount(gain, account),
				tax: prices[characterOf(law, age)][directionOf(gain)] * shareOfAccount(gain, account)
			})
			lotLocks.push(
				flipping
					? { kind: "locked", reason: "flip" }
					: washes
						? { kind: "locked", reason: "wash" }
						: !BigDecimal.isNegative(gain) && decision.cliffFrom <= age && age <= law.longTermAfter
							? { kind: "locked", reason: "cliff" }
							: OPEN
			)
		}
		groups.push({ issuer, k, lots: places })
	}
	const buyLocks = Arr.map(issuers, (issuer): BuyLock =>
		blocked(book, issuer, today) || soldLately(market.sales, issuer, today)
			? { kind: "blocked", reason: "blackout" }
			: OPEN
	)
	const sigma = market.covariance(issuers)
	const jittered = sigma.values.map((value, index) =>
		Math.floor(index / issuers.length) === index % issuers.length ? value + JITTER : value
	)
	const weights = new Map(market.targets)
	const frame: Frame = {
		issuers,
		lots,
		groups,
		held: Arr.map(issuers, (issuer) => shareOfAccount(valueOf(issuer), account)),
		targets: Arr.map(issuers, (issuer) => weights.get(issuer) ?? 0),
		factor: cholesky({ values: jittered, columns: issuers.length }),
		account,
		spendable: shareOfAccount(market.spendable, account)
	}
	const first: Locks = { lots: lotLocks, buys: buyLocks }
	const finish = (locks: Locks, solved: Solved): Step => ({
		kind: "decided",
		orders: ordersOf(market, frame, locks, solved),
		locked: Arr.flatMap(lots, (seen, j) => {
			const lock = Arr.getUnsafe(locks.lots, j)
			return lock.kind === "locked"
				? [{ issuer: seen.issuer, lot: seen.lot, reason: lock.reason }]
				: []
		})
	})
	return {
		kind: "solve",
		problem: problemOf(decision, frame, first),
		resume: (primal) => {
			const solved = solvedOf(frame, primal)
			return Option.match(sideLocked(frame, first, solved), {
				onNone: () => finish(first, solved),
				onSome: (relocked) => ({
					kind: "solve",
					problem: problemOf(decision, frame, relocked),
					resume: (again) => finish(relocked, solvedOf(frame, again))
				})
			})
		}
	}
}

/**
 * The day's purchases as they are placed, after the day's sales (§5): scaled down together to the buying power
 * available after the sales settle (limited margin), each rounded down to the cent so together they never spend more,
 * any under the broker's minimum dropped, and none of an issuer that is in a blackout once the sales are in or sold
 * recently in another taxable account, so a purchase never washes a loss sold here or elsewhere.
 */
export const purchasable = (
	buys: ReadonlyArray<Buy>,
	buyingPower: BigDecimal.BigDecimal,
	book: Book,
	today: Day,
	sales: ReadonlyArray<readonly [Issuer, Day]>
): ReadonlyArray<Buy> => {
	const wanted = BigDecimal.sumAll(Arr.map(buys, (purchase) => purchase.dollars))
	const affordable = BigDecimal.isLessThanOrEqualTo(wanted, buyingPower)
	return Arr.flatMap(buys, (purchase) => {
		const dollars = affordable
			? purchase.dollars
			: BigDecimal.floor(
					purchase.dollars.pipe(BigDecimal.multiply(buyingPower), BigDecimal.divideUnsafe(wanted)),
					CENT_SCALE
				)
		return BigDecimal.isLessThan(dollars, MINIMUM_ORDER) ||
			blocked(book, purchase.issuer, today) ||
			soldLately(sales, purchase.issuer, today)
			? []
			: [{ issuer: purchase.issuer, dollars }]
	})
}
