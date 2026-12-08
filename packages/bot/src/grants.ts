import { type Grant, GrantStore, GrantStoreFailed, type Server } from "@rdx25/adapters/oauth"
import type { Grant as Kept } from "@rdx25/ledger/ledger"
import { Array as Arr, Effect, Layer, Option } from "effect"
import { GrantKey, grantKeyLive, open, seal } from "#seal.ts"
import { LedgerStore, refusalOf } from "#store.ts"

/** Where a grant's sealed field is kept: its server and the field, the associated data it is sealed under. */
const fieldOf = (server: Server, name: "refresh" | "secret") => `${server} ${name}`

/**
 * A grant as the ledger keeps it: the refresh token and the client's secret sealed under the grant key, the client's
 * secret apart, and the scopes the grant names, none when unstated.
 */
const keptOf = Effect.fn("rdx25.grant.kept")(function* (server: Server, grant: Grant) {
	const kept: Kept = {
		issuer: grant.issuer,
		client: grant.client.client_id,
		secret: yield* Effect.transposeOption(
			Option.map(Option.fromUndefinedOr(grant.client.client_secret), (secret) =>
				seal(fieldOf(server, "secret"), secret)
			)
		),
		refresh: yield* seal(fieldOf(server, "refresh"), grant.refresh),
		scopes: grant.scope.kind === "named" ? Arr.fromIterable(grant.scope.scopes) : []
	}
	return kept
})

/** A grant as the ledger holds it, opened: a grant naming no scope is one whose scope went unstated. */
const grantOf = Effect.fn("rdx25.grant.opened")(function* (server: Server, kept: Kept) {
	const secret = yield* Effect.transposeOption(
		Option.map(kept.secret, (sealed) => open(fieldOf(server, "secret"), sealed))
	)
	const grant: Grant = {
		issuer: kept.issuer,
		client: Option.match(secret, {
			onNone: () => ({ client_id: kept.client }),
			onSome: (opened) => ({ client_id: kept.client, client_secret: opened })
		}),
		refresh: yield* open(fieldOf(server, "refresh"), kept.refresh),
		scope: Arr.isReadonlyArrayNonEmpty(kept.scopes)
			? { kind: "named", scopes: new Set(kept.scopes) }
			: { kind: "unstated" }
	}
	return grant
})

/**
 * The grants in the ledger, through the bot's login, sealed under the grant key (RDX25_GRANT_KEY): a refused write
 * fails with the laws it broke, and a field that does not open fails naming it.
 */
export const grantStoreLive = Layer.effect(
	GrantStore,
	Effect.gen(function* () {
		const store = yield* LedgerStore
		const key = yield* GrantKey
		return GrantStore.of({
			read: (server) =>
				store.heldGrant.pipe(
					Effect.mapError((failed) => GrantStoreFailed.make({ server, message: failed.message })),
					Effect.flatMap((held) =>
						Effect.transposeOption(
							Option.map(held, (kept) =>
								grantOf(server, kept).pipe(
									Effect.mapError((failed) =>
										GrantStoreFailed.make({ server, message: `${failed.field}: ${failed.message}` })
									)
								)
							)
						)
					),
					Effect.provideService(GrantKey, key)
				),
			keep: (server, grant) =>
				keptOf(server, grant).pipe(
					Effect.mapError((failed) =>
						GrantStoreFailed.make({ server, message: `${failed.field}: ${failed.message}` })
					),
					Effect.flatMap((kept) =>
						store
							.grant(server, kept)
							.pipe(
								Effect.mapError((failed) =>
									GrantStoreFailed.make({ server, message: failed.message })
								)
							)
					),
					Effect.flatMap((written) =>
						Option.match(refusalOf(written), {
							onNone: () => Effect.void,
							onSome: (refusal) =>
								Effect.fail(
									GrantStoreFailed.make({ server, message: `the ledger refused it: ${refusal}` })
								)
						})
					),
					Effect.provideService(GrantKey, key)
				)
		})
	})
).pipe(Layer.provide(grantKeyLive))
