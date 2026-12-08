import { OAuthFetchLive } from "@rdx25/adapters/oauth"
import { type Order, Robinhood, robinhoodLive } from "@rdx25/adapters/robinhood"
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

/** A purchase in another account of the login: the symbol, its day, the order's id and whether the bot placed it. */
type Purchase = Readonly<{ symbol: string; day: Day; order: string; bot: boolean }>

/** The purchases filled in another Robinhood account since a day: its buys, each marked as the bot's or not by its tag. */
export const brokerPurchases =
	(robinhood: Context.Service.Shape<typeof Robinhood>) => (number: string, since: Day) =>
		robinhood
			.orders(number, since)
			.pipe(Effect.mapBoth({ onFailure: (cause) => cause.message, onSuccess: purchasesOf }))

/** The purchases among a Robinhood account's orders: every buy that filled anything, the bot's own marked. */
export const purchasesOf = (orders: ReadonlyArray<Order>): ReadonlyArray<Purchase> =>
	Arr.flatMap(orders, (order) =>
		order.side === "buy" && Option.isSome(order.filled)
			? [
					{
						symbol: order.symbol,
						day: marketDayOf(order.created),
						order: order.id,
						bot: order.origin.kind === "agent"
					}
				]
			: []
	)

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
