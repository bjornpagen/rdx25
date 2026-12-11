import {
	discoverOAuthServerInfo,
	exchangeAuthorization,
	refreshAuthorization,
	registerClient,
	startAuthorization
} from "@modelcontextprotocol/sdk/client/auth.js"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js"
import type { FetchLike } from "@modelcontextprotocol/sdk/shared/transport.js"
import type { Json } from "@rdx25/json"
import {
	Array as Arr,
	Context,
	Effect,
	Layer,
	Option,
	Redacted,
	Schema,
	SchemaGetter,
	Semaphore,
	String as Str
} from "effect"

/** Scopes as OAuth writes them: one text, the scopes separated by spaces (RFC 6749 §3.3). */
const scopeText = (scopes: ReadonlySet<string>): string => Arr.join(Arr.fromIterable(scopes), " ")

/** A set of OAuth scopes, read once from the space-separated text OAuth writes and written back as that text. */
export const Scopes = Schema.String.pipe(
	Schema.decodeTo(Schema.ReadonlySet(Schema.String), {
		decode: SchemaGetter.transform(
			(text: string): ReadonlySet<string> =>
				new Set(Arr.filter(Str.split(" ")(text), Str.isNonEmpty))
		),
		encode: SchemaGetter.transform(scopeText)
	})
)

export type Scopes = typeof Scopes.Type

/** The servers the bot holds a grant from: the broker alone. */
const SERVERS = ["robinhood"] as const

/** A server the bot holds a grant from. */
export type Server = (typeof SERVERS)[number]

/**
 * An MCP server the bot signs in to: its name, its endpoint, the resource indicator its tokens are bound to (RFC 8707),
 * and the redirect the one-time consent returns to. Its consent names no scope, which leaves the grant to the server's
 * default; the flow never calls the MCP SDK's `auth()`, which would ask for every scope the server advertises.
 */
export type McpServer = Readonly<{
	name: Server
	url: URL
	resource: URL
	redirect: URL
}>

/** The redirect of the one-time consent: a loopback address nothing listens on, whose `code` the person pastes back. */
export const CONSENT_REDIRECT = new URL("http://127.0.0.1:8765/callback")

/** Discovery, registration or a token request failed at the authorization server. */
export class OAuthFailed extends Schema.TaggedError<
	OAuthFailed,
	{ readonly brand: unique symbol }
>()("OAuthFailed", { server: Schema.String, step: Schema.String, message: Schema.String }) {}

/** The grant carries no refresh token, so the unattended tick could not stay signed in: consent asks for offline_access. */
export class NoRefreshToken extends Schema.TaggedError<
	NoRefreshToken,
	{ readonly brand: unique symbol }
>()("NoRefreshToken", { server: Schema.String }) {}

/** No grant is kept for the server: `node packages/bot/src/auth.ts <server>` runs its consent once. */
export class ConsentNeeded extends Schema.TaggedError<
	ConsentNeeded,
	{ readonly brand: unique symbol }
>()("ConsentNeeded", { server: Schema.String, message: Schema.String }) {}

/** The grant store could not read or keep a server's grant. */
export class GrantStoreFailed extends Schema.TaggedError<
	GrantStoreFailed,
	{ readonly brand: unique symbol }
>()("GrantStoreFailed", { server: Schema.String, message: Schema.String }) {}

/**
 * The authorization server refused the stored grant (RFC 6749 §5.2: `invalid_grant`, `invalid_client` or
 * `unauthorized_client`): the refresh token expired or was revoked, or the client was. Only a new consent signs in again.
 */
export class ConsentRevoked extends Schema.TaggedError<
	ConsentRevoked,
	{ readonly brand: unique symbol }
>()("ConsentRevoked", { server: Schema.String, code: Schema.String, message: Schema.String }) {}

/** An MCP connection or tool call failed, or the tool answered with an error. */
export class McpFailed extends Schema.TaggedError<McpFailed, { readonly brand: unique symbol }>()(
	"McpFailed",
	{
		server: Schema.String,
		tool: Schema.String,
		message: Schema.String
	}
) {}

/**
 * How the SDK's OAuth steps reach the network: its own fetch (`none`), or a fetch the caller gives, which a property
 * gives so no request leaves the process.
 */
export class OAuthFetch extends Context.Service<
	OAuthFetch,
	Readonly<{ fetchFn: Option.Option<FetchLike> }>
>()("@rdx25/adapters/oauth/OAuthFetch") {}

/** The SDK's own fetch, for the live bot. */
export const OAuthFetchLive = Layer.succeed(OAuthFetch, { fetchFn: Option.none() })

const fetchOptions = (fetching: Context.Service.Shape<typeof OAuthFetch>) =>
	Option.match(fetching.fetchFn, { onNone: () => ({}), onSome: (fetchFn) => ({ fetchFn }) })

/** A registered client as a grant keeps it: dynamic client registration runs once and its client is reused. */
const RegisteredClient = Schema.Struct({
	client_id: Schema.String,
	client_secret: Schema.optionalKey(Schema.String)
})

type RegisteredClient = typeof RegisteredClient.Type

/**
 * The scope a grant holds: the scopes the server named, or unstated when its answer named none (RFC 6749 §5.1).
 */
export type GrantedScope =
	| Readonly<{ kind: "named"; scopes: Scopes }>
	| Readonly<{ kind: "unstated" }>

/**
 * A server's standing grant as a consent or a refresh leaves it: the authorization server it registered with, the
 * registered client, the refresh token and the scope granted. No access token is kept: every run refreshes, which both
 * keeps the session alive and proves the refresh holds unattended (§9 check 4).
 */
export type Grant = Readonly<{
	issuer: string
	client: RegisteredClient
	refresh: string
	scope: GrantedScope
}>

/**
 * Where the grants live: a server's grant read, none when no consent was ever kept for it, and a server's grant kept
 * whole, the one a consent or a refresh left replacing the one before it. The live bot keeps them in its ledger.
 */
export class GrantStore extends Context.Service<
	GrantStore,
	Readonly<{
		read: (server: Server) => Effect.Effect<Option.Option<Grant>, GrantStoreFailed>
		keep: (server: Server, kept: Grant) => Effect.Effect<void, GrantStoreFailed>
	}>
>()("@rdx25/adapters/oauth/GrantStore") {}

/** A token answer as the SDK returns it, read for what the flow needs. */
const Granted = Schema.Struct({
	access_token: Schema.String,
	refresh_token: Schema.optionalKey(Schema.String),
	scope: Schema.optionalKey(Scopes)
})

/** A grant's scope as the server's answer states it. */
const grantedScope = (granted: Option.Option<Scopes>): GrantedScope =>
	Option.match(granted, {
		onNone: (): GrantedScope => ({ kind: "unstated" }),
		onSome: (scopes): GrantedScope => ({ kind: "named", scopes })
	})

const step = (server: McpServer, name: string) => (cause: unknown) =>
	OAuthFailed.make({ server: server.name, step: name, message: String(cause) })

/** What the one-time consent hands from its first half to its second: the client, the PKCE verifier and the server's issuer. */
export type Consent = Readonly<{
	url: URL
	issuer: string
	client: RegisteredClient
	verifier: string
}>

const discover = Effect.fn("rdx25.adapters.oauth.discover")(function* (server: McpServer) {
	const fetching = yield* OAuthFetch
	return yield* Effect.tryPromise({
		try: () => discoverOAuthServerInfo(server.url, fetchOptions(fetching)),
		catch: step(server, "discovery")
	})
})

/**
 * The first half of the one-time consent (§8.3): discovers the server's authorization server, registers a client
 * unless one is already registered with it (dynamic client registration, once), and builds the consent URL with PKCE
 * S256 and the resource indicator.
 */
export const beginConsent = Effect.fn("rdx25.adapters.oauth.beginConsent")(function* (
	server: McpServer,
	registered: Option.Option<RegisteredClient>
) {
	const fetching = yield* OAuthFetch
	const info = yield* discover(server)
	const issuer = info.authorizationServerUrl
	const metadata = Option.fromUndefinedOr(info.authorizationServerMetadata)
	const metadataOption = Option.match(metadata, {
		onNone: () => ({}),
		onSome: (found) => ({ metadata: found })
	})
	const client = yield* Option.match(registered, {
		onSome: (known) => Effect.succeed(known),
		onNone: () =>
			Effect.tryPromise({
				try: () =>
					registerClient(issuer, {
						...metadataOption,
						...fetchOptions(fetching),
						clientMetadata: {
							client_name: "rdx25",
							redirect_uris: [String(server.redirect)],
							grant_types: ["authorization_code", "refresh_token"],
							response_types: ["code"],
							token_endpoint_auth_method: "none"
						}
					}),
				catch: step(server, "registration")
			}).pipe(
				Effect.flatMap(Schema.decodeUnknownEffect(RegisteredClient)),
				Effect.mapError(step(server, "registration"))
			)
	})
	const started = yield* Effect.tryPromise({
		try: () =>
			startAuthorization(issuer, {
				...metadataOption,
				clientInformation: client,
				redirectUrl: server.redirect,
				resource: server.resource
			}),
		catch: step(server, "authorization")
	})
	const consent: Consent = {
		url: started.authorizationUrl,
		issuer,
		client,
		verifier: started.codeVerifier
	}
	return consent
})

const readGrant = Effect.fn("rdx25.adapters.oauth.readGrant")(function* (server: McpServer) {
	const store = yield* GrantStore
	const kept = yield* store.read(server.name)
	if (Option.isNone(kept)) {
		return yield* ConsentNeeded.make({
			server: server.name,
			message: `no grant is kept for ${server.name}`
		})
	}
	return kept.value
})

/** The client a previous consent registered, if a grant is kept: a second consent registers no new client. */
export const registeredClient = Effect.fn("rdx25.adapters.oauth.registeredClient")(function* (
	server: McpServer
) {
	const store = yield* GrantStore
	const kept = yield* store.read(server.name)
	return Option.map(kept, (grant) => grant.client)
})

const admitGrant = Effect.fn("rdx25.adapters.oauth.admitGrant")(function* (
	server: McpServer,
	answer: unknown
) {
	const granted = yield* Schema.decodeUnknownEffect(Granted)(answer).pipe(
		Effect.mapError(step(server, "token"))
	)
	return { granted, scope: grantedScope(Option.fromUndefinedOr(granted.scope)) }
})

/**
 * The second half of the one-time consent: exchanges the code the redirect carried for tokens, refuses a grant without
 * a refresh token, and keeps the grant.
 */
export const completeConsent = Effect.fn("rdx25.adapters.oauth.completeConsent")(function* (
	server: McpServer,
	consent: Consent,
	code: string
) {
	const fetching = yield* OAuthFetch
	const store = yield* GrantStore
	const info = yield* discover(server)
	const answer = yield* Effect.tryPromise({
		try: () =>
			exchangeAuthorization(consent.issuer, {
				...Option.match(Option.fromUndefinedOr(info.authorizationServerMetadata), {
					onNone: () => ({}),
					onSome: (metadata) => ({ metadata })
				}),
				...fetchOptions(fetching),
				clientInformation: consent.client,
				authorizationCode: code,
				codeVerifier: consent.verifier,
				redirectUri: server.redirect,
				resource: server.resource
			}),
		catch: step(server, "exchange")
	})
	const { granted, scope } = yield* admitGrant(server, answer)
	if (granted.refresh_token === undefined) {
		return yield* NoRefreshToken.make({ server: server.name })
	}
	yield* store.keep(server.name, {
		issuer: consent.issuer,
		client: consent.client,
		refresh: granted.refresh_token,
		scope
	})
	return scope
})

/** The OAuth error codes that mean the stored grant or client is gone for good (RFC 6749 §5.2). */
const REVOKED = ["invalid_grant", "invalid_client", "unauthorized_client"] as const

/**
 * A refresh's failure: ConsentRevoked when the authorization server answered one of the codes that end a grant (the
 * SDK's OAuthError carries it as `errorCode`), OAuthFailed for anything else, which may pass on its own.
 */
const refused = (server: McpServer) => (cause: unknown) => {
	const code =
		typeof cause === "object" && cause !== null && "errorCode" in cause
			? Option.some(String(cause.errorCode))
			: Option.none()
	return code.pipe(
		Option.filter((found) => Arr.some(REVOKED, (revoked) => revoked === found)),
		Option.match({
			onNone: () => step(server, "refresh")(cause),
			onSome: (found) =>
				ConsentRevoked.make({ server: server.name, code: found, message: String(cause) })
		})
	)
}

/**
 * Every failure that means the bot is signed out of a server until the owner consents again: the bot turns each into
 * the `oauth-expired` alert.
 */
export const SignInLost = Schema.Union([ConsentNeeded, ConsentRevoked, NoRefreshToken])

export type SignInLost = typeof SignInLost.Type

/**
 * A fresh access token for an unattended run: refreshes with the kept refresh token and keeps the rotated refresh
 * token when the server rotates it; a server that sends none keeps the kept one valid (RFC 6749 §6).
 */
export const accessToken = Effect.fn("rdx25.adapters.oauth.accessToken")(function* (
	server: McpServer
) {
	const fetching = yield* OAuthFetch
	const store = yield* GrantStore
	const stored = yield* readGrant(server)
	const info = yield* discover(server)
	const answer = yield* Effect.tryPromise({
		try: () =>
			refreshAuthorization(stored.issuer, {
				...Option.match(Option.fromUndefinedOr(info.authorizationServerMetadata), {
					onNone: () => ({}),
					onSome: (metadata) => ({ metadata })
				}),
				...fetchOptions(fetching),
				clientInformation: stored.client,
				refreshToken: stored.refresh,
				resource: server.resource
			}),
		catch: refused(server)
	})
	const { granted, scope } = yield* admitGrant(server, answer)
	const refresh = Option.match(Option.fromUndefinedOr(granted.refresh_token), {
		onNone: () => stored.refresh,
		onSome: (rotated) => rotated
	})
	yield* store.keep(server.name, { ...stored, refresh, scope })
	return Redacted.make(granted.access_token)
})

/** One MCP tool call: a tool's name and arguments in, its answer out, before any Schema reads it. */
export type McpPort = Readonly<{
	call: (tool: string, args: Readonly<Record<string, Json>>) => Effect.Effect<unknown, McpFailed>
}>

const ToolAnswer = Schema.Struct({
	isError: Schema.optionalKey(Schema.Boolean),
	structuredContent: Schema.optionalKey(Schema.Unknown),
	content: Schema.Array(
		Schema.Struct({ type: Schema.String, text: Schema.optionalKey(Schema.String) })
	)
})

/**
 * An MCP tool's answer read as data: its structured content when it has one, else its first text content as JSON. A
 * tool that answered with an error fails the call with the error's text.
 */
export const answerOf = (server: string, tool: string, raw: unknown) =>
	Effect.gen(function* () {
		const failed = (message: string) => McpFailed.make({ server, tool, message })
		const answer = yield* Schema.decodeUnknownEffect(ToolAnswer)(raw).pipe(
			Effect.mapError((cause) => failed(cause.message))
		)
		const text = Arr.join(
			Arr.flatMap(answer.content, (part) => (part.text === undefined ? [] : [part.text])),
			"\n"
		)
		if (answer.isError === true) {
			return yield* failed(text)
		}
		if (answer.structuredContent !== undefined) {
			return answer.structuredContent
		}
		return yield* Schema.decodeEffect(Schema.fromJsonString(Schema.Unknown))(text).pipe(
			Effect.mapError((cause) => failed(cause.message))
		)
	})

/**
 * The tool calls one MCP session has waiting on its server at once: a call is one POST waiting for its response's
 * headers, and a Worker's runtime holds at most six of those open for an invocation, queueing the rest. A session
 * admits no more than the runtime would send, so the server sees the same width from a Worker and from an owner's
 * command in Node, whose fetch has no such bound; Robinhood publishes no rate limit to set it by.
 *
 * @limitKind published
 * @owner Cloudflare Workers' runtime
 * @unit tool calls
 * @scope the calls one MCP session (connect) has in flight at once; every caller waits for a permit here
 * @constraint hard quota
 * @source https://developers.cloudflare.com/workers/platform/limits/#simultaneous-open-connections
 * @quote Each Worker invocation can have up to six connections simultaneously waiting for response headers.
 * @verified 2026-12-07
 */
const CALLS_IN_FLIGHT = 6

/**
 * An MCP session to a server for the scope it is opened in, signed in with a bearer token over the streamable HTTP
 * transport: the SDK's own auth flow is never handed a provider, so it never chooses a scope. Its callers may call at
 * once: the session admits CALLS_IN_FLIGHT of their calls at a time.
 */
export const connect = Effect.fn("rdx25.adapters.oauth.connect")(function* (
	server: McpServer,
	token: Redacted.Redacted
) {
	const client = yield* Effect.acquireRelease(
		Effect.tryPromise({
			try: () => {
				const opened = new Client({ name: "rdx25", version: "1.0.0" })
				const transport = new StreamableHTTPClientTransport(server.url, {
					requestInit: { headers: { Authorization: `Bearer ${Redacted.value(token)}` } }
				})
				return opened.connect(transport).then(() => opened)
			},
			catch: (cause) =>
				McpFailed.make({ server: server.name, tool: "connect", message: String(cause) })
		}),
		(opened) => Effect.promise(() => opened.close())
	)
	const inFlight = yield* Semaphore.make(CALLS_IN_FLIGHT)
	const port: McpPort = {
		call: (tool, args) =>
			Effect.tryPromise({
				try: () => client.callTool({ name: tool, arguments: args }),
				catch: (cause) => McpFailed.make({ server: server.name, tool, message: String(cause) })
			}).pipe(
				inFlight.withPermits(1),
				Effect.flatMap((raw) => answerOf(server.name, tool, raw))
			)
	}
	return port
})
