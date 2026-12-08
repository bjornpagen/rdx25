import { type Json, jsonTextOf } from "@rdx25/json"
import { regex } from "arkregex"
import { Array as Arr, Clock, Effect, Option, Random, Schema } from "effect"
import { Base64, Base64Url } from "effect/encoding"
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http"

/** A Cloudflare Workers `oidc_tokens` binding: mints a short-lived JWT for one configured audience. */
export type OidcTokenBinding = Readonly<{ getToken: () => Promise<string> }>

/**
 * How a Worker's email reaches Gmail, keyless. The Worker's Cloudflare `oidc_tokens` binding (`oidc`) mints a
 * short-lived JWT for this Worker's identity; Google's token service exchanges it at the workload identity provider
 * (`provider`, the audience) for a federated token; the mail service account (`account`) signs a domain-wide
 * delegation for the sender, and Gmail sends as it. No Google key, refresh token or password exists. A Worker Cloudflare
 * gives no binding has none, and every email it sends fails at the binding's step.
 */
export type GmailRoute = Readonly<{
	oidc: Option.Option<OidcTokenBinding>
	provider: string
	account: string
}>

/**
 * An email address, bare: Gmail's domain-wide delegation acts as the user its assertion's sub names by this alone, and
 * Google's OAuth endpoint refuses a mailbox with a display name as an invalid user.
 */
export type Address = `${string}@${string}`

/** One email: its subject, and its body as text and as html. */
export type Message = Readonly<{ subject: string; html: string; text: string }>

/** An email did not go out: a step of the keyless chain to Gmail answered with a failure, which it names. */
export class GmailFailed extends Schema.TaggedError<
	GmailFailed,
	{ readonly brand: unique symbol }
>()("GmailFailed", { step: Schema.String, message: Schema.String }) {}

/**
 * How long the jwt-bearer assertion may live past its iat: the most Google accepts. It is exchanged at once, so any
 * life would do; the published one is the only number that is not a choice.
 *
 * @limitKind published
 * @owner Google's OAuth 2.0 for server to server applications
 * @unit seconds
 * @scope one signed assertion, exchanged once at oauth2.googleapis.com/token
 * @constraint hard quota
 * @source https://developers.google.com/identity/protocols/oauth2/service-account#jwt-auth
 * @quote This value has a maximum of 1 hour after the issued time.
 * @verified 2026-12-03
 */
const ASSERTION_MAX_SECONDS = 3600

/**
 * Milliseconds in a second.
 *
 * @formatConstant an exact unit conversion
 */
const MILLIS_PER_SECOND = 1000

/** The one scope the delegation grants the mail service account: sending, and nothing that reads. */
const GMAIL_SEND = "https://www.googleapis.com/auth/gmail.send"

/** A token an endpoint of the chain answers with, under its own field's name. */
const Federated = Schema.Struct({ access_token: Schema.NonEmptyString })
const Signed = Schema.Struct({ signedJwt: Schema.NonEmptyString })
const Sent = Schema.Struct({ id: Schema.NonEmptyString })

/** A header value as RFC 2047 encodes text beyond printable ASCII: UTF-8, base64. */
const headerWord = (text: string): string =>
	regex("^[\\x20-\\x7e]*$").test(text) ? text : `=?UTF-8?B?${Base64.encode(text)}?=`

/** Base64 as MIME carries it: lines of at most 76 characters. */
const mimeLines = (text: string): string =>
	Arr.join(
		Arr.map(
			Arr.chunksOf(Arr.fromIterable(Base64.encode(text)), MIME_LINE_CHARACTERS),
			Arr.join("")
		),
		"\r\n"
	)

/**
 * The longest line of a base64 body MIME allows.
 *
 * @limitKind published
 * @owner RFC 2045, MIME part one
 * @unit characters
 * @scope one line of one base64-encoded part
 * @constraint protocol constant
 * @source https://www.rfc-editor.org/rfc/rfc2045#section-6.8
 * @quote The encoded output stream must be represented in lines of no more than 76 characters each.
 * @verified 2026-12-07
 */
const MIME_LINE_CHARACTERS = 76

/** The message as Gmail's raw send takes it: a multipart/alternative of the text and the html, each base64. */
const mimeOf = (from: Address, to: ReadonlyArray<Address>, message: Message, boundary: string) =>
	Arr.join(
		[
			`From: ${from}`,
			`To: ${Arr.join(to, ", ")}`,
			`Subject: ${headerWord(message.subject)}`,
			"MIME-Version: 1.0",
			`Content-Type: multipart/alternative; boundary="${boundary}"`,
			"",
			`--${boundary}`,
			"Content-Type: text/plain; charset=utf-8",
			"Content-Transfer-Encoding: base64",
			"",
			mimeLines(message.text),
			`--${boundary}`,
			"Content-Type: text/html; charset=utf-8",
			"Content-Transfer-Encoding: base64",
			"",
			mimeLines(message.html),
			`--${boundary}--`,
			""
		],
		"\r\n"
	)

/**
 * Sends one email as `from` to `to` through Gmail's API, keyless: the Worker's Cloudflare `oidc_tokens` binding
 * mints a short-lived JWT for this Worker's identity, exchanged directly at Google's token service for a federated
 * token; the mail service account's signature, through iamcredentials, of a jwt-bearer assertion acting as the sender
 * with gmail.send alone; Google's OAuth endpoint's access token for it; and Gmail's raw send. Every failure names its
 * step and the error, never a token.
 */
export const sendGmail = Effect.fn("rdx25.adapters.gmail.send")(function* (
	route: GmailRoute,
	from: Address,
	to: ReadonlyArray<Address>,
	message: Message
) {
	const client = yield* HttpClient.HttpClient
	const ok = HttpClient.filterStatusOk(client)
	const json = <S extends Schema.Top>(
		step: string,
		schema: S,
		request: HttpClientRequest.HttpClientRequest
	) =>
		ok.execute(request).pipe(
			Effect.flatMap(HttpClientResponse.schemaBodyJson(schema)),
			Effect.mapError((cause) => GmailFailed.make({ step, message: cause.message }))
		)
	const posted = (url: string, body: Json) =>
		Effect.map(jsonTextOf(body), (text) =>
			HttpClientRequest.post(url).pipe(HttpClientRequest.bodyText(text, "application/json"))
		)
	const binding = yield* Effect.fromOption(route.oidc).pipe(
		Effect.mapError(() =>
			GmailFailed.make({
				step: "the OIDC token binding",
				message: "the Worker has no oidc_tokens binding"
			})
		)
	)
	const issued = yield* Effect.tryPromise({
		try: () => binding.getToken(),
		catch: (cause) =>
			GmailFailed.make({
				step: "the OIDC token binding",
				message: String(cause)
			})
	}).pipe(
		Effect.flatMap((token) =>
			Schema.decodeEffect(Schema.NonEmptyString)(token).pipe(
				Effect.mapError((cause) =>
					GmailFailed.make({ step: "the OIDC token binding", message: cause.message })
				)
			)
		)
	)
	const exchange = yield* posted("https://sts.googleapis.com/v1/token", {
		grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
		audience: route.provider,
		scope: "https://www.googleapis.com/auth/cloud-platform",
		requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
		subjectToken: issued,
		subjectTokenType: "urn:ietf:params:oauth:token-type:jwt"
	})
	const federated = yield* json("Google's token service", Federated, exchange)
	const now = Math.floor((yield* Clock.currentTimeMillis) / MILLIS_PER_SECOND)
	const claims = yield* jsonTextOf({
		iss: route.account,
		sub: from,
		scope: GMAIL_SEND,
		aud: "https://oauth2.googleapis.com/token",
		iat: now,
		exp: now + ASSERTION_MAX_SECONDS
	})
	const signing = yield* posted(
		`https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${route.account}:signJwt`,
		{ payload: claims }
	)
	const signed = yield* json(
		"the mail account's signature",
		Signed,
		HttpClientRequest.bearerToken(signing, federated.access_token)
	)
	const sender = yield* json(
		"Google's OAuth endpoint",
		Federated,
		HttpClientRequest.post("https://oauth2.googleapis.com/token").pipe(
			HttpClientRequest.bodyUrlParams({
				grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
				assertion: signed.signedJwt
			})
		)
	)
	const drawn = yield* Random.nextIntBetween(0, Number.MAX_SAFE_INTEGER)
	const raw = Base64Url.encode(mimeOf(from, to, message, `rdx25-${String(drawn)}`))
	const sending = yield* posted("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
		raw
	})
	yield* json("Gmail", Sent, HttpClientRequest.bearerToken(sending, sender.access_token))
})
