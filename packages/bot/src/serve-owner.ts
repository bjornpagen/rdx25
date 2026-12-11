import { createServer } from "node:http"
import * as NodeHttpServer from "@effect/platform-node/NodeHttpServer"
import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import { ownerHttpHandler, ownerLayer } from "@rdx25/ledger/owner"
import { Config, Console, Effect, Layer } from "effect"
import { HttpEffect, HttpServer } from "effect/http"
import { ownerEnvironment } from "#env.ts"

/**
 * Heartbeat interval for Grizzle SSE streams, in milliseconds.
 *
 * @limitKind derived
 * @owner the owner HTTP door (packages/bot/src/serve-owner.ts)
 * @unit milliseconds
 * @scope one open SSE connection from @rdx25/cli
 * @derivation keeps loopback proxies and HTTP clients alive well inside standard 60 s idle timeouts
 * @from standard 60 s HTTP keepalive timeout
 */
const HEARTBEAT_MS = 30_000

/**
 * Default loopback port for the Grizzle HTTP door consumed by `@rdx25/cli`.
 *
 * @formatConstant loopback TCP port shared with packages/ledger/scripts/cli-owner.config.json
 */
const DEFAULT_PORT = 4195

/**
 * Local loopback HTTP server serving Grizzle's `Owner` login for the Grizzle-generated `@rdx25/cli` (`rdx25`).
 * Runs over Unix socket peer auth (parrotlet SSH forward).
 */
const program = Effect.scoped(
	Effect.gen(function* () {
		const env = yield* ownerEnvironment
		const port = yield* Config.Port("RDX25_HTTP_PORT").pipe(Config.withDefault(DEFAULT_PORT))
		const layers = yield* Layer.build(ownerLayer(env.ledger, 2))
		const handler = yield* Effect.provide(ownerHttpHandler(HEARTBEAT_MS), layers)
		const serverLayer = NodeHttpServer.layer(createServer, { host: "127.0.0.1", port })
		const serverServices = yield* Layer.build(serverLayer)
		yield* HttpEffect.fromWebHandler(handler).pipe(
			HttpServer.serveEffect(),
			Effect.provide(serverServices)
		)
		yield* Console.log(`rdx25 Grizzle HTTP door listening on http://127.0.0.1:${String(port)}`)
		return yield* Effect.never
	})
)

NodeRuntime.runMain(program)
