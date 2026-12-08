import { Array as Arr } from "effect"
import type { Csc, Problem } from "#decide.ts"

/**
 * How far a solver's answer is from optimal, by the KKT conditions of Clarabel's standard form (minimize ½xᵀPx + qᵀx
 * subject to Ax + s = b, s in the cones): the primal residual ‖Ax + s − b‖∞, the dual residual ‖Px + q + Aᵀz‖∞, the
 * complementarity |sᵀz|, and the worst cone violation (a zero cone's slack away from 0; a nonnegative cone's slack or
 * dual below 0). An optimal point has all four zero; a solver within its tolerances has them small against the data.
 */
export type Kkt = Readonly<{ primal: number; dual: number; gap: number; cone: number }>

/** y = Mx for a CSC matrix; with `upper`, M holds only its upper triangle and the product is of the symmetric whole. */
const times = (matrix: Csc, x: ReadonlyArray<number>, upper: boolean): Array<number> => {
	const y = Array.from({ length: matrix.rows }, () => 0)
	for (let column = 0; column < matrix.columns; column++) {
		for (
			let entry = Arr.getUnsafe(matrix.starts, column);
			entry < Arr.getUnsafe(matrix.starts, column + 1);
			entry++
		) {
			const row = Arr.getUnsafe(matrix.indices, entry)
			const value = Arr.getUnsafe(matrix.values, entry)
			y[row] = Arr.getUnsafe(y, row) + value * Arr.getUnsafe(x, column)
			if (upper && row !== column) {
				y[column] = Arr.getUnsafe(y, column) + value * Arr.getUnsafe(x, row)
			}
		}
	}
	return y
}

/** y = Aᵀz for a CSC matrix. */
const transposeTimes = (matrix: Csc, z: ReadonlyArray<number>): Array<number> =>
	Array.from({ length: matrix.columns }, (_, column) => {
		let sum = 0
		for (
			let entry = Arr.getUnsafe(matrix.starts, column);
			entry < Arr.getUnsafe(matrix.starts, column + 1);
			entry++
		) {
			sum +=
				Arr.getUnsafe(matrix.values, entry) * Arr.getUnsafe(z, Arr.getUnsafe(matrix.indices, entry))
		}
		return sum
	})

const largest = (values: ReadonlyArray<number>): number =>
	Arr.reduce(values, 0, (worst, value) => Math.max(worst, Math.abs(value)))

/** The KKT residuals of a primal x, dual z and slack s for a problem (see Kkt). */
export const kktResidual = (
	problem: Problem,
	x: ReadonlyArray<number>,
	z: ReadonlyArray<number>,
	s: ReadonlyArray<number>
): Kkt => {
	const ax = times(problem.a, x, false)
	const px = times(problem.p, x, true)
	const aTz = transposeTimes(problem.a, z)
	let row = 0
	let cone = 0
	for (const block of problem.cones) {
		for (let at = row; at < row + block.dimension; at++) {
			const slack = Arr.getUnsafe(s, at)
			cone = Math.max(
				cone,
				block.kind === "zero" ? Math.abs(slack) : Math.max(-slack, -Arr.getUnsafe(z, at), 0)
			)
		}
		row += block.dimension
	}
	return {
		primal: largest(
			Arr.map(ax, (value, at) => value + Arr.getUnsafe(s, at) - Arr.getUnsafe(problem.b, at))
		),
		dual: largest(
			Arr.map(px, (value, at) => value + Arr.getUnsafe(problem.q, at) + Arr.getUnsafe(aTz, at))
		),
		gap: Math.abs(Arr.reduce(s, 0, (sum, slack, at) => sum + slack * Arr.getUnsafe(z, at))),
		cone
	}
}
