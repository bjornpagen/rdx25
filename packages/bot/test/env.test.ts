import { assert } from "@bjornpagen/testing/assert"
import { element, finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { ConfigProvider, Effect, Option } from "effect"
import { workerEnvironment } from "#env.ts"

export const workerMailIsolation = property.exhaust(
	finite((source) => source.draw(element(["absent", "other", "malformed", "dedicated"] as const))),
	{
		box: "every combination of missing, cross-app, malformed and dedicated Gmail bindings",
		needs: {},
		situations: ["absent", "other", "malformed", "dedicated"],
		check: (_resources, c) => (kind) =>
			Effect.gen(function* () {
				c.note(kind)
				const mail = { fetch: () => assert.fail("reading configuration must not send mail") }
				const bindings = {
					RDX25_GATE_SECRET: "test-only",
					...(kind === "other" ? { GOOGLE_WAGIE_SEND: mail } : {}),
					...(kind === "malformed" ? { GOOGLE_RDX25_SEND: { fetch: false } } : {}),
					...(kind === "dedicated" ? { GOOGLE_RDX25_SEND: mail } : {})
				}
				const waitUntil = () => assert.fail("unexpected background job")
				const env = yield* workerEnvironment(bindings, waitUntil).pipe(
					Effect.provideService(ConfigProvider.ConfigProvider, ConfigProvider.fromUnknown(bindings))
				)
				if (env.ledger.via.kind !== "gate") {
					return assert.fail("Worker needs its database gate")
				}
				assert.equal(env.ledger.via.waitUntil, waitUntil)
				assert.equal(env.ledger.database, "rdx25")
				assert.equal(Option.isSome(env.gmail), kind === "dedicated")
				if (Option.isSome(env.gmail)) {
					assert.equal(env.gmail.value, mail)
				}
			}),
		oracle: {
			kind: "specification",
			name: "Only the dedicated binding enables mail, independently of the ledger"
		},
		kept: [],
		kills: [
			{
				file: "packages/bot/src/env.ts",
				original: "Option.some(candidate)",
				replacement: "Option.none()",
				why: "Dropping the dedicated binding disables delivery on a configured Worker."
			}
		]
	}
)
