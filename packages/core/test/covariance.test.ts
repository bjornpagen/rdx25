import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
/**
 * Ledoit–Wolf (covariance.ts ledoitWolf) is positive-definite whenever it estimates a shrinkage (above rounding) and some
 * series varies, fewer days than series included, where the sample covariance alone is singular. Oracle: a Cholesky
 * factor exists exactly for a positive-definite matrix.
 */
import { Array as Arr, Effect } from "effect"
import { ledoitWolf } from "#covariance.ts"
import { cholesky } from "#linear.ts"
import { ledoitWolfByMoments, returnsGen } from "#test/core.fixtures.ts"

export const shrunkIsPositiveDefinite = property.explore(returnsGen, {
	needs: {},
	situations: [
		"fewer days than series",
		"at least as many days as series",
		"no variance",
		"no shrinkage"
	],
	check:
		(_resources, c) =>
		({ days, names, values }) =>
			Effect.gen(function* () {
				c.note(days < names ? "fewer days than series" : "at least as many days as series")
				const { matrix: shrunk, shrinkage } = ledoitWolf({
					values: Float64Array.from(values),
					columns: names
				})
				let trace = 0
				for (let i = 0; i < names; i++) {
					trace += shrunk.values[i * names + i] ?? 0
				}
				if (trace === 0) {
					c.note("no variance")
					return
				}
				if (shrinkage < 1e-6) {
					c.note("no shrinkage")
					return
				}
				yield* Effect.try({
					try: () => cholesky(shrunk),
					catch: (cause) => `the shrunk covariance has no Cholesky factor: ${String(cause)}`
				})
			}),
	oracle: {
		kind: "specification",
		name: "a Cholesky factor exists exactly for a positive-definite matrix"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/covariance.ts",
			original:
				"\t\t\tshrunk[i * n + j] = (1 - shrink) * at(sample, i * n + j) + (i === j ? shrink * mu : 0)",
			replacement: "\t\t\tshrunk[i * n + j] = (1 - shrink) * at(sample, i * n + j)",
			why: "Without the shrinkage target, fewer days than series leave the sample covariance singular; no factor exists."
		}
	]
})

export const shrinkageMatchesMoments = property.explore(returnsGen, {
	needs: {},
	situations: ["fewer days than series", "some shrinkage", "no shrinkage"],
	check:
		(_resources, c) =>
		({ days, names, values }) =>
			Effect.sync(() => {
				if (days < names) {
					c.note("fewer days than series")
				}
				const ours = ledoitWolf({ values: Float64Array.from(values), columns: names })
				const theirs = ledoitWolfByMoments(days, names, values)
				c.note(ours.shrinkage > 1e-9 && ours.shrinkage < 1 ? "some shrinkage" : "no shrinkage")
				const scale = Arr.reduce(theirs.matrix, 1e-12, (worst, entry) =>
					Math.max(worst, Math.abs(entry))
				)
				assert.deepEqual(
					Arr.filter(
						Arr.map(
							Arr.fromIterable(ours.matrix.values),
							(entry, index) => [index, entry, Arr.getUnsafe(theirs.matrix, index)] as const
						),
						([, entry, expected]) => Math.abs(entry - expected) > 1e-9 * scale
					),
					[],
					"every entry is Ledoit–Wolf's by its moments"
				)
				assert.ok(
					Math.abs(ours.shrinkage - theirs.shrinkage) <= 1e-9,
					`the weight ${String(ours.shrinkage)} is the moments' ${String(theirs.shrinkage)}`
				)
			}),
	oracle: {
		kind: "second-implementation",
		name: "Ledoit and Wolf (2004) by its moments, as scikit-learn writes it"
	},
	kept: [],
	kills: [
		{
			file: "packages/core/src/covariance.ts",
			original: "\tbeta /= t * t",
			replacement: "\tbeta /= t",
			why: "The shrinkage weight is T times too large, so a long window shrinks all the way to the target."
		}
	]
})
