import { MARKET_ZONE } from "@rdx25/adapters/time"
import { SolverLive } from "@rdx25/qp"
import { DateTime, Effect, Layer } from "effect"
import { FetchHttpClient } from "effect/http"
import { workerEnvironment } from "#env.ts"
import { grantStoreLive } from "#grants.ts"
import { job } from "#job.ts"
import { gmailLayer } from "#mail.ts"
import { answer, configOf, dispatch } from "#run.ts"
import { ledgerStoreLive } from "#store.ts"

/** A scheduled event as Workers hands it: the instant its cron named, and a way to refuse the runtime's retry. */
type ScheduledController = Readonly<{ scheduledTime: number; noRetry: () => void }>

/**
 * The New York wall clock's hour and minute of the decision instant, 15:30 (§1.3). Workers' crons read UTC alone, so
 * the Worker is scheduled at 19:30 and at 20:30 UTC on weekdays, 15:30 in New York under daylight time and under
 * standard time, and the event whose instant reads 15:30 there runs; the other ends at once.
 *
 * @formatConstant the decision instant's wall clock in New York, as §1.3 states it
 */
const DECISION = { hour: 15, minute: 30 } as const

/** Whether an instant is the decision instant on New York's wall clock. */
const decides = (instant: DateTime.DateTime): boolean => {
	const parts = instant.pipe(DateTime.setZoneNamedUnsafe(MARKET_ZONE), DateTime.toParts)
	return parts.hour === DECISION.hour && parts.minute === DECISION.minute
}

/**
 * The ledger through cloudflare-gate under the bot's login, the grants kept in it, Gmail, the solver and fetch: every
 * service the job needs, from the Worker's bindings.
 */
type WorkerContext = Readonly<{ waitUntil: (promise: Promise<unknown>) => void }>
const servicesOf = (bindings: unknown, context: WorkerContext) =>
	workerEnvironment(bindings, (promise) => context.waitUntil(promise)).pipe(
		Effect.map((env) =>
			Layer.mergeAll(grantStoreLive, gmailLayer(env.gmail), SolverLive).pipe(
				Layer.provideMerge(ledgerStoreLive(env.ledger)),
				Layer.provideMerge(FetchHttpClient.layer)
			)
		),
		Layer.unwrap,
		Layer.provide(configOf(bindings))
	)

/**
 * The rdx25-tick Worker: its cron events, each sending the run (run.ts) when its instant is 15:30 in New York, and the
 * run's request, which the 15:30 job (job.ts) answers. The runtime never retries a cron event: a run that fails has sent
 * its alert, and the next run of the day is the owner's.
 */
export default {
	scheduled: (controller: ScheduledController, bindings: unknown) => {
		controller.noRetry()
		const instant = DateTime.makeUnsafe(controller.scheduledTime)
		if (!decides(instant)) {
			return Effect.runPromise(
				Effect.log(`${DateTime.formatIso(instant)} is not 15:30 in New York; nothing runs`)
			)
		}
		return Effect.runPromise(
			dispatch.pipe(Effect.provide(Layer.merge(FetchHttpClient.layer, configOf(bindings))))
		)
	},
	fetch: (request: Request, bindings: unknown, context: WorkerContext) =>
		Effect.runPromise(
			answer(request, Effect.scoped(job)).pipe(
				Effect.provide(Layer.merge(servicesOf(bindings, context), configOf(bindings)))
			)
		)
}
