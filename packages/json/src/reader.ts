import { Array as Arr, Data, Effect, Option, Record as Rec, Result, Schema, Stream } from "effect"

/**
 * A JSON number as its text spells it (RFC 8259 §6), never a float: the reader keeps the digits a writer chose, so an
 * exact quantity is read exactly from them.
 */
export class Numeral extends Data.Class<{ readonly text: string }> {}

/** A JSON value as its text spelled it: what `Json` is, with every number kept as its `Numeral`. */
export type Spelled =
	| null
	| boolean
	| string
	| Numeral
	| ReadonlyArray<Spelled>
	| { readonly [member: string]: Spelled }

/**
 * Which values of a JSON text to read: the value here whole (`take`), the members named (`members`), every member of
 * an object (`everyMember`) or every item of a list (`everyItem`), each followed by what to read under it. Everything
 * the selector does not name is scanned and checked, never built.
 */
export type Selector =
	| Readonly<{ kind: "take" }>
	| Readonly<{ kind: "members"; of: ReadonlyMap<string, Selector> }>
	| Readonly<{ kind: "every-member"; of: Selector }>
	| Readonly<{ kind: "every-item"; of: Selector }>

/** The value here, whole. */
export const take: Selector = { kind: "take" }

/** The members named, each read by its own selector; an object's other members are skipped. */
export const members = (of: ReadonlyMap<string, Selector>): Selector => ({ kind: "members", of })

/** Every member of an object, each read by the same selector. */
export const everyMember = (of: Selector): Selector => ({ kind: "every-member", of })

/** Every item of a list, each read by the same selector. */
export const everyItem = (of: Selector): Selector => ({ kind: "every-item", of })

/** One value a selector names, read whole, and where it sits: object members and list indexes from the top. */
export type Selected = Readonly<{ path: ReadonlyArray<string | number>; value: Spelled }>

/**
 * JSON text that RFC 8259 does not spell: where it went wrong, counted in UTF-16 code units from the text's start,
 * what the grammar called for there, and what the text held instead.
 */
export class JsonMalformed extends Schema.TaggedError<
	JsonMalformed,
	{ readonly brand: unique symbol }
>()("JsonMalformed", { at: Schema.Int, expected: Schema.String, found: Schema.String }) {}

/** Where a number's text stands in RFC 8259's grammar: after its sign, its leading zero, an integer digit, and so on. */
type NumberPart = "sign" | "zero" | "int" | "dot" | "frac" | "e" | "exp-sign" | "exp"

/** The literals JSON spells. */
type Word = "true" | "false" | "null"

/**
 * What the lexer is in the middle of between two chunks: a value due, one just ended, an object's first or next member
 * name, its colon, a list's first item, a string (its text kept or not, a key's or a value's), an escape within it, a
 * `\u` escape's digits so far, a number's text and part, a literal's letters so far, or the end of the text's one value.
 */
type Lexing =
	| Readonly<{ kind: "value" | "after" | "first-key" | "key" | "colon" | "first-item" | "done" }>
	| Readonly<{
			kind: "string" | "escape"
			isKey: boolean
			keep: boolean
			text: string
	  }>
	| Readonly<{
			kind: "unicode"
			isKey: boolean
			keep: boolean
			text: string
			digits: number
			unit: number
	  }>
	| Readonly<{ kind: "number"; keep: boolean; text: string; part: NumberPart }>
	| Readonly<{ kind: "literal"; keep: boolean; word: Word; at: number }>

/**
 * One open container: an object or list the selector still looks inside (with the member name or index it is at), one
 * it skips, or one inside a taken value, which is built.
 */
type Frame =
	| Readonly<{
			kind: "seek-object"
			node: Extract<Selector, Readonly<{ kind: "members" | "every-member" }>>
			key: string
	  }>
	| Readonly<{ kind: "seek-array"; node: Selector; index: number }>
	| Readonly<{ kind: "skip-object" | "skip-array" }>
	| Readonly<{
			kind: "build-object"
			entries: ReadonlyArray<readonly [string, Spelled]>
			key: string
	  }>
	| Readonly<{ kind: "build-array"; items: ReadonlyArray<Spelled> }>

/** The value being taken: how many containers were open when it began, and where it sits. */
type Taking = Readonly<{ depth: number; path: ReadonlyArray<string | number> }>

/** The reader between chunks: the selector, how much text it has read, the open containers, the taking and the lexer. */
type Reading = Readonly<{
	selector: Selector
	offset: number
	frames: ReadonlyArray<Frame>
	taking: Option.Option<Taking>
	lexing: Lexing
}>

/** A frame the step may change in place: its own copy, so the reading it came from stays as it was. */
type OpenFrame =
	| {
			kind: "seek-object"
			node: Extract<Selector, Readonly<{ kind: "members" | "every-member" }>>
			key: string
	  }
	| { kind: "seek-array"; node: Selector; index: number }
	| { kind: "skip-object" | "skip-array" }
	| { kind: "build-object"; entries: Array<readonly [string, Spelled]>; key: string }
	| { kind: "build-array"; items: Array<Spelled> }

const opened = (frame: Frame): OpenFrame => {
	switch (frame.kind) {
		case "seek-object":
			return { kind: frame.kind, node: frame.node, key: frame.key }
		case "seek-array":
			return { kind: frame.kind, node: frame.node, index: frame.index }
		case "skip-object":
		case "skip-array":
			return { kind: frame.kind }
		case "build-object":
			return { kind: frame.kind, entries: [...frame.entries], key: frame.key }
		case "build-array":
			return { kind: frame.kind, items: [...frame.items] }
	}
}

/** The reading of a text not yet begun. */
const begin = (selector: Selector): Reading => ({
	selector,
	offset: 0,
	frames: [],
	taking: Option.none(),
	lexing: { kind: "value" }
})

/** What the grammar calls for in each of the lexer's states, as a refusal names it. */
const EXPECTED: Readonly<Record<Lexing["kind"], string>> = {
	value: "a value",
	after: "`,` or the container's close",
	"first-key": "a member's name or `}`",
	key: "a member's name",
	colon: "`:`",
	"first-item": "a value or `]`",
	done: "the end of the text",
	string: 'a character, `\\` or the closing `"`',
	escape: 'an escape: one of `"\\/bfnrtu`',
	unicode: "a hex digit",
	number: "a digit",
	literal: "a literal: `true`, `false` or `null`"
}

/** The values of the hex digits' characters. */
const HEX: Readonly<Record<string, number>> = {
	"0": 0,
	"1": 1,
	"2": 2,
	"3": 3,
	"4": 4,
	"5": 5,
	"6": 6,
	"7": 7,
	"8": 8,
	"9": 9,
	a: 10,
	b: 11,
	c: 12,
	d: 13,
	e: 14,
	f: 15,
	A: 10,
	B: 11,
	C: 12,
	D: 13,
	E: 14,
	F: 15
}

/** The text each escape's letter stands for (RFC 8259 §7), `u` apart. */
const ESCAPED: Readonly<Record<string, string>> = {
	'"': '"',
	"\\": "\\",
	"/": "/",
	b: "\b",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "\t"
}

/** The literals by their first letter. */
const WORDS: Readonly<Record<string, Word>> = { t: "true", f: "false", n: "null" }

const isSpace = (c: string) => c === " " || c === "\n" || c === "\r" || c === "\t"

const isDigit = (c: string) => c >= "0" && c <= "9"

/** Whether a number may end in this part. */
const ends = (part: NumberPart) =>
	part === "zero" || part === "int" || part === "frac" || part === "exp"

/** A literal's value. */
const literalOf = (word: Word): Spelled => (word === "null" ? null : word === "true")

/** The part a number's text is in after one more character, or none when the character does not continue it. */
const partAfter = (part: NumberPart, c: string): Option.Option<NumberPart> => {
	const digit = isDigit(c)
	const exponent = c === "e" || c === "E"
	switch (part) {
		case "sign":
			return digit ? Option.some(c === "0" ? "zero" : "int") : Option.none()
		case "zero":
			return c === "." ? Option.some("dot") : exponent ? Option.some("e") : Option.none()
		case "int":
			return digit
				? Option.some("int")
				: c === "."
					? Option.some("dot")
					: exponent
						? Option.some("e")
						: Option.none()
		case "dot":
			return digit ? Option.some("frac") : Option.none()
		case "frac":
			return digit ? Option.some("frac") : exponent ? Option.some("e") : Option.none()
		case "e":
			return c === "+" || c === "-"
				? Option.some("exp-sign")
				: digit
					? Option.some("exp")
					: Option.none()
		case "exp-sign":
		case "exp":
			return digit ? Option.some("exp") : Option.none()
	}
}

/** What one character did to the reading: read, refused, or a number ended by it, which is read again after. */
type Outcome = "read" | "again" | "refused"

/**
 * One chunk of text read: the reading after it and the values it completed, or where the text breaks the grammar.
 * The reading given is never changed. Inside a skipped value nothing is built: a string's text, a number's digits and
 * a member's name are checked and dropped.
 */
const step = (
	reading: Reading,
	chunk: string
): Result.Result<readonly [Reading, ReadonlyArray<Selected>], JsonMalformed> => {
	const frames = Arr.map(reading.frames, opened)
	const selected: Array<Selected> = []
	let taking = reading.taking
	const lexing = reading.lexing
	let mode: Lexing["kind"] = lexing.kind
	let isKey = "isKey" in lexing ? lexing.isKey : false
	let keep = "keep" in lexing ? lexing.keep : false
	let text = "text" in lexing ? lexing.text : ""
	let digits = lexing.kind === "unicode" ? lexing.digits : 0
	let unit = lexing.kind === "unicode" ? lexing.unit : 0
	let part: NumberPart = lexing.kind === "number" ? lexing.part : "sign"
	let word: Word = lexing.kind === "literal" ? lexing.word : "null"
	let at = lexing.kind === "literal" ? lexing.at : 0
	let offset = reading.offset

	const top = () => Option.getOrUndefined(Arr.last(frames))

	const pathNow = (): ReadonlyArray<string | number> =>
		Arr.flatMap(frames, (frame): ReadonlyArray<string | number> => {
			switch (frame.kind) {
				case "seek-object":
					return [frame.key]
				case "seek-array":
					return [frame.index]
				case "skip-object":
				case "skip-array":
				case "build-object":
				case "build-array":
					return []
			}
		})

	const childOf = (): Option.Option<Selector> => {
		const parent = top()
		if (parent === undefined) {
			return Option.some(reading.selector)
		}
		switch (parent.kind) {
			case "seek-object":
				return parent.node.kind === "members"
					? Option.fromUndefinedOr(parent.node.of.get(parent.key))
					: Option.some(parent.node.of)
			case "seek-array":
				return Option.some(parent.node)
			case "skip-object":
			case "skip-array":
			case "build-object":
			case "build-array":
				return Option.none()
		}
	}

	const settled = () => {
		mode = frames.length === 0 ? "done" : "after"
	}

	const kept = (value: Spelled) => {
		const open = Option.getOrUndefined(taking)
		if (open !== undefined && frames.length === open.depth) {
			selected.push({ path: open.path, value })
			taking = Option.none()
		} else {
			const parent = top()
			if (parent?.kind === "build-object") {
				parent.entries.push([parent.key, value])
			}
			if (parent?.kind === "build-array") {
				parent.items.push(value)
			}
		}
		settled()
	}

	const close = () => {
		const frame = frames.pop()
		switch (frame?.kind) {
			case "build-object":
				return kept(Rec.fromEntries(frame.entries))
			case "build-array":
				return kept(frame.items)
			case "seek-object":
			case "seek-array":
			case "skip-object":
			case "skip-array":
			case undefined:
				return settled()
		}
	}

	const beginValue = (c: string): Outcome => {
		const building = Option.isSome(taking)
		const node = building ? undefined : Option.getOrUndefined(childOf())
		if (node?.kind === "take") {
			taking = Option.some({ depth: frames.length, path: pathNow() })
		}
		const build = building || node?.kind === "take"
		if (c === "{") {
			frames.push(
				build
					? { kind: "build-object", entries: [], key: "" }
					: node?.kind === "members" || node?.kind === "every-member"
						? { kind: "seek-object", node, key: "" }
						: { kind: "skip-object" }
			)
			mode = "first-key"
			return "read"
		}
		if (c === "[") {
			frames.push(
				build
					? { kind: "build-array", items: [] }
					: node?.kind === "every-item"
						? { kind: "seek-array", node: node.of, index: 0 }
						: { kind: "skip-array" }
			)
			mode = "first-item"
			return "read"
		}
		keep = build
		if (c === '"') {
			mode = "string"
			isKey = false
			text = ""
			return "read"
		}
		const literal = WORDS[c]
		if (literal !== undefined) {
			mode = "literal"
			word = literal
			at = 1
			return "read"
		}
		if (c === "-" || isDigit(c)) {
			mode = "number"
			text = build ? c : ""
			part = c === "-" ? "sign" : c === "0" ? "zero" : "int"
			return "read"
		}
		return "refused"
	}

	const read = (c: string): Outcome => {
		switch (mode) {
			case "value":
			case "first-item":
				if (isSpace(c)) {
					return "read"
				}
				if (mode === "first-item" && c === "]") {
					close()
					return "read"
				}
				return beginValue(c)
			case "after": {
				if (isSpace(c)) {
					return "read"
				}
				const frame = top()
				const inObject =
					frame?.kind === "seek-object" ||
					frame?.kind === "skip-object" ||
					frame?.kind === "build-object"
				if (c === ",") {
					if (frame?.kind === "seek-array") {
						frame.index += 1
					}
					mode = inObject ? "key" : "value"
					return "read"
				}
				if ((c === "}" && inObject) || (c === "]" && !inObject)) {
					close()
					return "read"
				}
				return "refused"
			}
			case "first-key":
			case "key": {
				if (isSpace(c)) {
					return "read"
				}
				if (mode === "first-key" && c === "}") {
					close()
					return "read"
				}
				if (c !== '"') {
					return "refused"
				}
				const frame = top()
				mode = "string"
				isKey = true
				keep = frame?.kind === "seek-object" || frame?.kind === "build-object"
				text = ""
				return "read"
			}
			case "colon":
				if (isSpace(c)) {
					return "read"
				}
				if (c !== ":") {
					return "refused"
				}
				mode = "value"
				return "read"
			case "string":
				if (c === "\\") {
					mode = "escape"
					return "read"
				}
				if (c === '"') {
					if (!isKey) {
						if (keep) {
							kept(text)
						} else {
							settled()
						}
						return "read"
					}
					const frame = top()
					if (frame?.kind === "seek-object" || frame?.kind === "build-object") {
						frame.key = text
					}
					mode = "colon"
					return "read"
				}
				if (c < " ") {
					return "refused"
				}
				if (keep) {
					text += c
				}
				return "read"
			case "escape": {
				if (c === "u") {
					mode = "unicode"
					digits = 0
					unit = 0
					return "read"
				}
				const letter = ESCAPED[c]
				if (letter === undefined) {
					return "refused"
				}
				if (keep) {
					text += letter
				}
				mode = "string"
				return "read"
			}
			case "unicode": {
				const value = HEX[c]
				if (value === undefined) {
					return "refused"
				}
				unit = unit * 16 + value
				digits += 1
				if (digits === 4) {
					if (keep) {
						text += String.fromCharCode(unit)
					}
					mode = "string"
				}
				return "read"
			}
			case "number": {
				const next = partAfter(part, c)
				if (Option.isSome(next)) {
					part = next.value
					if (keep) {
						text += c
					}
					return "read"
				}
				if (!ends(part)) {
					return "refused"
				}
				if (keep) {
					kept(new Numeral({ text }))
				} else {
					settled()
				}
				return "again"
			}
			case "literal":
				if (c !== word[at]) {
					return "refused"
				}
				at += 1
				if (at === word.length) {
					if (keep) {
						kept(literalOf(word))
					} else {
						settled()
					}
				}
				return "read"
			case "done":
				return isSpace(c) ? "read" : "refused"
		}
	}

	for (const c of chunk) {
		let outcome = read(c)
		while (outcome === "again") {
			outcome = read(c)
		}
		if (outcome === "refused") {
			return Result.fail(JsonMalformed.make({ at: offset, expected: EXPECTED[mode], found: c }))
		}
		offset += c.length
	}

	const after: Lexing =
		mode === "string" || mode === "escape"
			? { kind: mode, isKey, keep, text }
			: mode === "unicode"
				? { kind: mode, isKey, keep, text, digits, unit }
				: mode === "number"
					? { kind: mode, keep, text, part }
					: mode === "literal"
						? { kind: mode, keep, word, at }
						: { kind: mode }
	return Result.succeed([
		{ selector: reading.selector, offset, frames, taking, lexing: after },
		selected
	] as const)
}

/**
 * The text's end read: the one top-level number it ended, if a selector names it, or nothing when its value is whole;
 * or the refusal of a text that ends inside its value, or holds none.
 */
const finish = (reading: Reading): Result.Result<ReadonlyArray<Selected>, JsonMalformed> => {
	const lexing = reading.lexing
	if (lexing.kind === "done") {
		return Result.succeed([])
	}
	if (lexing.kind === "number" && ends(lexing.part) && reading.frames.length === 0) {
		return Result.succeed(
			Option.match(reading.taking, {
				onNone: () => [],
				onSome: (open) => [{ path: open.path, value: new Numeral({ text: lexing.text }) }]
			})
		)
	}
	return Result.fail(
		JsonMalformed.make({ at: reading.offset, expected: EXPECTED[lexing.kind], found: "the end" })
	)
}

/** A piece of the text, or its end. */
type Piece = Readonly<{ kind: "text"; text: string }> | Readonly<{ kind: "end" }>

/**
 * The values a selector names in one JSON text (RFC 8259), read from its chunks as they arrive and emitted as each
 * completes, whatever the chunks' boundaries: what the reader holds is the open containers and the one value being
 * taken, never the text. Text the grammar refuses ends the stream with `JsonMalformed`.
 */
export const select =
	(selector: Selector) =>
	<E, R>(text: Stream.Stream<string, E, R>): Stream.Stream<Selected, E | JsonMalformed, R> =>
		text.pipe(
			Stream.map((chunk): Piece => ({ kind: "text", text: chunk })),
			Stream.concat(Stream.succeed<Piece>({ kind: "end" })),
			Stream.mapAccumEffect(
				() => begin(selector),
				(reading, piece) =>
					Effect.fromResult(
						piece.kind === "text"
							? step(reading, piece.text)
							: Result.map(finish(reading), (values) => [reading, values] as const)
					)
			)
		)
