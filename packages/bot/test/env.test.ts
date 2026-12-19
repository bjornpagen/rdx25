import { assert } from "@bjornpagen/testing/assert"
import { element, finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { ConfigProvider, Effect, Exit, Option } from "effect"
import { workerEnvironmentFor } from "#env.ts"
import { doorCases } from "#test/env.fixtures.ts"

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
					RDX25_RUN_URL: "https://rdx25-tick.example.test/",
					RDX25_LEDGER_URL: "wss://db.example.test/",
					...(kind === "other" ? { GOOGLE_WAGIE_SEND: mail } : {}),
					...(kind === "malformed" ? { GOOGLE_RDX25_SEND: { fetch: false } } : {}),
					...(kind === "dedicated" ? { GOOGLE_RDX25_SEND: mail } : {})
				}
				const waitUntil = () => assert.fail("unexpected background job")
				const env = yield* workerEnvironmentFor(bindings, waitUntil, "example.test").pipe(
					Effect.provideService(ConfigProvider.ConfigProvider, ConfigProvider.fromUnknown(bindings))
				)
				if (env.ledger.via.kind !== "gate") {
					return assert.fail("Worker needs its database gate")
				}
				assert.equal(env.ledger.via.waitUntil, waitUntil)
				assert.equal(env.ledger.via.endpoint, "https://db.example.test/")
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

export const ledgerDoor = property.exhaust(
	finite((source) => source.draw(element(doorCases))),
	{
		box: "Only the deployed zone's secure root database endpoint can receive the Worker gate credential",
		needs: {},
		situations: doorCases,
		check: (_resources, c) => (kind) =>
			Effect.gen(function* () {
				c.note(kind)
				const addresses = {
					refresh: "wss://db.team.example.test/",
					"cross-zone": "wss://db.other.test/",
					"both-wrong": "wss://db.other.test/",
					credentials: "wss://user@db.team.example.test/",
					path: "wss://db.team.example.test/other",
					scheme: "ws://db.team.example.test/",
					"wrong-worker": "wss://db.team.example.test/"
				}
				const bindings = {
					RDX25_GATE_SECRET: "test-only",
					RDX25_RUN_URL:
						kind === "wrong-worker"
							? "https://rdx25-other.team.example.test/"
							: kind === "both-wrong"
								? "https://rdx25-refresh.other.test/"
								: "https://rdx25-refresh.team.example.test/",
					...(kind === "missing" ? {} : { RDX25_LEDGER_URL: addresses[kind] })
				}
				const outcome = yield* workerEnvironmentFor(
					bindings,
					() => assert.fail("configuration started a job"),
					"team.example.test"
				).pipe(
					Effect.provideService(
						ConfigProvider.ConfigProvider,
						ConfigProvider.fromUnknown(bindings)
					),
					Effect.exit
				)
				if (kind !== "refresh") {
					return assert.ok(Exit.isFailure(outcome), "unexpected gate accepted")
				}
				if (Exit.isFailure(outcome) || outcome.value.ledger.via.kind !== "gate") {
					return assert.fail("valid refresh gate rejected")
				}
				assert.equal(outcome.value.ledger.via.endpoint, "https://db.team.example.test/")
			}),
		oracle: {
			kind: "specification",
			name: "The deployment binds one same-zone database URL for both Workers"
		},
		kept: [],
		kills: [
			{
				file: "packages/bot/src/env.ts",
				original: "Schema.Literal(`wss://db.${zone}/`)",
				replacement: "Schema.String",
				why: "A generic string would admit a database binding from another zone."
			}
		]
	}
)
