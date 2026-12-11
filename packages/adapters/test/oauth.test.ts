/**
 * An unattended run's sign-in (oauth.ts accessToken) fails as a typed error the bot turns into the oauth-expired alert,
 * never as a guess: no grant kept (ConsentNeeded, before any request); a refresh the server refuses for good
 * (ConsentRevoked, on invalid_grant or invalid_client) or for now (OAuthFailed). A successful refresh keeps the rotated
 * refresh token, or the kept one when the server sends none (RFC 6749 §6), and a refused one leaves the grant as it
 * was. Oracles: RFC 6749 §5.2 and §6.
 */
import { assert } from "@bjornpagen/testing/assert"
import { finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { Effect, Exit, Option, Ref, Schema } from "effect"
import {
	accessToken,
	ConsentNeeded,
	ConsentRevoked,
	type Grant,
	GrantStore,
	OAuthFailed,
	OAuthFetch,
	type Server
} from "#oauth.ts"
import { ROBINHOOD } from "#robinhood.ts"
import {
	grantStoreIn,
	refreshGen,
	refreshingServer,
	type Requests,
	ROTATED_REFRESH,
	STORED_GRANT,
	STORED_REFRESH
} from "#test/oauth.fixtures.ts"

export const signInFailsTyped = property.exhaust(finite(refreshGen), {
	box: "all 10 grant-refresh outcomes across stored grant states, token rotation, revocation codes, and transient failures",
	needs: {},
	situations: [
		"a kept grant refreshed",
		"a refresh token rotated",
		"a refresh token kept",
		"a grant revoked",
		"no grant"
	],
	check: (_resources, c) => (refresh) =>
		Effect.gen(function* () {
			const before: ReadonlyMap<Server, Grant> =
				refresh.grant === "kept" ? new Map([["robinhood", STORED_GRANT]]) : new Map()
			const cell = yield* Ref.make(before)
			const requests: Requests = []
			const signed = yield* Effect.exit(
				accessToken(ROBINHOOD).pipe(
					Effect.provideService(OAuthFetch, {
						fetchFn: Option.some(refreshingServer(refresh.answer, requests))
					}),
					Effect.provideService(GrantStore, grantStoreIn(cell))
				)
			)
			const failure = Exit.findErrorOption(signed)
			const after = Option.fromUndefinedOr((yield* Ref.get(cell)).get("robinhood"))
			if (refresh.grant === "missing") {
				c.note("no grant")
				assert.ok(
					Option.exists(failure, Schema.is(ConsentNeeded)),
					"no grant kept fails as ConsentNeeded before any refresh"
				)
				assert.deepEqual(requests, [], "nothing is sent without a kept grant")
				assert.ok(Option.isNone(after), "no grant is invented")
				return
			}
			c.note("a kept grant refreshed")
			switch (refresh.answer) {
				case "rotates":
				case "keeps": {
					c.note(refresh.answer === "rotates" ? "a refresh token rotated" : "a refresh token kept")
					assert.ok(Exit.isSuccess(signed), "a refresh the server grants signs in")
					assert.deepEqual(
						Option.map(after, (grant) => grant.refresh),
						Option.some(refresh.answer === "rotates" ? ROTATED_REFRESH : STORED_REFRESH),
						"the kept grant holds the refresh token the server left valid"
					)
					return
				}
				case "revoked":
				case "client-revoked":
					c.note("a grant revoked")
					assert.ok(
						Option.exists(failure, Schema.is(ConsentRevoked)),
						"a grant the server ended fails as ConsentRevoked"
					)
					break
				case "server-error":
					assert.ok(
						Option.exists(failure, Schema.is(OAuthFailed)),
						"a server error is OAuthFailed, which may pass"
					)
					break
			}
			assert.deepEqual(
				after,
				Option.some(STORED_GRANT),
				"a refused refresh leaves the grant as it was"
			)
		}),
	oracle: {
		kind: "specification",
		name: "RFC 6749 §5.2 and §6: a refresh keeps the grant the server left valid"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/oauth.ts",
			original: "\tif (Option.isNone(kept)) {",
			replacement: "\tif (Option.isSome(kept)) {",
			why: "A missing grant reads as a kept one, or a kept one as missing: the run signs in with nothing or never."
		},
		{
			file: "packages/adapters/src/oauth.ts",
			original: "\t\tOption.filter((found) => Arr.some(REVOKED, (revoked) => revoked === found)),",
			replacement: "\t\tOption.filter(() => false),",
			why: "A revoked grant reads as a passing failure, and the bot never asks for a new consent."
		},
		{
			file: "packages/adapters/src/oauth.ts",
			original: "\t\tonSome: (rotated) => rotated",
			replacement: "\t\tonSome: () => stored.refresh",
			why: "A rotated refresh token is dropped, so the next run refreshes with a dead one."
		}
	]
})
