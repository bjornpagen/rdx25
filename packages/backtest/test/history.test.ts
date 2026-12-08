/**
 * The history is read once and checked whole (history.ts): a close the file stored as a float32 widened to a double,
 * and a dividend it stored as a double, read back as the exact decimal written; and files that miss a row the history
 * needs (a close after a name was first quoted, a close for a cap or a dividend, a cap or QQQ row for a price day, a
 * price day for a dividend or the account's opening, the price days in order) are refused at load, never read as a
 * market without the name. Oracles: IEEE 754's round trip of a decimal of at most six (float32) or fifteen (double)
 * significant digits, and the files' layout as the history's writer made it.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, BigDecimal, Effect, Exit, Schema } from "effect"
import { historyOf, StoredClose, StoredDividend } from "#history.ts"
import { DEFECTS, filesGen, storedGen } from "#test/history.fixtures.ts"

export const storedNumbersReadExact = property.explore(storedGen, {
	needs: {},
	situations: ["a close", "a dividend"],
	check:
		(_resources, c) =>
		({ width, decimal, stored }) =>
			Effect.gen(function* () {
				c.note(width)
				const read = yield* Schema.decodeEffect(width === "a close" ? StoredClose : StoredDividend)(
					stored
				)
				assert.ok(
					BigDecimal.equals(read, decimal),
					`${String(stored)} reads as ${BigDecimal.format(read)}, written as ${BigDecimal.format(decimal)}`
				)
			}),
	oracle: {
		kind: "specification",
		name: "IEEE 754: a decimal of at most 6 (float32) or 15 (double) significant digits is the shortest that reads back to its float"
	},
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/history.ts",
			original: "\treturn BigDecimal.fromStringUnsafe(value.toPrecision(digits))",
			replacement: "\treturn BigDecimal.fromNumberUnsafe(value)",
			why: "A close is read as the float32 widened to a double, $40.560001373291016 for $40.56, and every fill is off the cent."
		}
	]
})

export const historyIsWhole = property.explore(filesGen, {
	needs: {},
	situations: DEFECTS,
	check:
		(_resources, c) =>
		({ defect, files }) =>
			Effect.gen(function* () {
				c.note(defect)
				const read = yield* Effect.exit(historyOf(files))
				assert.equal(
					Exit.isSuccess(read),
					defect === "none",
					`files with ${defect} are ${Exit.isSuccess(read) ? "read" : "refused"}`
				)
				if (Exit.isSuccess(read)) {
					assert.equal(
						Arr.headNonEmpty(read.value.days).day,
						files.account.opened,
						"the account trades from the day it opens"
					)
				}
			}),
	oracle: {
		kind: "specification",
		name: "the history's files as their writer laid them out, one row a price day"
	},
	kept: [],
	kills: [
		{
			file: "packages/backtest/src/history.ts",
			original: "\t\tfor (const ticker of [...quoted, ...Rec.keys(cap.cap)]) {",
			replacement: "\t\tfor (const ticker of Rec.keys(cap.cap)) {",
			why: "A name drops out of the closes for a day and the replay finds no price for a lot it holds."
		},
		{
			file: "packages/backtest/src/history.ts",
			original: '\tyield* refused("inputs/qqq.jsonl.gz", misaligned(days, files.qqq))',
			replacement: "\tyield* Effect.void",
			why: "QQQ's level is short a row, and the side account compounds by the wrong day's return from then on."
		}
	]
})
