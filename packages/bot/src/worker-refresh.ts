import { secLive } from "@rdx25/adapters/sec"
import { render } from "@rdx25/emails/templates"
import { refreshView } from "@rdx25/emails/views"
import { refreshLayer } from "@rdx25/ledger/ingest"
import { Effect, Layer } from "effect"
import { FetchHttpClient } from "effect/http"
import { secUserAgent, workerEnvironment } from "#env.ts"
import { gmailLayer, Mailer } from "#mail.ts"
import { refreshFacts } from "#refresh.ts"
import { answer, configOf, dispatch } from "#run.ts"

/** A scheduled event as Workers hands it, as far as the refresh reads it: a way to refuse the runtime's retry. */
type ScheduledController = Readonly<{ noRetry: () => void }>

/**
 * The ledger through the database gate under the refresh's login, SEC under the configured User-Agent, Gmail and fetch: every
 * service the refresh needs, from the Worker's bindings.
 */
type WorkerContext = Readonly<{ waitUntil: (promise: Promise<unknown>) => void }>
const servicesOf = (bindings: unknown, context: WorkerContext) =>
	Layer.unwrap(
		Effect.gen(function* () {
			const env = yield* workerEnvironment(bindings, (promise) => context.waitUntil(promise))
			const userAgent = yield* secUserAgent
			return Layer.mergeAll(
				secLive({ userAgent }),
				gmailLayer(env.gmail),
				refreshLayer(env.ledger)
			).pipe(Layer.provideMerge(FetchHttpClient.layer))
		})
	).pipe(Layer.provide(configOf(bindings)))

/**
 * One refresh (§3.3): SEC's facts of every candidate into the ledger, then the review emailed only when it names an
 * issuer to review, so a day with nothing to correct sends nothing. A refresh that fails is logged whole and sends no
 * email: the tick goes on with the last refresh and alerts once it is older than a quarter.
 */
const refreshJob = Effect.gen(function* () {
	const { review, email } = yield* refreshFacts
	if (review.disagreements.length + review.uncounted.length === 0) {
		return yield* Effect.log("the refresh names no issuer to review: nothing sent")
	}
	const mailer = yield* Mailer
	const rendered = yield* render(refreshView(review))
	yield* mailer
		.send(email.from, email.to, rendered)
		.pipe(
			Effect.catchTag("GmailFailed", (error) =>
				Effect.logError(`refresh review email failed at ${error.step}`)
			)
		)
}).pipe(Effect.tapCause((cause) => Effect.logError("the refresh failed", cause)))

/**
 * The rdx25-refresh Worker: each cron event sends the run (run.ts), which one refresh answers. The runtime never retries
 * a cron event; the next weekday's reads again.
 */
export default {
	scheduled: (controller: ScheduledController, bindings: unknown) => {
		controller.noRetry()
		return Effect.runPromise(
			dispatch.pipe(Effect.provide(Layer.merge(FetchHttpClient.layer, configOf(bindings))))
		)
	},
	fetch: (request: Request, bindings: unknown, context: WorkerContext) =>
		Effect.runPromise(
			answer(request, Effect.scoped(refreshJob)).pipe(
				Effect.provide(Layer.merge(servicesOf(bindings, context), configOf(bindings)))
			)
		)
}
