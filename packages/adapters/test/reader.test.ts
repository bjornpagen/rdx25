/**
 * The streaming JSON reader (packages/json's reader): for any JSON text, cut into chunks anywhere, inside a number, an
 * escape or a surrogate pair included, the values a selector names are the ones JavaScript's own parser finds in the
 * whole text, in the text's order, each at its place; the reader refuses exactly the texts that parser refuses, and
 * every text one edit from a small value is read or refused as that parser does, a refusal naming the character it
 * stopped at, or the end. Oracle: `JSON.parse` of the whole text, through Effect's JSON schema, and a second walk of
 * its value by the selector.
 */
import { assert } from "@bjornpagen/testing/assert"
import { finite } from "@bjornpagen/testing/gen"
import { agree, exact } from "@bjornpagen/testing/oracle"
import { property } from "@bjornpagen/testing/property"
import { select, take } from "@rdx25/json/reader"
import { Array as Arr, Effect, Exit, Option, Result, Stream, String as Str } from "effect"
import {
	editedGen,
	oneEditGen,
	parsed,
	plainSelected,
	readGen,
	selectedOf
} from "#test/reader.fixtures.ts"

export const readerTakesWhatTheParserFinds = property.explore(readGen, {
	needs: {},
	situations: [
		"a value taken",
		"an item past the first taken",
		"a number cut, the whole value taken",
		"an escape cut, the whole value taken"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			const read = yield* Stream.fromIterable(drawn.chunks).pipe(
				select(drawn.selector),
				Stream.runCollect
			)
			const expected = selectedOf(drawn.selector, Option.getOrThrow(parsed(drawn.text)), [])
			if (expected.length > 0) {
				c.note("a value taken")
			}
			if (
				Arr.some(expected, (one) =>
					Arr.some(one.path, (step) => typeof step === "number" && step > 0)
				)
			) {
				c.note("an item past the first taken")
			}
			const whole = drawn.selector.kind === "take"
			if (whole && drawn.cutNumber) {
				c.note("a number cut, the whole value taken")
			}
			if (whole && drawn.cutEscape) {
				c.note("an escape cut, the whole value taken")
			}
			yield* agree(
				[
					["the parser's whole value, selected", expected],
					["the reader's chunks, selected", plainSelected(read)]
				],
				exact
			)
		}),
	oracle: {
		kind: "second-implementation",
		name: "JSON.parse of the whole text, walked by the same selector"
	},
	kept: [],
	kills: [
		{
			file: "packages/json/src/reader.ts",
			original: '\t\tmode === "string" || mode === "escape"',
			replacement: '\t\tmode === "string"',
			why: "A chunk that ends just after a backslash forgets the string read so far, so a fact's text loses its head."
		},
		{
			file: "packages/json/src/reader.ts",
			original: "\t\t\t\t\t? { kind: mode, keep, text, part }",
			replacement: '\t\t\t\t\t? { kind: mode, keep, text: "", part }',
			why: "A number cut across two chunks keeps only the digits after the cut, so a value SEC wrote is read short."
		},
		{
			file: "packages/json/src/reader.ts",
			original: "\t\t\t\t\t\tframe.index += 1",
			replacement: "\t\t\t\t\t\tframe.index += 2",
			why: "A list's items are named at the wrong places, so a fact is filed under a unit's wrong row."
		}
	]
})

export const readerRefusesWhatTheParserRefuses = property.explore(editedGen, {
	needs: {},
	situations: [
		"a text refused",
		"a text read",
		"cut after a point",
		"cut after an exponent",
		"a raw control character"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			const read = yield* Effect.exit(
				Stream.fromIterable(drawn.chunks).pipe(select(take), Stream.runCollect)
			)
			const whole = parsed(drawn.text)
			c.note(Option.isNone(whole) ? "a text refused" : "a text read")
			if (drawn.edge !== "anywhere") {
				c.note(drawn.edge)
			}
			assert.equal(
				Exit.isFailure(read),
				Option.isNone(whole),
				"the reader refuses a text exactly when JSON.parse does"
			)
			yield* agree(
				[
					["the parser's value", Option.map(whole, (value) => [{ path: [], value }])],
					[
						"the reader's value",
						Exit.match(read, {
							onFailure: () => Option.none(),
							onSuccess: (selected) => Option.some(plainSelected(selected))
						})
					]
				],
				exact
			)
		}),
	oracle: {
		kind: "second-implementation",
		name: "JSON.parse refuses exactly the texts RFC 8259 does not spell"
	},
	kept: [],
	kills: [
		{
			file: "packages/json/src/reader.ts",
			original: '\tpart === "zero" || part === "int" || part === "frac" || part === "exp"',
			replacement:
				'\tpart === "zero" || part === "int" || part === "frac" || part === "exp" || part === "dot"',
			why: "A number ending in its point, `1.`, is read though RFC 8259 refuses it."
		},
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\t\tif (c < " ") {',
			replacement: '\t\t\t\tif (c < "\\u0000") {',
			why: "A raw control character inside a string is read though RFC 8259 refuses it."
		}
	]
})

export const readerRefusesOneEditFromJson = property.exhaust(finite(oneEditGen), {
	box: "every text at most one character's edit from a value two containers deep, two items or members in each, its leaves 1 and its names empty, or from a leaf of every number part or escape form: a structural character, a digit, a point, a sign, an exponent or a space put in or in place, one deleted, or the text cut short",
	needs: {},
	situations: ["a text read", "refused at a character", "refused at the end"],
	check: (_resources, c) => (text) =>
		Effect.gen(function* () {
			const read = yield* Effect.result(Stream.make(text).pipe(select(take), Stream.runCollect))
			const whole = parsed(text)
			assert.equal(
				Result.isFailure(read),
				Option.isNone(whole),
				"the reader refuses a text exactly when JSON.parse does"
			)
			yield* agree(
				[
					["the parser's value", Option.map(whole, (value) => [{ path: [], value }])],
					[
						"the reader's value",
						read.pipe(
							Result.getSuccess,
							Option.map((selected) => plainSelected(selected))
						)
					]
				],
				exact
			)
			if (Result.isFailure(read)) {
				const { at, found } = read.failure
				if (found === "the end") {
					c.note("refused at the end")
					assert.equal(
						at,
						text.length,
						"a text refused at its end is refused after its last character"
					)
				} else {
					c.note("refused at a character")
					assert.equal(
						Str.slice(at, at + found.length)(text),
						found,
						"a refusal names the character at the place it names"
					)
				}
			} else {
				c.note("a text read")
			}
		}),
	oracle: {
		kind: "second-implementation",
		name: "JSON.parse refuses exactly the texts RFC 8259 does not spell; a refusal's place is where its character sits"
	},
	kept: [],
	kills: [
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\t\tif ((c === "}" && inObject) || (c === "]" && !inObject)) {',
			replacement: '\t\t\t\tif (c === "}" || c === "]") {',
			why: "An object closed by a bracket, or a list by a brace, is read though RFC 8259 refuses it."
		},
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\t\tif (mode === "first-item" && c === "]") {',
			replacement: '\t\t\t\tif (c === "]") {',
			why: "A list's trailing comma, `[1,]`, is read though RFC 8259 refuses it."
		},
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\t\tif (mode === "first-key" && c === "}") {',
			replacement: '\t\t\t\tif (c === "}") {',
			why: 'An object\'s trailing comma, `{"":1,}`, is read though RFC 8259 refuses it.'
		},
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\t\tif (c !== ":") {',
			replacement: "\t\t\t\tif (false) {",
			why: "A member whose name is followed by a comma, not a colon, is read though RFC 8259 refuses it."
		},
		{
			file: "packages/json/src/reader.ts",
			original: '\t\t\treturn digit ? Option.some(c === "0" ? "zero" : "int") : Option.none()',
			replacement: '\t\t\treturn digit ? Option.some(c === "0" ? "int" : "zero") : Option.none()',
			why: "A negative number of two digits, -12, is refused, and so is every negative balance SEC files."
		},
		{
			file: "packages/json/src/reader.ts",
			original: "\t\t\t\tif (letter === undefined) {",
			replacement: "\t\t\t\tif (false) {",
			why: "A string with an escape RFC 8259 has no letter for, `\\x`, is read though RFC 8259 refuses it."
		},
		{
			file: "packages/json/src/reader.ts",
			original: "\t\toffset += c.length",
			replacement: "\t\toffset += 0",
			why: "Every refusal says it stopped at the text's first character, so a malformed SEC answer names no place."
		}
	]
})
