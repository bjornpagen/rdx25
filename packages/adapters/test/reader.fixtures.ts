import {
	array,
	boolean,
	constant,
	element,
	type Gen,
	int,
	oneOf,
	subset,
	weighted
} from "@bjornpagen/testing/gen"
import {
	everyItem,
	everyMember,
	members,
	Numeral,
	type Selected,
	type Selector,
	type Spelled,
	take
} from "@rdx25/json/reader"
import { Array as Arr, Option, Predicate, Record as Rec, Schema, String as Str } from "effect"

/** JavaScript's own parser over a whole text: its value, or none when it refuses the text. */
export const parsed = Schema.decodeUnknownOption(Schema.fromJsonString(Schema.Unknown))

/** A stretch of a text, `[start, end)` in UTF-16 code units. */
type Span = readonly [number, number]

/** A number's last digits, after its point or its exponent: cut away, they leave the number unfinished. */
type Tail = Readonly<{ span: Span; after: "point" | "exponent" }>

/**
 * A JSON text as drawn: its text, where its numbers and its escapes sit in it, so a case knows when a chunk's boundary
 * falls inside one, and its numbers' tails.
 */
type Written = Readonly<{
	text: string
	numbers: ReadonlyArray<Span>
	escapes: ReadonlyArray<Span>
	tails: ReadonlyArray<Tail>
}>

const shifted = (spans: ReadonlyArray<Span>, by: number): ReadonlyArray<Span> =>
	Arr.map(spans, ([start, end]) => [start + by, end + by] as const)

/** Pieces of text one after another, each piece's spans moved to where it lands. */
const joined = (pieces: ReadonlyArray<Written>): Written =>
	Arr.reduce(pieces, plain(""), (whole, piece) => ({
		text: whole.text + piece.text,
		numbers: [...whole.numbers, ...shifted(piece.numbers, whole.text.length)],
		escapes: [...whole.escapes, ...shifted(piece.escapes, whole.text.length)],
		tails: [
			...whole.tails,
			...Arr.map(piece.tails, (tail) => ({
				span: [tail.span[0] + whole.text.length, tail.span[1] + whole.text.length] as const,
				after: tail.after
			}))
		]
	}))

const plain = (text: string): Written => ({ text, numbers: [], escapes: [], tails: [] })

/** The white space RFC 8259 allows between tokens, none most of the time. */
const spaceGen: Gen<Written> = (source) =>
	plain(
		source.draw(
			weighted([
				[3, constant("")],
				[4, element([" ", "\n", "\t ", "\r\n"])]
			])
		)
	)

/** The characters a drawn string holds: plain ones, one outside the BMP, and every kind that needs or may take an escape. */
const CHARACTERS = ["a", "Z", " ", "é", "😀", '"', "\\", "/", "\n", "\t", "\u0001", " "] as const

/** The short escape of a character, where RFC 8259 has one. */
const SHORT: Readonly<Record<string, string>> = {
	'"': '\\"',
	"\\": "\\\\",
	"/": "\\/",
	"\b": "\\b",
	"\f": "\\f",
	"\n": "\\n",
	"\r": "\\r",
	"\t": "\\t"
}

/** A code unit's `\u` escape, its hex digits in either case. */
const unicodeOf = (unit: number, upper: boolean): string => {
	const digits = Str.padStart(4, "0")(unit.toString(16))
	return `\\u${upper ? Str.toUpperCase(digits) : digits}`
}

/** The UTF-16 code units of a character. */
const unitsOf = (character: string): ReadonlyArray<number> =>
	Arr.map(Str.split("")(character), (unit) => Option.getOrThrow(Str.charCodeAt(0)(unit)))

/** One character as a string's text spells it: raw where RFC 8259 lets it be and the draw says so, else an escape. */
const spelledGen =
	(character: string): Gen<Written> =>
	(source) => {
		const mustEscape = character === '"' || character === "\\" || character < " "
		if (!mustEscape && source.draw(boolean)) {
			return plain(character)
		}
		const short = SHORT[character]
		const upper = source.draw(boolean)
		const text =
			short !== undefined && source.draw(boolean)
				? short
				: Arr.join(
						Arr.map(unitsOf(character), (unit) => unicodeOf(unit, upper)),
						""
					)
		return { text, numbers: [], escapes: [[0, text.length]], tails: [] }
	}

/** A string's text of the characters given, quotes and all. */
const stringOf =
	(characters: ReadonlyArray<string>): Gen<Written> =>
	(source) =>
		joined([
			plain('"'),
			...Arr.map(characters, (character) => source.draw(spelledGen(character))),
			plain('"')
		])

/** A string of drawn characters. */
const stringGen: Gen<Written> = (source) =>
	source.draw(stringOf(source.draw(array(element(CHARACTERS), { min: 0, max: 4 }))))

const digitsGen =
	(size: Readonly<{ min: number; max: number }>): Gen<string> =>
	(source) =>
		Arr.join(source.draw(array((inner) => String(inner.draw(int(0, 9))), size)), "")

/** A number as RFC 8259 spells it: a sign, an integer part, a fraction and an exponent, each drawn. */
const numberGen: Gen<Written> = (source) => {
	const sign = source.draw(element(["", "-"]))
	const integer = source.draw(boolean)
		? "0"
		: `${String(source.draw(int(1, 9)))}${source.draw(digitsGen({ min: 0, max: 3 }))}`
	const fractionDigits = source.draw(digitsGen({ min: 1, max: 3 }))
	const fraction = source.draw(boolean) ? "" : `.${fractionDigits}`
	const exponentDigits = source.draw(digitsGen({ min: 1, max: 2 }))
	const exponent = source.draw(boolean)
		? ""
		: `${source.draw(element(["e", "E"]))}${source.draw(element(["", "+", "-"]))}${exponentDigits}`
	const text = `${sign}${integer}${fraction}${exponent}`
	const tails: ReadonlyArray<Tail> =
		exponent !== ""
			? [{ span: [text.length - exponentDigits.length, text.length], after: "exponent" }]
			: fraction !== ""
				? [{ span: [text.length - fractionDigits.length, text.length], after: "point" }]
				: []
	return { text, numbers: [[0, text.length]], escapes: [], tails }
}

/** The member names drawn objects use, so selectors name them often; one needs an escape, none reads as an index. */
const KEYS = ["a", "b", "units", "é", 'q"t'] as const

/** Items between brackets, a comma between each two, white space drawn around every token. */
const listOf = (
	open: string,
	items: ReadonlyArray<Written>,
	close: string,
	space: () => Written
): Written =>
	joined([
		plain(open),
		space(),
		...Arr.flatMap(items, (item, at) => [
			...(at === 0 ? [] : [plain(","), space()]),
			item,
			space()
		]),
		plain(close)
	])

/** A JSON value's text up to `depth` containers deep, white space between its tokens. */
const valueGen =
	(depth: number): Gen<Written> =>
	(source) => {
		const space = () => source.draw(spaceGen)
		const leaf = oneOf<Written>([
			() => plain("null"),
			() => plain("true"),
			() => plain("false"),
			numberGen,
			stringGen
		])
		if (depth === 0 || source.draw(boolean)) {
			return source.draw(leaf)
		}
		if (source.draw(boolean)) {
			return listOf("[", source.draw(array(valueGen(depth - 1), { min: 0, max: 3 })), "]", space)
		}
		const keys = source.draw(subset(KEYS, { min: 0, max: 3 }))
		return listOf(
			"{",
			Arr.map(keys, (key) =>
				joined([
					source.draw(stringOf(Str.split("")(key))),
					space(),
					plain(":"),
					space(),
					source.draw(valueGen(depth - 1))
				])
			),
			"}",
			space
		)
	}

/** A selector up to `depth` levels deep, over the member names drawn objects use and one they never do. */
const selectorGen =
	(depth: number): Gen<Selector> =>
	(source) => {
		if (depth === 0) {
			return take
		}
		const inner = selectorGen(depth - 1)
		switch (source.draw(int(0, 3))) {
			case 0:
				return take
			case 1:
				return members(
					new Map(
						Arr.map(source.draw(subset([...KEYS, "absent"], { min: 1, max: 3 })), (key) => [
							key,
							source.draw(inner)
						])
					)
				)
			case 2:
				return everyMember(source.draw(inner))
			default:
				return everyItem(source.draw(inner))
		}
	}

/** A text cut into chunks, each at most as long as a drawn size, so boundaries fall anywhere, inside tokens included. */
const chunksGen =
	(text: string): Gen<ReadonlyArray<string>> =>
	(source) => {
		const most = source.draw(element([1, 2, 3, 7, 1_000_000]))
		const lengths = source.draw(array(int(1, most), { min: 0, max: text.length }))
		const cut = Arr.reduce(lengths, { at: 0, chunks: Arr.empty<string>() }, (made, length) =>
			made.at >= text.length
				? made
				: {
						at: made.at + length,
						chunks: [...made.chunks, Str.slice(made.at, made.at + length)(text)]
					}
		)
		return cut.at >= text.length ? cut.chunks : [...cut.chunks, Str.slice(cut.at)(text)]
	}

/** Whether a chunk boundary falls strictly inside any of the spans. */
const cutInside = (chunks: ReadonlyArray<string>, spans: ReadonlyArray<Span>): boolean => {
	const boundaries = Arr.reduce(Arr.dropRight(chunks, 1), Arr.empty<number>(), (at, chunk) => [
		...at,
		Arr.last(at).pipe(Option.getOrElse(() => 0)) + chunk.length
	])
	return Arr.some(spans, ([start, end]) =>
		Arr.some(boundaries, (boundary) => boundary > start && boundary < end)
	)
}

/** A drawn JSON text, a selector, and the text cut into chunks; and whether a cut falls inside a number or an escape. */
export const readGen: Gen<
	Readonly<{
		text: string
		selector: Selector
		chunks: ReadonlyArray<string>
		cutNumber: boolean
		cutEscape: boolean
	}>
> = (source) => {
	const written = source.draw((inner) =>
		joined([inner.draw(spaceGen), inner.draw(valueGen(3)), inner.draw(spaceGen)])
	)
	const selector = source.draw(selectorGen(3))
	const chunks = source.draw(chunksGen(written.text))
	return {
		text: written.text,
		selector,
		chunks,
		cutNumber: cutInside(chunks, written.numbers),
		cutEscape: cutInside(chunks, written.escapes)
	}
}

/** The characters an edit puts into a text: JSON's own, a control character among them, and ones it never spells. */
const EDITS = [
	"{",
	"}",
	"[",
	"]",
	'"',
	",",
	":",
	"0",
	"1",
	"-",
	"+",
	".",
	"e",
	"t",
	"n",
	"\\",
	"u",
	" ",
	"\n",
	"\u0001",
	"x"
] as const

/** A character inserted, deleted or replaced at a drawn place. */
const editGen =
	(text: string): Gen<string> =>
	(source) => {
		const at = source.draw(int(0, text.length))
		const put = source.draw(element(EDITS))
		switch (source.draw(int(0, 2))) {
			case 0:
				return `${Str.slice(0, at)(text)}${put}${Str.slice(at)(text)}`
			case 1:
				return `${Str.slice(0, at)(text)}${Str.slice(at + 1)(text)}`
			default:
				return `${Str.slice(0, at)(text)}${put}${Str.slice(at + 1)(text)}`
		}
	}

/** The control characters a string refuses raw, a line break among them. */
const CONTROLS = ["\u0001", "\n", "\u001f"] as const

/**
 * The first edit of a text, where edits anywhere seldom land: a number's tail cut away, after its point or its
 * exponent, or a raw control character put inside a string, where an escape begins.
 */
type Broken = Readonly<{
	text: string
	edge: "anywhere" | "cut after a point" | "cut after an exponent" | "a raw control character"
}>

/** One edit at a token's edge the text has, if it has one. */
const brokenGen =
	(written: Written): Gen<Option.Option<Broken>> =>
	(source) => {
		const text = written.text
		const edges: ReadonlyArray<() => Broken> = [
			...Arr.map(written.tails, (tail) => (): Broken => ({
				text: `${Str.slice(0, tail.span[0])(text)}${Str.slice(tail.span[1])(text)}`,
				edge: tail.after === "point" ? "cut after a point" : "cut after an exponent"
			})),
			...Arr.map(written.escapes, ([at]) => (): Broken => ({
				text: `${Str.slice(0, at)(text)}${source.draw(element(CONTROLS))}${Str.slice(at)(text)}`,
				edge: "a raw control character"
			}))
		]
		return Option.map(Arr.get(edges, source.draw(int(0, Math.max(0, edges.length - 1)))), (edge) =>
			edge()
		)
	}

/**
 * A drawn JSON text with up to two edits, which may leave it JSON or not, cut into chunks: the first, half the time, at
 * a token's edge; and where that edit fell.
 */
export const editedGen: Gen<
	Readonly<{ text: string; chunks: ReadonlyArray<string>; edge: Broken["edge"] }>
> = (source) => {
	const written = source.draw(valueGen(3))
	const first = source.draw(boolean) ? source.draw(brokenGen(written)) : Option.none<Broken>()
	const broken = Option.getOrElse(first, (): Broken => ({ text: written.text, edge: "anywhere" }))
	const edits = source.draw(int(0, 2))
	let text = broken.text
	for (let made = 0; made < edits; made += 1) {
		text = source.draw(editGen(text))
	}
	return { text, chunks: source.draw(chunksGen(text)), edge: broken.edge }
}

/**
 * A small value: up to `depth` containers deep, at most two items or members in each, every leaf `1` and every member's
 * name empty.
 */
const smallGen =
	(depth: number): Gen<string> =>
	(source) => {
		const shape = depth === 0 ? 0 : source.draw(int(0, 2))
		if (shape === 0) {
			return "1"
		}
		const items = source.draw(array(smallGen(depth - 1), { min: 0, max: 2 }))
		return shape === 1
			? `[${Arr.join(items, ",")}]`
			: `{${Arr.join(
					Arr.map(items, (item) => `"":${item}`),
					","
				)}}`
	}

/**
 * Leaves the containers never hold, each a whole text of its own: a negative number of two digits, one with every
 * part, and a string of both escape forms.
 */
const LEAVES = ["-12", "-0.5e+3", '"\\u0041\\n"'] as const

/** The characters a one-edit text puts in: every structural one, a digit, a number's point, sign and exponent, a space. */
const PUTS = ["{", "}", "[", "]", ":", ",", '"', "1", ".", "-", "e", " "] as const

/**
 * A small value two containers deep or a leaf, as it is or one edit from it: a character put before or in place of
 * another, one deleted, or the text cut short. Every draw is bounded, so an exhaustion enumerates the whole space.
 */
export const oneEditGen: Gen<string> = (source) => {
	const text = source.draw(oneOf<string>([smallGen(2), element(LEAVES)]))
	const edit = source.draw(int(0, 4))
	if (edit === 0) {
		return text
	}
	const at = source.draw(int(0, text.length))
	const before = Str.slice(0, at)(text)
	switch (edit) {
		case 1:
			return before
		case 2:
			return `${before}${Str.slice(at + 1)(text)}`
		case 3:
			return `${before}${source.draw(element(PUTS))}${Str.slice(at)(text)}`
		default:
			return `${before}${source.draw(element(PUTS))}${Str.slice(at + 1)(text)}`
	}
}

/** Whether a spelled value is a list. */
const isList = (value: Spelled): value is ReadonlyArray<Spelled> => Arr.isArray(value)

/** A value the reader spelled, as JavaScript's own parser reads the same text: each numeral the number it spells. */
const plainOf = (value: Spelled): unknown => {
	if (value === null || typeof value === "boolean" || typeof value === "string") {
		return value
	}
	if (value instanceof Numeral) {
		return Number(value.text)
	}
	if (isList(value)) {
		return Arr.map(value, plainOf)
	}
	return Rec.map(value, plainOf)
}

/** What the reader took, each value as JavaScript's own parser reads it. */
export const plainSelected = (
	selected: ReadonlyArray<Selected>
): ReadonlyArray<Readonly<{ path: ReadonlyArray<string | number>; value: unknown }>> =>
	Arr.map(selected, (one) => ({ path: one.path, value: plainOf(one.value) }))

/**
 * The second reading: what a selector names in a value JavaScript's own parser read whole, in the text's order, each
 * with where it sits.
 */
export const selectedOf = (
	selector: Selector,
	value: unknown,
	path: ReadonlyArray<string | number>
): ReadonlyArray<Readonly<{ path: ReadonlyArray<string | number>; value: unknown }>> => {
	switch (selector.kind) {
		case "take":
			return [{ path, value }]
		case "every-item":
			return Arr.isArray(value)
				? Arr.flatMap(value, (item, at) => selectedOf(selector.of, item, [...path, at]))
				: []
		case "members":
		case "every-member":
			return Predicate.isObject(value) && !Arr.isArray(value)
				? Arr.flatMap(Rec.toEntries(value), ([member, item]) =>
						Option.match(
							selector.kind === "members"
								? Option.fromUndefinedOr(selector.of.get(member))
								: Option.some(selector.of),
							{
								onNone: () => [],
								onSome: (inner) => selectedOf(inner, item, [...path, member])
							}
						)
					)
				: []
	}
}
