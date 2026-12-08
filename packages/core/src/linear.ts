/**
 * Dense row-major matrices over Float64Array, for the covariance and the decision's tracking term. Sizes are the
 * caller's: a matrix is its values and its column count, and an index outside the values is a defect.
 */
export type Matrix = Readonly<{ values: Float64Array; columns: number }>

/** The value at `index`; an index outside the array is a defect in the caller. */
export const at = (values: Float64Array, index: number): number => {
	const value = values[index]
	if (value === undefined) {
		throw new RangeError(`index ${String(index)} outside ${String(values.length)} values`)
	}
	return value
}

/** The entry at row `row`, column `column`. */
const entry = (matrix: Matrix, row: number, column: number): number =>
	at(matrix.values, row * matrix.columns + column)

/**
 * The lower Cholesky factor L of a symmetric positive-definite matrix, L·Lᵀ = A (the Cholesky–Banachiewicz order,
 * row by row, as LAPACK's potrf yields it to rounding). A matrix that is not positive-definite is a defect: the
 * covariance is Ledoit–Wolf shrunk and always is.
 */
export const cholesky = (matrix: Matrix): Matrix => {
	const n = matrix.columns
	const lower = new Float64Array(n * n)
	for (let row = 0; row < n; row++) {
		for (let column = 0; column <= row; column++) {
			let sum = entry(matrix, row, column)
			for (let k = 0; k < column; k++) {
				sum -= at(lower, row * n + k) * at(lower, column * n + k)
			}
			if (row === column) {
				if (sum <= 0) {
					throw new RangeError(`the matrix is not positive-definite at ${String(row)}`)
				}
				lower[row * n + column] = Math.sqrt(sum)
			} else {
				lower[row * n + column] = sum / at(lower, column * n + column)
			}
		}
	}
	return { values: lower, columns: n }
}
