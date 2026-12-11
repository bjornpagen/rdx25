import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { marketDayOf } from "@rdx25/adapters/time"
import { addDays, isoOf } from "@rdx25/core/model"
import { Array as Arr, DateTime, Effect, Layer, Option, Order, Schema } from "effect"
import { FetchHttpClient } from "effect/http"
import { ownerEnvironment } from "#env.ts"
import { adoptionOf } from "#events.ts"
import { grantStoreLive } from "#grants.ts"
import { accountLots, agenticAccount } from "#observe.ts"
import { readSettings } from "#settings.ts"
import { LedgerStore, ledgerStoreLive, refusalOf } from "#store.ts"
import { cikOfSymbol, worldOf } from "#world.ts"

/** The ledger already holds events: adoption starts a ledger, it never adds to one. */
export class LedgerNotEmpty extends Schema.TaggedError<
	LedgerNotEmpty,
	{ readonly brand: unique symbol }
>()("LedgerNotEmpty", { events: Schema.Finite }) {}

/** A broker lot or day the ledger cannot record (a symbol outside the universe, a lot still syncing, a rule it breaks). */
export class AdoptionRefused extends Schema.TaggedError<
	AdoptionRefused,
	{ readonly brand: unique symbol }
>()("AdoptionRefused", { message: Schema.String }) {}

/** A loss sale may still wash on its day and the 30 after it (§4.1). */
const WASH_LOOKBACK = 31

/**
 * `node packages/bot/src/adopt.ts`: starts an empty ledger from the account as the broker holds it (§10 cutover, and
 * before a recorded day's first tick), in one write: each tax lot adopted at its cost on the day it was acquired, oldest
 * first; the cash stays the broker's, which every tick reads. It refuses a ledger that holds anything, a lot still
 * syncing its cost, and an account that sold anything in the wash window, whose loss the ledger could not know to wash.
 */
const program = Effect.gen(function* () {
	const now = yield* DateTime.now
	const day = marketDayOf(now)
	const settings = yield* readSettings(day)
	const world = yield* worldOf(now, settings)
	const store = yield* LedgerStore
	const before = yield* store.history
	if (before.length > 0) {
		return yield* LedgerNotEmpty.make({ events: before.length })
	}
	const account = yield* agenticAccount(world.robinhood)
	const sold = yield* world.robinhood.orders(account, addDays(world.day, -WASH_LOOKBACK))
	if (Arr.some(sold, (order) => order.side === "sell" && Option.isSome(order.filled))) {
		return yield* AdoptionRefused.make({
			message: `a sale filled in the last ${String(WASH_LOOKBACK)} days may still wash, a loss the ledger would not know of: adopt once it is past`
		})
	}
	const lots = yield* accountLots(world.robinhood, account)
	const placed = yield* Effect.forEach(
		Arr.sort(
			lots,
			Order.mapInput(Order.Number, (lot: (typeof lots)[number]) =>
				lot.basis.kind === "synced" ? lot.basis.acquired : world.day
			)
		),
		(lot) =>
			Effect.fromOption(cikOfSymbol(world.ciks, lot.symbol)).pipe(
				Effect.mapBoth({
					onSuccess: (cik) => [lot, cik] as const,
					onFailure: () => AdoptionRefused.make({ message: `${lot.symbol} is not in the universe` })
				})
			)
	)
	const adoption = adoptionOf(placed)
	switch (adoption.kind) {
		case "syncing":
			return yield* AdoptionRefused.make({
				message: `lot ${adoption.lot} is still syncing its cost: adopt once the broker states it`
			})
		case "empty":
			return yield* Effect.log("the account holds no lot: nothing to adopt")
		case "events": {
			const outcome = yield* store.record(adoption.events)
			if (outcome.kind !== "accepted") {
				return yield* AdoptionRefused.make({
					message: Option.getOrElse(refusalOf(outcome), () => "the ledger already held it")
				})
			}
			return yield* Effect.log(`adopted ${String(lots.length)} lots on ${isoOf(world.day)}`)
		}
	}
})

const LedgerLive = ownerEnvironment.pipe(
	Effect.map((env) => ledgerStoreLive(env.ledger)),
	Layer.unwrap
)

program.pipe(
	Effect.scoped,
	Effect.provide(
		grantStoreLive.pipe(
			Layer.provideMerge(LedgerLive),
			Layer.provideMerge(Layer.merge(NodeServices.layer, FetchHttpClient.layer))
		)
	),
	NodeRuntime.runMain
)
