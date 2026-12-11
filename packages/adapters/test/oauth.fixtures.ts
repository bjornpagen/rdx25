import { element, type Gen } from "@bjornpagen/testing/gen"
import type { FetchLike } from "@modelcontextprotocol/sdk/shared/transport.js"
import { type Json, jsonTextOf } from "@rdx25/json"
import { Effect, Option, Ref, String as Str } from "effect"
import { type Grant as Kept, GrantStore, type Server } from "#oauth.ts"

/** The authorization server the fake answers as. */
const ISSUER = "https://auth.robinhood.test"

/** The requests a fake server answered: each path, and each form or JSON body it was sent. */
export type Requests = Array<Readonly<{ path: string; body: string }>>

const answer = (status: number, body: Json): Promise<Response> =>
	jsonTextOf(body).pipe(
		Effect.map(
			(text) => new Response(text, { status, headers: { "content-type": "application/json" } })
		),
		Effect.runPromise
	)

/**
 * An authorization server for Robinhood's MCP endpoint, in process: it publishes its resource and server metadata,
 * registers any client, and grants a refresh token naming no scope, recording every request it answers.
 */
const fakeServer =
	(requests: Requests): FetchLike =>
	(url, init) => {
		const path = new URL(url).pathname
		const body =
			typeof init?.body === "string"
				? init.body
				: init?.body instanceof URLSearchParams
					? init.body.toString()
					: ""
		requests.push({ path, body })
		if (Str.startsWith("/.well-known/oauth-protected-resource")(path)) {
			return answer(200, {
				resource: "https://agent.robinhood.com/mcp/trading",
				authorization_servers: [ISSUER]
			})
		}
		if (path === "/.well-known/oauth-authorization-server") {
			return answer(200, {
				issuer: ISSUER,
				authorization_endpoint: `${ISSUER}/authorize`,
				token_endpoint: `${ISSUER}/token`,
				registration_endpoint: `${ISSUER}/register`,
				response_types_supported: ["code"],
				code_challenge_methods_supported: ["S256"],
				grant_types_supported: ["authorization_code", "refresh_token"]
			})
		}
		if (path === "/register") {
			return answer(201, {
				client_id: "rdx25-client",
				redirect_uris: ["http://127.0.0.1:8765/callback"]
			})
		}
		if (path === "/token") {
			return answer(200, {
				access_token: "access-1",
				token_type: "Bearer",
				refresh_token: "refresh-1",
				expires_in: 3600
			})
		}
		return answer(404, { error: "not_found" })
	}

/** How the authorization server answers a refresh: rotating the refresh token, keeping it, refusing, failing. */
const REFRESHES = ["rotates", "keeps", "revoked", "client-revoked", "server-error"] as const

/** Whether a grant is kept before a run: a consent's, or none. */
const GRANTS = ["kept", "missing"] as const

/** A refresh as an unattended run meets it: how the server answers, and whether a grant is kept. */
type Refresh = Readonly<{
	answer: (typeof REFRESHES)[number]
	grant: (typeof GRANTS)[number]
}>

/** Every refresh answer against a kept grant and against none. */
export const refreshGen: Gen<Refresh> = (source) => ({
	answer: source.draw(element(REFRESHES)),
	grant: source.draw(element(GRANTS))
})

/** The refresh token a consent stored, and the one a rotating server hands out. */
export const STORED_REFRESH = "refresh-1"
export const ROTATED_REFRESH = "refresh-2"

/** A grant as Robinhood's consent keeps it, its scope the server's default, unstated. */
export const STORED_GRANT: Kept = {
	issuer: ISSUER,
	client: { client_id: "rdx25-client" },
	refresh: STORED_REFRESH,
	scope: { kind: "unstated" }
}

/** Grants kept in memory, by server: a GrantStore over the cell it is given. */
export const grantStoreIn = (cell: Ref.Ref<ReadonlyMap<Server, Kept>>) =>
	GrantStore.of({
		read: (server) =>
			Ref.get(cell).pipe(Effect.map((kept) => Option.fromUndefinedOr(kept.get(server)))),
		keep: (server, grant) => Ref.update(cell, (kept) => new Map([...kept, [server, grant]]))
	})

/** The token endpoint's answer to a refresh, as `answer` names it. */
const refreshAnswer = (refresh: Refresh["answer"]): Promise<Response> => {
	switch (refresh) {
		case "rotates":
			return answer(200, {
				access_token: "access-2",
				token_type: "Bearer",
				refresh_token: ROTATED_REFRESH
			})
		case "keeps":
			return answer(200, { access_token: "access-2", token_type: "Bearer" })
		case "revoked":
			return answer(400, { error: "invalid_grant", error_description: "the refresh token expired" })
		case "client-revoked":
			return answer(401, { error: "invalid_client", error_description: "the client was revoked" })
		case "server-error":
			return answer(500, { error: "server_error" })
	}
}

/**
 * Robinhood's authorization server as a refresh meets it, in process: its metadata as fakeServer's, its token endpoint
 * answering as `refresh` names, every request recorded.
 */
export const refreshingServer =
	(refresh: Refresh["answer"], requests: Requests): FetchLike =>
	(url, init) => {
		const path = new URL(url).pathname
		if (path === "/token") {
			requests.push({ path, body: "" })
			return refreshAnswer(refresh)
		}
		return fakeServer(requests)(url, init)
	}
