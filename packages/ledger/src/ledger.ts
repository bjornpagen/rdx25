import * as gRun from "@bjornpagen/grizzle/run"
import type { Gate, Side } from "@rdx25/core/execution"
import {
	Cik,
	type Day,
	issuerOfCik,
	type LedgerEvent,
	LotId,
	type Relief,
	type SaleReason
} from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Clock, Effect, Layer, Option, Order, Redacted } from "effect"
import { FetchHttpClient } from "effect/http"
import {
	configurationOf,
	type Configuration,
	type EditionHeader,
	headerOf
} from "#configuration.ts"
import type { Mail, Refusal, Solve, Stage, Verdict } from "#desk.schema.ts"
import { type Facts, factsOf } from "#facts.ts"
import * as T from "#logins.schema.g.js"
import { FRACTION_SCALE } from "#scales.schema.ts"
import { dayOfEpoch, decimalOf, numericOf, numericOfNumber } from "#wire.ts"

export type LedgerVia =
	| Readonly<{ readonly kind: "socket"; readonly directory: string; readonly port: number }>
	| Readonly<{
			readonly kind: "gate"
			readonly endpoint: `https://${string}`
			readonly waitUntil: (promise: Promise<unknown>) => void
			readonly secret: Redacted.Redacted
	  }>

export type LedgerConnection = Readonly<{
	readonly via: LedgerVia
	readonly database: string
}>

export const loginLayer = <L extends string>(
	login: gRun.Login<L, unknown>,
	{ via, database }: LedgerConnection
) => {
	const deploymentId = login.contractId
	const connect = (reach: gRun.Reach, credential: gRun.Credential, host: gRun.Host) =>
		gRun.NodeDb.layer({ login, reach, credential, host, deploymentId })
	switch (via.kind) {
		case "socket":
			return connect(
				{ tag: "Socket", directory: via.directory, port: via.port, database },
				{ tag: "Peer" },
				{ tag: "LongLived" }
			)
		case "gate":
			return FetchHttpClient.Fetch.pipe(
				Effect.map((fetch) =>
					connect(
						{
							tag: "Gate",
							endpoint: via.endpoint,
							database,
							fetch,
							authorization: Redacted.make(`Bearer ${Redacted.value(via.secret)}`)
						},
						{ tag: "Peer" },
						{ tag: "Freezable", waitUntil: via.waitUntil }
					)
				),
				Layer.unwrap
			)
	}
}

export const botLayer = (connection: LedgerConnection) => loginLayer(T.bot, connection)
const keeper = gRun.principal(T.bot.roles.keeper, {})

/**
 * One event of the log (§6.1), by kind, every amount exact and as the broker states it: a purchase filled for the bot's
 * own order, which opens the lot it names; a sale filled for the bot's own order, the broker's id of the order, and
 * the lots it relieved; a tax lot adopted when the ledger began, which opens the lot it names; or a split, every
 * `surrendered` shares becoming `issued`. Cash is never folded: the broker states it, and the tick reads it.
 */
export type Recorded = Readonly<
	| {
			kind: "Bought"
			lot: LotId
			day: Day
			cik: Cik
			shares: BigDecimal.BigDecimal
			price: BigDecimal.BigDecimal
			notional: BigDecimal.BigDecimal
			fees: BigDecimal.BigDecimal
	  }
	| {
			kind: "Sold"
			order: string
			day: Day
			cik: Cik
			price: BigDecimal.BigDecimal
			notional: BigDecimal.BigDecimal
			fees: BigDecimal.BigDecimal
			lots: Arr.NonEmptyReadonlyArray<Relief>
	  }
	| {
			kind: "Adopted"
			lot: LotId
			acquired: Day
			cik: Cik
			shares: BigDecimal.BigDecimal
			cost: BigDecimal.BigDecimal
	  }
	| { kind: "Split"; day: Day; cik: Cik; issued: bigint; surrendered: bigint }
>

/** How an issuer stands after a decided day (§3.3): a member, or joining or leaving with its streak of days. */
export type Standing =
	| Readonly<{ kind: "member" }>
	| Readonly<{ kind: "joining"; days: number }>
	| Readonly<{ kind: "leaving"; days: number }>

/** A decided day's membership as the ledger keeps it: each issuer's standing, issuers in name order. */
export type Membership = Readonly<{
	day: Day
	standings: ReadonlyArray<readonly [Cik, Standing]>
}>

/**
 * The membership a decided day carries forward (§3.3): its raw membership, and its persisted state, the members in force
 * and how many consecutive days each issuer whose raw membership differs from them has differed, in name order.
 */
export type Carried = Readonly<{
	raw: ReadonlyArray<Cik>
	members: ReadonlyArray<Cik>
	differing: ReadonlyArray<readonly [Cik, number]>
}>

/** A purchase decided: the issuer, its dollars, and its mid at the decision. */
export type DecidedPurchase = Readonly<{
	cik: Cik
	dollars: BigDecimal.BigDecimal
	mid: BigDecimal.BigDecimal
}>

/**
 * A sale decided: the issuer, why, its mid at the decision, and the orders it goes out as, each naming at most
 * LOTS_PER_SALE lots, in the order they go out.
 */
export type DecidedSale = Readonly<{
	cik: Cik
	reason: SaleReason
	mid: BigDecimal.BigDecimal
	parts: Arr.NonEmptyReadonlyArray<Arr.NonEmptyReadonlyArray<Relief>>
}>

/**
 * A trading day decided (§1.3, §3.3, §4), whole: the edition and the SEC refresh it was decided under, the account's
 * value at the decision, how the solve went, what the day came to, each issuer's standing, the target weights, the
 * gates that held it, the purchases and sales decided, and the broker lot each lot a sale names is sold as, on a day
 * whose lots paired (none on a day held because they stand apart).
 */
export type DecidedDay = Readonly<{
	day: Day
	edition: bigint
	refresh: Day
	total: BigDecimal.BigDecimal
	solve: Solve
	verdict: Verdict
	membership: Membership
	targets: ReadonlyArray<readonly [Cik, number]>
	held: ReadonlyArray<Readonly<{ gate: Gate; line: string }>>
	purchases: ReadonlyArray<DecidedPurchase>
	sales: ReadonlyArray<DecidedSale>
	pairing: ReadonlyMap<LotId, string>
}>

/** One order of a decided day: a purchase as its part 0, or one part of a sale, numbered from 0. */
export type PartKey = Readonly<{ cik: Cik; side: Side; part: number }>

/** What a run came to: its day done, the market shut, or stopped at a stage. */
export type RunOutcome =
	| Readonly<{ kind: "done" }>
	| Readonly<{ kind: "closed" }>
	| Readonly<{ kind: "crashed"; stage: Stage }>

export type Written =
	| Readonly<{ kind: "accepted" }>
	| Readonly<{ kind: "unchanged" }>
	| Readonly<{ kind: "refused"; constraint: string }>

/** The generated read-back spans every inserted relation, including empty inputs and exact replays. */
export const writtenOf = ({ changes }: T.finish$Row): Written =>
	Arr.some(changes, (row) => row.changed) ? { kind: "accepted" } : { kind: "unchanged" }
export const refusals = {
	DomainRefused: (error: gRun.DomainRefused) =>
		Effect.succeed<Written>({
			kind: "refused",
			constraint: `domain ${error.schema}.${error.domain}`
		}),
	InputRefused: (error: gRun.InputRefused) =>
		Effect.succeed<Written>({
			kind: "refused",
			constraint: `input ${Arr.join(error.fault.path, ".")} ${error.fault.fault}`
		}),
	Refused: (error: gRun.Refused) =>
		Effect.succeed<Written>({ kind: "refused", constraint: error.constraint })
} as const

const byName = Order.mapInput(Order.String, ([cik]: readonly [Cik, Standing]) => cik)

/**
 * A decided day's membership from what the decision carries: a member ranked in stands as a member, and each issuer
 * persistence counts a streak for, ranked in and no member, as joining, or a member ranked out, as leaving.
 */
export const membershipOf = (day: Day, carried: Carried): Membership => {
	const ranked = new Set(carried.raw)
	return {
		day,
		standings: Arr.sort(
			[
				...Arr.map(
					Arr.filter(carried.members, (cik) => ranked.has(cik)),
					(cik): readonly [Cik, Standing] => [cik, { kind: "member" }]
				),
				...Arr.map(carried.differing, ([cik, days]): readonly [Cik, Standing] => [
					cik,
					ranked.has(cik) ? { kind: "joining", days } : { kind: "leaving", days }
				])
			],
			byName
		)
	}
}

/** What a decided day's membership carries to the next: the raw membership, the members and the streaks. */
export const carriedOf = (membership: Membership): Carried => ({
	raw: Arr.flatMap(membership.standings, ([cik, standing]) =>
		standing.kind === "leaving" ? [] : [cik]
	),
	members: Arr.flatMap(membership.standings, ([cik, standing]) =>
		standing.kind === "joining" ? [] : [cik]
	),
	differing: Arr.flatMap(membership.standings, ([cik, standing]) =>
		standing.kind === "member" ? [] : [[cik, standing.days] as const]
	)
})

/** The ledger's instant of now: the clock's, in epoch microseconds. */
const now = Effect.map(Clock.currentTimeNanos, (nanos) => nanos / 1000n)

/** A standing as the ledger stores it. */
const standingRow = (standing: Standing): T.decide$Input["stood"][number]["standing"] =>
	standing.kind === "member"
		? { tag: standing.kind }
		: { tag: standing.kind, days: BigInt(standing.days) }

/** A standing the ledger stored. */
const standingOf = (
	stored: Readonly<{ tag: "member" } | { tag: "joining" | "leaving"; days: bigint }>
): Standing =>
	stored.tag === "member" ? { kind: "member" } : { kind: stored.tag, days: Number(stored.days) }

/** The rows of one tick's events, each kind's detail rows apart, every event at its place in the tick. */
const recordRowsOf = (at: bigint, events: ReadonlyArray<Recorded>): T.record$Input => {
	const placed = Arr.map(events, (event, seq) => ({ tick: at, seq: BigInt(seq), event }))
	const bought = Arr.flatMap(placed, ({ tick, seq, event }) =>
		event.kind === "Bought" ? [{ tick, seq, event }] : []
	)
	const sold = Arr.flatMap(placed, ({ tick, seq, event }) =>
		event.kind === "Sold" ? [{ tick, seq, event }] : []
	)
	const adopted = Arr.flatMap(placed, ({ tick, seq, event }) =>
		event.kind === "Adopted" ? [{ tick, seq, event }] : []
	)
	return {
		issuer: Arr.map(Arr.dedupe(Arr.map(events, (event) => event.cik)), (cik) => ({
			cik: cik
		})),
		tick: [{ at }],
		event: Arr.map(placed, ({ tick, seq, event }) => ({ tick, seq, kind: event.kind })),
		bought: Arr.map(bought, ({ tick, seq, event }) => ({
			tick,
			seq,
			lot: event.lot,
			day: event.day,
			cik: event.cik,
			shares: event.shares.pipe(numericOf),
			price: event.price.pipe(numericOf),
			notional: event.notional.pipe(numericOf),
			fees: event.fees.pipe(numericOf)
		})),
		sold: Arr.map(sold, ({ tick, seq, event }) => ({
			tick,
			seq,
			order: event.order,
			day: event.day,
			cik: event.cik,
			price: event.price.pipe(numericOf),
			notional: event.notional.pipe(numericOf),
			fees: event.fees.pipe(numericOf)
		})),
		relief: Arr.flatMap(sold, ({ tick, seq, event }) =>
			Arr.map(event.lots, (relief) => ({
				tick,
				seq,
				lot: relief.lot,
				cik: event.cik,
				day: event.day,
				shares: relief.shares.pipe(numericOf)
			}))
		),
		adopted: Arr.map(adopted, ({ tick, seq, event }) => ({
			tick,
			seq,
			lot: event.lot,
			acquired: event.acquired,
			cik: event.cik,
			shares: event.shares.pipe(numericOf),
			cost: event.cost.pipe(numericOf)
		})),
		lot: [
			...Arr.map(bought, ({ event }) => ({
				id: event.lot,
				cik: event.cik,
				opened: event.day,
				opening: "Bought" as const
			})),
			...Arr.map(adopted, ({ event }) => ({
				id: event.lot,
				cik: event.cik,
				opened: event.acquired,
				opening: "Adopted" as const
			}))
		],
		split: Arr.flatMap(placed, ({ tick, seq, event }) =>
			event.kind === "Split"
				? [
						{
							tick,
							seq,
							day: event.day,
							cik: event.cik,
							issued: event.issued,
							surrendered: event.surrendered
						}
					]
				: []
		)
	}
}

/**
 * Begins a run of a trading day: the run at the clock's instant, which names the run in every claim it holds and in its
 * outcome.
 */
export const begin = Effect.fn("rdx25.ledger.begin")(
	function* (day: Day) {
		const at = yield* now
		yield* gRun.write(T.begin, { run: [{ at, day }] }, keeper)
		return at
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Records what a run came to. */
export const finish = Effect.fn("rdx25.ledger.finish")(
	function* (run: bigint, outcome: RunOutcome) {
		const at = run
		return yield* gRun
			.write(
				T.finish,
				{
					finished: [
						{
							at,
							outcome:
								outcome.kind === "crashed"
									? { tag: outcome.kind, stage: outcome.stage }
									: { tag: outcome.kind }
						}
					]
				},
				keeper
			)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * Writes a trading day decided, whole, in the one transaction that founds it (§1.3): its header, each issuer's
 * standing, the targets, the gates that held it, and its purchases and sales with every part and the lots each names.
 * A day is decided once: a run that finds it decided resumes it.
 */
export const decide = Effect.fn("rdx25.ledger.decide")(
	function* (run: bigint, decided: DecidedDay) {
		const at = run
		const day = decided.day
		return yield* gRun
			.write(
				T.decide,
				{
					decided: [
						{
							day,
							at,
							edition: decided.edition,
							refresh: decided.refresh,
							total: decided.total.pipe(numericOf),
							solve: decided.solve,
							verdict: decided.verdict
						}
					],
					stood: Arr.map(decided.membership.standings, ([cik, standing]) => ({
						day,
						cik,
						standing: standingRow(standing)
					})),
					target: Arr.map(decided.targets, ([cik, weight]) => ({
						day,
						cik,
						weight: numericOfNumber(weight, FRACTION_SCALE)
					})),
					held: Arr.map(decided.held, (held) => ({ day, gate: held.gate, line: held.line })),
					purchase: Arr.map(decided.purchases, (purchase) => ({
						day,
						cik: purchase.cik,
						dollars: purchase.dollars.pipe(numericOf),
						mid: purchase.mid.pipe(numericOf)
					})),
					sale: Arr.map(decided.sales, (sale) => ({
						day,
						cik: sale.cik,
						reason: sale.reason,
						mid: sale.mid.pipe(numericOf)
					})),
					part: Arr.flatMap(decided.sales, (sale) =>
						Arr.map(sale.parts, (_, part) => ({ day, cik: sale.cik, part: BigInt(part) }))
					),
					names: Arr.flatMap(decided.sales, (sale) =>
						Arr.flatMap(sale.parts, (names, part) =>
							Arr.map(names, (named) => ({
								day,
								cik: sale.cik,
								part: BigInt(part),
								lot: named.lot,
								shares: named.shares.pipe(numericOf)
							}))
						)
					),
					paired: Arr.flatMap(decided.sales, (sale) =>
						Arr.flatMap(sale.parts, (names, part) =>
							Arr.flatMap(names, (named) =>
								Option.fromUndefinedOr(decided.pairing.get(named.lot)).pipe(
									Option.map((brokerLot) => ({
										day,
										cik: sale.cik,
										part: BigInt(part),
										lot: named.lot,
										brokerLot
									})),
									Option.toArray
								)
							)
						)
					)
				},
				keeper
			)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * Claims one order of a decided day for the run at `holder` before it goes out: the first claim of a part holds it, and
 * every later one meets it. Whether this run holds it: the holder the ledger read back is this run.
 */
export const claim = Effect.fn("rdx25.ledger.claim")(
	function* (run: bigint, on: Day, key: PartKey) {
		const holder = run
		const params = {
			on,
			cik: key.cik,
			side: key.side,
			part: BigInt(key.part)
		}
		const claimed = yield* gRun.write(T.claim, { ...params, holder }, keeper)
		return claimed.claim.length === 1 && Arr.some(claimed.claim, (row) => row.holder === holder)
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** What the broker made of one claimed part: an order placed, an approval raised, or a refusal. */
export type Answer =
	| Readonly<{ kind: "placed"; order: string }>
	| Readonly<{ kind: "awaiting"; approval: string }>
	| Readonly<{ kind: "refused"; refusal: Refusal }>

/** Records what the broker made of claimed parts, each as it answered. */
export const answer = Effect.fn("rdx25.ledger.answer")(
	function* (on: Day, answers: ReadonlyArray<readonly [PartKey, Answer]>) {
		const placeOf = (key: PartKey) => ({
			on,
			cik: key.cik,
			side: key.side,
			part: BigInt(key.part)
		})
		return yield* gRun
			.write(
				T.answer,
				{
					placed: Arr.flatMap(answers, ([key, answered]) =>
						answered.kind === "placed" ? [{ order: answered.order, ...placeOf(key) }] : []
					),
					awaiting: Arr.flatMap(answers, ([key, answered]) =>
						answered.kind === "awaiting" ? [{ approval: answered.approval, ...placeOf(key) }] : []
					),
					refused: Arr.flatMap(answers, ([key, answered]) =>
						answered.kind === "refused" ? [{ ...placeOf(key), refusal: answered.refusal }] : []
					)
				},
				keeper
			)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * Appends one tick of events to the log (§6.1), at the clock's instant: its events numbered from 0 in the order given,
 * each event's detail row, the issuers they name, the lots its purchases and adoptions open and the lots its sales
 * relieve. An append of no event writes nothing.
 */
export const record = Effect.fn("rdx25.ledger.record")(
	function* (events: ReadonlyArray<Recorded>) {
		if (!Arr.isReadonlyArrayNonEmpty(events)) {
			return { kind: "unchanged" } satisfies Written
		}
		const at = yield* now
		return yield* gRun
			.write(T.record, recordRowsOf(at, events), keeper)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Records an email sent for a trading day, at the clock's instant. */
export const mailed = Effect.fn("rdx25.ledger.mailed")(
	function* (on: Day, mail: Mail) {
		const at = yield* now
		return yield* gRun
			.write(T.mail, { mailed: [{ on, mail, at }] }, keeper)
			.pipe(Effect.map(writtenOf), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * A sale's reliefs as the log holds them: at least one, which the sale's count of its lots and SaleRelievesLots hold,
 * so a sale read with none is a broken contract, a defect.
 */
const reliefsOf = (rows: ReadonlyArray<Readonly<{ lot: string; shares: string }>>) =>
	Option.liftPredicate(
		Arr.map(rows, (relief): Relief => ({
			lot: LotId.make(relief.lot),
			shares: decimalOf(relief.shares)
		})),
		Arr.isReadonlyArrayNonEmpty<Relief>
	).pipe(Option.getOrThrow)

/** The log's order: by its ticks' instants, then each tick's numbering. */
const byPlace = Order.combine(
	Order.mapInput(Order.BigInt, (placed: Readonly<{ tick: bigint; seq: bigint }>) => placed.tick),
	Order.mapInput(Order.BigInt, (placed: Readonly<{ tick: bigint; seq: bigint }>) => placed.seq)
)

/** The whole log in the order recorded (its ticks' instants, then each tick's numbering), in one snapshot. */
export const history = Effect.fn("rdx25.ledger.history")(
	function* () {
		const log = yield* gRun.snapshot(T.history, {}, keeper)
		const placed = [
			...Arr.map(log.bought, (row) => ({
				tick: row.tick,
				seq: row.seq,
				event: {
					kind: "Bought",
					lot: LotId.make(row.lot),
					day: dayOfEpoch(row.day),
					cik: Cik.make(row.cik),
					shares: decimalOf(row.shares),
					price: decimalOf(row.price),
					notional: decimalOf(row.notional),
					fees: decimalOf(row.fees)
				} satisfies Recorded
			})),
			...Arr.map(log.sold, (row) => ({
				tick: row.tick,
				seq: row.seq,
				event: {
					kind: "Sold",
					order: row.order,
					day: dayOfEpoch(row.day),
					cik: Cik.make(row.cik),
					price: decimalOf(row.price),
					notional: decimalOf(row.notional),
					fees: decimalOf(row.fees),
					lots: reliefsOf(row.reliefs)
				} satisfies Recorded
			})),
			...Arr.map(log.adopted, (row) => ({
				tick: row.tick,
				seq: row.seq,
				event: {
					kind: "Adopted",
					lot: LotId.make(row.lot),
					acquired: dayOfEpoch(row.acquired),
					cik: Cik.make(row.cik),
					shares: decimalOf(row.shares),
					cost: decimalOf(row.cost)
				} satisfies Recorded
			})),
			...Arr.map(log.splits, (row) => ({
				tick: row.tick,
				seq: row.seq,
				event: {
					kind: "Split",
					day: dayOfEpoch(row.day),
					cik: Cik.make(row.cik),
					issued: row.issued,
					surrendered: row.surrendered
				} satisfies Recorded
			}))
		]
		return Arr.map(Arr.sort(placed, byPlace), ({ event }): Recorded => event)
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * The latest `count` decided days through `through`, newest first, each day's standings in name order: what the
 * next trading day carries and the week the §8 gate counts membership changes over.
 */
export const memberships = Effect.fn("rdx25.ledger.memberships")(
	function* (through: Day, count: number) {
		const { memberships: rows } = yield* gRun.snapshot(
			T.memberships,
			{ through, count: BigInt(count) },
			keeper
		)
		return Arr.map(Arr.fromIterable(rows), (row): Membership => ({
			day: dayOfEpoch(row.day),
			standings: Arr.sort(
				Arr.map(row.standings, (stood): readonly [Cik, Standing] => [
					Cik.make(stood.cik),
					standingOf(stood.standing)
				]),
				byName
			)
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** One claim of a day's part: the part, and the run that holds it. */
export type Claimed = Readonly<{ key: PartKey; holder: bigint }>

/** Everything a trading day holds: what it decided, if it was decided, and what became of every part claimed on it. */
export type DayRecord = Readonly<{
	decided: Option.Option<DecidedDay>
	claims: ReadonlyArray<Claimed>
	answers: ReadonlyArray<readonly [PartKey, Answer]>
	mailed: ReadonlyArray<Mail>
}>

const byPart = Order.mapInput(Order.BigInt, (row: Readonly<{ part: bigint }>) => row.part)

const byLot = Order.mapInput(Order.String, (row: Readonly<{ lot: string }>) => row.lot)

/** A part's key as the desk stores it. */
const partKeyOf = (row: Readonly<{ cik: string; side: Side; part: bigint }>): PartKey => ({
	cik: Cik.make(row.cik),
	side: row.side,
	part: Number(row.part)
})

/** A trading day whole, as the ledger holds it, in one snapshot. */
export const day = Effect.fn("rdx25.ledger.day")(
	function* (on: Day) {
		const at = on
		const read = yield* gRun.snapshot(T.oneDay, { day: at }, keeper)
		const decided = Option.map(Arr.head(read.decided), (header): DecidedDay => ({
			day: on,
			edition: header.edition,
			refresh: dayOfEpoch(header.refresh),
			total: decimalOf(header.total),
			solve: header.solve,
			verdict: header.verdict,
			membership: {
				day: on,
				standings: Arr.sort(
					Arr.map(read.stood, (row): readonly [Cik, Standing] => [
						Cik.make(row.cik),
						standingOf(row.standing)
					]),
					byName
				)
			},
			targets: Arr.map(read.targets, (row) => [Cik.make(row.cik), Number(row.weight)] as const),
			held: Arr.map(read.held, (row) => ({ gate: row.gate, line: row.line })),
			purchases: Arr.map(read.purchases, (row) => ({
				cik: Cik.make(row.cik),
				dollars: decimalOf(row.dollars),
				mid: decimalOf(row.mid)
			})),
			sales: Arr.map(read.sales, (sale) => ({
				cik: Cik.make(sale.cik),
				reason: sale.reason,
				mid: decimalOf(sale.mid),
				parts: Option.getOrThrow(
					Option.liftPredicate(
						Arr.map(
							Arr.sort(
								Arr.filter(read.parts, (part) => part.cik === sale.cik),
								byPart
							),
							(part) =>
								Option.getOrThrow(
									Option.liftPredicate(
										Arr.map(
											Arr.sort(
												Arr.filter(
													read.names,
													(named) => named.cik === sale.cik && named.part === part.part
												),
												byLot
											),
											(named): Relief => ({
												lot: LotId.make(named.lot),
												shares: decimalOf(named.shares)
											})
										),
										Arr.isReadonlyArrayNonEmpty<Relief>
									)
								)
						),
						Arr.isReadonlyArrayNonEmpty<Arr.NonEmptyReadonlyArray<Relief>>
					)
				)
			})),
			pairing: new Map(Arr.map(read.paired, (row) => [LotId.make(row.lot), row.brokerLot] as const))
		}))
		const kept: DayRecord = {
			decided,
			claims: Arr.map(read.claims, (row) => ({ key: partKeyOf(row), holder: row.holder })),
			answers: [
				...Arr.map(
					read.placed,
					(row) => [partKeyOf(row), { kind: "placed", order: row.order }] as const
				),
				...Arr.map(
					read.awaiting,
					(row) => [partKeyOf(row), { kind: "awaiting", approval: row.approval }] as const
				),
				...Arr.map(
					read.refused,
					(row) => [partKeyOf(row), { kind: "refused", refusal: row.refusal }] as const
				)
			],
			mailed: Arr.map(read.mailed, (row) => row.mail)
		}
		return kept
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * A sale's part the broker placed whose fill the log does not hold yet: its order, its day and key, and the lots it
 * names, which the fill relieves, at least one, which the part's count of its lots and PartNamesLots hold.
 */
export type Unrecorded = Readonly<{
	order: string
	on: Day
	key: PartKey
	names: Arr.NonEmptyReadonlyArray<Relief>
}>

/** Every placed part of a sale whose fill the log does not hold yet, whichever run sent it. */
export const unrecorded = Effect.fn("rdx25.ledger.unrecorded")(
	function* () {
		const rows = yield* gRun.read(T.unrecorded, {}, keeper)
		return Arr.map(Arr.fromIterable(rows), (row): Unrecorded => ({
			order: row.order,
			on: dayOfEpoch(row.day),
			key: { cik: Cik.make(row.cik), side: "sell", part: Number(row.part) },
			names: reliefsOf(row.names)
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** An approval raised for a claimed part that no order placed from it answers yet. */
export type Pending = Readonly<{ approval: string; on: Day; key: PartKey }>

/** Every approval raised that no order answers yet. */
export const awaiting = Effect.fn("rdx25.ledger.awaiting")(
	function* () {
		const rows = yield* gRun.read(T.awaiting, {}, keeper)
		return Arr.map(Arr.fromIterable(rows), (row): Pending => ({
			approval: row.approval,
			on: dayOfEpoch(row.day),
			key: partKeyOf(row)
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** A run as the ledger holds it: its instant, its day, and what it came to, where it recorded that. */
export type Run = Readonly<{ at: bigint; day: Day; outcome: Option.Option<RunOutcome> }>

/** Every run since a day. */
export const runs = Effect.fn("rdx25.ledger.runs")(
	function* (since: Day) {
		const rows = yield* gRun.read(T.runs, { since }, keeper)
		return Arr.map(Arr.fromIterable(rows), (row): Run => ({
			at: row.at,
			day: dayOfEpoch(row.day),
			outcome: Option.map(Arr.head(row.finished), ({ outcome }): RunOutcome =>
				outcome.tag === "crashed"
					? { kind: "crashed", stage: outcome.stage }
					: { kind: outcome.tag }
			)
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** A decided day's account total, its solve and its verdict. */
export type Total = Readonly<{
	day: Day
	total: BigDecimal.BigDecimal
	solve: Solve
	verdict: Verdict
}>

/** Every decided day's total since a day: the series the digest's returns read. */
export const totals = Effect.fn("rdx25.ledger.totals")(
	function* (since: Day) {
		const rows = yield* gRun.read(T.totals, { since }, keeper)
		return Arr.map(Arr.fromIterable(rows), (row): Total => ({
			day: dayOfEpoch(row.day),
			total: decimalOf(row.total),
			solve: row.solve,
			verdict: row.verdict
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Every edition's header, in the order made. */
export const editions = Effect.fn("rdx25.ledger.editions")(
	function* () {
		const read = yield* gRun.snapshot(T.editions, {}, keeper)
		return Arr.map(read.editions, headerOf)
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** One edition whole, under its header. */
export const edition = Effect.fn("rdx25.ledger.edition")(
	function* (header: EditionHeader) {
		const read = yield* gRun.snapshot(T.oneEdition, { edition: header.edition }, keeper)
		const configuration: Configuration = configurationOf(
			{
				edition: header.edition,
				made: header.made,
				from: header.from,
				note: header.note
			},
			read
		)
		return configuration
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Every fact the owner stated, and every IPO request. */
export const facts = Effect.fn("rdx25.ledger.facts")(
	function* () {
		const answered = yield* gRun.snapshot(T.facts, {}, keeper)
		const read: Facts = factsOf(answered)
		return read
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Every refresh's day, oldest first. */
export const refreshes = Effect.fn("rdx25.ledger.refreshes")(
	function* () {
		const read = yield* gRun.snapshot(T.refreshes, {}, keeper)
		return Arr.sort(
			Arr.map(read.refreshes, (row) => dayOfEpoch(row.refresh)),
			Order.Number
		)
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * One refresh's entire compact universe observation snapshot in a single query: cover counts, weighted counts,
 * and annual R&D intensities for every candidate of that refresh.
 */
export const refreshSnapshot = Effect.fn("rdx25.ledger.refreshSnapshot")(
	function* (refresh: Day) {
		const answered = yield* gRun.snapshot(T.refreshSnapshot, { refresh }, keeper)
		return answered
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** The servers the bot holds a grant from: the broker alone. */
const SERVERS = ["robinhood"] as const

/** A server the bot holds a grant from. */
export type Server = (typeof SERVERS)[number]

/**
 * A server's standing grant as a consent or a refresh leaves it: the authorization server it registered with, the
 * client, its secret where the server issued one, the refresh token, and the scopes the grant holds.
 */
export type Grant = Readonly<{
	issuer: string
	client: string
	secret: Option.Option<string>
	refresh: string
	scopes: ReadonlyArray<string>
}>

/**
 * The broker's grant, if a consent was ever kept. The broker is the one server the roster holds, so the grant read is
 * its grant, and every secret and scope read is that grant's.
 */
export const heldGrant = Effect.fn("rdx25.ledger.heldGrant")(
	function* () {
		const read = yield* gRun.snapshot(T.grants, {}, keeper)
		return Option.map(Arr.head(read.grants), (row): Grant => ({
			issuer: row.issuer,
			client: row.client,
			secret: Option.map(Arr.head(read.secrets), (secret) => secret.secret),
			refresh: row.refresh,
			scopes: Arr.map(read.scopes, (scope) => scope.scope)
		}))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/** Keeps a server's grant: the one a consent or a refresh left replaces the one before it, whole. */
export const grant = Effect.fn("rdx25.ledger.grant")(
	function* (server: Server, kept: Grant) {
		return yield* gRun
			.write(
				T.grant,
				{
					server,
					grant: [{ server, issuer: kept.issuer, client: kept.client, refresh: kept.refresh }],
					clientSecret: kept.secret.pipe(
						Option.toArray,
						Arr.map((secret) => ({ server, secret }))
					),
					grantedScope: Arr.map(kept.scopes, (scope) => ({ server, scope }))
				},
				keeper
			)
			.pipe(Effect.as<Written>({ kind: "accepted" }), Effect.catchTags(refusals))
	},
	Effect.scoped,
	gRun.Deadline.within("30 seconds")
)

/**
 * The fold's view of a recorded event (core's LedgerEvent), every amount exact: a purchase opens its lot at its whole
 * cost, its execution notional plus its fees; a sale relieves the lots it names for its proceeds, its execution
 * notional less its fees; an adopted lot opens at its whole cost on the day it was acquired; a split scales the
 * issuer's lots.
 */
export const eventOf = (recorded: Recorded): LedgerEvent => {
	switch (recorded.kind) {
		case "Bought":
			return {
				kind: "bought",
				day: recorded.day,
				issuer: issuerOfCik(recorded.cik),
				lot: recorded.lot,
				shares: recorded.shares,
				cost: BigDecimal.sum(recorded.notional, recorded.fees),
				acquired: recorded.day
			}
		case "Sold":
			return {
				kind: "sold",
				day: recorded.day,
				issuer: issuerOfCik(recorded.cik),
				lots: recorded.lots,
				proceeds: BigDecimal.subtract(recorded.notional, recorded.fees)
			}
		case "Adopted":
			return {
				kind: "bought",
				day: recorded.acquired,
				issuer: issuerOfCik(recorded.cik),
				lot: recorded.lot,
				shares: recorded.shares,
				cost: recorded.cost,
				acquired: recorded.acquired
			}
		case "Split":
			return {
				kind: "split",
				day: recorded.day,
				issuer: issuerOfCik(recorded.cik),
				issued: Number(recorded.issued),
				surrendered: Number(recorded.surrendered)
			}
	}
}
