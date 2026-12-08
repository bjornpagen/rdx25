import { ConfigProvider, Effect, Exit, Redacted } from "effect"
import { HttpClient, HttpClientRequest } from "effect/http"
import { runRoute } from "#env.ts"

/** A Worker's bindings as the configuration its services and its run read. */
export const configOf = (bindings: unknown) =>
	ConfigProvider.layer(ConfigProvider.fromUnknown(bindings))

/**
 * The cron's one request: the run, sent to the Worker's own name, failing when the run's answer is not 2xx. Cloudflare
 * connects a run that a cron started to no door of the zone: its requests carry the account's workers.dev subdomain as
 * their upstream zone, which the doors' firewall refuses, and on that path Cloudflare checks the origin's certificate
 * against no custom origin trust store, so a door answers 526. A request that reached the Worker through its own name in
 * the zone is the zone's, and its requests reach the doors. So the cron sends this one request, under the Worker's gate
 * secret, and the job runs in the answer to it; the zone's firewall admits that name only from the account's cron runs,
 * and the Worker admits only its gate secret.
 */
export const dispatch = Effect.gen(function* () {
	const route = yield* runRoute
	const http = yield* HttpClient.HttpClient
	yield* HttpClient.filterStatusOk(http).execute(
		HttpClientRequest.post(route.url).pipe(
			HttpClientRequest.bearerToken(Redacted.value(route.secret))
		)
	)
	yield* Effect.log("the run answered")
}).pipe(Effect.tapCause((cause) => Effect.logError("the run did not answer 2xx", cause)))

/** The SHA-256 of a text, which a comparison reads in place of the text so it takes the same time for every text. */
const digestOf = (text: string) =>
	Effect.promise(() => crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))).pipe(
		Effect.map((digest) => new Uint8Array(digest))
	)

/** Whether a request carries the Worker's gate secret as its bearer token, compared digest to digest. */
const admits = (request: Request) =>
	Effect.gen(function* () {
		const route = yield* runRoute
		const presented = yield* digestOf(request.headers.get("authorization") ?? "")
		const expected = yield* digestOf(`Bearer ${Redacted.value(route.secret)}`)
		return presented.reduce((differ, byte, at) => differ | (byte ^ (expected[at] ?? 0)), 0) === 0
	})

/** An admitted run's answer: the job, 204 when it ends and 500 when it fails, having logged its whole cause. */
export const ran = <E, R>(job: Effect.Effect<void, E, R>) =>
	Effect.exit(job.pipe(Effect.tapCause((cause) => Effect.logError("the run failed", cause)))).pipe(
		Effect.map((ended) => new Response(null, { status: Exit.isSuccess(ended) ? 204 : 500 }))
	)

/**
 * The answer to the run's request: 404 to anything but a POST under the gate secret, which reaches no service; otherwise
 * the run's.
 */
export const answer = <E, R>(request: Request, job: Effect.Effect<void, E, R>) =>
	Effect.gen(function* () {
		if (request.method !== "POST" || !(yield* admits(request))) {
			return new Response(null, { status: 404 })
		}
		return yield* ran(job)
	})
