import { array, boolean, element, type Gen, int, oneOf, subset } from "@bjornpagen/testing/gen"
import {
	addDays,
	type Book,
	type Cik,
	type Day,
	dayOf,
	type Issuer,
	issuerOfCik,
	LotId,
	Ticker
} from "@rdx25/core/model"
import type { DecidedDay, Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Option } from "effect"
import {
	bookOf,
	CIKS,
	cents,
	decidedOf,
	type DrawnLot,
	ISSUERS,
	millionths
} from "#test/bot.fixtures.ts"

/** The first day the drawn fills are for. */
const FIRST = Option.getOrThrow(dayOf("2026-05-01"))

/** The three issuers the drawn days trade. */
const TRADED = Arr.take(CIKS, 3)

/** The ticker the fixtures trade an issuer through. */
const tickerOf = (cik: Cik): Ticker => Ticker.make(`T${cik}`)

/** Every fixture issuer's ticker. */
export const TICKERS: ReadonlyMap<Issuer, Ticker> = new Map(
	Arr.map(CIKS, (cik) => [issuerOfCik(cik), tickerOf(cik)] as const)
)

/**
 * One order of a drawn day: its day, its issuer and side, its 15:30 mid, and, when it filled, its shares and fill price
 * up to 1% either side of the mid; and whether the ledger holds the day's decision of it.
 */
type DrawnOrder = Readonly<{
	day: Day
	cik: Cik
	side: "buy" | "sell"
	mid: BigDecimal.BigDecimal
	fill: Option.Option<
		Readonly<{
			shares: BigDecimal.BigDecimal
			price: BigDecimal.BigDecimal
			notional: BigDecimal.BigDecimal
		}>
	>
	decided: boolean
}>

/** The fill events the log holds of a drawn order: a purchase's lot, or a sale relieving one lot or two. */
const eventsOf = (order: DrawnOrder, at: number, split: boolean): ReadonlyArray<Recorded> =>
	Option.match(order.fill, {
		onNone: () => [],
		onSome: ({ shares, price, notional }): ReadonlyArray<Recorded> => {
			if (order.side === "buy") {
				return [
					{
						kind: "Bought",
						lot: LotId.make(`event ${String(at)}`),
						day: order.day,
						cik: order.cik,
						shares,
						price,
						notional,
						fees: cents(0)
					}
				]
			}
			const first = split ? BigDecimal.make(1n, 6) : shares
			return [
				{
					kind: "Sold",
					order: `order-${String(at)}`,
					day: order.day,
					cik: order.cik,
					price,
					notional,
					fees: cents(0),
					lots: split
						? [
								{ lot: LotId.make(`lot ${String(at)}-0`), shares: first },
								{
									lot: LotId.make(`lot ${String(at)}-1`),
									shares: BigDecimal.subtract(shares, first)
								}
							]
						: [{ lot: LotId.make(`lot ${String(at)}-0`), shares: first }]
				}
			]
		}
	})

/**
 * One to thirty days of the bot's orders, oldest first, as often more than twenty as not: each day up to one order of
 * each of three issuers, either side, its mid in cents; on all but a quiet day the first order filled and each other
 * now and then, in millionths of a share up to 1% either side of the mid, a sale's fill now and
 * then over two lots, and now and then a day whose decision the ledger does not hold an order of; the log's events of
 * those fills beside a lot adopted and a split, which are no fills; and the decisions the ledger holds.
 */
export const fillsGen: Gen<
	Readonly<{
		orders: ReadonlyArray<DrawnOrder>
		history: ReadonlyArray<Recorded>
		decided: ReadonlyArray<DecidedDay>
	}>
> = (source) => {
	const days = Arr.map(
		Array.from({ length: source.draw(oneOf([int(1, 20), int(21, 30)])) }, (_, at) =>
			addDays(FIRST, at)
		),
		(day) => {
			const quiet = source.draw(int(0, 5)) === 0
			return {
				day,
				orders: Arr.map(
					source.draw(subset(TRADED, { min: quiet ? 0 : 1, max: TRADED.length })),
					(cik, at): DrawnOrder => {
						const mid = source.draw(int(2000, 40_000))
						const shares = source.draw(int(2, 100_000_000))
						const off = source.draw(int(-100, 100))
						return {
							day,
							cik,
							side: source.draw(element(["buy", "sell"] as const)),
							mid: cents(mid),
							fill:
								!quiet && (at === 0 || source.draw(boolean))
									? Option.some({
											shares: millionths(shares),
											price: BigDecimal.make(BigInt(mid * (10_000 + off)), 6),
											notional: BigDecimal.round(
												BigDecimal.multiply(
													millionths(shares),
													BigDecimal.make(BigInt(mid * (10_000 + off)), 6)
												),
												{ scale: 6, mode: "half-even" }
											)
										})
									: Option.none(),
							decided: source.draw(int(0, 5)) > 0
						}
					}
				)
			}
		}
	)
	const orders = Arr.flatMap(days, (day) => day.orders)
	const noise: ReadonlyArray<Recorded> = source.draw(boolean)
		? [
				{
					kind: "Adopted",
					lot: LotId.make("adopted"),
					acquired: FIRST,
					cik: Arr.getUnsafe(TRADED, 0),
					shares: millionths(1_000_000),
					cost: cents(10_000)
				},
				{ kind: "Split", day: FIRST, cik: Arr.getUnsafe(TRADED, 1), issued: 2n, surrendered: 1n }
			]
		: []
	return {
		orders,
		history: [
			...noise,
			...Arr.flatMap(orders, (order, at) => eventsOf(order, at, source.draw(boolean)))
		],
		decided: Arr.map(days, (day) => {
			const held = Arr.filter(day.orders, (order) => order.decided)
			return decidedOf(
				day.day,
				"trade",
				Arr.flatMap(held, (order) =>
					order.side === "buy" ? [{ cik: order.cik, dollars: cents(5_000), mid: order.mid }] : []
				),
				Arr.flatMap(held, (order) =>
					order.side === "sell"
						? [
								{
									cik: order.cik,
									reason: "harvest" as const,
									mid: order.mid,
									parts: [[{ lot: LotId.make(`lot ${order.cik}`), shares: millionths(1) }]] as const
								}
							]
						: []
				),
				new Map()
			)
		})
	}
}

/**
 * Target weights of some of the six issuers, a book of lots of some of them in millionths of a share, a price in cents
 * of each issuer now and then missing, and the account's total in cents.
 */
export const heldWeightsGen: Gen<
	Readonly<{
		targets: ReadonlyArray<readonly [Issuer, number]>
		lots: ReadonlyArray<DrawnLot>
		book: Book
		prices: ReadonlyMap<Issuer, BigDecimal.BigDecimal>
		total: BigDecimal.BigDecimal
	}>
> = (source) => {
	const targets = Arr.map(
		source.draw(subset(ISSUERS, { min: 0, max: ISSUERS.length })),
		(issuer) => [issuer, source.draw(int(1, 100)) / 100] as const
	)
	const lots = Arr.map(
		source.draw(array((inner) => inner.draw(int(0, ISSUERS.length - 1)), { min: 0, max: 6 })),
		(at, place): DrawnLot => ({
			id: LotId.make(`lot ${String(place)}`),
			issuer: Arr.getUnsafe(ISSUERS, at),
			bought: FIRST,
			shares: millionths(source.draw(int(1, 100_000_000))),
			cost: cents(source.draw(int(100, 10_000_000)))
		})
	)
	return {
		targets,
		lots,
		book: bookOf(lots, cents(0)),
		prices: new Map(
			Arr.flatMap(ISSUERS, (issuer) =>
				source.draw(int(0, 5)) > 0 ? [[issuer, cents(source.draw(int(100, 100_000)))] as const] : []
			)
		),
		total: cents(source.draw(int(1_000_000, 50_000_000)))
	}
}

/** The drawn orders that filled, each with its fill. */
export const filledOf = (orders: ReadonlyArray<DrawnOrder>) =>
	Arr.flatMap(orders, (order) =>
		order.fill.pipe(
			Option.map((fill) => ({ order, fill })),
			Option.toArray
		)
	)
