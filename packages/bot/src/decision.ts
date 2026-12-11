import { decide, type Locked, purchasable, type Step } from "@rdx25/core/decide"
import {
	type ByCharacter,
	type Cik,
	DOLLAR_SCALE,
	type Issuer,
	issuerOfCik,
	type LotId,
	type Orders,
	type Relief,
	type SaleReason,
	sharesOf,
	type TaxYear,
	type Ticker
} from "@rdx25/core/model"
import {
	intensitiesOf,
	type Persisted,
	persist,
	persistedFrom,
	rawMembership,
	targetWeights
} from "@rdx25/core/rules"
import { holdings, quantity, sellLots } from "@rdx25/core/tax"
import type { GateFailure } from "@rdx25/emails/payloads"
import type { Carried } from "@rdx25/ledger/ledger"
import { Solver } from "@rdx25/qp"
import { Array as Arr, BigDecimal, Effect, Option, Record as Rec } from "effect"
import {
	dripClean,
	limitedMarginEnabled,
	lotsReconciled,
	membershipSteady,
	midOf,
	othersRead,
	type Quoted,
	quotedOf,
	quotesFresh,
	sharesApart,
	soldWithin,
	type Status,
	spreadTight,
	symbolsKnown,
	traded,
	trading,
	weightsValid
} from "#gates.ts"
import { type DecisionInputs, signedOf } from "#inputs.ts"
import { covarianceFrom, membershipChanges } from "#plan.ts"

/**
 * One order as the broker will take it, a market order, exactly as core decided it, with the ticker it trades through
 * and the 15:30 mid it was decided at: a purchase of whole cents, or a sale, at a loss or a gain, of the ledger's lots
 * core named, each to the millionth. No order carries a price.
 */
export type PlannedOrder =
	| Readonly<{
			kind: "buy"
			issuer: Issuer
			ticker: Ticker
			mid: BigDecimal.BigDecimal
			dollars: BigDecimal.BigDecimal
	  }>
	| Readonly<{
			kind: "sell"
			issuer: Issuer
			ticker: Ticker
			mid: BigDecimal.BigDecimal
			reason: SaleReason
			lots: Arr.NonEmptyReadonlyArray<Relief>
	  }>

/**
 * What came of the solve (§4.3): it never ran, since the account owes settled cash, which no day trades through, or
 * since an issuer the decision prices has no two-sided book; it halted on a status the decision does not trade on,
 * after the traded ones before it; or it solved, with every status and core's orders and locks.
 */
export type Solve =
	| Readonly<{ kind: "unfunded"; owed: BigDecimal.BigDecimal }>
	| Readonly<{ kind: "unpriced"; issuers: Arr.NonEmptyReadonlyArray<Issuer> }>
	| Readonly<{ kind: "halted"; statuses: ReadonlyArray<Status>; status: Status }>
	| Readonly<{
			kind: "solved"
			statuses: ReadonlyArray<Status>
			orders: Orders
			locked: ReadonlyArray<Locked>
	  }>

/**
 * What a decided day comes to: a gate failed, so the orders are held; or every gate passed, the policy a dry run or
 * live, with each open ledger lot's broker lot, which every sale names (every lot pairs, or the lots-apart gate holds).
 */
export type Verdict =
	| Readonly<{ kind: "held"; gates: Arr.NonEmptyReadonlyArray<GateFailure> }>
	| Readonly<{ kind: "dry-run"; pairing: ReadonlyMap<LotId, string> }>
	| Readonly<{ kind: "trade"; pairing: ReadonlyMap<LotId, string> }>

/**
 * A day's decision, which replaying its inputs reaches again exactly: closed, the market shut at the decision (no
 * quote is fresh), so nothing is decided and the membership does not advance; or decided, with the membership it
 * leaves, the target weights, the solve, the orders as they go out, the issuers whose orders the spread filter skipped,
 * and the verdict.
 */
export type DayDecision =
	| Readonly<{ kind: "closed" }>
	| Readonly<{
			kind: "decided"
			membership: Carried
			targets: ReadonlyArray<readonly [Issuer, number]>
			solve: Solve
			orders: ReadonlyArray<PlannedOrder>
			wide: ReadonlyArray<Issuer>
			verdict: Verdict
	  }>

/**
 * The return's tax year as it stands (§4.2): the account's own year, its gains of each character with those realized
 * outside it, and the loss the return carried in, which replaces the account's own carry: the worksheet's carry is the
 * whole return's, the account's included.
 */
export const returnYearOf = (
	own: TaxYear,
	carriedIn: ByCharacter,
	realizedOutside: ByCharacter
): TaxYear => ({
	realized: Rec.union(own.realized, realizedOutside, BigDecimal.sum),
	dividends: own.dividends,
	carried: carriedIn
})

/** The buying power a purchase may spend (§5.1): available buying power less the open IPO reserve it holds. */
export const spendableOf = (
	cash: BigDecimal.BigDecimal,
	reserved: BigDecimal.BigDecimal
): BigDecimal.BigDecimal => BigDecimal.subtract(cash, BigDecimal.min(reserved, cash))

const solve = Effect.fn("rdx25.bot.decision.solve")(function* (first: Step) {
	const solver = yield* Solver
	const statuses: Array<Status> = []
	let step = first
	while (step.kind === "solve") {
		const solution = yield* solver.solve(step.problem)
		if (!traded(solution.status)) {
			const halted: Solve = { kind: "halted", statuses, status: solution.status }
			return halted
		}
		statuses.push(solution.status)
		step = step.resume(solution.x)
	}
	const solved: Solve = { kind: "solved", statuses, orders: step.orders, locked: step.locked }
	return solved
})

/** Each issuer's two-sided book at the decision. */
export const booksOf = (inputs: DecisionInputs): ReadonlyMap<Issuer, Quoted> =>
	new Map(
		Arr.flatMap(inputs.quotes, (quote) =>
			quotedOf(quote).pipe(
				Option.map((quoted) => [quote.issuer, quoted] as const),
				Option.toArray
			)
		)
	)

/** Each issuer's mid at the decision: the middle of its two-sided book. */
export const midsOf = (inputs: DecisionInputs): ReadonlyMap<Issuer, BigDecimal.BigDecimal> =>
	new Map(Arr.map(Arr.fromIterable(booksOf(inputs)), ([issuer, quoted]) => [issuer, midOf(quoted)]))

/** The ledger's carried state in the issuers the rule reads. */
const persistedOf = (carried: Carried): Persisted => ({
	members: Arr.map(carried.members, issuerOfCik),
	differing: Arr.map(carried.differing, ([cik, days]) => [issuerOfCik(cik), days] as const)
})

/**
 * The membership the inputs' quotes and universe make today (§3), from the state carried from the last decided day,
 * with each candidate's cap at its mid, an estimate. Back in the ledger's terms, every issuer is one the candidates or
 * the carried state named by its CIK.
 */
export const membershipOn = (inputs: DecisionInputs) => {
	const mids = midsOf(inputs)
	const ciks = new Map<Issuer, Cik>(
		Arr.map(
			[
				...Arr.map(inputs.candidates, (candidate) => candidate.cik),
				...Option.match(inputs.carried, {
					onNone: () => [],
					onSome: (carried) => [...carried.raw, ...carried.members]
				})
			],
			(cik) => [issuerOfCik(cik), cik] as const
		)
	)
	const sized = Arr.flatMap(inputs.candidates, (candidate) =>
		Option.fromUndefinedOr(mids.get(issuerOfCik(candidate.cik))).pipe(
			Option.map((mid) => ({
				issuer: issuerOfCik(candidate.cik),
				cap: BigDecimal.toNumberUnsafe(mid) * candidate.shares
			})),
			Option.toArray
		)
	)
	const raw = rawMembership(
		inputs.policy.index,
		intensitiesOf(
			Arr.flatMap(inputs.candidates, (candidate) =>
				Arr.map(candidate.filings, (filing) => ({
					issuer: issuerOfCik(candidate.cik),
					available: filing.available,
					intensity: filing.intensity
				}))
			),
			new Map(Arr.map(inputs.hand, ([cik, intensity]) => [issuerOfCik(cik), intensity] as const))
		),
		inputs.day,
		sized,
		Option.match(inputs.carried, {
			onNone: () => [],
			onSome: (carried) => Arr.map(carried.raw, issuerOfCik)
		})
	)
	const persisted = Option.match(inputs.carried, {
		onNone: () => persistedFrom(raw),
		onSome: (carried) => persist(inputs.policy.index, persistedOf(carried), raw)
	})
	const cikOf = (issuer: Issuer): Cik => Option.getOrThrow(Option.fromUndefinedOr(ciks.get(issuer)))
	const membership: Carried = {
		raw: Arr.map(raw, cikOf),
		members: Arr.map(persisted.members, cikOf),
		differing: Arr.map(persisted.differing, ([issuer, days]) => [cikOf(issuer), days] as const)
	}
	const caps = new Map(Arr.map(sized, (entry) => [entry.issuer, entry.cap] as const))
	return { persisted, membership, caps, mids }
}

/**
 * One trading day decided from its inputs alone (§1.3, §4, §5, §8): the membership, the targets, the QP through the
 * solver, the spread filter, the purchases left after the sales, the §8 gates and the verdict. The book's cash is the
 * broker's unleveraged buying power, a deficit below zero; a day that owes cash is not solved, and holds on the
 * deficit.
 */
export const decideDay = Effect.fn("rdx25.bot.decision")(function* (inputs: DecisionInputs) {
	if (!trading(inputs)) {
		const closed: DayDecision = { kind: "closed" }
		return closed
	}
	const day = inputs.day
	const ops = inputs.ops
	const law = inputs.policy.tax
	const decision = inputs.policy.decision
	const { persisted, membership, caps, mids } = membershipOn(inputs)
	const books = booksOf(inputs)
	const targets = targetWeights(persisted.members, (issuer) =>
		Option.fromUndefinedOr(caps.get(issuer))
	)
	const book = { ...inputs.book, cash: signedOf(inputs.buyingPower) }
	const held = Arr.dedupe([...holdings(book), ...Arr.map(inputs.brokerLots, (lot) => lot.issuer)])
	const issuers = Arr.dedupe([...Arr.map(targets, ([issuer]) => issuer), ...held])
	const midOrDie = (issuer: Issuer) => Option.getOrThrow(Option.fromUndefinedOr(mids.get(issuer)))
	const tickers = new Map(Arr.map(inputs.quotes, (quote) => [quote.issuer, quote.ticker] as const))
	const tickerOf = (issuer: Issuer) =>
		Option.getOrThrow(Option.fromUndefinedOr(tickers.get(issuer)))
	const closes = new Map(
		Arr.map(inputs.closes, (series) => [series.issuer, new Map(series.closes)] as const)
	)
	const unpriced = Arr.filter(issuers, (issuer) => !mids.has(issuer))
	const solved: Solve =
		inputs.buyingPower.kind === "deficit"
			? { kind: "unfunded", owed: inputs.buyingPower.owed }
			: Arr.isReadonlyArrayNonEmpty(unpriced)
				? { kind: "unpriced", issuers: unpriced }
				: yield* solve(
						decide(decision, law, book, {
							today: day,
							price: midOrDie,
							targets,
							covariance: covarianceFrom(closes, decision.covarianceWindow),
							spendable: spendableOf(inputs.buyingPower.dollars, inputs.reserved),
							flipLocked: inputs.flipLocked,
							purchases: inputs.purchases,
							sales: inputs.sales,
							year: returnYearOf(inputs.book.year, inputs.carriedIn, inputs.realizedOutside)
						})
					)
	const orders = solved.kind === "solved" ? solved.orders : { sells: [], buys: [] }
	const tight = (issuer: Issuer) =>
		Option.exists(Option.fromUndefinedOr(books.get(issuer)), (quoted) => spreadTight(ops, quoted))
	const sells = Arr.filter(orders.sells, (sale) => tight(sale.issuer))
	const afterSales = Arr.reduce(
		sells,
		book,
		(before, sale) =>
			sellLots(before, law, {
				kind: "sold",
				day,
				issuer: sale.issuer,
				lots: sale.lots,
				proceeds: BigDecimal.round(
					sharesOf(sale).pipe(
						BigDecimal.multiply(midOrDie(sale.issuer)),
						BigDecimal.multiply(BigDecimal.fromNumberUnsafe(Math.exp(-decision.kappa)))
					),
					{ scale: DOLLAR_SCALE, mode: "half-even" }
				)
			}).book
	)
	const buys =
		inputs.buyingPower.kind === "available"
			? purchasable(
					Arr.filter(orders.buys, (purchase) => tight(purchase.issuer)),
					spendableOf(afterSales.cash, inputs.reserved),
					afterSales,
					day,
					inputs.sales
				)
			: []
	const planned: ReadonlyArray<PlannedOrder> = [
		...Arr.map(sells, (sale): PlannedOrder => ({
			kind: "sell",
			issuer: sale.issuer,
			ticker: tickerOf(sale.issuer),
			mid: midOrDie(sale.issuer),
			reason: sale.reason,
			lots: sale.lots
		})),
		...Arr.map(buys, (purchase): PlannedOrder => ({
			kind: "buy",
			issuer: purchase.issuer,
			ticker: tickerOf(purchase.issuer),
			mid: midOrDie(purchase.issuer),
			dollars: purchase.dollars
		}))
	]
	const wide = Arr.dedupe(
		Arr.flatMap([...orders.sells, ...orders.buys], (order) =>
			tight(order.issuer) ? [] : [order.issuer]
		)
	)
	const reconciled = lotsReconciled(book, inputs.brokerLots)
	const changed = Option.match(inputs.carried, {
		onNone: () => false,
		onSome: (carried) => membershipChanges([carried.members, membership.members]) > 0
	})
	const gates: ReadonlyArray<GateFailure> = [
		...symbolsKnown(inputs.unknownSymbols),
		...sharesApart(book, inputs.brokerLots),
		...reconciled.apart,
		...othersRead(inputs.foreignUnread),
		...limitedMarginEnabled(inputs.account),
		...dripClean(inputs.foreignBuys),
		...membershipSteady(ops, membershipChanges([...inputs.week, membership.members])),
		...weightsValid(targets),
		...quotesFresh(
			ops,
			inputs.now,
			Arr.flatMap(issuers, (issuer) => Option.toArray(Option.fromUndefinedOr(books.get(issuer))))
		),
		...solveGates(solved),
		...(solved.kind === "solved"
			? soldWithin(
					ops,
					BigDecimal.sumAll([
						book.cash,
						...Arr.map(held, (issuer) =>
							BigDecimal.multiply(quantity(book, issuer), midOrDie(issuer))
						)
					]),
					changed,
					Arr.map(sells, (sale) => ({
						issuer: sale.issuer,
						dollars: BigDecimal.multiply(sharesOf(sale), midOrDie(sale.issuer)),
						reason: sale.reason
					}))
				)
			: [])
	]
	const verdict = Arr.match(gates, {
		onNonEmpty: (failed): Verdict => ({ kind: "held", gates: failed }),
		onEmpty: (): Verdict =>
			inputs.live
				? { kind: "trade", pairing: reconciled.pairs }
				: { kind: "dry-run", pairing: reconciled.pairs }
	})
	const decided: DayDecision = {
		kind: "decided",
		membership,
		targets,
		solve: solved,
		orders: planned,
		wide,
		verdict
	}
	return decided
})

/**
 * The gates the solve fails: settled cash in deficit, an issuer priced without a two-sided book, or a status the
 * decision does not trade on.
 */
const solveGates = (solved: Solve): ReadonlyArray<GateFailure> => {
	switch (solved.kind) {
		case "unfunded":
			return [{ gate: "cash-deficit", owed: solved.owed }]
		case "unpriced":
			return Arr.map(solved.issuers, (issuer) => ({ gate: "unquoted", issuer }))
		case "halted":
			return [{ gate: "solver-status", status: solved.status }]
		case "solved":
			return []
	}
}
