import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
/**
 * The index rule's weights and persistence (rules.ts): target weights are the members' caps over their total, and a
 * persisted member changes only once its raw membership has differed for five consecutive days. Oracles: the cap
 * weights' definition, and each issuer's run of differing days counted on its own.
 */
import { Array as Arr, Effect, Option } from "effect"
import type { Issuer } from "#model.ts"
import { persist, persistedFrom, targetWeights } from "#rules.ts"
import { capsGen, NAMES, RULE, rawRunGen } from "#test/core.fixtures.ts"

export const weightsAreCapShares = property.explore(capsGen, {
	needs: {},
	situations: ["no members with a cap", "one member", "several members"],
	check: (_resources, c) => (caps) =>
		Effect.sync(() => {
			c.note(
				caps.length === 0
					? "no members with a cap"
					: caps.length === 1
						? "one member"
						: "several members"
			)
			const known = new Map(caps)
			const weights = targetWeights(NAMES, (issuer) => Option.fromUndefinedOr(known.get(issuer)))
			const total = Arr.reduce(caps, 0, (sum, [, cap]) => sum + cap)
			assert.deepEqual(
				Arr.map(weights, ([issuer, weight]) => [issuer, Math.round(weight * 1e12)] as const),
				Arr.map(caps, ([issuer, cap]) => [issuer, Math.round((cap / total) * 1e12)] as const),
				"each member's weight is its cap over the members' total"
			)
		}),
	oracle: { kind: "specification", name: "w*ᵢ = Cᵢ / Σⱼ Cⱼ over the members with a cap (§3.3)" },
	kept: [],
	kills: [
		{
			file: "packages/core/src/rules.ts",
			original: "\treturn Arr.map(sized, ([issuer, value]) => [issuer, value / total] as const)",
			replacement: "\treturn Arr.map(sized, ([issuer, value]) => [issuer, value] as const)",
			why: "Raw caps are not shares of the total; every weight differs from its definition."
		}
	]
})

export const membersChangeAfterFiveDays = property.explore(rawRunGen, {
	needs: {},
	situations: ["a member joined", "a member left", "a change undone before it held"],
	check: (_resources, c) => (run) =>
		Effect.sync(() => {
			const first = Option.getOrElse(Arr.head(run), () => [])
			let persisted = persistedFrom(first)
			const members = new Set(first)
			const streak = new Map<Issuer, number>(Arr.map(NAMES, (issuer) => [issuer, 0]))
			for (const raw of Arr.drop(run, 1)) {
				persisted = persist(RULE, persisted, raw)
				for (const issuer of NAMES) {
					const differs = members.has(issuer) !== Arr.contains(raw, issuer)
					const days = differs ? (streak.get(issuer) ?? 0) + 1 : 0
					if (!differs && (streak.get(issuer) ?? 0) > 0) {
						c.note("a change undone before it held")
					}
					if (days >= RULE.persist) {
						c.note(members.has(issuer) ? "a member left" : "a member joined")
						if (members.has(issuer)) {
							members.delete(issuer)
						} else {
							members.add(issuer)
						}
						streak.set(issuer, 0)
					} else {
						streak.set(issuer, days)
					}
				}
				assert.deepEqual(
					persisted.members,
					Arr.filter(NAMES, (issuer) => members.has(issuer)),
					"an issuer joins or leaves once its raw membership has differed for five consecutive days"
				)
			}
		}),
	oracle: {
		kind: "second-implementation",
		name: "each issuer's run of differing days counted on its own"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/rules.ts",
			original: "\t\tif (count < rule.persist) {",
			replacement: "\t\tif (count < rule.persist - 1) {",
			why: "A change that has held four days takes effect a day early."
		}
	]
})
