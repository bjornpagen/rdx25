import { Array as Arr, BigDecimal, Option } from "effect"
import {
	addDays,
	type Book,
	type Bought,
	type ByCharacter,
	CENT_SCALE,
	type Character,
	type Day,
	DOLLAR_SCALE,
	EMPTY_BOOK,
	EMPTY_YEAR,
	type Holding,
	type Issuer,
	type LedgerEvent,
	type Lot,
	type Pending,
	plus,
	type Relief,
	SHARE_SCALE,
	type Sold,
	sharesOf,
	type TaxYear,
	yearOf,
	ZERO
} from "#model.ts"
import type { Decision, TaxLaw } from "#policy.ts"

/** The days on either side of a loss sale in which a purchase of the issuer washes it (IRS §1091). */
export const WASH_WINDOW = 30

/** The days after a loss sale before the issuer may be bought again: the wash window and the sale's own day. */
const BLACKOUT = WASH_WINDOW + 1

/**
 * `whole` times `taken` over `of`, rounded to the micro-dollar, halves to even: the dollars `taken` of `of` units carry.
 * The caller gives the other part the exact remainder, so the two always sum to the whole.
 */
const portion = (
	whole: BigDecimal.BigDecimal,
	taken: BigDecimal.BigDecimal,
	of: BigDecimal.BigDecimal
): BigDecimal.BigDecimal =>
	BigDecimal.round(whole.pipe(BigDecimal.multiply(taken), BigDecimal.divideUnsafe(of)), {
		scale: DOLLAR_SCALE,
		mode: "half-even"
	})

/** What a lot holds once it holds `shares` at `cost`: nothing when no share is left. */
const holdingOf = (
	shares: BigDecimal.BigDecimal,
	cost: BigDecimal.BigDecimal,
	acquired: Day
): Option.Option<Holding> =>
	BigDecimal.isZero(shares) ? Option.none() : Option.some({ shares, cost, acquired })

const lotsOf = (book: Book, issuer: Issuer): ReadonlyArray<Lot> =>
	Option.match(
		Arr.findFirst(book.positions, (position) => position.issuer === issuer),
		{ onNone: () => [], onSome: (position) => position.lots }
	)

/** The book with an issuer's lots replaced, its position opened after the others if it had none. */
const withLots = (book: Book, issuer: Issuer, lots: ReadonlyArray<Lot>): Book => ({
	...book,
	positions: Arr.some(book.positions, (position) => position.issuer === issuer)
		? Arr.map(book.positions, (position) =>
				position.issuer === issuer ? { issuer, lots } : position
			)
		: [...book.positions, { issuer, lots }]
})

/** The book with an issuer's loss sales still waiting to be washed, the issuer gone from them when none waits. */
const withPending = (book: Book, issuer: Issuer, waiting: ReadonlyArray<Pending>): Book => {
	const pending = new Map(book.pending)
	if (Arr.isReadonlyArrayNonEmpty(waiting)) {
		pending.set(issuer, waiting)
	} else {
		pending.delete(issuer)
	}
	return { ...book, pending }
}

/** A lot that holds shares, and what it holds. */
export type Open = Readonly<{ lot: Lot; holding: Holding }>

/** An issuer's lots that still hold shares, in the order they were bought. */
export const openLots = (book: Book, issuer: Issuer): ReadonlyArray<Open> =>
	Arr.flatMap(lotsOf(book, issuer), (lot) =>
		Option.match(lot.holding, { onNone: () => [], onSome: (holding) => [{ lot, holding }] })
	)

/** The shares of an issuer the book holds. */
export const quantity = (book: Book, issuer: Issuer): BigDecimal.BigDecimal =>
	BigDecimal.sumAll(Arr.map(openLots(book, issuer), (open) => open.holding.shares))

/** The issuers the book holds shares of, in the order each was first bought. */
export const holdings = (book: Book): ReadonlyArray<Issuer> =>
	Arr.flatMap(book.positions, (position) =>
		Arr.some(position.lots, (lot) => Option.isSome(lot.holding)) ? [position.issuer] : []
	)

/** Whether the issuer was sold at a loss in the last 31 days: a purchase now would wash it (§4.1). */
export const blocked = (book: Book, issuer: Issuer, today: Day): boolean =>
	Option.exists(Option.fromUndefinedOr(book.blackout.get(issuer)), (until) => today < until)

/** The book after a deposit of `dollars` into settled cash. */
export const deposit = (book: Book, dollars: BigDecimal.BigDecimal): Book => ({
	...book,
	cash: BigDecimal.sum(book.cash, dollars)
})

/** The book after a cash dividend of `dollars`, qualified, counted toward the year's tax at the long-term rate. */
const dividend = (book: Book, dollars: BigDecimal.BigDecimal): Book => ({
	...book,
	cash: BigDecimal.sum(book.cash, dollars),
	year: { ...book.year, dividends: BigDecimal.sum(book.year.dividends, dollars) }
})

/**
 * The book after the day's dividends, paid in cash on every share held: `perShare` names the issuers paying one today
 * and the dollars each share is paid, and each issuer's payment is rounded down to the cent, as a broker pays it.
 */
export const payDividends = (
	book: Book,
	perShare: (issuer: Issuer) => Option.Option<BigDecimal.BigDecimal>
): Book =>
	Arr.reduce(book.positions, book, (paid, position) =>
		Option.match(perShare(position.issuer), {
			onNone: () => paid,
			onSome: (amount) =>
				dividend(
					paid,
					BigDecimal.floor(BigDecimal.multiply(quantity(paid, position.issuer), amount), CENT_SCALE)
				)
		})
	)

/**
 * The side account after it compounds by `growth`, the ratio of QQQ's total return over the day. The side account is the
 * backtest's estimate of where the year's tax waits, so it compounds by an estimated ratio and is rounded to the cent,
 * halves to even, each time, which keeps it a sum of dollars the book can carry exactly.
 */
export const compoundSide = (book: Book, growth: number): Book => ({
	...book,
	side: BigDecimal.round(BigDecimal.multiply(book.side, BigDecimal.fromNumberUnsafe(growth)), {
		scale: CENT_SCALE,
		mode: "half-even"
	})
})

/** The character of a gain on a lot held `held` days: long-term past the law's line, short-term up to it. */
export const characterOf = (law: TaxLaw, held: number): Character =>
	held > law.longTermAfter ? "long" : "short"

/** The year with `gain` realized of `character`. */
const realizedIn = (year: TaxYear, character: Character, gain: BigDecimal.BigDecimal): TaxYear => ({
	...year,
	realized: plus(year.realized, character, gain)
})

/** The book with `gain` realized on a lot held `held` days. */
const realize = (book: Book, law: TaxLaw, held: number, gain: BigDecimal.BigDecimal): Book => ({
	...book,
	year: realizedIn(book.year, characterOf(law, held), gain)
})

/**
 * The book without an issuer's lots that are over: those holding no shares whose purchase is past the 30 days in which
 * it can still replace a loss sale.
 */
const prune = (book: Book, issuer: Issuer, today: Day): Book =>
	withLots(
		book,
		issuer,
		Arr.filter(
			lotsOf(book, issuer),
			(lot) => Option.isSome(lot.holding) || today - lot.bought <= WASH_WINDOW
		)
	)

/**
 * The book after a purchase opens a lot. A loss sale of the issuer in the last 30 days whose shares no purchase has
 * replaced is washed into this lot, share for share, in the order sold: the loss those shares carry moves into the lot's
 * cost, its holding period tacks on, and the loss booked at the sale is taken back. A loss sale past its 30 days can wash
 * nothing more and leaves the book.
 */
export const buy = (book: Book, law: TaxLaw, purchase: Bought): Book => {
	const today = purchase.day
	let free = purchase.shares
	const washes: Array<
		Readonly<{ held: number; matched: BigDecimal.BigDecimal; disallowed: BigDecimal.BigDecimal }>
	> = []
	const waiting: Array<Pending> = []
	for (const sale of book.pending.get(purchase.issuer) ?? []) {
		if (today - sale.sold > WASH_WINDOW) {
			continue
		}
		const matched = BigDecimal.min(sale.shares, free)
		if (!BigDecimal.isPositive(matched)) {
			waiting.push(sale)
			continue
		}
		const left = BigDecimal.subtract(sale.shares, matched)
		const kept = portion(sale.loss, left, sale.shares)
		washes.push({ held: sale.held, matched, disallowed: BigDecimal.subtract(sale.loss, kept) })
		free = BigDecimal.subtract(free, matched)
		if (BigDecimal.isPositive(left)) {
			waiting.push({ ...sale, shares: left, loss: kept })
		}
	}
	const disallowed = BigDecimal.sumAll(Arr.map(washes, (wash) => wash.disallowed))
	const lot: Lot = {
		id: purchase.lot,
		bought: today,
		purchased: purchase.shares,
		replaced: BigDecimal.subtract(purchase.shares, free),
		holding: Option.some({
			shares: purchase.shares,
			cost: BigDecimal.sum(purchase.cost, disallowed),
			acquired: Arr.reduce(washes, purchase.acquired, (acquired, wash) => {
				const tacked = addDays(today, -wash.held)
				return tacked < acquired ? tacked : acquired
			})
		})
	}
	const realized = Arr.reduce(washes, book, (booked, wash) =>
		realize(booked, law, wash.held, wash.disallowed)
	)
	const pruned = withPending(prune(realized, purchase.issuer, today), purchase.issuer, waiting)
	return {
		...withLots(pruned, purchase.issuer, [...lotsOf(pruned, purchase.issuer), lot]),
		cash: BigDecimal.subtract(pruned.cash, purchase.cost),
		turnover: BigDecimal.sum(pruned.turnover, purchase.cost),
		washed: BigDecimal.sum(pruned.washed, disallowed)
	}
}

/** A loss a purchase took: all of it, the part on shares sold since, and how long those shares can have been held. */
type Washed = Readonly<{
	disallowed: BigDecimal.BigDecimal
	onSold: BigDecimal.BigDecimal
	held: number
}>

/**
 * The book after a loss of `loss` dollars on `shares` shares of the lot `sold`, held `held` days: the loss first washes
 * into the issuer's purchases of the last 30 days, other than the lot sold, share for share against the shares each was
 * bought with that replaced nothing yet, held or sold since. Each purchase takes the loss on the shares it replaces; its
 * part on shares still held moves into their cost and tacks the holding period on, and its part on shares sold since
 * lands on that sale's result, realized as a loss held as long as those shares can have been, this lot's days plus the
 * days since the purchase. What is left is booked, may still be washed by a purchase in the next 30 days, and keeps the
 * issuer from being bought for 31 days.
 */
const washLoss = (
	book: Book,
	law: TaxLaw,
	issuer: Issuer,
	sold: Lot,
	shares: BigDecimal.BigDecimal,
	loss: BigDecimal.BigDecimal,
	held: number,
	today: Day
): Book => {
	let left = shares
	let unwashed = loss
	const tacked = addDays(today, -held)
	const walked = Arr.map(lotsOf(book, issuer), (other) => {
		const matched = BigDecimal.min(left, BigDecimal.subtract(other.purchased, other.replaced))
		if (
			other.id === sold.id ||
			today - other.bought > WASH_WINDOW ||
			!BigDecimal.isPositive(matched)
		) {
			return { lot: other, wash: Option.none<Washed>() }
		}
		const kept = portion(unwashed, BigDecimal.subtract(left, matched), left)
		const disallowed = BigDecimal.subtract(unwashed, kept)
		const onSold = Option.match(other.holding, {
			onNone: () => disallowed,
			onSome: (holding) =>
				portion(disallowed, BigDecimal.subtract(other.purchased, holding.shares), other.purchased)
		})
		left = BigDecimal.subtract(left, matched)
		unwashed = kept
		const lot: Lot = {
			...other,
			replaced: BigDecimal.sum(other.replaced, matched),
			holding: Option.map(other.holding, (holding) => ({
				shares: holding.shares,
				cost: BigDecimal.sum(holding.cost, BigDecimal.subtract(disallowed, onSold)),
				acquired: tacked < holding.acquired ? tacked : holding.acquired
			}))
		}
		return { lot, wash: Option.some({ disallowed, onSold, held: held + (today - other.bought) }) }
	})
	const washes = Arr.getSomes(Arr.map(walked, (step) => step.wash))
	const washed = Arr.reduce(
		washes,
		withLots(
			book,
			issuer,
			Arr.map(walked, (step) => step.lot)
		),
		(booked, wash) => realize(booked, law, wash.held, BigDecimal.negate(wash.onSold))
	)
	const booked = realize(washed, law, held, BigDecimal.negate(unwashed))
	const waiting = booked.pending.get(issuer) ?? []
	return {
		...withPending(
			booked,
			issuer,
			BigDecimal.isPositive(left)
				? [...waiting, { shares: left, loss: unwashed, sold: today, held }]
				: waiting
		),
		washed: BigDecimal.sum(
			booked.washed,
			BigDecimal.sumAll(Arr.map(washes, (wash) => wash.disallowed))
		),
		harvested: BigDecimal.sum(booked.harvested, unwashed),
		blackout: new Map(booked.blackout).set(issuer, addDays(today, BLACKOUT))
	}
}

/** A sale applied: the book after it, and the gain it realized before any wash. */
export type Relieved = Readonly<{ book: Book; realized: BigDecimal.BigDecimal }>

/**
 * The book after `shares` of a lot are sold for `proceeds`: the lot's cost relieved in proportion to the shares sold,
 * what it keeps rounded to the micro-dollar and the part relieved the exact rest, so selling every share relieves the
 * whole cost; the gain realized, or the loss washed and booked. Naming a lot the issuer does not hold, or more shares
 * than it holds, is a broken record, a defect.
 */
const sellLot = (
	book: Book,
	law: TaxLaw,
	issuer: Issuer,
	relief: Relief,
	proceeds: BigDecimal.BigDecimal,
	today: Day
): Relieved => {
	const lot = Option.getOrThrowWith(
		Arr.findFirst(lotsOf(book, issuer), (named) => named.id === relief.lot),
		() => new RangeError(`a sale of ${issuer} names ${relief.lot}, a lot it never bought`)
	)
	const holding = Option.getOrThrowWith(
		lot.holding,
		() => new RangeError(`a sale of ${issuer} names ${relief.lot}, which holds no shares`)
	)
	const left = BigDecimal.subtract(holding.shares, relief.shares)
	if (BigDecimal.isNegative(left)) {
		throw new RangeError(`a sale of ${issuer} sells more of ${relief.lot} than it holds`)
	}
	const kept = portion(holding.cost, left, holding.shares)
	const gain = BigDecimal.subtract(proceeds, BigDecimal.subtract(holding.cost, kept))
	const held = today - holding.acquired
	const relieved = withLots(
		book,
		issuer,
		Arr.map(lotsOf(book, issuer), (other) =>
			other.id === lot.id ? { ...other, holding: holdingOf(left, kept, holding.acquired) } : other
		)
	)
	const traded = {
		...relieved,
		cash: BigDecimal.sum(relieved.cash, proceeds),
		turnover: BigDecimal.sum(relieved.turnover, proceeds)
	}
	return {
		book: BigDecimal.isNegative(gain)
			? washLoss(traded, law, issuer, lot, relief.shares, BigDecimal.negate(gain), held, today)
			: realize(traded, law, held, gain),
		realized: gain
	}
}

/**
 * The book after a sale (§6.1): the lots it names, each relieved of the shares it names, in the order named, its
 * proceeds shared between them by their shares (what the lots still to come keep rounded to the micro-dollar, each lot's
 * part the exact rest, so the parts sum to the proceeds). A lot holding no shares stays until its own purchase can
 * replace nothing more.
 */
export const sellLots = (book: Book, law: TaxLaw, sale: Sold): Relieved => {
	let next = book
	let shares = sharesOf(sale)
	let proceeds = sale.proceeds
	let realized = ZERO
	for (const relief of sale.lots) {
		const rest = BigDecimal.subtract(shares, relief.shares)
		const kept = portion(proceeds, rest, shares)
		const sold = sellLot(
			next,
			law,
			sale.issuer,
			relief,
			BigDecimal.subtract(proceeds, kept),
			sale.day
		)
		next = sold.book
		realized = BigDecimal.sum(realized, sold.realized)
		shares = rest
		proceeds = kept
	}
	return { book: prune(next, sale.issuer, sale.day), realized }
}

/**
 * The book after a split or a merger's exchange: every `surrendered` shares of the issuer became `issued`, each lot's
 * shares rounded down to the broker's millionth and its cost unchanged. A lot left less than a millionth of a share is a
 * defect: the broker pays such a remainder in cash, a sale the ledger must record before the split. A loss sale's
 * shares still waiting to be washed scale the same way, and none are left to wash once they round down to nothing.
 */
const split = (book: Book, issuer: Issuer, issued: number, surrendered: number): Book => {
	const scaled = (shares: BigDecimal.BigDecimal) =>
		shares.pipe(
			BigDecimal.multiply(BigDecimal.fromBigInt(BigInt(issued))),
			BigDecimal.divideUnsafe(BigDecimal.fromBigInt(BigInt(surrendered))),
			BigDecimal.floor(SHARE_SCALE)
		)
	return withPending(
		withLots(
			book,
			issuer,
			Arr.map(lotsOf(book, issuer), (lot) => ({
				...lot,
				purchased: scaled(lot.purchased),
				replaced: scaled(lot.replaced),
				holding: Option.map(lot.holding, (holding) => {
					const shares = scaled(holding.shares)
					if (BigDecimal.isZero(shares)) {
						throw new RangeError(
							`a split leaves ${lot.id} of ${issuer} less than a millionth of a share`
						)
					}
					return { ...holding, shares }
				})
			}))
		),
		issuer,
		Arr.flatMap(book.pending.get(issuer) ?? [], (sale) => {
			const shares = scaled(sale.shares)
			return BigDecimal.isPositive(shares) ? [{ ...sale, shares }] : []
		})
	)
}

/**
 * The book after a wash a statement showed and the fold did not predict (another account's purchase, a reinvested
 * dividend): the disallowed loss moves into the cost of the issuer's newest lots still holding shares, `shares` of
 * them, each lot's part what the lots still to come keep rounded to the micro-dollar and the exact rest, and back into
 * this year's short-term gains, the rate a replacement held under a year pays. A statement washing more shares than the
 * issuer's lots hold is a broken record, a defect.
 */
const washAdjusted = (
	book: Book,
	issuer: Issuer,
	shares: BigDecimal.BigDecimal,
	disallowed: BigDecimal.BigDecimal
): Book => {
	let left = shares
	let unplaced = disallowed
	const lots = Arr.reverse(
		Arr.map(Arr.reverse(lotsOf(book, issuer)), (lot): Lot => {
			if (!BigDecimal.isPositive(left)) {
				return lot
			}
			return Option.match(lot.holding, {
				onNone: () => lot,
				onSome: (holding) => {
					const rest = BigDecimal.subtract(left, BigDecimal.min(left, holding.shares))
					const kept = portion(unplaced, rest, left)
					const placed = BigDecimal.subtract(unplaced, kept)
					left = rest
					unplaced = kept
					return {
						...lot,
						holding: Option.some({ ...holding, cost: BigDecimal.sum(holding.cost, placed) })
					}
				}
			})
		})
	)
	if (!BigDecimal.isZero(left)) {
		throw new RangeError(
			`a statement washes ${BigDecimal.format(shares)} shares of ${issuer}, more than it holds`
		)
	}
	return {
		...withLots(book, issuer, lots),
		year: realizedIn(book.year, "short", disallowed),
		washed: BigDecimal.sum(book.washed, disallowed)
	}
}

/**
 * The book after one event of the ledger (§6.1): a deposit; a cash dividend, qualified, counted at the long-term rate; a
 * purchase opening a lot; a sale relieving the lots it names; a corporate action; or a wash the fold did not predict.
 */
export const applyEvent = (book: Book, law: TaxLaw, event: LedgerEvent): Book => {
	switch (event.kind) {
		case "deposit":
			return deposit(book, event.dollars)
		case "dividend":
			return dividend(book, event.dollars)
		case "bought":
			return buy(book, law, event)
		case "sold":
			return sellLots(book, law, event).book
		case "split":
			return split(book, event.issuer, event.issued, event.surrendered)
		case "wash":
			return washAdjusted(book, event.issuer, event.shares, event.disallowed)
	}
}

/** A book in a tax year: none until its first event opens one. */
type Folding = Readonly<{ book: Book; year: Option.Option<number> }>

/**
 * The book carried into `year`: every December 31 from its open year to `year` settles that year's tax, each once. An
 * event recorded after its own year was settled (a wash a statement shows in February) counts in the year still open,
 * since a settled year is never settled again.
 */
const into = (law: TaxLaw, folding: Folding, year: number): Folding =>
	Option.match(folding.year, {
		onNone: () => ({ book: folding.book, year: Option.some(year) }),
		onSome: (open) => {
			let book = folding.book
			for (let settling = open; settling < year; settling++) {
				book = settleYear(book, law)
			}
			return { book, year: Option.some(Math.max(open, year)) }
		}
	})

/**
 * The book the ledger's events make as it stands on `through`, folded in the order given (the order recorded): every
 * December 31 crossed, between two events or after the last one and up to `through`, settles its year's tax once, so a
 * year with no event still settles, and a book read in January holds no gains of the year before.
 */
export const fold = (law: TaxLaw, events: ReadonlyArray<LedgerEvent>, through: Day): Book => {
	let folding: Folding = { book: EMPTY_BOOK, year: Option.none() }
	for (const event of events) {
		const carried = into(law, folding, yearOf(event.day))
		folding = { ...carried, book: applyEvent(carried.book, law, event) }
	}
	return into(law, folding, yearOf(through)).book
}

const positive = (dollars: BigDecimal.BigDecimal) => BigDecimal.max(dollars, ZERO)

/** The long-term capital gains tax on `gains` stacked on the year's ordinary income, below and above the 20% line. */
const longTermTax = (law: TaxLaw, gains: BigDecimal.BigDecimal): BigDecimal.BigDecimal => {
	const room = law.longTermTop.pipe(BigDecimal.subtract(law.ordinaryTaxable), positive)
	return gains.pipe(
		BigDecimal.min(room),
		BigDecimal.multiply(law.longTermLow),
		BigDecimal.sum(
			gains.pipe(BigDecimal.subtract(room), positive, BigDecimal.multiply(law.longTermHigh))
		)
	)
}

/** A year's tax (negative for a refund), exact, and the capital loss it carries into the next, of each character. */
export type YearTax = Readonly<{ tax: BigDecimal.BigDecimal; carried: ByCharacter }>

/**
 * A year's tax on its capital position and qualified dividends (schedule D), exact: each character's net is its gains
 * less the loss carried in of that character; a net loss on one side offsets the other's gain; a net capital loss
 * offsets up to `lossOffset` of ordinary income at the ordinary rate. Short-term gains pay the ordinary rate and the
 * NIIT; long-term gains and dividends pay the long-term rates and the NIIT. What carries out is the Capital Loss
 * Carryover Worksheet's: a short-term loss carries what the offset and the long-term gain leave of it, and a long-term
 * loss what the short-term gain and the offset's rest, past the short-term loss, leave of it.
 */
export const yearTax = (law: TaxLaw, year: TaxYear): YearTax => {
	const short = BigDecimal.subtract(year.realized.short, year.carried.short)
	const long = BigDecimal.subtract(year.realized.long, year.carried.long)
	const net = BigDecimal.sum(short, long)
	const offset = net.pipe(BigDecimal.negate, positive, BigDecimal.min(law.lossOffset))
	const netShort = BigDecimal.isNegative(net)
		? ZERO
		: BigDecimal.isNegative(long)
			? net
			: positive(short)
	const netLong = BigDecimal.isNegative(net)
		? ZERO
		: BigDecimal.isNegative(short)
			? net
			: positive(long)
	const investment = BigDecimal.sum(netLong, year.dividends)
	const shortLoss = short.pipe(BigDecimal.negate, positive)
	const longLoss = long.pipe(BigDecimal.negate, positive)
	return {
		tax: BigDecimal.sumAll([
			offset.pipe(BigDecimal.multiply(law.ordinary), BigDecimal.negate),
			BigDecimal.multiply(netShort, BigDecimal.sum(law.ordinary, law.niit)),
			longTermTax(law, investment),
			BigDecimal.multiply(law.niit, investment)
		]),
		carried: {
			short: shortLoss.pipe(
				BigDecimal.subtract(offset),
				BigDecimal.subtract(positive(long)),
				positive
			),
			long: longLoss.pipe(
				BigDecimal.subtract(positive(short)),
				BigDecimal.subtract(offset.pipe(BigDecimal.subtract(shortLoss), positive)),
				positive
			)
		}
	}
}

/** A year's tax as it is paid: to the cent, halves away from zero. */
export const paid = (settled: YearTax): BigDecimal.BigDecimal =>
	BigDecimal.round(settled.tax, { scale: CENT_SCALE, mode: "half-from-zero" })

/**
 * The book after December 31: the year's tax is paid from (or its refund paid into) the side account, and the next
 * year opens with the loss this one carries out.
 */
export const settleYear = (book: Book, law: TaxLaw): Book => {
	const settled = yearTax(law, book.year)
	const tax = paid(settled)
	return {
		...book,
		side: BigDecimal.subtract(book.side, tax),
		taxPaid: BigDecimal.sum(book.taxPaid, tax),
		year: { ...EMPTY_YEAR, carried: settled.carried }
	}
}

/** The tax owed if everything were sold at `price` today, and the tax owed on this year as it stands. */
export type Liquidation = Readonly<{
	sellAll: BigDecimal.BigDecimal
	holdForever: BigDecimal.BigDecimal
}>

/** The year's tax if every lot were sold today at its price, and if nothing were. */
export const liquidation = (
	book: Book,
	law: TaxLaw,
	today: Day,
	price: (issuer: Issuer) => BigDecimal.BigDecimal
): Liquidation => {
	const sold = Arr.reduce(book.positions, book, (gains, position) =>
		Arr.reduce(openLots(book, position.issuer), gains, (realized, { holding }) =>
			realize(
				realized,
				law,
				today - holding.acquired,
				holding.shares.pipe(
					BigDecimal.multiply(price(position.issuer)),
					BigDecimal.subtract(holding.cost)
				)
			)
		)
	)
	return { sellAll: paid(yearTax(law, sold.year)), holdForever: paid(yearTax(law, book.year)) }
}

/** Which way a sale moves the year: realizing a gain (or none), or a loss. */
export const DIRECTIONS = ["gain", "loss"] as const

export type Direction = (typeof DIRECTIONS)[number]

/** The direction a sale at `gain` moves the year. */
export const directionOf = (gain: BigDecimal.BigDecimal): Direction =>
	BigDecimal.isNegative(gain) ? "loss" : "gain"

/** What a dollar of gain costs to realize today, of each character and in each direction (§4.2). */
export type TaxPrices = Readonly<Record<Character, Readonly<Record<Direction, number>>>>

/** One micro-dollar, the ledger's least amount, each way: the step a price reads the year's tax across. */
const STEPS: Readonly<Record<Direction, BigDecimal.BigDecimal>> = {
	gain: BigDecimal.make(1n, DOLLAR_SCALE),
	loss: BigDecimal.make(-1n, DOLLAR_SCALE)
}

/** The loss a year carries out, of both characters. */
const carriedOut = (settled: YearTax): BigDecimal.BigDecimal =>
	BigDecimal.sum(settled.carried.short, settled.carried.long)

/**
 * The day's tax prices, the price §4.3 charges a lot's gain at (§4.2), read off the year's own tax: the year's tax and
 * the loss it carries out are each stepped one micro-dollar of the character in the direction (up for a gain, down for
 * a loss), and their change per dollar is the price. A dollar more carried out is worth the long-term rate and the
 * NIIT, the least a carried loss saves when a later gain uses it, discounted at `carryDiscount` over the years the
 * whole carry takes to be used at `gainFlow` of the account's gains and the law's offset a year; a dollar of basis the
 * sale moves is worth `basisValue`. So the price has no case of its own: every region of schedule D, the carry's
 * characters and the offset included, is `yearTax`'s, and a year deep in carried loss prices its gains at what that
 * carry is worth, not at the year's rates. A lot's sale moves the year by its own gain, not one micro-dollar, so its
 * price is the year's slope where it stands: four numbers for the day.
 */
export const taxPrices = (
	law: TaxLaw,
	decision: Decision,
	year: TaxYear,
	account: BigDecimal.BigDecimal
): TaxPrices => {
	const settled = yearTax(law, year)
	const years =
		BigDecimal.toNumberUnsafe(carriedOut(settled)) /
		(decision.gainFlow * BigDecimal.toNumberUnsafe(account) +
			BigDecimal.toNumberUnsafe(law.lossOffset))
	const carryWorth =
		law.longTermLow.pipe(BigDecimal.sum(law.niit), BigDecimal.toNumberUnsafe) *
		Math.exp(-decision.carryDiscount * years)
	const priceOf = (character: Character, direction: Direction) => {
		const step = STEPS[direction]
		const moved = yearTax(law, realizedIn(year, character, step))
		const perDollar = (change: BigDecimal.BigDecimal) =>
			change.pipe(BigDecimal.divideUnsafe(step), BigDecimal.toNumberUnsafe)
		return (
			moved.tax.pipe(BigDecimal.subtract(settled.tax), perDollar) -
			carryWorth * carriedOut(moved).pipe(BigDecimal.subtract(carriedOut(settled)), perDollar) -
			decision.basisValue
		)
	}
	const along = (character: Character) => ({
		gain: priceOf(character, "gain"),
		loss: priceOf(character, "loss")
	})
	return { short: along("short"), long: along("long") }
}
