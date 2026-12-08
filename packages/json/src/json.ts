import {
	Array as Arr,
	BigDecimal,
	Effect,
	Formatter,
	Option,
	Record as Rec,
	Schema,
	String as Str
} from "effect"

/**
 * A JSON value (RFC 8259): what JSON text spells, and nothing it cannot. An object member that may
 * be absent is optional, never `undefined`, so a value of this type always has exactly one text. A
 * number is finite: JSON spells no NaN and no infinity, and the door below refuses one rather than
 * write it as `null`. An exact quantity is never a number here but its decimal text (`decimalText`).
 */
export type Json =
	| null
	| boolean
	| number
	| string
	| ReadonlyArray<Json>
	| { readonly [member: string]: Json }

/**
 * A number in a value given to `jsonTextOf` that JSON cannot spell: NaN or an infinity, where it sits
 * (object members and list indexes from the top) and what it was. It is a defect of the code that built
 * the value, never a state: JSON's own writer would have put `null` in its place.
 */
export class JsonNotFinite extends Schema.TaggedError<
	JsonNotFinite,
	{ readonly brand: unique symbol }
>()("JsonNotFinite", {
	path: Schema.Array(Schema.Union([Schema.String, Schema.Int])),
	value: Schema.String
}) {}

/** Where a value sits in a JSON value: object members and list indexes from the top. */
type Path = ReadonlyArray<string | number>

/** Whether a JSON value is a list. */
const isList = (value: Json): value is ReadonlyArray<Json> => Arr.isArray(value)

/** The first number in a JSON value that JSON cannot spell, with where it sits, or none. */
const notFiniteOf = (value: Json, at: Path): Option.Option<readonly [Path, number]> => {
	if (typeof value === "number") {
		return Number.isFinite(value) ? Option.none() : Option.some([at, value] as const)
	}
	if (value === null || typeof value !== "object") {
		return Option.none()
	}
	if (isList(value)) {
		return Arr.findFirst(
			Arr.map(value, (item, index) => notFiniteOf(item, [...at, index])),
			Option.isSome
		).pipe(Option.flatten)
	}
	return Arr.findFirst(
		Arr.map(Rec.toEntries(value), ([member, item]) => notFiniteOf(item, [...at, member])),
		Option.isSome
	).pipe(Option.flatten)
}

/**
 * The one door every JSON text written from our own value goes through: exactly `JSON.stringify`'s
 * text, compact, each object's members in the value's own order. A number JSON cannot spell dies as
 * the defect `JsonNotFinite`, so a NaN in a record is never written as `null`.
 */
export const jsonTextOf = (value: Json): Effect.Effect<string> =>
	Option.match(notFiniteOf(value, []), {
		onNone: () => Effect.succeed(Formatter.formatJson(value)),
		onSome: ([path, found]) => Effect.die(JsonNotFinite.make({ path, value: String(found) }))
	})

/**
 * An exact quantity's text: its decimal digits with at least `places` of them after the point, the
 * ones it has beyond them kept, never rounded and never in exponent form, so the text names exactly the
 * value. A share count the broker takes to the millionth is `decimalText(6)`, dollars to the cent
 * `decimalText(2)`.
 */
export const decimalText =
	(places: number) =>
	(value: BigDecimal.BigDecimal): string => {
		const normalized = BigDecimal.normalize(value)
		const scale = Math.max(normalized.scale, places)
		const units = BigDecimal.scale(normalized, scale).value
		const digits = Str.padStart(scale + 1, "0")(String(units < 0n ? -units : units))
		const whole = Str.slice(0, digits.length - scale)(digits)
		const sign = units < 0n ? "-" : ""
		return scale === 0
			? `${sign}${whole}`
			: `${sign}${whole}.${Str.slice(digits.length - scale)(digits)}`
	}
