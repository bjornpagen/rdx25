import { assert } from "@bjornpagen/testing/assert"
import { boolean, finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { ConfigProvider, Effect, Option } from "effect"
import { workerEnvironment } from "#env.ts"

export const workerMailBinding = property.exhaust(
	finite((source) => source.draw(boolean)),
	{
		box: "Worker environments with and without a Cloudflare OIDC binding",
		needs: {},
		situations: ["bound", "absent"],
		check: (_resources, c) => (bound) =>
			Effect.gen(function* () {
				c.note(bound ? "bound" : "absent")
				const oidc = { getToken: () => Promise.resolve("test-only") }
				const bindings = {
					RDX25_GATE_SECRET: "test-only",
					GOOGLE_MAIL_ACCOUNT: "sender@example.invalid",
					GOOGLE_WIF_PROVIDER: "test-only",
					...(bound ? { GOOGLE_OIDC: oidc } : {})
				}
				const env = yield* workerEnvironment(bindings, () =>
					assert.fail("unexpected background job")
				).pipe(
					Effect.provideService(ConfigProvider.ConfigProvider, ConfigProvider.fromUnknown(bindings))
				)
				assert.equal(Option.isSome(env.gmail.oidc), bound)
				if (Option.isSome(env.gmail.oidc)) {
					assert.equal(env.gmail.oidc.value, oidc)
				}
			}),
		oracle: {
			kind: "specification",
			name: "The Gmail client receives the original Cloudflare RPC binding when present"
		},
		kept: [],
		kills: [
			{
				file: "packages/bot/src/env.ts",
				original: "Option.some(candidate)",
				replacement: "Option.some({ getToken: () => candidate.getToken.call(candidate) })",
				why: "Cloudflare resolves call as a second RPC method instead of invoking getToken."
			}
		]
	}
)
