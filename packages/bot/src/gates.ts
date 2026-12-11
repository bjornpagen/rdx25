import { CENT_SCALE, type Day, type Issuer, type LotId, type SaleReason } from "@rdx25/core/model"
import { holdings, openLots, quantity } from "@rdx25/core/tax"
import type { GateFailure } from "@rdx25/emails/payloads"
import type { Operations } from "@rdx25/ledger/configuration"
import type { STATUSES } from "@rdx25/qp"
import { Array as Arr, BigDecimal, DateTime, Duration, Option, Result } from "effect"
import type { BrokerLot, DecisionInputs, Quote } from "#inputs.ts"
import { accountName } from "#world.ts"

/** One status the solver answers. */
export type Status = (typeof STATUSES)[number]

/** The statuses the decision trades on (§4.3): solved, or almost solved. */
const TRADED: ReadonlyArray<Status> = ["solved", "almost-solved"]

/** Whether the solver's status is one the decision trades on. */
export const traded = (status: Status): boolean => Arr.contains(TRADED, status)

/** Half: the middle of a bid and an ask is their sum times this. */
const HALF = BigDecimal.make(5n, 1)

/** A two-sided book at the decision: its issuer, bid, ask, and when they were taken. */
export type Quoted = Readonly<{
	issuer: Issuer
	bid: BigDecimal.BigDecimal
	ask: BigDecimal.BigDecimal
	at: DateTime.Utc
}>

/**
 * A quote's two-sided book, or none: a crossed, one-sided or closed book has no middle, and an issuer the decision needs
 * priced without one is unquoted, never valued at a side or at nothing.
 */
export const quotedOf = (quote: Quote): Option.Option<Quoted> =>
	quote.book.kind === "quoted"
		? Option.some({
				issuer: quote.issuer,
				bid: quote.book.bid,
				ask: quote.book.ask,
				at: quote.book.at
			})
		: Option.none()

/** The middle of a two-sided book, exact. */
export const midOf = (quoted: Quoted): BigDecimal.BigDecimal =>
	quoted.bid.pipe(BigDecimal.sum(quoted.ask), BigDecimal.multiply(HALF))

/** Whether a name's quote is narrower than the spread limit (§5): a name quoted wider is skipped for the day. */
export const spreadTight = (ops: Operations, quoted: Quoted): boolean =>
	quoted.ask.pipe(
		BigDecimal.subtract(quoted.bid),
		BigDecimal.isLessThan(
			BigDecimal.multiply(midOf(quoted), BigDecimal.fromNumberUnsafe(ops.maxSpread))
		)
	)

/** The freshness limit of §8 as a span. */
const freshness = (ops: Operations): Duration.Duration =>
	Duration.seconds(ops.quoteFreshnessSeconds)

/** How long before `now` an instant was. */
const ageOf = (now: DateTime.Utc, at: DateTime.Utc): Duration.Duration => DateTime.distance(at, now)

/**
 * Whether the market is trading at the decision: some name last traded in the regular session within the freshness
 * limit. A weekend, a holiday and the hours after an early close all leave every last regular trade older, and the day
 * is closed, not held: the market is shut, which no gate need report. The book is no witness, since the extended and
 * overnight sessions keep it fresh on a holiday. A feed that stopped while the market traded reads the same, and costs
 * one day's trading.
 */
export const trading = (inputs: DecisionInputs): boolean =>
	Arr.some(inputs.quotes, (quote) =>
		Option.exists(quote.traded, (last) =>
			Duration.isLessThanOrEqualTo(ageOf(inputs.now, last), freshness(inputs.ops))
		)
	)

/** Every book the decision priced was taken within the freshness limit of the decision instant (§8). */
export const quotesFresh = (
	ops: Operations,
	now: DateTime.Utc,
	quotes: ReadonlyArray<Quoted>
): ReadonlyArray<GateFailure> =>
	Arr.flatMap(quotes, (quoted): ReadonlyArray<GateFailure> => {
		const age = ageOf(now, quoted.at)
		return Duration.isGreaterThan(age, freshness(ops))
			? [{ gate: "quote-stale", issuer: quoted.issuer, age }]
			: []
	})

/**
 * The ledger reconciles share for share (§6.1): every issuer either side holds has exactly the shares in the ledger's
 * fold that the broker's tax lots hold. Both count to the broker's millionth, so any difference is a fact apart.
 */
export const sharesApart = (
	book: DecisionInputs["book"],
	broker: ReadonlyArray<BrokerLot>
): ReadonlyArray<GateFailure> =>
	Arr.flatMap(
		Arr.dedupe([...holdings(book), ...Arr.map(broker, (lot) => lot.issuer)]),
		(issuer): ReadonlyArray<GateFailure> => {
			const ledger = quantity(book, issuer)
			const held = BigDecimal.sumAll(
				Arr.flatMap(broker, (lot) => (lot.issuer === issuer ? [lot.shares] : []))
			)
			return BigDecimal.equals(ledger, held)
				? []
				: [{ gate: "shares-apart", issuer, ledger, broker: held }]
		}
	)

/**
 * How far a ledger lot's whole cost may stand from the broker's `tax_cost_basis` of the same lot. On a dollar-based
 * fractional purchase, Robinhood charges and records `tax_cost_basis` to the cent while truncating shares to
 * `SHARE_SCALE` (6 places), so the ledger's execution notional stands below `tax_cost_basis` by up to `price * 10^-6`
 * (and cent rounding is at most half a cent). One cent bounds that gap for every share under $10,000 while refusing
 * any lot relieved at a different basis.
 *
 * @limitKind derived
 * @owner the reconcile (packages/bot/src/gates.ts)
 * @unit dollars
 * @scope one lot's whole cost, the ledger's against the broker's
 * @derivation dollar-based share truncation leaves `0 <= tax_cost_basis - notional < price * 10^-6`, strictly
 *   under one cent for share prices under $10,000, and cent-rounded `tax_cost_basis` differs from exact cost by at
 *   most half a cent; one cent (`10^-CENT_SCALE`) covers both while rejecting lots two cents apart
 * @from core's CENT_SCALE and SHARE_SCALE
 */
export const BASIS_BOUND = BigDecimal.make(1n, CENT_SCALE)

/** A ledger lot as the reconcile pairs it: its name, the day bought, its shares and its whole cost. */
type Ours = Readonly<{
	id: LotId
	day: Day
	shares: BigDecimal.BigDecimal
	cost: BigDecimal.BigDecimal
}>

/** Whether a ledger lot is the broker lot: opened the same day, the same shares exactly, its cost within the bound. */
const near = (mine: Ours, theirs: BrokerLot): boolean => {
	switch (theirs.basis.kind) {
		case "syncing":
			return false
		case "synced":
			return (
				mine.day === theirs.basis.acquired &&
				BigDecimal.equals(mine.shares, theirs.shares) &&
				mine.cost.pipe(
					BigDecimal.subtract(theirs.basis.cost),
					BigDecimal.abs,
					BigDecimal.isLessThanOrEqualTo(BASIS_BOUND)
				)
			)
	}
}

/**
 * Every ledger lot paired with its own broker lot, by place, or none when they do not pair one for one: a maximum
 * matching by augmenting paths, so a lot that took a partner another lot needs moves to its next one instead of leaving
 * the other unpaired.
 */
const matching = <A, B>(
	ours: ReadonlyArray<A>,
	theirs: ReadonlyArray<B>,
	isNear: (mine: A, other: B) => boolean
): Option.Option<ReadonlyMap<number, number>> => {
	const holders = new Map<number, number>()
	const claim = (mine: number, seen: Set<number>): boolean =>
		Arr.some(theirs, (other, at) => {
			if (seen.has(at) || !isNear(Arr.getUnsafe(ours, mine), other)) {
				return false
			}
			seen.add(at)
			const holder = holders.get(at)
			const free = holder === undefined || claim(holder, seen)
			if (free) {
				holders.set(at, mine)
			}
			return free
		})
	return ours.length === theirs.length && Arr.every(ours, (_, mine) => claim(mine, new Set()))
		? Option.some(new Map(Arr.map(Arr.fromIterable(holders), ([at, mine]) => [mine, at] as const)))
		: Option.none()
}

/**
 * One issuer's lots paired (§6.1): each open ledger lot with the id of the broker lot it is, opened on the day the lot
 * was bought, its shares exactly the same and its whole cost within the basis bound. The day is what tells two small
 * lots apart, and the pairs are a matching, never the two sides sorted alike: lots bought at one price tie on cost per
 * share. A broker lot still syncing has no cost to pair by, and pairs with nothing, so the ledger lot it is stands
 * unpaired. Failing, how many lots each side holds.
 */
export const lotPairs = (
	book: DecisionInputs["book"],
	broker: ReadonlyArray<BrokerLot>,
	issuer: Issuer
): Result.Result<
	ReadonlyArray<readonly [LotId, string]>,
	Readonly<{ ledger: number; broker: number }>
> => {
	const ours = Arr.map(openLots(book, issuer), (open): Ours => ({
		id: open.lot.id,
		day: open.lot.bought,
		shares: open.holding.shares,
		cost: open.holding.cost
	}))
	const theirs = Arr.filter(broker, (lot) => lot.issuer === issuer)
	return Option.match(matching(ours, theirs, near), {
		onNone: () => Result.fail({ ledger: ours.length, broker: theirs.length }),
		onSome: (partners) =>
			Result.succeed(
				Arr.map(Arr.fromIterable(partners), ([mine, at]) => [
					Arr.getUnsafe(ours, mine).id,
					Arr.getUnsafe(theirs, at).id
				])
			)
	})
}

/**
 * The ledger reconciles lot by lot (§6.1): each issuer's lots pair one for one with the broker's, so a sale names the
 * broker lots its ledger lots are. Share counts that agree while the lots do not (the broker relieved another lot than
 * the fold did) would otherwise pass and leave every later tax decision on the wrong basis. The pairs of every issuer
 * that pairs, and a failure for each that does not.
 */
export const lotsReconciled = (
	book: DecisionInputs["book"],
	broker: ReadonlyArray<BrokerLot>
): Readonly<{ pairs: ReadonlyMap<LotId, string>; apart: ReadonlyArray<GateFailure> }> => {
	const paired = Arr.map(
		Arr.dedupe([...holdings(book), ...Arr.map(broker, (lot) => lot.issuer)]),
		(issuer) => [issuer, lotPairs(book, broker, issuer)] as const
	)
	return {
		pairs: new Map(Arr.flatMap(paired, ([, pairs]) => Result.getOrElse(pairs, () => []))),
		apart: Arr.flatMap(paired, ([issuer, pairs]): ReadonlyArray<GateFailure> =>
			Result.match(pairs, {
				onSuccess: () => [],
				onFailure: (unpaired) => [{ gate: "lots-apart", issuer, ...unpaired }]
			})
		)
	}
}

/** A symbol the broker holds that the universe does not know: no lot of it can be reconciled. */
export const symbolsKnown = (symbols: ReadonlyArray<string>): ReadonlyArray<GateFailure> =>
	Arr.map(symbols, (symbol) => ({ gate: "unknown-symbol", symbol }))

/** Every other account of the login was read: an account whose activity could not be read may hide a wash (§6.3). */
export const othersRead = (unread: DecisionInputs["foreignUnread"]): ReadonlyArray<GateFailure> =>
	Arr.map(unread, (account) => ({
		gate: "account-unread",
		account: accountName(account.account),
		why: account.why
	}))

/** The Agentic account is on limited margin (§5): sale proceeds settle into buying power immediately without borrowing. */
export const limitedMarginEnabled = (
	account: DecisionInputs["account"]
): ReadonlyArray<GateFailure> =>
	account.type === "limited_margin"
		? []
		: [
				{
					gate: "account-not-limited-margin",
					account: accountName(account.number),
					type: account.type
				}
			]

/** The DRIP preflight passes (§6.4): no DRIP buy, no unowned buy in the Agentic account, and no buy washing a recent loss. */
export const dripClean = (foreign: DecisionInputs["foreignBuys"]): ReadonlyArray<GateFailure> =>
	Arr.map(foreign, (buy) => ({ gate: "foreign-buy", issuer: buy.issuer, order: buy.order }))

/** Membership changed by at most the weekly limit over the last five trading days, today's included (§8). */
export const membershipSteady = (ops: Operations, changes: number): ReadonlyArray<GateFailure> =>
	changes > ops.maxMembershipChangesPerWeek
		? [{ gate: "membership-churn", changes, limit: ops.maxMembershipChangesPerWeek }]
		: []

/**
 * How far the target weights' sum may stand from 1: the rounding of a sum of `count` doubles, each a quotient rounded to
 * the nearest double, each addition off by at most one unit in the last place of a sum at most 1.
 *
 * @limitKind derived
 * @owner the weights gate (packages/bot/src/gates.ts)
 * @unit a share of the account
 * @scope the sum of one day's target weights
 * @derivation `count` quotients and `count` additions, each off by at most Number.EPSILON / 2 of a value at most 1:
 *   count × Number.EPSILON bounds the sum's error
 * @from IEEE 754 binary64 round-to-nearest, Number.EPSILON
 */
const weightSum = (count: number): number => count * Number.EPSILON

/** The target weights are valid (§8): each finite and positive, summing to 1, which no weights at all do not. */
export const weightsValid = (
	weights: ReadonlyArray<readonly [Issuer, number]>
): ReadonlyArray<GateFailure> => {
	const sum = Arr.reduce(weights, 0, (total, [, weight]) => total + weight)
	const invalid = Arr.filter(
		weights,
		([, weight]) => !Number.isFinite(weight) || weight <= 0
	).length
	return invalid > 0 || !(Math.abs(sum - 1) <= weightSum(weights.length))
		? [{ gate: "weights-invalid", count: weights.length, sum, invalid }]
		: []
}

/** One sale at the decision's mid, by issuer, and whether it harvests a whole name or trims one. */
export type Sold = Readonly<{ issuer: Issuer; dollars: BigDecimal.BigDecimal; reason: SaleReason }>

/**
 * What the day sells (§8), exactly: in total at most the sold share of the account, unless membership changed today,
 * and each trim at most the sale share. A harvest sells every lot of a name the account holds, whose size its index
 * weight already bounds, so a name weighing more than the sale share is never held from being harvested; it still
 * counts toward the total. Purchases are not counted: they spend only unleveraged buying power (starting cash plus
 * realized sale proceeds on limited margin), which the decision and the broker both bound.
 */
export const soldWithin = (
	ops: Operations,
	account: BigDecimal.BigDecimal,
	membershipChanged: boolean,
	orders: ReadonlyArray<Sold>
): ReadonlyArray<GateFailure> => {
	const sold = BigDecimal.sumAll(Arr.map(orders, (order) => order.dollars))
	const share = (limit: number) => BigDecimal.multiply(account, BigDecimal.fromNumberUnsafe(limit))
	const overall: ReadonlyArray<GateFailure> =
		!membershipChanged && BigDecimal.isGreaterThan(sold, share(ops.maxSoldShare))
			? [{ gate: "total-sold", sold, account, limit: ops.maxSoldShare }]
			: []
	const single = Arr.flatMap(orders, (order): ReadonlyArray<GateFailure> =>
		order.reason === "trim" && BigDecimal.isGreaterThan(order.dollars, share(ops.maxSaleShare))
			? [
					{
						gate: "single-sale",
						issuer: order.issuer,
						sold: order.dollars,
						account,
						limit: ops.maxSaleShare
					}
				]
			: []
	)
	return [...overall, ...single]
}
