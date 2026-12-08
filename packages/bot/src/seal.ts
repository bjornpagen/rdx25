import { Context, Effect, Layer, Redacted, Schema } from "effect"
import { Base64Url } from "effect/encoding"
import { grantKeyText } from "#env.ts"

/**
 * The key the broker's and the bank's grants are sealed under, so the ledger, a dump of it, cloudflare-gate and the
 * refresh's login hold only ciphertext of a refresh token or a client secret: an AES-256-GCM key. The tick's Worker
 * holds it as a secret binding and the owner's commands read it from their environment; nothing else holds it.
 */
export class GrantKey extends Context.Service<GrantKey, CryptoKey>()("@rdx25/bot/seal/GrantKey") {}

/** A grant's field could not be sealed or opened: the key is not the one it was sealed under, or the text was altered. */
export class GrantSealFailed extends Schema.TaggedError<
	GrantSealFailed,
	{ readonly brand: unique symbol }
>()("GrantSealFailed", { field: Schema.String, message: Schema.String }) {}

/**
 * The bytes of an AES-256 key.
 *
 * @formatConstant AES-256's key: 256 bits
 */
const keyBytes = 32

/**
 * The bytes of a seal's nonce, drawn afresh for each seal and written before its ciphertext.
 *
 * @formatConstant AES-GCM's 96-bit nonce, the length NIST SP 800-38D recommends
 */
const nonceBytes = 12

/** A grant key from its bytes: exactly 32, which AES-GCM imports as an AES-256 key; any other length is refused. */
export const keyOf = Effect.fn("rdx25.grant.key")(function* (bytes: Uint8Array) {
	if (bytes.length !== keyBytes) {
		return yield* GrantSealFailed.make({
			field: "RDX25_GRANT_KEY",
			message: `the key is not ${keyBytes} bytes`
		})
	}
	return yield* Effect.tryPromise({
		try: () =>
			crypto.subtle.importKey("raw", Uint8Array.from(bytes), { name: "AES-GCM" }, false, [
				"encrypt",
				"decrypt"
			]),
		catch: () => GrantSealFailed.make({ field: "RDX25_GRANT_KEY", message: "the key was refused" })
	})
})

/** The grant key, from RDX25_GRANT_KEY. */
export const grantKeyLive = Layer.effect(
	GrantKey,
	Effect.gen(function* () {
		const written = yield* grantKeyText
		const bytes = yield* Effect.fromResult(Base64Url.decode(Redacted.value(written))).pipe(
			Effect.mapError(() =>
				GrantSealFailed.make({ field: "RDX25_GRANT_KEY", message: "the key is not base64url" })
			)
		)
		return yield* keyOf(bytes)
	})
)

/**
 * A field sealed: a fresh nonce, then the AES-256-GCM ciphertext and tag of its text under the grant key, with `field`
 * (the server and the field's name) as the associated data, so a sealed field opens only in the place it was kept.
 * Written base64url, which an issued column holds as it is.
 */
export const seal = Effect.fn("rdx25.grant.seal")(function* (field: string, text: string) {
	const key = yield* GrantKey
	const nonce = crypto.getRandomValues(new Uint8Array(nonceBytes))
	const sealed = yield* Effect.tryPromise({
		try: () =>
			crypto.subtle.encrypt(
				{ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(field) },
				key,
				new TextEncoder().encode(text)
			),
		catch: () => GrantSealFailed.make({ field, message: "sealing failed" })
	})
	const written = new Uint8Array(nonceBytes + sealed.byteLength)
	written.set(nonce, 0)
	written.set(new Uint8Array(sealed), nonceBytes)
	return Base64Url.encode(written)
})

/** A sealed field opened, in the place it was kept: anything sealed elsewhere, under another key or altered fails. */
export const open = Effect.fn("rdx25.grant.open")(function* (field: string, written: string) {
	const key = yield* GrantKey
	const bytes = yield* Effect.fromResult(Base64Url.decode(written)).pipe(
		Effect.mapBoth({
			onFailure: () => GrantSealFailed.make({ field, message: "the sealed text is not base64url" }),
			onSuccess: (decoded) => Uint8Array.from(decoded)
		})
	)
	const opened = yield* Effect.tryPromise({
		try: () =>
			crypto.subtle.decrypt(
				{
					name: "AES-GCM",
					iv: bytes.subarray(0, nonceBytes),
					additionalData: new TextEncoder().encode(field)
				},
				key,
				bytes.subarray(nonceBytes)
			),
		catch: () => GrantSealFailed.make({ field, message: "it does not open under this key" })
	})
	return new TextDecoder().decode(opened)
})
