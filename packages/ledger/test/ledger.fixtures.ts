import net from "node:net"
import type * as g from "@bjornpagen/grizzle"
import * as gRuntime from "@bjornpagen/grizzle/runtime"
import {
	array,
	boolean,
	characterOf,
	element,
	type Gen,
	int,
	oneOf,
	shuffled,
	string,
	subset,
	uniqueArray,
	uniqueKeys
} from "@bjornpagen/testing/gen"
import type { PgMember } from "@bjornpagen/testing/pg"
import { pgOwnerSession } from "@bjornpagen/testing/pg-session"
import { type Need, NeedFailed, WorkerIndex } from "@bjornpagen/testing/property"
import { PgCluster, type PgSession } from "@bjornpagen/testing/resources"
import { GATES, type Gate } from "@rdx25/core/execution"
import {
	addDays,
	CHARACTERS,
	Cik,
	type Day,
	dayOf,
	type Issuer,
	issuerOfCik,
	LotId,
	lotOfEvent,
	type Relief,
	SALE_REASONS,
	type SaleReason,
	Ticker
} from "@rdx25/core/model"
import {
	Array as Arr,
	BigDecimal,
	Clock,
	Effect,
	Layer,
	Number as Num,
	Option,
	Order,
	Path,
	Predicate,
	Redacted,
	Ref,
	Result,
	Stream,
	String as Str
} from "effect"
import { ChildProcess, ChildProcessSpawner } from "effect/process"
import pgDriver from "pg"
import { testCluster } from "#clusters.ts"
import type { Configuration, EditionHeader } from "#configuration.ts"
import {
	MAILS,
	type Mail,
	REFUSALS,
	type Refusal,
	SOLVES,
	type Solve,
	STAGES,
	VERDICTS,
	type Verdict
} from "#desk.ts"
import type { Facts } from "#facts.ts"
import {
	type Carried,
	type DecidedDay,
	type DecidedSale,
	type PartKey,
	type Recorded,
	type RunOutcome,
	type Standing,
	type Unrecorded,
	type Pending,
	type Answer
} from "#ledger.ts"
import Bot from "#migrations/config/served/bot.ts"
import Owner from "#migrations/config/served/owner.ts"
import Refresh from "#migrations/config/served/refresh.ts"

/** An exact decimal of `units` millionths, as the broker states one to the ledger's six places. */
const millionths = (units: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(units), 6)

/** An exact decimal of `units` ten-billionths, a fraction to the ledger's ten places. */
const tenBillionths = (units: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(units), 10)

/** The first day a case records on. */
export const FIRST_DAY = Option.getOrThrow(dayOf("2026-01-02"))

/** The day `offset` days after the first. */
const dayAt = (offset: number): Day => addDays(FIRST_DAY, offset)

/** The CIK of a case's `index`th issuer: ten digits, its leading zeros kept. */
const cikAt = (index: number): Cik => Cik.make(Str.padStart(10, "0")(String(101 + index)))

/** The issuers a case's log, desk and configuration name, by index. */
const ISSUERS = [0, 1, 2, 3] as const

/** The lots each issuer of a desk case opens before its days are decided, by index within the issuer. */
const LOTS_EACH = [0, 1, 2] as const

/** The lot an issuer's `index`th lot of a desk case is named by. */
const deskLot = (issuer: number, index: number): LotId =>
	lotOfEvent(`desk ${String(issuer)}.${String(index)}`)

/** A clock standing at `micros` epoch microseconds, so whatever the ledger stamps is stamped at the instant a case chose. */
const clockAt = (micros: bigint): Clock.Clock => ({
	currentTimeMillisUnsafe: () => Number(micros / 1000n),
	currentTimeMillis: Effect.succeed(Number(micros / 1000n)),
	monotonicTimeNanosUnsafe: () => micros * 1000n,
	monotonicTimeNanos: Effect.succeed(micros * 1000n),
	currentTimeNanosUnsafe: () => micros * 1000n,
	currentTimeNanos: Effect.succeed(micros * 1000n),
	sleep: () => Effect.void
})

/** Runs a ledger call with the clock at `micros` epoch microseconds. */
export const at =
	(micros: bigint) =>
	<A, E, R>(effect: Effect.Effect<A, E, R>): Effect.Effect<A, E, R> =>
		Effect.provideService(effect, Clock.Clock, clockAt(micros))

/** The instant a case's own run begins at, before any tick a case draws. */
export const RUN_AT = 1n

/** Shares a lot a sale relieves: the `lot`th lot its issuer opened before the sale's tick, and the shares sold from it. */
type PlannedRelief = Readonly<{ lot: number; shares: number }>

/** Which of a log case's two issuers an event names. */
type Which = 0 | 1

/**
 * One valid event as drawn, its exact values as whole millionths, every one positive but fees, which may be none; a
 * sale relieves lots its issuer opened in an earlier tick, and a split never leaves its shares as they were.
 */
type Planned = Readonly<
	| {
			kind: "Bought"
			which: Which
			shares: number
			price: number
			notional: number
			fees: number
	  }
	| {
			kind: "Sold"
			which: Which
			price: number
			notional: number
			fees: number
			reliefs: Arr.NonEmptyReadonlyArray<PlannedRelief>
	  }
	| { kind: "Adopted"; which: Which; shares: number; cost: number; held: number }
	| { kind: "Split"; which: Which; issued: number; surrendered: number }
>

/** A tick as drawn: the instant it is recorded at, in microseconds, and its events. */
type PlannedTick = Readonly<{ at: number; events: Arr.NonEmptyReadonlyArray<Planned> }>

/** How many lots each of a log case's two issuers has opened so far. */
type Opened = readonly [number, number]

/** No lot opened by either issuer: where a log case starts. */
const NONE_OPENED: Opened = [0, 0]

const whichGen: Gen<Which> = element([0, 1] as const)

const unitsGen = int(1, 50_000_000_000)

const priceGen = int(1, 2_000_000_000)

const feesGen = int(0, 10_000_000)

/** Between one and `max` items, the first always there. */
const nonEmptyGen =
	<A>(item: Gen<A>, max: number): Gen<Arr.NonEmptyReadonlyArray<A>> =>
	(source) => [source.draw(item), ...source.draw(array(item, { min: 0, max: max - 1 }))]

/** A split's two sides, never equal: a forward split or a reverse one. */
const splitGen: Gen<Readonly<{ issued: number; surrendered: number }>> = (source) => {
	const fewer = source.draw(int(1, 19))
	const more = fewer + source.draw(int(1, 10))
	return source.draw(boolean)
		? { issued: more, surrendered: fewer }
		: { issued: fewer, surrendered: more }
}

/** A sale of an issuer that opened `lots` lots before the tick: one to three of them, each relieved of some shares. */
const soldGen =
	(which: Which, lots: number): Gen<Planned> =>
	(source) => {
		const relief =
			(lot: number): Gen<PlannedRelief> =>
			(drawing) => ({ lot, shares: drawing.draw(unitsGen) })
		return {
			kind: "Sold",
			which,
			price: source.draw(priceGen),
			notional: source.draw(unitsGen),
			fees: source.draw(feesGen),
			reliefs: nonEmptyOf(
				source.draw(uniqueArray(int(0, lots - 1), relief, { min: 1, max: Math.min(3, lots) }))
			)
		}
	}

/** One valid event of any kind, a sale only of an issuer that opened a lot before the tick. */
const plannedGen = (before: Opened): Gen<Planned> =>
	oneOf<Planned>([
		(source) => ({
			kind: "Bought",
			which: source.draw(whichGen),
			shares: source.draw(unitsGen),
			price: source.draw(priceGen),
			notional: source.draw(unitsGen),
			fees: source.draw(feesGen)
		}),
		(source) => ({
			kind: "Adopted",
			which: source.draw(whichGen),
			shares: source.draw(unitsGen),
			cost: source.draw(unitsGen),
			held: source.draw(int(0, 800))
		}),
		(source) => ({ kind: "Split", which: source.draw(whichGen), ...source.draw(splitGen) }),
		...Arr.flatMap([0, 1] as const, (which) =>
			before[which] > 0 ? [soldGen(which, before[which])] : []
		)
	])

/** The lots each issuer has opened after an event. */
const openedAfter = (opened: Opened, planned: Planned): Opened =>
	planned.kind === "Bought" || planned.kind === "Adopted"
		? planned.which === 0
			? [opened[0] + 1, opened[1]]
			: [opened[0], opened[1] + 1]
		: opened

/** One to three ticks of one to five events each, at distinct instants in any order. */
export const logGen: Gen<ReadonlyArray<PlannedTick>> = (source) => {
	const instants = source.draw(uniqueKeys(int(2, 1_000_000), { min: 1, max: 3 }))
	return Arr.reduce(
		instants,
		{ ticks: Arr.empty<PlannedTick>(), opened: NONE_OPENED },
		(drawn, instant) => {
			const events = source.draw(nonEmptyGen(plannedGen(drawn.opened), 5))
			return {
				ticks: Arr.append(drawn.ticks, { at: instant, events }),
				opened: Arr.reduce(events, drawn.opened, openedAfter)
			}
		}
	).ticks
}

/** An array the caller drew at least one item into: a draw of none is a defect of the generator. */
const nonEmptyOf = <A>(items: ReadonlyArray<A>): Arr.NonEmptyReadonlyArray<A> =>
	Option.getOrThrow(Option.liftPredicate(items, Arr.isReadonlyArrayNonEmpty<A>))

/** A sale as the log records it. */
type SoldEvent = Extract<Recorded, { kind: "Sold" }>

/** One tick of a log case as it is recorded: its instant, its events, and the sales among them, each placed first. */
export type RecordedTick = Readonly<{
	at: bigint
	events: Arr.NonEmptyReadonlyArray<Recorded>
	sales: ReadonlyArray<SoldEvent>
}>

/** The order a log case's `index`th event fills, when it is a sale. */
const orderOf = (index: number) => `order.${String(index)}`

/** The lots each of a log case's two issuers has opened, in the order it opened them. */
type OpenedLots = readonly [ReadonlyArray<LotId>, ReadonlyArray<LotId>]

/** No lot opened by either issuer. */
const NO_LOTS: OpenedLots = [[], []]

/** A log case's ticks as recorded: each event named by its place in the case, on its own day, at its tick's instant. */
export const recordedOf = (ticks: ReadonlyArray<PlannedTick>): ReadonlyArray<RecordedTick> =>
	Arr.reduce(
		ticks,
		{
			ticks: Arr.empty<RecordedTick>(),
			lots: NO_LOTS,
			count: 0
		},
		(so, tick) => {
			const events = Arr.map(tick.events, (planned, place): Recorded => {
				const index = so.count + place
				const day = dayAt(index)
				const cik = cikAt(planned.which)
				switch (planned.kind) {
					case "Bought":
						return {
							kind: "Bought",
							lot: lotOfEvent(String(index)),
							day,
							cik,
							shares: millionths(planned.shares),
							price: millionths(planned.price),
							notional: millionths(planned.notional),
							fees: millionths(planned.fees)
						}
					case "Sold":
						return {
							kind: "Sold",
							order: orderOf(index),
							day,
							cik,
							price: millionths(planned.price),
							notional: millionths(planned.notional),
							fees: millionths(planned.fees),
							lots: Arr.map(planned.reliefs, (relief): Relief => ({
								lot: Arr.getUnsafe(so.lots[planned.which], relief.lot),
								shares: millionths(relief.shares)
							}))
						}
					case "Adopted":
						return {
							kind: "Adopted",
							lot: lotOfEvent(String(index)),
							acquired: addDays(day, -planned.held),
							cik,
							shares: millionths(planned.shares),
							cost: millionths(planned.cost)
						}
					case "Split":
						return {
							kind: "Split",
							day,
							cik,
							issued: BigInt(planned.issued),
							surrendered: BigInt(planned.surrendered)
						}
				}
			})
			const opened = (which: Which) =>
				Arr.flatMap(events, (event) =>
					(event.kind === "Bought" || event.kind === "Adopted") && event.cik === cikAt(which)
						? [event.lot]
						: []
				)
			return {
				ticks: Arr.append(so.ticks, {
					at: BigInt(tick.at),
					events,
					sales: Arr.flatMap(events, (event) => (event.kind === "Sold" ? [event] : []))
				}),
				lots: [Arr.appendAll(so.lots[0], opened(0)), Arr.appendAll(so.lots[1], opened(1))] as const,
				count: so.count + events.length
			}
		}
	).ticks

/** A decided day of no membership, target, gate or purchase, at edition 0 under the day's own refresh. */
const bareDay = (day: Day): DecidedDay => ({
	day,
	edition: 0n,
	refresh: day,
	total: millionths(1_000_000),
	solve: "solved",
	verdict: "trade",
	membership: { day, standings: [] },
	targets: [],
	held: [],
	purchases: [],
	sales: [],
	pairing: new Map()
})

/** The day a sale's order was decided on: the sale alone, its lots named in one part, on the sale's own day. */
export const saleDayOf = (sold: SoldEvent): DecidedDay => ({
	...bareDay(sold.day),
	sales: [{ cik: sold.cik, reason: "trim", mid: sold.price, parts: [sold.lots] }]
})

/** A sale's one part, as its run claims it. */
export const salePartOf = (sold: SoldEvent): PartKey => ({ cik: sold.cik, side: "sell", part: 0 })

/** Shares a sale relieves of each lot, in lot order, each amount in its normal form. */
const normalReliefs = (reliefs: ReadonlyArray<Relief>): ReadonlyArray<Relief> =>
	Arr.sort(
		Arr.map(reliefs, (relief) => ({
			lot: relief.lot,
			shares: BigDecimal.normalize(relief.shares)
		})),
		Order.mapInput(Order.String, (relief: Relief) => relief.lot)
	)

/** A recorded event with every exact amount in its normal form, and a sale's lots in name order. */
const normalEvent = (event: Recorded): Recorded => {
	const n = BigDecimal.normalize
	switch (event.kind) {
		case "Bought":
			return {
				...event,
				shares: n(event.shares),
				price: n(event.price),
				notional: n(event.notional),
				fees: n(event.fees)
			}
		case "Sold":
			return {
				...event,
				price: n(event.price),
				notional: n(event.notional),
				fees: n(event.fees),
				lots: nonEmptyOf(normalReliefs(event.lots))
			}
		case "Adopted":
			return { ...event, shares: n(event.shares), cost: n(event.cost) }
		case "Split":
			return event
	}
}

/** Recorded events in their normal form, to compare. */
export const normalized = (events: ReadonlyArray<Recorded>): ReadonlyArray<Recorded> =>
	Arr.map(events, normalEvent)

/** The opening tick of a desk case: a purchase of every lot each issuer's sales may name, recorded at RUN_AT. */
export const DESK_LOTS: Arr.NonEmptyReadonlyArray<Recorded> = nonEmptyOf(
	Arr.flatMap(ISSUERS, (issuer) =>
		Arr.map(LOTS_EACH, (index) => ({
			kind: "Bought" as const,
			lot: deskLot(issuer, index),
			day: FIRST_DAY,
			cik: cikAt(issuer),
			shares: millionths(100_000_000),
			price: millionths(10_000_000),
			notional: millionths(1_000_000_000),
			fees: millionths(0)
		}))
	)
)

/** One lot a desk case's sale names: the issuer's `lot`th lot, and the shares sold from it, in millionths. */
type DrawnName = Readonly<{ lot: number; shares: number }>

/** A sale as drawn: its issuer, why, its mid in millionths, and its parts, each lot of the issuer named once in all. */
type DrawnSale = Readonly<{
	issuer: number
	reason: SaleReason
	mid: number
	parts: Arr.NonEmptyReadonlyArray<Arr.NonEmptyReadonlyArray<DrawnName>>
}>

/** A purchase as drawn: its issuer, its dollars and its mid, in millionths. */
type DrawnPurchase = Readonly<{ issuer: number; dollars: number; mid: number }>

/**
 * One decided day as drawn: the days since the one before it, its edition and how many days before it its refresh
 * was, the account's total in millionths, its solve and verdict, each issuer's standing, the target weights in
 * ten-billionths, the gates that held it with their lines, its purchases and sales, and whether its lots paired.
 */
type DrawnDay = Readonly<{
	gap: number
	edition: number
	refreshBack: number
	total: number
	solve: Solve
	verdict: Verdict
	standings: ReadonlyArray<Option.Option<Standing>>
	targets: ReadonlyArray<Readonly<{ issuer: number; weight: number }>>
	held: ReadonlyArray<Readonly<{ gate: Gate; line: string }>>
	purchases: ReadonlyArray<DrawnPurchase>
	sales: ReadonlyArray<DrawnSale>
	paired: boolean
}>

/** How an issuer stands on a drawn decided day: not at all, or by a standing with its streak. */
const standingGen: Gen<Option.Option<Standing>> = oneOf<Option.Option<Standing>>([
	() => Option.none(),
	() => Option.some({ kind: "member" }),
	(source) => Option.some({ kind: "joining", days: source.draw(int(1, 4)) }),
	(source) => Option.some({ kind: "leaving", days: source.draw(int(1, 4)) })
])

/** Text a gate's line or the owner's prose may hold: one line, any character but a line break. */
const lineGen: Gen<string> = string(characterOf(["a", "Z", "0", " ", "é", "—", "%"]), {
	min: 1,
	max: 12
})

/** The parts a sale's lots go out as: in their drawn order, each lot starting a new part or joining the last. */
const partitionGen =
	<A>(
		items: Arr.NonEmptyReadonlyArray<A>
	): Gen<Arr.NonEmptyReadonlyArray<Arr.NonEmptyReadonlyArray<A>>> =>
	(source) => {
		const first: Arr.NonEmptyReadonlyArray<Arr.NonEmptyReadonlyArray<A>> = [
			[Arr.headNonEmpty(items)]
		]
		return Arr.reduce(Arr.tailNonEmpty(items), first, (parts, item) =>
			source.draw(boolean)
				? Arr.append(parts, Arr.of(item))
				: Arr.append(Arr.initNonEmpty(parts), Arr.append(Arr.lastNonEmpty(parts), item))
		)
	}

/** A sale of one issuer: some of its lots, each once, in parts. */
const saleGen =
	(issuer: number): Gen<DrawnSale> =>
	(source) => ({
		issuer,
		reason: source.draw(element(SALE_REASONS)),
		mid: source.draw(priceGen),
		parts: source.draw(
			partitionGen(
				nonEmptyOf(
					Arr.map(
						source.draw(shuffled(LOTS_EACH, { min: 1, max: LOTS_EACH.length })),
						(lot): DrawnName => ({ lot, shares: source.draw(unitsGen) })
					)
				)
			)
		)
	})

/** One decided day of any shape. */
const dayGen: Gen<DrawnDay> = (source) => ({
	gap: source.draw(int(1, 3)),
	edition: source.draw(int(0, 3)),
	refreshBack: source.draw(int(0, 4)),
	total: source.draw(int(0, 50_000_000_000)),
	solve: source.draw(element(SOLVES)),
	verdict: source.draw(element(VERDICTS)),
	standings: Arr.map(ISSUERS, () => source.draw(standingGen)),
	targets: Arr.map(source.draw(subset(ISSUERS, { min: 0, max: ISSUERS.length })), (issuer) => ({
		issuer,
		weight: source.draw(int(0, 10_000_000_000))
	})),
	held: Arr.map(source.draw(subset(GATES, { min: 0, max: 3 })), (gate) => ({
		gate,
		line: source.draw(lineGen)
	})),
	purchases: Arr.map(source.draw(subset(ISSUERS, { min: 0, max: ISSUERS.length })), (issuer) => ({
		issuer,
		dollars: source.draw(unitsGen),
		mid: source.draw(priceGen)
	})),
	sales: Arr.map(source.draw(subset(ISSUERS, { min: 0, max: 3 })), (issuer) =>
		source.draw(saleGen(issuer))
	),
	paired: source.draw(boolean)
})

/** One to three decided days, and how many of the latest a membership read asks for, up to one more than there are. */
export const daysGen: Gen<
	Readonly<{ days: Arr.NonEmptyReadonlyArray<DrawnDay>; asked: number; since: number }>
> = (source) => {
	const days = source.draw(nonEmptyGen(dayGen, 3))
	return {
		days,
		asked: source.draw(int(1, days.length + 1)),
		since: source.draw(int(0, days.length * 3 + 1))
	}
}

const byCik = Order.mapInput(Order.String, ([cik]: readonly [Cik, Standing]) => cik)

/** A drawn day decided on `day`, as the run writes it: every amount exact, the lots its sales name each paired or none. */
const decidedOf = (day: Day, drawn: DrawnDay): DecidedDay => {
	const sales = Arr.map(drawn.sales, (sale): DecidedSale => ({
		cik: cikAt(sale.issuer),
		reason: sale.reason,
		mid: millionths(sale.mid),
		parts: Arr.map(sale.parts, (part) =>
			Arr.map(part, (named): Relief => ({
				lot: deskLot(sale.issuer, named.lot),
				shares: millionths(named.shares)
			}))
		)
	}))
	return {
		day,
		edition: BigInt(drawn.edition),
		refresh: addDays(day, -drawn.refreshBack),
		total: millionths(drawn.total),
		solve: drawn.solve,
		verdict: drawn.verdict,
		membership: {
			day,
			standings: Arr.sort(
				Arr.flatMap(drawn.standings, (standing, issuer) =>
					standing.pipe(
						Option.map((stood): readonly [Cik, Standing] => [cikAt(issuer), stood]),
						Option.toArray
					)
				),
				byCik
			)
		},
		targets: Arr.map(
			drawn.targets,
			({ issuer, weight }) => [cikAt(issuer), weight / 10_000_000_000] as const
		),
		held: drawn.held,
		purchases: Arr.map(drawn.purchases, (purchase) => ({
			cik: cikAt(purchase.issuer),
			dollars: millionths(purchase.dollars),
			mid: millionths(purchase.mid)
		})),
		sales,
		pairing: new Map(
			drawn.paired
				? Arr.flatMap(sales, (sale) =>
						Arr.flatMap(sale.parts, (part) =>
							Arr.map(
								part,
								(named) => [named.lot, `broker.${Str.replaceAll(" ", "_")(named.lot)}`] as const
							)
						)
					)
				: []
		)
	}
}

/** The decided days a case writes, in order. */
export const decidedDaysOf = (
	days: Arr.NonEmptyReadonlyArray<DrawnDay>
): Arr.NonEmptyReadonlyArray<DecidedDay> =>
	Arr.map(days, (drawn, index) =>
		decidedOf(
			dayAt(Arr.reduce(Arr.take(days, index + 1), 0, (sum, earlier) => sum + earlier.gap)),
			drawn
		)
	)

/** One drawn day decided, after its gap from the first day. */
export const decidedOn = (drawn: DrawnDay): DecidedDay => Arr.headNonEmpty(decidedDaysOf([drawn]))

/** The day after the first drawn day's, `offset` days from the first day: what a totals read asks from. */
export const sinceOf = (offset: number): Day => dayAt(offset)

const byPartKey = Order.combine(
	Order.mapInput(Order.String, (key: PartKey) => key.cik),
	Order.combine(
		Order.mapInput(Order.String, (key: PartKey) => key.side),
		Order.mapInput(Order.Number, (key: PartKey) => key.part)
	)
)

const byText = <A>(text: (value: A) => string) => Order.mapInput(Order.String, text)

/**
 * A decided day in its normal form, to compare: its targets, gates, purchases and sales in name order, each part's lots
 * in name order, its pairing as its entries in lot order, every exact amount normal.
 */
export const normalDay = (decided: DecidedDay) => {
	const n = BigDecimal.normalize
	return {
		...decided,
		total: n(decided.total),
		targets: Arr.sort(
			decided.targets,
			byText(([cik]: readonly [Cik, number]) => cik)
		),
		held: Arr.sort(
			decided.held,
			byText((held: Readonly<{ gate: Gate; line: string }>) => `${held.gate}\n${held.line}`)
		),
		purchases: Arr.sort(
			Arr.map(decided.purchases, (purchase) => ({
				cik: purchase.cik,
				dollars: n(purchase.dollars),
				mid: n(purchase.mid)
			})),
			byText((purchase: Readonly<{ cik: Cik }>) => purchase.cik)
		),
		sales: Arr.sort(
			Arr.map(decided.sales, (sale) => ({
				cik: sale.cik,
				reason: sale.reason,
				mid: n(sale.mid),
				parts: Arr.map(sale.parts, normalReliefs)
			})),
			byText((sale: Readonly<{ cik: Cik }>) => sale.cik)
		),
		pairing: Arr.sort(
			Arr.fromIterable(decided.pairing),
			byText(([lot]: readonly [LotId, string]) => lot)
		)
	}
}

/** Every order a decided day sends: each purchase as its part 0, and each part of each sale. */
export const partsOf = (decided: DecidedDay): ReadonlyArray<PartKey> => [
	...Arr.map(decided.purchases, (purchase): PartKey => ({
		cik: purchase.cik,
		side: "buy",
		part: 0
	})),
	...Arr.flatMap(decided.sales, (sale) =>
		Arr.map(sale.parts, (_, part): PartKey => ({ cik: sale.cik, side: "sell", part }))
	)
]

/** A decided day that sends at least one order. */
const sendingGen: Gen<DrawnDay> = (source) => {
	const drawn = source.draw(dayGen)
	return Arr.isReadonlyArrayNonEmpty(drawn.purchases) || Arr.isReadonlyArrayNonEmpty(drawn.sales)
		? drawn
		: { ...drawn, sales: [source.draw(saleGen(source.draw(element(ISSUERS))))] }
}

/** Which of a claim case's two runs makes an attempt. */
type Runner = 0 | 1

/** One claim attempt as drawn: which part (an index into the day's orders, wrapped), by which run, and whether both runs race for it. */
type Attempt = Readonly<{ pick: number; runner: Runner; race: boolean }>

/** A day that sends orders, and the claims two runs attempt on its parts. */
export const claimsGen: Gen<
	Readonly<{ day: DrawnDay; attempts: Arr.NonEmptyReadonlyArray<Attempt> }>
> = (source) => ({
	day: source.draw(sendingGen),
	attempts: source.draw(
		nonEmptyGen(
			(inner): Attempt => ({
				pick: inner.draw(int(0, 20)),
				runner: inner.draw(element([0, 1] as const)),
				race: inner.draw(boolean)
			}),
			8
		)
	)
})

/** The instants a claim case's two runs began at. */
export const RUNNERS: readonly [bigint, bigint] = [RUN_AT, RUN_AT + 1n]

/** The instant of one of a claim case's two runs. */
export const runnerOf = (runner: Runner): bigint => RUNNERS[runner]

/** Whether two keys name the same part. */
export const sameKey = (one: PartKey, other: PartKey): boolean =>
	one.cik === other.cik && one.side === other.side && one.part === other.part

/** One claim of a day's part as the model holds it: the part, and the run that holds it. */
export type HeldPart = Readonly<{ key: PartKey; holder: bigint }>

/** Claims in their normal form, by part. */
export const normalClaims = (claims: ReadonlyArray<HeldPart>): ReadonlyArray<HeldPart> =>
	Arr.sort(
		claims,
		Order.mapInput(byPartKey, (claim: HeldPart) => claim.key)
	)

/** What became of one claimed part as drawn: no answer, an order placed, an approval raised, or a refusal. */
type DrawnAnswer =
	| Readonly<{ kind: "none" }>
	| Readonly<{ kind: "placed" }>
	| Readonly<{ kind: "awaiting"; granted: boolean }>
	| Readonly<{ kind: "refused"; refusal: Refusal }>

/** A part's answer as drawn, and whether its sale's fill is recorded once it is placed. */
type DrawnFate = Readonly<{ answer: DrawnAnswer; filled: boolean }>

const answerGen: Gen<DrawnAnswer> = oneOf<DrawnAnswer>([
	() => ({ kind: "none" }),
	() => ({ kind: "placed" }),
	(source) => ({ kind: "awaiting", granted: source.draw(boolean) }),
	(source) => ({ kind: "refused", refusal: source.draw(element(REFUSALS)) })
])

/** A day that sends orders, what became of each of its parts (wrapped over its parts), and the emails sent for it. */
export const answersGen: Gen<
	Readonly<{
		day: DrawnDay
		fates: Arr.NonEmptyReadonlyArray<DrawnFate>
		mails: ReadonlyArray<Mail>
	}>
> = (source) => ({
	day: source.draw(sendingGen),
	fates: source.draw(
		nonEmptyGen(
			(inner): DrawnFate => ({ answer: inner.draw(answerGen), filled: inner.draw(boolean) }),
			12
		)
	),
	mails: source.draw(subset(MAILS, { min: 0, max: MAILS.length }))
})

/** The situation a drawn answer reaches, none for a part left unanswered. */
export const noteOfAnswer = (
	fate: DrawnFate
): Option.Option<
	"an order placed" | "an approval granted" | "an approval waiting" | "a refusal"
> => {
	switch (fate.answer.kind) {
		case "none":
			return Option.none()
		case "placed":
			return Option.some("an order placed")
		case "awaiting":
			return Option.some(fate.answer.granted ? "an approval granted" : "an approval waiting")
		case "refused":
			return Option.some("a refusal")
	}
}

/** A part of a day's orders with what became of it. */
type Fated = Readonly<{ key: PartKey; index: number; fate: DrawnFate }>

/** Each of a day's parts with the fate drawn at its place, the fates wrapped over the parts. */
export const fatedOf = (
	parts: ReadonlyArray<PartKey>,
	fates: Arr.NonEmptyReadonlyArray<DrawnFate>
): ReadonlyArray<Fated> =>
	Arr.map(parts, (key, index) => ({
		key,
		index,
		fate: Arr.getUnsafe(fates, index % fates.length)
	}))

/** The order the broker placed a part under, by its place among the day's parts. */
export const placedOrder = (index: number) => `placed.${String(index)}`

/** The order an approval the owner granted placed, by the part's place. */
export const grantedOrder = (index: number) => `granted.${String(index)}`

/** The approval the broker raised for a part, by its place. */
export const approvalOf = (index: number) => `approval.${String(index)}`

/** The answers the broker gives first, each part as its fate says. */
export const firstAnswers = (
	fated: ReadonlyArray<Fated>
): ReadonlyArray<readonly [PartKey, Answer]> =>
	Arr.flatMap(fated, ({ key, index, fate }): ReadonlyArray<readonly [PartKey, Answer]> => {
		switch (fate.answer.kind) {
			case "none":
				return []
			case "placed":
				return [[key, { kind: "placed", order: placedOrder(index) }]]
			case "awaiting":
				return [[key, { kind: "awaiting", approval: approvalOf(index) }]]
			case "refused":
				return [[key, { kind: "refused", refusal: fate.answer.refusal }]]
		}
	})

/** The orders the owner's granted approvals placed. */
export const grantedAnswers = (
	fated: ReadonlyArray<Fated>
): ReadonlyArray<readonly [PartKey, Answer]> =>
	Arr.flatMap(fated, ({ key, index, fate }): ReadonlyArray<readonly [PartKey, Answer]> =>
		fate.answer.kind === "awaiting" && fate.answer.granted
			? [[key, { kind: "placed", order: grantedOrder(index) }]]
			: []
	)

const byAnswer = Order.mapInput(Order.String, ([, answered]: readonly [PartKey, Answer]) =>
	answered.kind === "placed"
		? `placed ${answered.order}`
		: answered.kind === "awaiting"
			? `awaiting ${answered.approval}`
			: `refused ${answered.refusal}`
)

/** Answers in their normal form: by part, then by answer. */
export const normalAnswers = (
	answers: ReadonlyArray<readonly [PartKey, Answer]>
): ReadonlyArray<readonly [PartKey, Answer]> =>
	Arr.sort(
		answers,
		Order.combine(
			Order.mapInput(byPartKey, ([key]: readonly [PartKey, Answer]) => key),
			byAnswer
		)
	)

/** The lots one part of a decided day names. */
export const namesOf = (decided: DecidedDay, key: PartKey): ReadonlyArray<Relief> =>
	Arr.flatMap(decided.sales, (sale) =>
		sale.cik === key.cik && key.side === "sell" ? Arr.getUnsafe(sale.parts, key.part) : []
	)

/** The fill of a placed part of a sale, as the log records it: the part's order, its lots, at the sale's mid. */
export const fillOf = (decided: DecidedDay, key: PartKey, order: string): SoldEvent => ({
	kind: "Sold",
	order,
	day: decided.day,
	cik: key.cik,
	price: millionths(1_000_000),
	notional: millionths(1_000_000),
	fees: millionths(0),
	lots: nonEmptyOf(namesOf(decided, key))
})

/** Unrecorded parts in their normal form: by order, each part's lots in name order. */
export const normalUnrecorded = (rows: ReadonlyArray<Unrecorded>) =>
	Arr.sort(
		Arr.map(rows, (row) => ({ ...row, names: normalReliefs(row.names) })),
		byText((row: Readonly<{ order: string }>) => row.order)
	)

/** Pending approvals in their normal form: by approval. */
export const normalPending = (rows: ReadonlyArray<Pending>): ReadonlyArray<Pending> =>
	Arr.sort(
		rows,
		byText((row: Pending) => row.approval)
	)

/** A day's record's emails in name order. */
export const normalMails = (mails: ReadonlyArray<Mail>): ReadonlyArray<Mail> =>
	Arr.sort(mails, Order.String)

/** One run as drawn: the days after the first it runs for, and what it came to, if it recorded that. */
type DrawnRun = Readonly<{ dayOffset: number; outcome: Option.Option<RunOutcome> }>

const outcomeGen: Gen<RunOutcome> = oneOf<RunOutcome>([
	() => ({ kind: "done" }),
	() => ({ kind: "closed" }),
	(source) => ({ kind: "crashed", stage: source.draw(element(STAGES)) })
])

/** One to five runs at distinct instants, and the days after the first a runs read asks from. */
export const runsGen: Gen<
	Readonly<{
		runs: ReadonlyArray<Readonly<{ at: number; run: DrawnRun }>>
		since: number
	}>
> = (source) => ({
	runs: source.draw(
		uniqueArray(
			int(2, 1_000_000),
			(instant) =>
				(inner): Readonly<{ at: number; run: DrawnRun }> => ({
					at: instant,
					run: {
						dayOffset: inner.draw(int(0, 4)),
						outcome: inner.draw(
							oneOf<Option.Option<RunOutcome>>([
								() => Option.none(),
								(deeper) => Option.some(deeper.draw(outcomeGen))
							])
						)
					}
				}),
			{ min: 1, max: 5 }
		)
	),
	since: source.draw(int(0, 5))
})

/** The day a drawn run runs for. */
export const runDayOf = (offset: number): Day => dayAt(offset)

/** Another outcome than `outcome`: what a run that already finished cannot come to after. */
export const otherOutcome = (outcome: RunOutcome): RunOutcome =>
	outcome.kind === "done" ? { kind: "closed" } : { kind: "done" }

/** A ratio drawn in millionths, a positive factor of the ledger's six places. */
const factorGen: Gen<number> = (source) => source.draw(int(1, 5_000_000_000)) / 1_000_000

/** A rate drawn in ten-billionths, a fraction of the ledger's ten places. */
const fractionGen: Gen<number> = (source) => source.draw(int(0, 10_000_000_000)) / 10_000_000_000

const countGen = int(1, 400)

const tickerGen: Gen<string> = string(characterOf(["A", "B", "Z"]), { min: 1, max: 4 })

const conceptGen: Gen<string> = (source) =>
	`Rd${source.draw(string(characterOf(["a", "Q", "7"]), { min: 0, max: 6 }))}`

const addressGen: Gen<`${string}@example.com`> = (source) =>
	`${source.draw(string(characterOf(["a", "b", "9"]), { min: 1, max: 4 }))}@example.com`

/** A year's tax law, every dollar and rate exact. */
const lawGen =
	(year: number): Gen<Configuration["laws"][number]> =>
	(source) => ({
		year,
		law: {
			longTermAfter: source.draw(countGen),
			ordinaryTaxable: millionths(source.draw(int(0, 500_000_000_000))),
			longTermTop: millionths(source.draw(int(0, 500_000_000_000))),
			ordinary: tenBillionths(source.draw(int(0, 10_000_000_000))),
			niit: tenBillionths(source.draw(int(0, 10_000_000_000))),
			longTermLow: tenBillionths(source.draw(int(0, 10_000_000_000))),
			longTermHigh: tenBillionths(source.draw(int(0, 10_000_000_000))),
			lossOffset: millionths(source.draw(int(0, 3_000_000_000)))
		},
		safeHarbor: millionths(source.draw(int(1, 2_000_000)))
	})

/** The CIKs an edition's aliases are drawn from, apart from its identities' own. */
const aliasOf = (identity: number, index: number): Cik => cikAt(10 + identity * 3 + index)

/**
 * One edition of the configuration as the owner makes it, its number `edition`, made `made` days after the first day:
 * every number of the strategy, the year's laws, the index rule's overrides, the emails and the listings.
 */
const configurationGen =
	(edition: number, made: number): Gen<Configuration> =>
	(source) => {
		const madeDay = dayAt(made)
		const recipients = source.draw(uniqueKeys(addressGen, { min: 1, max: 3 }))
		return {
			header: {
				edition: BigInt(edition),
				made: madeDay,
				from: addDays(madeDay, source.draw(int(0, 30))),
				note: source.draw(lineGen)
			},
			live: source.draw(boolean),
			decision: {
				gamma: source.draw(factorGen),
				kappa: source.draw(fractionGen),
				covarianceWindow: source.draw(countGen),
				cliffFrom: source.draw(countGen),
				basisValue: source.draw(fractionGen),
				carryDiscount: source.draw(fractionGen),
				gainFlow: source.draw(fractionGen)
			},
			index: {
				size: source.draw(int(1, 50)),
				enter: source.draw(fractionGen),
				stay: source.draw(fractionGen),
				buffer: source.draw(int(1, 50)),
				persist: source.draw(int(1, 10)),
				rankWindow: source.draw(int(1, 10))
			},
			operations: {
				maxSoldShare: source.draw(fractionGen),
				maxSaleShare: source.draw(fractionGen),
				quoteFreshnessSeconds: source.draw(countGen),
				maxSpread: source.draw(fractionGen),
				maxMembershipChangesPerWeek: source.draw(int(1, 20))
			},
			alerts: {
				slippageCeiling: source.draw(factorGen)
			},
			email: {
				from: source.draw(element(["bot@example.com", "rdx25@example.com"])),
				to: [Arr.getUnsafe(recipients, 0), ...Arr.drop(recipients, 1)]
			},
			laws: Arr.map(source.draw(uniqueKeys(int(2024, 2030), { min: 0, max: 2 })), (year) =>
				source.draw(lawGen(year))
			),
			candidates: Arr.map(source.draw(subset(Arr.range(0, 5), { min: 0, max: 4 })), (index) => ({
				cik: cikAt(index),
				ticker: Ticker.make(source.draw(tickerGen))
			})),
			identities: Arr.map(source.draw(subset(Arr.range(0, 2), { min: 0, max: 3 })), (index) => ({
				cik: cikAt(index),
				sameAs: Arr.map(source.draw(subset(Arr.range(0, 2), { min: 0, max: 3 })), (alias) =>
					aliasOf(index, alias)
				),
				primaryTicker: Ticker.make(source.draw(tickerGen))
			})),
			rdOverrides: Arr.map(source.draw(subset(Arr.range(0, 3), { min: 0, max: 2 })), (index) => {
				const concepts = source.draw(uniqueKeys(conceptGen, { min: 1, max: 3 }))
				return {
					cik: cikAt(index),
					concepts: [Arr.getUnsafe(concepts, 0), ...Arr.drop(concepts, 1)],
					sentence: source.draw(lineGen)
				}
			}),
			hand: Arr.map(source.draw(uniqueKeys(tickerGen, { min: 0, max: 2 })), (ticker) => ({
				ticker: Ticker.make(ticker),
				intensity: source.draw(fractionGen),
				reason: source.draw(lineGen)
			})),
			shares: Arr.map(source.draw(uniqueKeys(tickerGen, { min: 0, max: 2 })), (ticker) => ({
				ticker: Ticker.make(ticker),
				shares: source.draw(int(1, 30_000_000_000)),
				asOf: dayAt(source.draw(int(-400, 0))),
				reason: source.draw(lineGen)
			})),
			depositaries: Arr.map(source.draw(uniqueKeys(tickerGen, { min: 0, max: 2 })), (ticker) => ({
				ticker: Ticker.make(ticker),
				ordinaryPerReceipt: source.draw(factorGen),
				reason: source.draw(lineGen)
			})),
			listings: Arr.map(source.draw(subset(Arr.range(0, 5), { min: 0, max: 2 })), (index) => ({
				cik: cikAt(index),
				ticker: Ticker.make(source.draw(tickerGen)),
				shares: source.draw(int(1, 30_000_000_000)),
				price: source.draw(factorGen),
				intensity: source.draw(fractionGen)
			}))
		}
	}

/** One to three editions, numbered from 0 and made in turn, and a day to find the edition in force on. */
export const editionsGen: Gen<
	Readonly<{ configurations: Arr.NonEmptyReadonlyArray<Configuration>; asked: Day }>
> = (source) => {
	const made = source.draw(nonEmptyGen(int(0, 20), 3))
	const configurations = Arr.map(made, (offset, edition) =>
		source.draw(configurationGen(edition, offset))
	)
	return {
		configurations,
		asked: source.draw(
			oneOf<Day>([
				(drawing) => dayAt(drawing.draw(int(-2, 55))),
				(drawing) =>
					drawing.draw(
						element(Arr.map(configurations, (configuration) => configuration.header.from))
					)
			])
		)
	}
}

/** The day a drawn day offset names. */
export const dayOfOffset = (offset: number): Day => dayAt(offset)

/** A configuration in its normal form: every list in key order, every exact amount normal. */
export const normalConfiguration = (configuration: Configuration): Configuration => {
	const n = BigDecimal.normalize
	return {
		...configuration,
		email: {
			from: configuration.email.from,
			to: nonEmptyOf(Arr.sort(configuration.email.to, Order.String))
		},
		laws: Arr.sort(
			Arr.map(configuration.laws, ({ year, law, safeHarbor }) => ({
				year,
				law: {
					longTermAfter: law.longTermAfter,
					ordinaryTaxable: n(law.ordinaryTaxable),
					longTermTop: n(law.longTermTop),
					ordinary: n(law.ordinary),
					niit: n(law.niit),
					longTermLow: n(law.longTermLow),
					longTermHigh: n(law.longTermHigh),
					lossOffset: n(law.lossOffset)
				},
				safeHarbor: n(safeHarbor)
			})),
			Order.mapInput(Order.Number, (law: Readonly<{ year: number }>) => law.year)
		),
		candidates: Arr.sort(
			configuration.candidates,
			byText((row: Readonly<{ cik: Cik }>) => row.cik)
		),
		identities: Arr.sort(
			Arr.map(configuration.identities, (identity) => ({
				...identity,
				sameAs: Arr.sort(identity.sameAs, Order.String)
			})),
			byText((row: Readonly<{ cik: Cik }>) => row.cik)
		),
		rdOverrides: Arr.sort(
			Arr.map(configuration.rdOverrides, (override) => ({
				...override,
				concepts: nonEmptyOf(Arr.sort(override.concepts, Order.String))
			})),
			byText((row: Readonly<{ cik: Cik }>) => row.cik)
		),
		hand: Arr.sort(
			configuration.hand,
			byText((row: Readonly<{ ticker: Ticker }>) => row.ticker)
		),
		shares: Arr.sort(
			configuration.shares,
			byText((row: Readonly<{ ticker: Ticker }>) => row.ticker)
		),
		depositaries: Arr.sort(
			configuration.depositaries,
			byText((row: Readonly<{ ticker: Ticker }>) => row.ticker)
		),
		listings: Arr.sort(
			configuration.listings,
			byText((row: Readonly<{ cik: Cik }>) => row.cik)
		)
	}
}

/** The edition in force on a day, found apart: of the editions whose first day is on or before it, the greatest number. */
export const inForceApart = (
	headers: ReadonlyArray<EditionHeader>,
	day: Day
): Option.Option<EditionHeader> =>
	Arr.reduce(headers, Option.none<EditionHeader>(), (found, header) =>
		header.from <= day &&
		Option.match(found, { onNone: () => true, onSome: (best) => header.edition > best.edition })
			? Option.some(header)
			: found
	)

/** A fact's key as drawn: its year (from 2024) and the days after the first it is stated as of. */
const yearKeyGen = int(0, 2 * 40 - 1)

const yearOfKey = (key: number) => 2024 + Math.floor(key / 40)

const asOfOfKey = (key: number) => dayAt(key % 40)

/** Dollars of a year, each (year, as of) once. */
const yearDollarsGen = (most: number): Gen<Facts["withheld"]> =>
	uniqueArray(
		yearKeyGen,
		(key) => (source) => ({
			year: yearOfKey(key),
			asOf: asOfOfKey(key),
			dollars: millionths(source.draw(int(0, 50_000_000_000)))
		}),
		{ min: 0, max: most }
	)

/** Dollars of a year and a character, each (year, character, as of) once, below zero where `signed`. */
const characterDollarsGen = (signed: boolean): Gen<Facts["carriedIn"]> =>
	uniqueArray(
		int(0, 2 * 2 * 40 - 1),
		(key) => (source) => ({
			year: yearOfKey(key % 80),
			character: Arr.getUnsafe(CHARACTERS, Math.floor(key / 80)),
			asOf: asOfOfKey(key % 80),
			dollars: millionths(source.draw(int(signed ? -50_000_000_000 : 0, 50_000_000_000)))
		}),
		{ min: 0, max: 4 }
	)

/** Every fact the owner may state, each once at its key, and a year and a day to find the withholding standing on. */
export const factsGen: Gen<Readonly<{ facts: Facts; year: number; day: number }>> = (source) => ({
	facts: {
		lastYearTax: source.draw(yearDollarsGen(3)),
		withheld: source.draw(yearDollarsGen(5)),
		carriedIn: source.draw(characterDollarsGen(false)),
		realizedOutside: source.draw(characterDollarsGen(true)),
		dividends: source.draw(yearDollarsGen(3)),
		roth: Arr.map(source.draw(uniqueKeys(int(0, 39), { min: 0, max: 3 })), (offset) => ({
			asOf: dayAt(offset),
			dollars: millionths(source.draw(int(0, 50_000_000_000)))
		})),
		requests: source.draw(
			uniqueArray(
				int(0, 6 * 40 - 1),
				(key) => (inner) => {
					const made = dayAt(key % 40)
					return {
						cik: cikAt(Math.floor(key / 40)),
						made,
						ticker: Ticker.make(inner.draw(tickerGen)),
						dollars: millionths(inner.draw(unitsGen)),
						ipo: addDays(made, inner.draw(int(0, 60)))
					}
				},
				{ min: 0, max: 3 }
			)
		)
	},
	year: source.draw(int(2024, 2025)),
	day: source.draw(int(-1, 41))
})

const byYearDollars = Order.combine(
	Order.mapInput(Order.Number, (row: Facts["withheld"][number]) => row.year),
	Order.mapInput(Order.Number, (row: Facts["withheld"][number]) => row.asOf)
)

const byCharacterDollars = Order.combine(
	Order.mapInput(Order.Number, (row: Facts["carriedIn"][number]) => row.year),
	Order.combine(
		Order.mapInput(Order.String, (row: Facts["carriedIn"][number]) => row.character),
		Order.mapInput(Order.Number, (row: Facts["carriedIn"][number]) => row.asOf)
	)
)

/** Facts in their normal form: each list in key order, every exact amount normal. */
export const normalFacts = (facts: Facts): Facts => {
	const n = BigDecimal.normalize
	const years = (rows: Facts["withheld"]) =>
		Arr.sort(
			Arr.map(rows, (row) => ({ ...row, dollars: n(row.dollars) })),
			byYearDollars
		)
	const characters = (rows: Facts["carriedIn"]) =>
		Arr.sort(
			Arr.map(rows, (row) => ({ ...row, dollars: n(row.dollars) })),
			byCharacterDollars
		)
	return {
		lastYearTax: years(facts.lastYearTax),
		withheld: years(facts.withheld),
		carriedIn: characters(facts.carriedIn),
		realizedOutside: characters(facts.realizedOutside),
		dividends: years(facts.dividends),
		roth: Arr.sort(
			Arr.map(facts.roth, (row) => ({ ...row, dollars: n(row.dollars) })),
			Order.mapInput(Order.Number, (row: Facts["roth"][number]) => row.asOf)
		),
		requests: Arr.sort(
			Arr.map(facts.requests, (row) => ({ ...row, dollars: n(row.dollars) })),
			byText((row: Facts["requests"][number]) => `${row.cik} ${String(row.made)}`)
		)
	}
}

/** Whether the owner states no fact at all. */
export const noFacts = (facts: Facts): boolean =>
	Arr.every(
		[
			facts.lastYearTax,
			facts.withheld,
			facts.carriedIn,
			facts.realizedOutside,
			facts.dividends,
			facts.roth,
			facts.requests
		],
		(rows: ReadonlyArray<unknown>) => rows.length === 0
	)

/** Dollars of a year in their normal form. */
export const normalYearDollars = (row: Facts["withheld"][number]): Facts["withheld"][number] => ({
	...row,
	dollars: BigDecimal.normalize(row.dollars)
})

/** The fact standing on a day, found apart: of those stated on or before it, the one stated latest. */
export const standingApart = <A extends Readonly<{ asOf: Day }>>(
	facts: ReadonlyArray<A>,
	day: Day
): Option.Option<A> =>
	Arr.reduce(facts, Option.none<A>(), (found, fact) =>
		fact.asOf <= day &&
		Option.match(found, { onNone: () => true, onSome: (best) => fact.asOf > best.asOf })
			? Option.some(fact)
			: found
	)

/** The rules a write to the ledger can break, each broken by one arm of the breach generator. */
const BREACHES = [
	"price",
	"fees",
	"splits",
	"lot",
	"relogged",
	"unplaced",
	"unopened",
	"foreign",
	"resold",
	"streak",
	"soldBeforeOpening",
	"decidedBeforeRefresh"
] as const

type Breach = (typeof BREACHES)[number]

/** A breach, and a value at or below zero to break a domain with. */
export const breakingGen: Gen<Readonly<{ breach: Breach; nonPositive: number }>> = (source) => ({
	breach: source.draw(element(BREACHES)),
	nonPositive: source.draw(int(-1_000_000, 0))
})

/** The lots a breach case opens before it breaks a rule: one of each of the first two issuers, at RUN_AT. */
export const OPENING: Arr.NonEmptyReadonlyArray<Recorded> = [
	{
		kind: "Bought",
		lot: lotOfEvent("first"),
		day: FIRST_DAY,
		cik: cikAt(0),
		shares: millionths(2_000_000),
		price: millionths(1_000_000),
		notional: millionths(2_000_000),
		fees: millionths(0)
	},
	{
		kind: "Bought",
		lot: lotOfEvent("second"),
		day: FIRST_DAY,
		cik: cikAt(1),
		shares: millionths(2_000_000),
		price: millionths(1_000_000),
		notional: millionths(2_000_000),
		fees: millionths(0)
	}
]

/** A sale of a share of the first issuer's lot, under `order`. */
const saleOf = (order: string, lots: Arr.NonEmptyReadonlyArray<Relief>): SoldEvent => ({
	kind: "Sold",
	order,
	day: addDays(FIRST_DAY, 1),
	cik: cikAt(0),
	price: millionths(1_000_000),
	notional: millionths(1_000_000),
	fees: millionths(0),
	lots
})

/** The first issuer's lot, a share of it relieved. */
const firstLot: Relief = { lot: lotOfEvent("first"), shares: millionths(1_000_000) }

/**
 * A breaching write after the opening: a sale placed first where the write fills one, the ticks recorded before it, and
 * the write itself, a tick recorded or a day decided.
 */
type Breaching = Readonly<{
	placed: Option.Option<SoldEvent>
	before: ReadonlyArray<Arr.NonEmptyReadonlyArray<Recorded>>
	writing:
		| Readonly<{ kind: "record"; events: Arr.NonEmptyReadonlyArray<Recorded> }>
		| Readonly<{ kind: "decide"; decided: DecidedDay }>
}>

/** The write that breaks `breach`, with a non-positive value where it breaks a domain. */
export const breachingOf = (breach: Breach, nonPositive: number): Breaching => {
	const bought = (lot: string): Extract<Recorded, { kind: "Bought" }> => ({
		kind: "Bought",
		lot: LotId.make(lot),
		day: addDays(FIRST_DAY, 1),
		cik: cikAt(0),
		shares: millionths(1_000_000),
		price: millionths(1_000_000),
		notional: millionths(1_000_000),
		fees: millionths(0)
	})
	const plain = (events: Arr.NonEmptyReadonlyArray<Recorded>): Breaching => ({
		placed: Option.none(),
		before: [],
		writing: { kind: "record", events }
	})
	const placedSale = saleOf("sale", [firstLot])
	switch (breach) {
		case "price":
			return plain([{ ...bought("event third"), price: millionths(nonPositive) }])
		case "fees":
			return plain([{ ...bought("event third"), fees: millionths(nonPositive - 1) }])
		case "splits":
			return plain([{ kind: "Split", day: FIRST_DAY, cik: cikAt(0), issued: 2n, surrendered: 2n }])
		case "lot":
			return plain([bought("event/third")])
		case "relogged":
			return plain([bought("event first")])
		case "unplaced":
			return plain([saleOf("never.placed", [firstLot])])
		case "unopened":
			return {
				placed: Option.some(placedSale),
				before: [],
				writing: {
					kind: "record",
					events: [{ ...placedSale, lots: [{ lot: lotOfEvent("never"), shares: millionths(1) }] }]
				}
			}
		case "foreign":
			return {
				placed: Option.some(placedSale),
				before: [],
				writing: {
					kind: "record",
					events: [{ ...placedSale, lots: [{ lot: lotOfEvent("second"), shares: millionths(1) }] }]
				}
			}
		case "resold":
			return {
				placed: Option.some(placedSale),
				before: [[placedSale]],
				writing: { kind: "record", events: [{ ...placedSale, day: addDays(FIRST_DAY, 2) }] }
			}
		case "streak":
			return {
				placed: Option.none(),
				before: [],
				writing: {
					kind: "decide",
					decided: {
						...bareDay(addDays(FIRST_DAY, 5)),
						membership: {
							day: addDays(FIRST_DAY, 5),
							standings: [[cikAt(0), { kind: "joining", days: nonPositive }]]
						}
					}
				}
			}
		case "soldBeforeOpening": {
			const earlySale: SoldEvent = {
				...saleOf("early.sale", [firstLot]),
				day: addDays(FIRST_DAY, -1)
			}
			return {
				placed: Option.some(earlySale),
				before: [],
				writing: { kind: "record", events: [earlySale] }
			}
		}
		case "decidedBeforeRefresh":
			return {
				placed: Option.none(),
				before: [],
				writing: {
					kind: "decide",
					decided: {
						...bareDay(addDays(FIRST_DAY, 5)),
						refresh: addDays(FIRST_DAY, 6)
					}
				}
			}
	}
}

/** Whether a law is a domain's, by the domain's name. */
const domain = (name: string) => (law: g.Law) => law.kind === "domain" && law.domain === name

/** Whether a law is a key over a relation. */
const keyOf = (relation: string) => (law: g.Law) =>
	(law.kind === "key" && law.side.relation === relation) ||
	(law.kind === "primaryKey" && law.relation === relation)

/** Whether a law is a containment from one relation into another. */
const containedIn = (from: string, to: string) => (law: g.Law) =>
	law.kind === "contained" && law.from.relation === from && law.to.relation === to

/** The laws a refused write names for each breach: its domain, pattern, check, key or containment. */
export const breaks: Readonly<Record<Breach, (law: g.Law) => boolean>> = {
	price: domain("Price"),
	fees: domain("Fees"),
	splits: (law) => law.kind === "check" && law.name === "SplitSplits",
	lot: (law) => law.kind === "pattern" && (law.field === "lot" || law.field === "id"),
	relogged: (law) => keyOf("Bought")(law) || keyOf("Lot")(law),
	unplaced: containedIn("Sold", "Placed"),
	unopened: containedIn("Relief", "Lot"),
	foreign: containedIn("Relief", "Lot"),
	resold: keyOf("Sold"),
	streak: (law) =>
		domain("Streak")(law) ||
		(law.kind === "variant" && law.relation === "Stood" && law.field === "standing"),
	soldBeforeOpening: (law) => law.kind === "check" && law.name === "SoldAfterOpening",
	decidedBeforeRefresh: (law) => law.kind === "check" && law.name === "DecidedOnOrAfterRefresh"
}

/** Every law a refusal names: its own levels', and any of a level above them, as that level states it. */
export const lawsOf = (broken: g.BrokenLaws): ReadonlyArray<g.Law> =>
	Arr.map(
		broken.kind === "above"
			? [...broken.above, ...("laws" in broken ? broken.laws : [])]
			: "laws" in broken
				? broken.laws
				: [],
		(refused) => (refused.law.kind === "above" ? refused.law.law : refused.law)
	)

/** The five CIKs the standings' round trip draws its raw memberships from. */
const CHAIN_CIKS = Arr.map(Arr.range(0, 4), cikAt)

/** A chain of raw memberships over a few issuers, and the persistence rule's days, for the standings' round trip. */
export const chainGen: Gen<
	Readonly<{ persist: number; raws: ReadonlyArray<ReadonlyArray<Cik>> }>
> = (source) => ({
	persist: source.draw(int(1, 5)),
	raws: source.draw(
		array((inner) => Arr.filter(CHAIN_CIKS, () => inner.draw(boolean)), {
			min: 1,
			max: 8
		})
	)
})

/** The CIK of an issuer the chain names. */
export const cikOfIssuer = (issuer: Issuer): Cik =>
	Arr.getUnsafe(
		Arr.filter(CHAIN_CIKS, (cik) => issuerOfCik(cik) === issuer),
		0
	)

/** What a decided day carries, in name order: the raw membership, the members and the streaks. */
export const carriedInOrder = (carried: Carried): Carried => ({
	raw: Arr.sort(carried.raw, Order.String),
	members: Arr.sort(carried.members, Order.String),
	differing: Arr.sort(
		carried.differing,
		Order.mapInput(Order.String, ([cik]: readonly [Cik, number]) => cik)
	)
})

/** A purchase, a sale or an adopted lot, its amounts as whole millionths, for the fold's view of each. */
type Fill = Readonly<
	| { kind: "Bought"; shares: number; price: number; notional: number; fees: number }
	| {
			kind: "Sold"
			price: number
			notional: number
			fees: number
			reliefs: Arr.NonEmptyReadonlyArray<number>
	  }
	| { kind: "Adopted"; shares: number; cost: number; held: number }
>

export const fillGen: Gen<Fill> = oneOf<Fill>([
	(source) => ({
		kind: "Bought",
		shares: source.draw(unitsGen),
		price: source.draw(priceGen),
		notional: source.draw(unitsGen),
		fees: source.draw(feesGen)
	}),
	(source) => ({
		kind: "Sold",
		price: source.draw(priceGen),
		notional: source.draw(unitsGen),
		fees: source.draw(feesGen),
		reliefs: source.draw(nonEmptyGen(unitsGen, 3))
	}),
	(source) => ({
		kind: "Adopted",
		shares: source.draw(unitsGen),
		cost: source.draw(unitsGen),
		held: source.draw(int(0, 800))
	})
])

/** A fill recorded on the first day for the first issuer, its lots named in order. */
export const recordedFill = (fill: Fill): Recorded => {
	switch (fill.kind) {
		case "Bought":
			return {
				kind: "Bought",
				lot: lotOfEvent("fill"),
				day: FIRST_DAY,
				cik: cikAt(0),
				shares: millionths(fill.shares),
				price: millionths(fill.price),
				notional: millionths(fill.notional),
				fees: millionths(fill.fees)
			}
		case "Sold":
			return {
				kind: "Sold",
				order: "fill",
				day: FIRST_DAY,
				cik: cikAt(0),
				price: millionths(fill.price),
				notional: millionths(fill.notional),
				fees: millionths(fill.fees),
				lots: Arr.map(fill.reliefs, (shares, index) => ({
					lot: lotOfEvent(String(index)),
					shares: millionths(shares)
				}))
			}
		case "Adopted":
			return {
				kind: "Adopted",
				lot: lotOfEvent("fill"),
				acquired: addDays(FIRST_DAY, -fill.held),
				cik: cikAt(0),
				shares: millionths(fill.shares),
				cost: millionths(fill.cost)
			}
	}
}

/**
 * The dollars a fill moves, computed apart in whole millionths: a purchase's execution notional plus its fees, a
 * sale's execution notional less its fees, an adopted lot's cost.
 */
export const dollarsOfFill = (fill: Fill): BigDecimal.BigDecimal => {
	switch (fill.kind) {
		case "Bought":
			return BigDecimal.make(BigInt(fill.notional) + BigInt(fill.fees), 6)
		case "Sold":
			return BigDecimal.make(BigInt(fill.notional) - BigInt(fill.fees), 6)
		case "Adopted":
			return BigDecimal.make(BigInt(fill.cost), 6)
	}
}

/** The name the ledger's need fails under. */
const NEED = "rdx25-ledger"

const needFailed = (doing: string) => (cause: unknown) =>
	NeedFailed.make({
		need: NEED,
		message: `${doing}: ${Error.isError(cause) ? cause.message : String(cause)}`
	})

/** A session as the test cluster's owner in its own database, for the enclosing scope. */
const ownerSession = (member: PgMember) => pgOwnerSession(NEED)(member, member.owner)

/** The text of each row's first column a statement answered. */
const textsOf = (rows: ReadonlyArray<ReadonlyArray<unknown>>): ReadonlyArray<string> =>
	Arr.flatMap(rows, (row) => Arr.filter(Arr.take(row, 1), Predicate.isString))

/** Runs statements as the owner on a session of their own, which closes once they ran. */
const asOwner = <A>(
	member: PgMember,
	statements: (session: PgSession) => Effect.Effect<A, NeedFailed>
): Effect.Effect<A, NeedFailed> =>
	ownerSession(member).pipe(Effect.flatMap(statements), Effect.scoped)

/** Runs every statement a query answered, each as its own. */
const runAll = (session: PgSession, sql: string, params: ReadonlyArray<string>) =>
	Effect.flatMap(session.query(sql, params), (rows) =>
		Effect.forEach(textsOf(rows), (statement) => session.query(statement, []), { discard: true })
	)

/** Where a worker's ledger is installed: its own database on the test cluster, under its own role prefix. */
type Installation = Readonly<{ database: string; rolePrefix: gRuntime.RolePrefix }>

/**
 * A worker's installation dropped whole: every database named from its own (its clones too), then every role under
 * its prefix, which no database holds anything of once they are gone.
 */
const uninstalled = (member: PgMember, installation: Installation) =>
	asOwner(member, (session) =>
		Effect.andThen(
			runAll(
				session,
				"SELECT pg_catalog.format('DROP DATABASE %I WITH (FORCE)', datname) FROM pg_catalog.pg_database WHERE pg_catalog.starts_with(datname::text, $1)",
				[installation.database]
			),
			runAll(
				session,
				"SELECT pg_catalog.format('DROP ROLE %I', rolname) FROM pg_catalog.pg_roles WHERE pg_catalog.starts_with(rolname::text, $1)",
				[`${installation.rolePrefix}__`]
			)
		)
	)

/**
 * The worker's ledger installed, dropped when the worker's scope ends: a database made from the cluster's template and
 * a role prefix, both named by eight hex digits the server draws, so no two workers' installations meet; the committed
 * migrations applied by `grizzle migrate` under test/grizzle.config.ts, one worker's at a time under a session-level
 * advisory lock, since a migration's transaction holds a lock on every object it makes and the test cluster's lock
 * table holds a few installations' at once, not every worker's; and the three logins given the owner's
 * password, a throwaway cluster's one secret.
 */
const installed = Effect.fn("rdx25.ledger.test.installed")(function* (member: PgMember) {
	const installation = yield* Effect.acquireRelease(
		asOwner(member, (session) =>
			Effect.gen(function* () {
				const drawn = yield* session.query(
					"SELECT pg_catalog.substr(pg_catalog.encode(pg_catalog.sha256(pg_catalog.gen_random_uuid()::text::bytea), 'hex'), 1, 8)",
					[]
				)
				const mark = yield* Arr.head(textsOf(drawn)).pipe(
					Effect.fromOption,
					Effect.mapError(() => needFailed("a mark")("the server drew none"))
				)
				const rolePrefix = yield* Result.match(gRuntime.rolePrefixOf(`lt${mark}`), {
					onSuccess: Effect.succeed,
					onFailure: (fault) =>
						Effect.fail(needFailed("role prefix")(gRuntime.rolePrefixFaultText(fault)))
				})
				const made: Installation = { database: `rdx25_ledger_${mark}`, rolePrefix }
				yield* session.query(
					`CREATE DATABASE ${made.database} TEMPLATE ${testCluster.template}`,
					[]
				)
				return made
			})
		),
		(made) => Effect.ignore(uninstalled(member, made))
	)
	const path = yield* Path.Path
	const config = yield* Effect.mapError(
		path.fromFileUrl(new URL("grizzle.config.ts", import.meta.url)),
		needFailed("the migrations' configuration")
	)
	const spawner = yield* ChildProcessSpawner.ChildProcessSpawner
	const ca = yield* memberCa(member)
	const [status, said] = yield* Effect.scoped(
		Effect.gen(function* () {
			const gate = yield* ownerSession(member)
			yield* gate.query("SELECT pg_catalog.pg_advisory_lock(pg_catalog.hashtext($1))::text", [
				`${NEED} migrate`
			])
			return yield* Effect.flatMap(
				spawner.spawn(
					ChildProcess.make("grizzle", ["migrate", config], {
						cwd: path.dirname(config),
						extendEnv: true,
						env: {
							RDX25_LEDGER_PORT: String(member.port),
							RDX25_LEDGER_ROLE: member.owner,
							RDX25_LEDGER_DATABASE: installation.database,
							RDX25_LEDGER_CA: ca,
							RDX25_LEDGER_ROLE_PREFIX: installation.rolePrefix,
							RDX25_LEDGER_OWNER_PASSWORD: Redacted.value(member.password)
						},
						stdout: "ignore",
						stderr: "pipe"
					})
				),
				(migrating) =>
					Effect.all(
						[migrating.exitCode, migrating.stderr.pipe(Stream.decodeText, Stream.mkString)],
						{
							concurrency: "unbounded"
						}
					)
			).pipe(Effect.mapError(needFailed("grizzle migrate")))
		})
	)
	yield* Effect.filterOrFail(
		Effect.succeed(status),
		(code) => code === 0,
		(code) => needFailed("grizzle migrate")(`exit status ${String(code)}: ${said}`)
	)
	return installation
})

const memberCa = (member: PgMember) =>
	member.tls.kind === "tls"
		? Effect.succeed(member.tls.ca)
		: Effect.fail(needFailed("TLS CA")(`member ${member.name} is not configured for TLS`))

/**
 * The member of the test cluster the worker reaches via PgCluster.layer (family held, settled if absent).
 */
const leasedMember = Effect.fn("rdx25.ledger.test.leased")(function* () {
	const cluster = yield* PgCluster
	const worker = yield* WorkerIndex
	return yield* cluster.memberOf(worker)
})

/** A case's own ledger: a database cloned from the worker's installation, dropped when the case ends. */
const cloned = (member: PgMember, installation: Installation, serial: Effect.Effect<number>) =>
	Effect.acquireRelease(
		Effect.flatMap(serial, (count) => {
			const database = `${installation.database}_${String(count)}`
			return Effect.as(
				asOwner(member, (session) =>
					session.query(`CREATE DATABASE ${database} TEMPLATE ${installation.database}`, [])
				),
				database
			)
		}),
		(database) =>
			Effect.ignore(
				asOwner(member, (session) => session.query(`DROP DATABASE ${database} WITH (FORCE)`, []))
			)
	)

/** The logins' database layers over a case's ledger, each opening its one session at its first call. */
const contextsOf = (member: PgMember, installation: Installation, database: string) =>
	Effect.flatMap(memberCa(member), (ca) => {
		const connection = {
			driver: pgDriver,
			transport: {
				kind: "directTls" as const,
				host: "localhost",
				port: member.port,
				open: () => new net.Socket(),
				ca,
				servername: "localhost",
				routing: { kind: "direct" as const },
				credential: {
					kind: "password" as const,
					password: () => Effect.succeed(member.password)
				}
			},
			database,
			pool: { kind: "kept" as const, instances: 1 },
			roleSpace: { kind: "prefixed" as const, prefix: installation.rolePrefix }
		}
		return Effect.mapError(
			Effect.all({
				bot: Layer.build(gRuntime.DbLayer.make({ ...connection, login: Bot })),
				rival: Layer.build(gRuntime.DbLayer.make({ ...connection, login: Bot })),
				owner: Layer.build(gRuntime.DbLayer.make({ ...connection, login: Owner })),
				refresh: Layer.build(gRuntime.DbLayer.make({ ...connection, login: Refresh }))
			}),
			needFailed("the logins' layers")
		)
	})

/** A case's ledger: the bot's login twice over (a run and its rival), the owner's and the refresh's. */
type LedgerUnderTest = Effect.Success<ReturnType<typeof contextsOf>>

/**
 * Provisional CPU budget for opening one worker's migrated rdx25 ledger template database.
 *
 * @limitKind provisional
 * @owner @rdx25/ledger test fixtures (ledger.fixtures.ts)
 * @unit milliseconds of CPU
 * @scope one worker's initial grizzle migrate + template database setup
 * @guards runaway migration setup time in test workers
 * @measure tighten to 2x observed need open CPU from toolchain-test run
 * @origin initial toolchain@main repin
 * @recorded 2026-12-10
 */
const ledgerNeedBudget = 60_000

/**
 * The ledger a case writes, its own: the worker's installation, made once a worker (the test cluster up and held,
 * the migrations applied in a database and under roles of the worker's own), cloned for each case and dropped when it
 * ends, with each login's database layer over the clone.
 */
export const ledgerNeed: Need<LedgerUnderTest> = {
	key: NEED,
	budget: ledgerNeedBudget,
	runNeeds: [],
	open: Effect.map(
		Effect.gen(function* () {
			const member = yield* leasedMember()
			const installation = yield* installed(member)
			const serial = yield* Ref.make(0)
			return { member, installation, serial }
		}),
		({ member, installation, serial }) =>
			Effect.flatMap(cloned(member, installation, Ref.updateAndGet(serial, Num.increment)), (db) =>
				contextsOf(member, installation, db)
			)
	)
}
