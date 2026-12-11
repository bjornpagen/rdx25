import { OAuthFetchLive } from "@rdx25/adapters/oauth"
import {
	acquiresUnderlying,
	type OptionOrder,
	optionOrderPhaseOf,
	type Order,
	orderPhaseOf,
	type Origin,
	Robinhood,
	robinhoodLive
} from "@rdx25/adapters/robinhood"
import { marketDayOf } from "@rdx25/adapters/time"
import { type Cik, type Day, Ticker } from "@rdx25/core/model"
import type { Universe } from "@rdx25/core/universe"
import { Array as Arr, Context, DateTime, Effect, Layer, Option, String as Str } from "effect"
import { tickersAs, universeAs } from "#identity.ts"
import type { Settings } from "#settings.ts"
import { liveUniverse } from "#universe.ts"

/**
 * Everything a run reads from outside: the trading day (in New York) and the decision instant, the broker, the universe
 * and each ticker's CIK.
 */
export type World = Readonly<{
	day: Day
	now: DateTime.Utc
	robinhood: Context.Service.Shape<typeof Robinhood>
	universe: Universe
	ciks: ReadonlyMap<Ticker, Cik>
}>

/** The CIK a symbol the broker writes trades for, or none when the universe does not know it. */
export const cikOfSymbol = (ciks: ReadonlyMap<Ticker, Cik>, symbol: string): Option.Option<Cik> =>
	Option.fromUndefinedOr(ciks.get(Ticker.make(symbol)))

/**
 * How another account of the login is shown in the day's gates and emails: by its number's last four. The account's
 * number is its identity; this is only its name for the owner.
 */
export const accountName = (number: string): string => `Robinhood …${Str.takeRight(number, 4)}`

/** A wash-relevant acquisition (equity buy or acquiring option leg) in an account of the login. */
export type Acquisition = Readonly<{
	symbol: string
	day: Day
	order: string
	filled: boolean
	origin: Origin
}>

/** A wash-relevant equity sale in another taxable account of the login (filled or still working). */
export type OutsideSale = Readonly<{ symbol: string; day: Day }>

/** An account's recent and currently open equity and equity-option orders, deduped by id. */
export type AccountActivity = Readonly<{
	orders: ReadonlyArray<Order>
	options: ReadonlyArray<OptionOrder>
}>

const dedupeById = <A extends Readonly<{ id: string }>>(
	items: ReadonlyArray<A>
): ReadonlyArray<A> => {
	const seen = new Set<string>()
	const unique: Array<A> = []
	for (const item of items) {
		if (!seen.has(item.id)) {
			seen.add(item.id)
			unique.push(item)
		}
	}
	return unique
}

/** Reads recent (since `since`) and currently working equity and equity-option orders for one Robinhood account. */
export const brokerActivity =
	(robinhood: Context.Service.Shape<typeof Robinhood>) => (number: string, since: Day) =>
		Effect.all(
			{
				recent: robinhood.orders(number, since),
				open: robinhood.openOrders(number),
				recentOptions: robinhood.optionOrders(number, since),
				openOptions: robinhood.openOptionOrders(number)
			},
			{ concurrency: "unbounded" }
		).pipe(
			Effect.mapBoth({
				onFailure: (cause) => cause.message,
				onSuccess: ({ recent, open, recentOptions, openOptions }): AccountActivity => ({
					orders: dedupeById([...recent, ...open]),
					options: dedupeById([...recentOptions, ...openOptions])
				})
			})
		)

/**
 * Every wash-sale acquisition in an account's activity (§6.3): every filled or still-working equity buy, plus every
 * filled or still-working equity option order opening a long call or short put. Working orders take `today` because
 * they may fill at any moment.
 */
export const acquisitionsOf = (
	activity: AccountActivity,
	today: Day
): ReadonlyArray<Acquisition> => [
	...Arr.flatMap(activity.orders, (order): ReadonlyArray<Acquisition> => {
		const open = orderPhaseOf(order).kind === "open"
		const filled = Option.isSome(order.filled)
		return order.side === "buy" && (filled || open)
			? [
					{
						symbol: order.symbol,
						day: open ? today : marketDayOf(order.created),
						order: order.id,
						filled,
						origin: order.origin
					}
				]
			: []
	}),
	...Arr.flatMap(activity.options, (option): ReadonlyArray<Acquisition> => {
		if (!acquiresUnderlying(option)) {
			return []
		}
		const open = optionOrderPhaseOf(option).kind === "open"
		return [
			{
				symbol: option.symbol,
				day: open ? today : marketDayOf(option.created),
				order: option.id,
				filled: !open,
				origin: option.origin
			}
		]
	})
]

/**
 * Every equity sale in another taxable account's orders (§6.3): filled or still working, so the bot never buys an
 * issuer within 30 days of a sale that may have realized a loss in another taxable account.
 */
export const taxableSalesOf = (
	orders: ReadonlyArray<Order>,
	today: Day
): ReadonlyArray<OutsideSale> =>
	Arr.flatMap(orders, (order) => {
		const open = orderPhaseOf(order).kind === "open"
		const filled = Option.isSome(order.filled)
		return order.side === "sell" && (filled || open)
			? [{ symbol: order.symbol, day: open ? today : marketDayOf(order.created) }]
			: []
	})

/**
 * The run's world at the decision instant, its live session held for the enclosing scope: the broker through the grant
 * the ledger holds, and the universe of the day, from the latest SEC refresh on or before it under the edition in
 * force. The two depend on nothing of one another, so they are reached at once.
 */
export const worldOf = Effect.fn("rdx25.bot.world")(function* (
	now: DateTime.Utc,
	settings: Settings
) {
	const day = marketDayOf(now)
	const { broker, read } = yield* Effect.all(
		{
			broker: Layer.build(robinhoodLive.pipe(Layer.provide(OAuthFetchLive))),
			read: liveUniverse(day, settings)
		},
		{ concurrency: "unbounded" }
	)
	const world: World = {
		day,
		now,
		robinhood: Context.get(broker, Robinhood),
		universe: universeAs(settings.identities, read),
		ciks: tickersAs(settings.identities, read)
	}
	return world
})
