import { Array as Arr, Context, Effect, Layer, Option, Schema } from "effect"
import source compiled from "#qp.wasm"

/** A sparse matrix in compressed sparse column form, as Clarabel reads it. */
export type Csc = Readonly<{
	rows: number
	columns: number
	starts: ReadonlyArray<number>
	indices: ReadonlyArray<number>
	values: ReadonlyArray<number>
}>

/** The cones a problem's constraint rows lie in, each a word in the solver's layout, the crate's `cone`. */
const CONES = { zero: 0, nonnegative: 1 } as const

/** A convex QP in Clarabel's standard form: minimize ½ zᵀPz + qᵀz subject to Az + s = b, s in the cones in order. */
export type Problem = Readonly<{
	p: Csc
	q: ReadonlyArray<number>
	a: Csc
	b: ReadonlyArray<number>
	cones: ReadonlyArray<Readonly<{ kind: keyof typeof CONES; dimension: number }>>
}>

/** Clarabel's statuses, kebab-cased: only `solved` and `almost-solved` are traded (§4.3). */
export const STATUSES = [
	"unsolved",
	"solved",
	"primal-infeasible",
	"dual-infeasible",
	"almost-solved",
	"almost-primal-infeasible",
	"almost-dual-infeasible",
	"max-iterations",
	"max-time",
	"numerical-error",
	"insufficient-progress",
	"callback-terminated"
] as const

/**
 * What the solver answered: its status, the primal vector x it ended on, the dual vector z and the slacks s (one each a
 * constraint row, so a caller can check the KKT conditions), and how many iterations it took.
 */
export const Solution = Schema.Struct({
	status: Schema.Literals(STATUSES),
	x: Schema.Array(Schema.Finite),
	z: Schema.Array(Schema.Finite),
	s: Schema.Array(Schema.Finite),
	iterations: Schema.Int
})

export type Solution = typeof Solution.Type

/** The solver refused a problem (a malformed matrix or cone), trapped, or answered with something that is not a solution. */
export class SolverFailed extends Schema.TaggedError<
	SolverFailed,
	{ readonly brand: unique symbol }
>()("SolverFailed", {
	message: Schema.String
}) {}

/** The solver as a service: one QP in, its solution out. */
export class Solver extends Context.Service<
	Solver,
	Readonly<{ solve: (problem: Problem) => Effect.Effect<Solution, SolverFailed> }>
>()("@rdx25/qp/solver") {}

/** An export of the module that takes words and answers a word. */
const Call = Schema.declare(
	(input: unknown): input is (...words: ReadonlyArray<number>) => unknown =>
		typeof input === "function"
)

/** What the crate exports: its memory, the reactor's initializer, the allocator and the solve. */
const Exports = Schema.Struct({
	memory: Schema.instanceOf(WebAssembly.Memory),
	_initialize: Call,
	qp_alloc: Call,
	qp_solve: Call
})

/**
 * WASI preview 1's errno for a file descriptor that is not open, the answer to every file call but a write: the solver
 * opens nothing.
 *
 * @formatConstant WASI preview 1's errno `badf`
 */
const BADF = 8

/** The words of the crate's `Answer`, in its `#[repr(C)]` order. */
const ANSWER = [
	"refused",
	"text",
	"textLength",
	"x",
	"xLength",
	"z",
	"zLength",
	"s",
	"sLength",
	"iterations"
] as const

type AnswerWord = (typeof ANSWER)[number]

/**
 * The seven calls the module imports from `wasi_snapshot_preview1`, the same in Node and in a Worker, neither of which
 * needs its own WASI for them. Clarabel reads the clock only to time a solve, and rdx25 sets no time limit, so the
 * clock is a counter, monotone and the same on every run; std seeds its hash maps from `random_get`, which reads zeros,
 * so a solve's iteration order is the same on every run too. Every write (a panic's message) is kept for the error the
 * solve fails with.
 */
const hostOf = (memory: () => WebAssembly.Memory, written: Array<Uint8Array>) => {
	const words = () => new DataView(memory().buffer)
	const counter = { ticks: 0n }
	return {
		wasi_snapshot_preview1: {
			random_get: (at: number, length: number) => {
				new Uint8Array(memory().buffer, at, length).fill(0)
				return 0
			},
			environ_get: () => 0,
			environ_sizes_get: (count: number, size: number) => {
				words().setUint32(count, 0, true)
				words().setUint32(size, 0, true)
				return 0
			},
			clock_time_get: (_clock: number, _precision: bigint, at: number) => {
				counter.ticks += 1n
				words().setBigUint64(at, counter.ticks, true)
				return 0
			},
			fd_close: () => BADF,
			fd_write: (_descriptor: number, vectors: number, count: number, wrote: number) => {
				const lengths = Array.from({ length: count }, (_, index) => {
					const vector = vectors + index * 8
					const at = words().getUint32(vector, true)
					const length = words().getUint32(vector + 4, true)
					written.push(new Uint8Array(memory().buffer, at, length).slice())
					return length
				})
				words().setUint32(
					wrote,
					Arr.reduce(lengths, 0, (sum, length) => sum + length),
					true
				)
				return 0
			},
			proc_exit: (code: number) => {
				written.push(new TextEncoder().encode(`exited ${String(code)}`))
			}
		}
	}
}

/** One solve on a fresh instance of the module: the problem written into its memory, solved, and its answer read out. */
const solveOn = Effect.fn("rdx25.qp.solve")(function* (
	module: WebAssembly.Module,
	problem: Problem
) {
	const written: Array<Uint8Array> = []
	const held = { memory: Option.none<WebAssembly.Memory>() }
	const memory = () => Option.getOrThrow(held.memory)
	const failed = (cause: unknown) =>
		SolverFailed.make({
			message: Arr.join(
				[String(cause), ...Arr.map(written, (bytes) => new TextDecoder().decode(bytes))],
				"; "
			)
		})
	const instance = yield* Effect.tryPromise({
		try: () => WebAssembly.instantiate(module, hostOf(memory, written)),
		catch: failed
	})
	const exports = yield* Schema.decodeUnknownEffect(Exports)(instance.exports).pipe(Effect.orDie)
	held.memory = Option.some(exports.memory)
	const called = (run: () => unknown) =>
		Effect.try({ try: run, catch: failed }).pipe(
			Effect.flatMap((result) => Schema.decodeUnknownEffect(Schema.Int)(result).pipe(Effect.orDie))
		)
	const placed = (bytes: number, write: (at: number) => void) =>
		Effect.tap(
			called(() => exports.qp_alloc(bytes)),
			(at) => Effect.sync(() => write(at))
		)
	const words = (values: ReadonlyArray<number>) =>
		placed(values.length * 4, (at) =>
			new Uint32Array(memory().buffer, at, values.length).set(values)
		)
	const floats = (values: ReadonlyArray<number>) =>
		placed(values.length * 8, (at) =>
			new Float64Array(memory().buffer, at, values.length).set(values)
		)
	const csc = (matrix: Csc) =>
		Effect.map(
			Effect.all([words(matrix.starts), words(matrix.indices), floats(matrix.values)]),
			([starts, indices, values]) => [
				matrix.rows,
				matrix.columns,
				starts,
				matrix.starts.length,
				indices,
				matrix.indices.length,
				values,
				matrix.values.length
			]
		)
	const cones = Arr.flatMap(problem.cones, (cone) => [CONES[cone.kind], cone.dimension])
	yield* Effect.try({ try: () => exports._initialize(), catch: failed })
	const [p, q, a, b, conesAt] = yield* Effect.all([
		csc(problem.p),
		floats(problem.q),
		csc(problem.a),
		floats(problem.b),
		words(cones)
	])
	const problemAt = yield* words([
		...p,
		q,
		problem.q.length,
		...a,
		b,
		problem.b.length,
		conesAt,
		cones.length
	])
	const answerAt = yield* called(() => exports.qp_solve(problemAt))
	const word = (name: AnswerWord) =>
		new DataView(memory().buffer).getUint32(answerAt + ANSWER.indexOf(name) * 4, true)
	const vector = (at: AnswerWord, length: AnswerWord) =>
		Arr.fromIterable(new Float64Array(memory().buffer, word(at), word(length)))
	const text = new TextDecoder().decode(
		new Uint8Array(memory().buffer, word("text"), word("textLength"))
	)
	return word("refused") === 1
		? { kind: "refused" as const, reason: text }
		: {
				kind: "answered" as const,
				answer: {
					status: text,
					x: vector("x", "xLength"),
					z: vector("z", "zLength"),
					s: vector("s", "sLength"),
					iterations: word("iterations")
				}
			}
})

/**
 * The solver over the crate built to WebAssembly (`pnpm build:qp` writes `packages/qp/qp.wasm`), imported as a module
 * source: Node 26 compiles it at the import, and a Worker's bundle uploads it as a compiled module, so both reach the
 * same `WebAssembly.Module` by the same line. Each solve gets an instance of its own, dropped when it answers.
 */
export const SolverLive = Layer.succeed(
	Solver,
	Solver.of({
		solve: (problem) =>
			solveOn(compiled, problem).pipe(
				Effect.flatMap((answered) =>
					answered.kind === "refused"
						? Effect.fail(SolverFailed.make({ message: answered.reason }))
						: Schema.decodeUnknownEffect(Solution)(answered.answer).pipe(
								Effect.mapError((cause) => SolverFailed.make({ message: cause.message }))
							)
				)
			)
	})
)
