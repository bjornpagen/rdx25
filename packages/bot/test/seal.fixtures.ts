import { bytes, element, type Gen, int, string, unicodeScalar } from "@bjornpagen/testing/gen"
import { Effect, Result, Schema } from "effect"
import { GrantSealFailed } from "#seal.ts"

/** The places a grant's field is kept: each server's refresh token and client secret. */
const FIELDS = ["robinhood refresh", "robinhood secret"] as const

/** A seal's case: the key and another one byte from it, a key of a length AES-256 refuses, two places, a text, an edit. */
type Sealed = Readonly<{
	key: Uint8Array
	other: Uint8Array
	wrong: Uint8Array
	field: string
	elsewhere: string
	text: string
	altered: Readonly<{ at: number; mask: number }>
}>

/**
 * A key of 32 bytes and another that differs in one of them; a key of none, AES-128's or AES-192's length, or one byte
 * either side of 32; a place and another place; a text of up to 64 characters of any scalar; and one byte of the sealed
 * text to flip, by a mask of at least one bit.
 */
export const sealedGen: Gen<Sealed> = (source) => {
	const key = source.draw(bytes({ min: 32, max: 32 }))
	const flip = source.draw(int(0, 31))
	const other = Uint8Array.from(key, (byte, at) =>
		at === flip ? byte ^ source.draw(int(1, 255)) : byte
	)
	const length = source.draw(element([0, 16, 24, 31, 33] as const))
	const at = source.draw(int(0, FIELDS.length - 1))
	const away = (at + source.draw(int(1, FIELDS.length - 1))) % FIELDS.length
	return {
		key,
		other,
		wrong: source.draw(bytes({ min: length, max: length })),
		field: FIELDS[at] ?? FIELDS[0],
		elsewhere: FIELDS[away] ?? FIELDS[0],
		text: source.draw(string(unicodeScalar, { min: 0, max: 64 })),
		altered: { at: source.draw(int(0, 255)), mask: source.draw(int(1, 255)) }
	}
}

/** Whether an effect fails with GrantSealFailed. */
export const refused = <A, E>(effect: Effect.Effect<A, E>) =>
	effect.pipe(
		Effect.result,
		Effect.map(
			(outcome) => Result.isFailure(outcome) && Schema.is(GrantSealFailed)(outcome.failure)
		)
	)
