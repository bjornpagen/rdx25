/**
 * The grants' seal (seal.ts): a field sealed under the grant key opens to its text in the place it was kept, and nowhere
 * else: not in another place, not under another key, not once a byte of it is altered; two seals of one text differ,
 * since each draws its own nonce; and a key of any length but 32 bytes is refused. Oracle: AES-256-GCM's contract, an
 * authenticated cipher whose tag covers the nonce, the ciphertext and the associated data.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Effect } from "effect"
import { Base64Url } from "effect/encoding"
import { GrantKey, keyOf, open, seal } from "#seal.ts"
import { refused, sealedGen } from "#test/seal.fixtures.ts"

export const sealOpensOnlyWhereKept = property.explore(sealedGen, {
	needs: {},
	situations: ["an empty text", "an AES-128 or AES-192 key", "a byte altered in the nonce"],
	check:
		(_resources, c) =>
		({ key, other, wrong, field, elsewhere, text, altered }) =>
			Effect.gen(function* () {
				if (text.length === 0) {
					c.note("an empty text")
				}
				const granted = yield* keyOf(key)
				const otherKey = yield* keyOf(other)
				const sealed = yield* seal(field, text).pipe(Effect.provideService(GrantKey, granted))
				const again = yield* seal(field, text).pipe(Effect.provideService(GrantKey, granted))
				const written = yield* Effect.fromResult(Base64Url.decode(sealed))
				const at = altered.at % written.length
				if (at < 12) {
					c.note("a byte altered in the nonce")
				}
				const tampered = Base64Url.encode(
					Uint8Array.from(written, (byte, place) => (place === at ? byte ^ altered.mask : byte))
				)
				const opened = yield* open(field, sealed).pipe(Effect.provideService(GrantKey, granted))
				const outcomes = {
					elsewhere: yield* refused(
						open(elsewhere, sealed).pipe(Effect.provideService(GrantKey, granted))
					),
					otherKey: yield* refused(
						open(field, sealed).pipe(Effect.provideService(GrantKey, otherKey))
					),
					altered: yield* refused(
						open(field, tampered).pipe(Effect.provideService(GrantKey, granted))
					),
					wrongKey: yield* refused(keyOf(wrong))
				}
				if (wrong.length === 16 || wrong.length === 24) {
					c.note("an AES-128 or AES-192 key")
				}
				assert.equal(opened, text, "a sealed field opens to its text where it was kept")
				assert.notEqual(sealed, again, "two seals of one text differ, each under its own nonce")
				assert.deepEqual(
					outcomes,
					{ elsewhere: true, otherKey: true, altered: true, wrongKey: true },
					"a field does not open in another place, under another key or altered, and a key not 32 bytes is refused"
				)
			}),
	oracle: { kind: "specification", name: "AES-256-GCM (NIST SP 800-38D): an authenticated cipher" },
	kept: [],
	kills: [
		{
			file: "packages/bot/src/seal.ts",
			original: "\tconst nonce = crypto.getRandomValues(new Uint8Array(nonceBytes))",
			replacement: "\tconst nonce = new Uint8Array(nonceBytes)",
			why: "Every seal under one key reuses one nonce, which under GCM leaks the XOR of two texts and the key that forges tags."
		},
		{
			file: "packages/bot/src/seal.ts",
			original:
				'\t\t\t\t{ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(field) },',
			replacement: '\t\t\t\t{ name: "AES-GCM", iv: nonce },',
			why: "A field sealed in no place opens in none, so the broker's grant no longer opens where it was kept."
		},
		{
			file: "packages/bot/src/seal.ts",
			original: "\tif (bytes.length !== keyBytes) {",
			replacement: "\tif (bytes.length === 0) {",
			why: "A 16-byte key imports as AES-128, half the strength the grants are sealed under."
		},
		{
			file: "packages/bot/src/seal.ts",
			original: "\t\t\t\t\tadditionalData: new TextEncoder().encode(field)",
			replacement: '\t\t\t\t\tadditionalData: new TextEncoder().encode("")',
			why: "A field opens only where it was not kept: the broker's grant fails to open on every run."
		}
	]
})
