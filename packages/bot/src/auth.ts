import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import * as NodeTerminal from "@effect/platform-node/NodeTerminal"
import {
	beginConsent,
	completeConsent,
	OAuthFetchLive,
	registeredClient
} from "@rdx25/adapters/oauth"
import { ROBINHOOD } from "@rdx25/adapters/robinhood"
import { Console, Effect, Layer, String as Str, Terminal } from "effect"
import { FetchHttpClient } from "effect/http"
import { ownerEnvironment } from "#env.ts"
import { grantStoreLive } from "#grants.ts"
import { ledgerStoreLive } from "#store.ts"

/**
 * `node packages/bot/src/auth.ts`: Robinhood's one-time interactive consent. It registers a client once, prints the
 * consent URL, reads the `code` the person pastes from the redirect, exchanges it, refuses a grant without a refresh
 * token, and keeps the grant in the ledger, where the tick refreshes it unattended.
 */
const program = Effect.gen(function* () {
	const server = ROBINHOOD
	const registered = yield* registeredClient(server)
	const consent = yield* beginConsent(server, registered)
	yield* Console.log(
		`Open this URL, approve, and paste the code the redirect to ${server.redirect.href} carries:`
	)
	yield* Console.log(consent.url.href)
	const terminal = yield* Terminal.Terminal
	const line = yield* terminal.readLine
	const code = Str.trim(line)
	yield* completeConsent(server, consent, code)
	yield* Console.log("robinhood: consent kept in the ledger")
})

const GrantsLive = grantStoreLive.pipe(
	Layer.provide(
		ownerEnvironment.pipe(
			Effect.map((env) => ledgerStoreLive(env.ledger)),
			Layer.unwrap
		)
	)
)

program.pipe(
	Effect.provide(
		Layer.mergeAll(GrantsLive, OAuthFetchLive, NodeTerminal.layer).pipe(
			Layer.provideMerge(Layer.merge(NodeServices.layer, FetchHttpClient.layer))
		)
	),
	NodeRuntime.runMain
)
