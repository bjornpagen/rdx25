/**
 * The split the owner records (split.ts, §6.1): no broker tool reports a split, so only one that turns the ledger's
 * lots of the issuer from apart into the broker's is recorded. Oracle: §6.1's reconcile, the ledger's lots the
 * broker's lot by lot, and the split's arithmetic, each lot's shares times new over old at the same whole cost.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Effect } from "effect"
import { splitEventOf } from "#events.ts"
import { type SplitChecked, splitChecked } from "#split.ts"
import {
	type Announced,
	historyOf,
	RULES,
	SPLIT_DAY,
	SPLIT_CIK,
	splitGen,
	splitLotsOf,
	RECORDED,
	UNSPLIT
} from "#test/split.fixtures.ts"

export const splitRecordedOnlyWhenItIsTheBrokers = property.explore(splitGen, {
	needs: {},
	situations: ["a forward split", "a reverse split"],
	check: (_resources, c) => (drawn) =>
		Effect.sync(() => {
			c.note(drawn.applied[0] > drawn.applied[1] ? "a forward split" : "a reverse split")
			const history = historyOf(drawn.lots)
			const checked = (broker: Announced, recorded: Announced): SplitChecked["kind"] =>
				splitChecked(
					RULES,
					{ history, brokerLots: splitLotsOf(drawn.lots, broker), through: RECORDED },
					splitEventOf(SPLIT_CIK, SPLIT_DAY, recorded[0], recorded[1])
				).kind
			assert.deepEqual(
				{
					applied: checked(drawn.applied, drawn.applied),
					other: checked(drawn.applied, drawn.other),
					unsplit: checked(UNSPLIT, drawn.applied)
				},
				{ applied: "agrees", other: "apart", unsplit: "agreed-before" },
				"the broker's split is recorded, another is refused, and lots that already agree record nothing"
			)
		}),
	oracle: { kind: "specification", name: "§6.1: the ledger's lots are the broker's, lot by lot" },
	kept: [],
	kills: [
		{
			file: "packages/bot/src/split.ts",
			original: "\treturn Arr.match(apartOn(rules, account, split, [...account.history, split]), {",
			replacement: "\treturn Arr.match(apartOn(rules, account, split, account.history), {",
			why: "The check never folds the split, so the broker's split is refused and the reconcile holds every day after it."
		},
		{
			file: "packages/bot/src/split.ts",
			original: "\tif (apartOn(rules, account, split, account.history).length === 0) {",
			replacement: "\tif (false) {",
			why: "A split is checked even when the lots already agree, so a second split of lots the broker never split could be recorded where it reconciles by chance."
		}
	]
})
