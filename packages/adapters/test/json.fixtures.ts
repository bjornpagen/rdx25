import { array, boolean, element, type Gen, int, recursive } from "@bjornpagen/testing/gen"
import type { Json } from "@rdx25/json"
import { Option, Record as Rec } from "effect"

/** A member name drawn from a few letters, so members repeat across objects and none needs escaping to matter. */
const member: Gen<string> = element(["a", "b", "price", "quote"])

/** A JSON leaf: null, a boolean, a finite number with or without a fraction, or text. */
const leaf: Gen<Json> = (source) => {
	switch (source.draw(int(0, 3))) {
		case 0:
			return null
		case 1:
			return source.draw(boolean)
		case 2:
			return source.draw(int(-1_000_000, 1_000_000)) / source.draw(element([1, 4, 100]))
		default:
			return source.draw(element(["", "AAPL", "rdx25-2026-12-01", "é"]))
	}
}

/** A JSON value up to three levels deep: lists and objects of leaves and of each other. */
const jsonGen: Gen<Json> = recursive(
	leaf,
	(inner) => (source) =>
		source.draw(boolean)
			? source.draw(array(inner, { min: 0, max: 3 }))
			: Rec.fromEntries(
					source.draw(array((s) => [s.draw(member), s.draw(inner)] as const, { min: 0, max: 3 }))
				),
	3
)

/** The numbers JSON cannot spell. */
const NOT_FINITE = [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY] as const

/**
 * A list of drawn values and, now and then, one object among them holding a number JSON cannot spell: where it sits, as
 * the path from the top.
 */
export const writtenGen: Gen<
	Readonly<{
		value: Json
		planted: Option.Option<readonly [ReadonlyArray<string | number>, number]>
	}>
> = (source) => {
	const before = source.draw(array(jsonGen, { min: 0, max: 3 }))
	const after = source.draw(array(jsonGen, { min: 0, max: 3 }))
	if (source.draw(boolean)) {
		return { value: [...before, ...after], planted: Option.none() }
	}
	const name = source.draw(member)
	const bad = source.draw(element(NOT_FINITE))
	return {
		value: [...before, { [name]: bad }, ...after],
		planted: Option.some([[before.length, name], bad] as const)
	}
}

/** The fewest places that spell a decimal of `units` at `scale`: its trailing zeros past the point dropped. */
export const fewestPlaces = (units: bigint, scale: number): number =>
	scale > 0 && units % 10n === 0n && units !== 0n
		? fewestPlaces(units / 10n, scale - 1)
		: units === 0n
			? 0
			: scale

/** A decimal of up to eighteen digits at a scale of up to nine, and the places its text is asked for. */
export const decimalGen: Gen<Readonly<{ units: bigint; scale: number; places: number }>> = (
	source
) => ({
	units:
		BigInt(source.draw(int(-1_000_000_000, 1_000_000_000))) *
		BigInt(source.draw(element([1, 10, 1000]))),
	scale: source.draw(int(0, 9)),
	places: source.draw(int(0, 8))
})
