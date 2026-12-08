import { Array as Arr, Option } from "effect"
import { at, type Matrix } from "#linear.ts"

/** Trading days in a year: daily covariance times this is annual. */
const TRADING_DAYS = 252

/**
 * Ledoit–Wolf shrinkage of the sample covariance of T observations of N series (row-major, T×N): the sample
 * covariance S of the demeaned observations is shrunk toward μI, μ = tr S / N, by the weight min(β, δ)/δ the data
 * estimates (δ = ‖S − μI‖², β = Σₜ‖xₜxₜᵀ − S‖² / T²). No constant is set by hand. The result is positive-definite
 * whenever that weight is positive and some series varies; when every observation's outer product equals S (two
 * days always do) the weight is zero and S comes back as it is, which may be singular, so the decision adds 1e-10 to
 * the diagonal before it factors.
 */
export const ledoitWolf = (
	observations: Matrix
): Readonly<{ matrix: Matrix; shrinkage: number }> => {
	const n = observations.columns
	const t = observations.values.length / n
	const centered = new Float64Array(observations.values)
	for (let column = 0; column < n; column++) {
		let mean = 0
		for (let row = 0; row < t; row++) {
			mean += at(centered, row * n + column)
		}
		mean /= t
		for (let row = 0; row < t; row++) {
			centered[row * n + column] = at(centered, row * n + column) - mean
		}
	}
	const sample = new Float64Array(n * n)
	for (let i = 0; i < n; i++) {
		for (let j = 0; j < n; j++) {
			let sum = 0
			for (let row = 0; row < t; row++) {
				sum += at(centered, row * n + i) * at(centered, row * n + j)
			}
			sample[i * n + j] = sum / t
		}
	}
	let trace = 0
	for (let i = 0; i < n; i++) {
		trace += at(sample, i * n + i)
	}
	const mu = trace / n
	let delta = 0
	for (let i = 0; i < n; i++) {
		for (let j = 0; j < n; j++) {
			const target = i === j ? mu : 0
			delta += (at(sample, i * n + j) - target) ** 2
		}
	}
	let beta = 0
	for (let row = 0; row < t; row++) {
		for (let i = 0; i < n; i++) {
			const xi = at(centered, row * n + i)
			for (let j = 0; j < n; j++) {
				beta += (xi * at(centered, row * n + j) - at(sample, i * n + j)) ** 2
			}
		}
	}
	beta /= t * t
	const shrink = delta > 0 ? Math.min(beta, delta) / delta : 1
	const shrunk = new Float64Array(n * n)
	for (let i = 0; i < n; i++) {
		for (let j = 0; j < n; j++) {
			shrunk[i * n + j] = (1 - shrink) * at(sample, i * n + j) + (i === j ? shrink * mu : 0)
		}
	}
	return { matrix: { values: shrunk, columns: n }, shrinkage: shrink }
}

/**
 * The annualized covariance of N issuers (§4.3) from their closes over the window, one row a trading day, oldest
 * first, one more row than the window's returns: Ledoit–Wolf on daily log returns, a return a close is missing for
 * filled with that day's mean over the issuers that have one, and with zero on a day none has.
 */
export const covariance = (closes: ReadonlyArray<ReadonlyArray<Option.Option<number>>>): Matrix => {
	const n = Arr.match(closes, {
		onEmpty: () => 0,
		onNonEmpty: (rows) => Arr.headNonEmpty(rows).length
	})
	const returns = Arr.map(Arr.drop(closes, 1), (today, row) =>
		Arr.map(today, (close, column) =>
			Option.zipWith(
				close,
				Option.flatMap(Arr.get(closes, row), (yesterday) =>
					Option.flatten(Arr.get(yesterday, column))
				),
				(now, before) => Math.log(now) - Math.log(before)
			)
		)
	)
	const filled = new Float64Array(returns.length * n)
	for (const [row, today] of returns.entries()) {
		const known = Arr.getSomes(today)
		const mean =
			known.length === 0 ? 0 : Arr.reduce(known, 0, (sum, value) => sum + value) / known.length
		for (const [column, value] of today.entries()) {
			filled[row * n + column] = Option.getOrElse(value, () => mean)
		}
	}
	const shrunk = ledoitWolf({ values: filled, columns: n }).matrix
	return { values: shrunk.values.map((value) => value * TRADING_DAYS), columns: n }
}
