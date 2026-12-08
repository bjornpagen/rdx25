import { element, type Gen } from "@bjornpagen/testing/gen"
import { type Json, jsonTextOf } from "@rdx25/json"
import { Effect, Option, Ref } from "effect"
import { HttpClient, HttpClientResponse } from "effect/http"
import type { GmailRoute } from "#gmail.ts"

/** Outcomes exercised against the Cloudflare `oidc_tokens` → Google WIF → Gmail chain. */
const OUTCOMES = ["ok", "oidc-unbound", "oidc-empty", "oidc-throws", "sts-error"] as const

/** One outcome drawn for the keyless Gmail send property. */
type Outcome = (typeof OUTCOMES)[number]

/** Draws every outcome of the keyless Gmail chain. */
export const outcomeGen: Gen<Outcome> = (source) => source.draw(element(OUTCOMES))

const PROVIDER =
	"//iam.googleapis.com/projects/588814737134/locations/global/workloadIdentityPools/front/providers/cloudflare"

const ACCOUNT = "rdx25-mail@bjornpagen-workers.iam.gserviceaccount.com"

const jsonAnswer = (status: number, body: Json) =>
	Effect.map(
		jsonTextOf(body),
		(text) => new Response(text, { status, headers: { "content-type": "application/json" } })
	)

/** An in-process HttpClient recording every host visited by `sendGmail` and answering the Google endpoints. */
export const googleClient = (
	outcome: Outcome,
	hosts: Ref.Ref<ReadonlyArray<string>>
): HttpClient.HttpClient =>
	HttpClient.make((request) =>
		Effect.gen(function* () {
			const url = new URL(request.url)
			yield* Ref.update(hosts, (prev) => [...prev, url.host])
			if (request.url === "https://sts.googleapis.com/v1/token") {
				const raw =
					outcome === "sts-error"
						? yield* jsonAnswer(403, { error: "unauthorized_client" })
						: yield* jsonAnswer(200, { access_token: "fed-tok" })
				return HttpClientResponse.fromWeb(request, raw)
			}
			if (
				request.url ===
				`https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${ACCOUNT}:signJwt`
			) {
				const raw = yield* jsonAnswer(200, { signedJwt: "signed-jwt" })
				return HttpClientResponse.fromWeb(request, raw)
			}
			if (request.url === "https://oauth2.googleapis.com/token") {
				const raw = yield* jsonAnswer(200, { access_token: "gmail-tok" })
				return HttpClientResponse.fromWeb(request, raw)
			}
			if (request.url === "https://gmail.googleapis.com/gmail/v1/users/me/messages/send") {
				const raw = yield* jsonAnswer(200, { id: "msg-1" })
				return HttpClientResponse.fromWeb(request, raw)
			}
			const raw = yield* jsonAnswer(404, { error: "unexpected_endpoint" })
			return HttpClientResponse.fromWeb(request, raw)
		})
	)

/** A GmailRoute backed by a test `OidcTokenBinding` behaving according to `outcome`. */
export const routeOf = (outcome: Outcome): GmailRoute => ({
	oidc:
		outcome === "oidc-unbound"
			? Option.none()
			: Option.some({
					getToken: () =>
						outcome === "oidc-throws"
							? Promise.reject(new Error("oidc binding unavailable"))
							: Promise.resolve(outcome === "oidc-empty" ? "" : "cf.oidc.jwt")
				}),
	provider: PROVIDER,
	account: ACCOUNT
})
