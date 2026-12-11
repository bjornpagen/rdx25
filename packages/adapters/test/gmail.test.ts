/**
 * Keyless Gmail sending (gmail.ts sendGmail) calls the Worker's Cloudflare `oidc_tokens` binding directly and
 * exchanges its JWT at Google STS without reaching any third-party issuer endpoint; an empty or rejected OIDC token
 * fails as `GmailFailed` before touching STS, and an STS error fails as `GmailFailed` naming Google's token service.
 * Oracle: Google Cloud Workload Identity Federation token exchange (RFC 8693) and Cloudflare `oidc_tokens` contract.
 */
import { assert } from "@bjornpagen/testing/assert"
import { finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { Effect, Exit, Option, Ref, Schema } from "effect"
import { HttpClient } from "effect/http"
import { GmailFailed, sendGmail } from "#gmail.ts"
import { googleClient, outcomeGen, routeOf } from "#test/gmail.fixtures.ts"

export const gmailUsesCloudflareOidc = property.exhaust(finite(outcomeGen), {
	box: "all 5 Cloudflare OIDC / Google STS outcomes (success, missing binding, empty token, binding rejection, STS refusal)",
	needs: {},
	situations: [
		"sent through Cloudflare oidc_tokens and Google STS",
		"a Worker without the binding fails typed before STS",
		"empty OIDC token refused before STS",
		"OIDC binding rejection fails typed before STS",
		"STS refusal fails typed"
	],
	check: (_resources, c) => (outcome) =>
		Effect.gen(function* () {
			const hosts = yield* Ref.make<ReadonlyArray<string>>([])
			const sent = yield* Effect.exit(
				sendGmail(routeOf(outcome), "hello@bjornpagen.com", ["hello@bjornpagen.com"], {
					subject: "rdx25 test",
					html: "<p>hi</p>",
					text: "hi"
				}).pipe(Effect.provideService(HttpClient.HttpClient, googleClient(outcome, hosts)))
			)
			const visited = yield* Ref.get(hosts)
			const failure = Exit.findErrorOption(sent)
			switch (outcome) {
				case "ok":
					c.note("sent through Cloudflare oidc_tokens and Google STS")
					assert.ok(Exit.isSuccess(sent), "valid OIDC token and Google chain sends the email")
					assert.deepEqual(
						visited,
						[
							"sts.googleapis.com",
							"iamcredentials.googleapis.com",
							"oauth2.googleapis.com",
							"gmail.googleapis.com"
						],
						"requests go straight to Google STS, IAM Credentials, OAuth2 and Gmail"
					)
					return
				case "oidc-unbound":
					c.note("a Worker without the binding fails typed before STS")
					assert.ok(
						Option.exists(failure, Schema.is(GmailFailed)),
						"a Worker without the binding fails as GmailFailed"
					)
					assert.deepEqual(visited, [], "no HTTP call happens without the binding")
					return
				case "oidc-empty":
					c.note("empty OIDC token refused before STS")
					assert.ok(
						Option.exists(failure, Schema.is(GmailFailed)),
						"an empty OIDC token fails as GmailFailed"
					)
					assert.deepEqual(visited, [], "no HTTP call happens when getToken returns empty")
					return
				case "oidc-throws":
					c.note("OIDC binding rejection fails typed before STS")
					assert.ok(
						Option.exists(failure, Schema.is(GmailFailed)),
						"a rejected getToken fails as GmailFailed"
					)
					assert.deepEqual(visited, [], "no HTTP call happens when getToken rejects")
					return
				case "sts-error":
					c.note("STS refusal fails typed")
					assert.ok(
						Option.exists(
							failure,
							(error) => Schema.is(GmailFailed)(error) && error.step === "Google's token service"
						),
						"an STS error fails as GmailFailed naming Google's token service"
					)
					assert.deepEqual(visited, ["sts.googleapis.com"], "chain stops at STS refusal")
					return
			}
		}),
	oracle: {
		kind: "specification",
		name: "Cloudflare Workers oidc_tokens + Google STS RFC 8693 token exchange"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/gmail.ts",
			original: '\tyield* sendViaEmail(route, from, to, message, { boundaryPrefix: "rdx25" })',
			replacement: "",
			why: "Skipping sendViaEmail drops all Gmail delivery and silently succeeds even when the OIDC binding is missing or STS refuses."
		}
	]
})
