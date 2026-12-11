import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { firstOfYear, isoOf } from "@rdx25/core/model"
import { Array as Arr, Effect, Layer, Option } from "effect"
import { FetchHttpClient } from "effect/http"
import { ownerEnvironment } from "#env.ts"
import { type Fault, ranOf, shadowOf } from "#shadow.ts"
import { LedgerStore, ledgerStoreLive } from "#store.ts"

/** Every run the ledger holds: none is older than the epoch the ledger counts its days from. */
const EVERY_RUN = firstOfYear(1970)

const faultLine = (fault: Fault): string => {
	switch (fault.kind) {
		case "held":
			return `${isoOf(fault.day)} held: ${Arr.join(fault.gates, "; ")}`
		case "crashed":
			return `${isoOf(fault.day)} crashed at ${fault.stage}`
		case "unfinished":
			return `${isoOf(fault.day)} unfinished: no run of it recorded an end`
		case "missed":
			return `${isoOf(fault.day)} missed: no run`
	}
}

/**
 * `pnpm --filter @rdx25/bot shadow`: the shadow weeks as the ledger records them (§10), read only: the days decided and
 * closed, the orders decided, every held, crashed, unfinished or missed weekday, and the clean streak, the days decided
 * since the last of them. The owner goes live, and later turns approvals off, on a clean stretch of it.
 */
const program = Effect.gen(function* () {
	const store = yield* LedgerStore
	const runs = yield* store.runs(EVERY_RUN)
	const days = Arr.dedupe(Arr.map(runs, (run) => run.day))
	const ran = yield* Effect.forEach(
		days,
		(day) =>
			Effect.map(store.day(day), (record) =>
				ranOf(
					day,
					Arr.filter(runs, (run) => run.day === day),
					record.decided
				)
			),
		{ concurrency: "unbounded" }
	)
	yield* Arr.match(ran, {
		onEmpty: () => Effect.log("no runs in the ledger"),
		onNonEmpty: (some) =>
			Effect.gen(function* () {
				const shadow = shadowOf(some)
				yield* Effect.log(
					`shadow ${isoOf(shadow.from)} to ${isoOf(shadow.through)}: ${String(shadow.decided)} days decided, ${String(shadow.closed)} closed, ${String(shadow.orders)} orders decided`
				)
				yield* Effect.forEach(shadow.faults, (fault) => Effect.logWarning(faultLine(fault)), {
					discard: true
				})
				yield* shadow.clean.since.pipe(
					Option.match({
						onNone: () => "clean: no day decided since the last fault",
						onSome: (since) =>
							`clean: ${String(shadow.clean.days)} days decided since ${isoOf(since)}, none held, crashed or missed`
					}),
					Effect.log
				)
			})
	})
})

program.pipe(
	Effect.scoped,
	Effect.provide(
		ownerEnvironment.pipe(
			Effect.map((env) => ledgerStoreLive(env.ledger)),
			Layer.unwrap,
			Layer.provideMerge(Layer.merge(NodeServices.layer, FetchHttpClient.layer))
		)
	),
	NodeRuntime.runMain
)
