import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { marketDayOf } from "@rdx25/adapters/time"
import { IsoDay, isoOf, Ticker } from "@rdx25/core/model"
import { gateLine } from "@rdx25/emails/views"
import { Array as Arr, DateTime, Effect, Layer, Option, Schema } from "effect"
import { FetchHttpClient } from "effect/http"
import { commandArguments } from "#args.ts"
import { ownerEnvironment } from "#env.ts"
import { splitEventOf } from "#events.ts"
import { grantStoreLive } from "#grants.ts"
import { accountLots, agenticAccount, brokerLotsOf } from "#observe.ts"
import { readSettings } from "#settings.ts"
import { splitChecked } from "#split.ts"
import { LedgerStore, ledgerStoreLive, refusalOf } from "#store.ts"
import { worldOf } from "#world.ts"

/** A split the ledger does not record: a ticker outside the universe, a ratio it refuses, lots it leaves apart. */
export class SplitRefused extends Schema.TaggedError<
	SplitRefused,
	{ readonly brand: unique symbol }
>()("SplitRefused", { message: Schema.String }) {}

/** A count of shares a split issues or surrenders: a whole number above zero. */
const ShareCount = Schema.BigIntFromString.check(Schema.isGreaterThanBigInt(0n))

/** The command's arguments: the ticker, the day the split took effect, and the new shares issued for old surrendered. */
const SplitArguments = Schema.Tuple([Ticker, IsoDay, ShareCount, ShareCount])

/**
 * `node packages/bot/src/record-split.ts <ticker> <YYYY-MM-DD> <issued> <surrendered>`: records a split no broker tool
 * reports (`NVDA 2024-06-10 10 1` is ten for one, `1 10` one for ten). It reads the broker's lots of the Agentic
 * account and appends the split only when it turns the ledger's lots of the issuer from apart into the broker's; it
 * refuses one that leaves them apart and records nothing when they already agree. Run it on a held day whose reconcile
 * names the issuer, before the next tick.
 */
const program = Effect.gen(function* () {
	const [ticker, day, issued, surrendered] =
		yield* Schema.decodeUnknownEffect(SplitArguments)(commandArguments())
	const now = yield* DateTime.now
	const today = marketDayOf(now)
	const settings = yield* readSettings(today)
	const world = yield* worldOf(now, settings)
	const store = yield* LedgerStore
	const cik = yield* Effect.fromOption(Option.fromUndefinedOr(world.ciks.get(ticker))).pipe(
		Effect.mapError(() => SplitRefused.make({ message: `${ticker} is not in the universe` }))
	)
	const split = splitEventOf(cik, day, issued, surrendered)
	const account = yield* agenticAccount(world.robinhood)
	const lots = yield* accountLots(world.robinhood, account)
	const history = yield* store.history
	const checked = splitChecked(
		{ law: settings.policy.tax, identities: settings.identities },
		{
			history,
			brokerLots: brokerLotsOf(lots, world.ciks),
			through: world.day
		},
		split
	)
	switch (checked.kind) {
		case "agreed-before":
			return yield* Effect.log(`${ticker}'s lots already agree with the broker's: nothing recorded`)
		case "apart":
			return yield* SplitRefused.make({
				message: Arr.join(Arr.map(checked.failures, gateLine), "; ")
			})
		case "agrees": {
			const outcome = yield* store.record([checked.event])
			const refused = refusalOf(outcome)
			if (Option.isSome(refused)) {
				return yield* SplitRefused.make({ message: `the ledger refused it: ${refused.value}` })
			}
			return yield* Effect.log(
				`recorded ${ticker}'s ${String(issued)} for ${String(surrendered)} split of ${isoOf(day)}`
			)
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
