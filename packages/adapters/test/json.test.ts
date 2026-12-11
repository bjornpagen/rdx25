/**
 * The JSON door (packages/json): every value of the `Json` type is written as text that reads back as the same value,
 * and a number JSON cannot spell (NaN or an infinity) anywhere in it dies as `JsonNotFinite` at its place, never
 * written as `null`; and an exact quantity's text names exactly its value, with at least the places asked for and none
 * dropped. Oracles: RFC 8259's grammar, read back by Effect's JSON schema, and a decimal's digits counted apart from the
 * writer.
 */
import { assert } from "@bjornpagen/testing/assert"
import { agree, exact } from "@bjornpagen/testing/oracle"
import { property } from "@bjornpagen/testing/property"
import { decimalText, JsonNotFinite, jsonTextOf } from "@rdx25/json"
import {
	Array as Arr,
	BigDecimal,
	Cause,
	Effect,
	Exit,
	Option,
	Result,
	Schema,
	String as Str
} from "effect"
import { decimalGen, fewestPlaces, writtenGen } from "#test/json.fixtures.ts"

export const jsonWritesOnlyWhatItCanSpell = property.explore(writtenGen, {
	needs: {},
	situations: ["a value written", "a number JSON cannot spell"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			const written = yield* Effect.exit(jsonTextOf(drawn.value))
			yield* Option.match(drawn.planted, {
				onNone: () =>
					Effect.gen(function* () {
						c.note("a value written")
						const text = yield* written
						const read = yield* Schema.decodeEffect(Schema.fromJsonString(Schema.Json))(text)
						yield* agree(
							[
								["the value", drawn.value],
								["its text read back", read]
							],
							exact
						)
					}),
				onSome: ([path, bad]) =>
					Effect.gen(function* () {
						c.note("a number JSON cannot spell")
						const defect = Exit.match(written, {
							onSuccess: () => Option.none<unknown>(),
							onFailure: (cause) => cause.pipe(Cause.findDefect, Result.getSuccess)
						})
						assert.ok(
							Option.exists(defect, Schema.is(JsonNotFinite)),
							"a number JSON cannot spell dies as JsonNotFinite, never written"
						)
						yield* agree(
							[
								["where it was planted", Option.some([path, String(bad)] as const)],
								[
									"where the door found it",
									defect.pipe(
										Option.filter(Schema.is(JsonNotFinite)),
										Option.map((found) => [found.path, found.value] as const)
									)
								]
							],
							exact
						)
					})
			})
		}),
	oracle: {
		kind: "specification",
		name: "RFC 8259: a number is finite; JSON text reads back as the value written"
	},
	kept: [],
	kills: [
		{
			file: "packages/json/src/json.ts",
			original:
				"\t\treturn Number.isFinite(value) ? Option.none() : Option.some([at, value] as const)",
			replacement: "\t\treturn Option.none()",
			why: "A NaN is written as null, so a record reads back a value no one wrote."
		}
	]
})

export const decimalTextIsExact = property.explore(decimalGen, {
	needs: {},
	situations: ["more places than asked", "fewer places than asked", "a negative"],
	check:
		(_resources, c) =>
		({ units, scale, places }) =>
			Effect.gen(function* () {
				const value = BigDecimal.make(units, scale)
				const fewest = fewestPlaces(units, scale)
				c.note(fewest > places ? "more places than asked" : "fewer places than asked")
				if (units < 0n) {
					c.note("a negative")
				}
				const text = decimalText(places)(value)
				const fraction = Option.getOrElse(Arr.get(Str.split(".")(text), 1), () => "")
				yield* agree(
					[
						["the value", Option.some(value)],
						["its text read back", BigDecimal.fromString(text)]
					],
					exact
				)
				assert.equal(
					fraction.length,
					Math.max(places, fewest),
					"the text has the places asked for, and every place the value needs beyond them"
				)
			}),
	oracle: {
		kind: "specification",
		name: "a decimal's text names exactly its value, at no fewer places than asked"
	},
	kept: [],
	kills: [
		{
			file: "packages/json/src/json.ts",
			original: "\t\tconst scale = Math.max(normalized.scale, places)",
			replacement: "\t\tconst scale = places",
			why: "A share count finer than the places asked for is cut to them, so a sale names fewer shares than its lots."
		},
		{
			file: "packages/json/src/json.ts",
			original: '\t\tconst sign = units < 0n ? "-" : ""',
			replacement: '\t\tconst sign = ""',
			why: "A negative amount is written as positive, so a deficit reads as cash."
		}
	]
})
