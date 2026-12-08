import { addDays, type Day, type Weekday, weekdayOf } from "@rdx25/core/model"
import type { Stage } from "@rdx25/ledger/desk"
import type { DecidedDay, Run } from "@rdx25/ledger/ledger"
import { Array as Arr, Option } from "effect"

/**
 * A day the ledger holds a run of, as its runs and its decision leave it: crashed, when any run of it crashed (the day
 * still crashed when a rerun later finished it), at the first crash's stage; decided, with the decision the ledger
 * holds; closed, a run finding the market shut; or unfinished, no run of it recording an end (a tick killed mid-run).
 */
type Ran =
	| Readonly<{ kind: "decided"; day: Day; decided: DecidedDay }>
	| Readonly<{ kind: "closed"; day: Day }>
	| Readonly<{ kind: "crashed"; day: Day; stage: Stage }>
	| Readonly<{ kind: "unfinished"; day: Day }>

/** One day as its runs, in the order begun, and its decision leave it. */
export const ranOf = (
	day: Day,
	runs: ReadonlyArray<Run>,
	decided: Option.Option<DecidedDay>
): Ran => {
	const ends = Arr.getSomes(Arr.map(runs, (run) => run.outcome))
	const crashes = Arr.flatMap(ends, (end) => (end.kind === "crashed" ? [end.stage] : []))
	return Option.match(Arr.head(crashes), {
		onSome: (stage): Ran => ({ kind: "crashed", day, stage }),
		onNone: () =>
			Option.match(decided, {
				onSome: (found): Ran => ({ kind: "decided", day, decided: found }),
				onNone: (): Ran =>
					Arr.some(ends, (end) => end.kind === "closed")
						? { kind: "closed", day }
						: { kind: "unfinished", day }
			})
	})
}

/** What keeps a weekday from being clean: a gate held it, its tick crashed or never finished, or no tick ran at all. */
export type Fault =
	| Readonly<{ kind: "held"; day: Day; gates: ReadonlyArray<string> }>
	| Readonly<{ kind: "crashed"; day: Day; stage: Stage }>
	| Readonly<{ kind: "unfinished"; day: Day }>
	| Readonly<{ kind: "missed"; day: Day }>

/** A weekday of the shadow weeks: the market closed, a day decided (dry or traded) with its orders, or a fault. */
type Outcome =
	| Readonly<{ kind: "closed"; day: Day }>
	| Readonly<{ kind: "decided"; day: Day; orders: number }>
	| Fault

/**
 * The shadow weeks as the ledger records them (§10): the first and last day run, the days decided and closed, the orders
 * decided, every fault in day order, and the clean streak, the days decided since the last fault (closed days neither
 * count nor break it), with the first of them.
 */
type Shadow = Readonly<{
	from: Day
	through: Day
	decided: number
	closed: number
	orders: number
	faults: ReadonlyArray<Fault>
	clean: Readonly<{ days: number; since: Option.Option<Day> }>
}>

const dayOfRan = (ran: Ran): Day => ran.day

const outcomeOf = (ran: Ran): Outcome => {
	switch (ran.kind) {
		case "closed":
		case "crashed":
		case "unfinished":
			return ran
		case "decided": {
			const decided = ran.decided
			switch (decided.verdict) {
				case "held":
					return { kind: "held", day: ran.day, gates: Arr.map(decided.held, (held) => held.line) }
				case "dry-run":
				case "trade":
					return {
						kind: "decided",
						day: ran.day,
						orders: decided.purchases.length + decided.sales.length
					}
			}
		}
	}
}

/** The days the timer runs the tick: Monday to Friday. */
const WEEKEND: ReadonlyArray<Weekday> = ["saturday", "sunday"]

const isWeekday = (day: Day): boolean => !Arr.contains(WEEKEND, weekdayOf(day))

/**
 * The shadow weeks of the runs given, in any order: every weekday from the first run to the last is a run's outcome,
 * or missed when the ledger holds no run of it (the timer runs the tick Monday to Friday, holidays included, so a weekday
 * without a run is a tick that never ran).
 */
export const shadowOf = (runs: Arr.NonEmptyReadonlyArray<Ran>): Shadow => {
	const byDay = new Map(Arr.map(runs, (ran) => [dayOfRan(ran), ran] as const))
	const from = Arr.reduce(runs, dayOfRan(Arr.headNonEmpty(runs)), (first, ran) =>
		dayOfRan(ran) < first ? dayOfRan(ran) : first
	)
	const through = Arr.reduce(runs, dayOfRan(Arr.headNonEmpty(runs)), (last, ran) =>
		dayOfRan(ran) > last ? dayOfRan(ran) : last
	)
	const days = Array.from({ length: through - from + 1 }, (_, offset) => addDays(from, offset))
	const outcomes = Arr.flatMap(days, (day): ReadonlyArray<Outcome> =>
		Option.match(Option.fromUndefinedOr(byDay.get(day)), {
			onNone: () => (isWeekday(day) ? [{ kind: "missed", day }] : []),
			onSome: (ran) => [outcomeOf(ran)]
		})
	)
	const streak = Arr.takeWhile(
		Arr.reverse(outcomes),
		(outcome) => outcome.kind === "closed" || outcome.kind === "decided"
	)
	const decidedIn = (span: ReadonlyArray<Outcome>) =>
		Arr.filter(span, (outcome) => outcome.kind === "decided")
	return {
		from,
		through,
		decided: decidedIn(outcomes).length,
		closed: Arr.filter(outcomes, (outcome) => outcome.kind === "closed").length,
		orders: Arr.reduce(outcomes, 0, (sum, outcome) =>
			outcome.kind === "decided" ? sum + outcome.orders : sum
		),
		faults: Arr.filter(
			outcomes,
			(outcome): outcome is Fault => outcome.kind !== "closed" && outcome.kind !== "decided"
		),
		clean: {
			days: decidedIn(streak).length,
			since: Option.map(Arr.last(decidedIn(streak)), (outcome) => outcome.day)
		}
	}
}
