import { array, boolean, element, type Gen } from "@bjornpagen/testing/gen"
import { addDays, type Day, dayOf, LotId } from "@rdx25/core/model"
import type { DecidedDay, Run } from "@rdx25/ledger/ledger"
import { Array as Arr, Option } from "effect"
import { cents, CIKS, decidedOf, millionths } from "#test/bot.fixtures.ts"

/** A Monday the drawn weeks start on. */
const MONDAY = Option.getOrThrow(dayOf("2026-12-07"))

/** What a weekday of the shadow weeks drew: a verdict, a crash, a run killed unfinished, or no run at all. */
const OUTCOMES = ["closed", "dry-run", "trade", "held", "crashed", "unfinished", "missed"] as const

type Drawn = (typeof OUTCOMES)[number]

/**
 * One weekday drawn: its day, its outcome, the orders it decided, each a purchase or a sale, and whether a second run
 * came: after a run killed unfinished, or, after a crash, a rerun that finished the day.
 */
type Weekday = Readonly<{
	day: Day
	outcome: Drawn
	orders: ReadonlyArray<"buy" | "sell">
	rerun: boolean
}>

/** The weekday `at` weekdays after the first Monday, past the weekends between. */
const weekdayAt = (at: number): Day => addDays(MONDAY, Math.floor(at / 5) * 7 + (at % 5))

/**
 * One to thirty weekdays, a run on the first and the last, any outcome between, each deciding up to four orders, now
 * and then with a second run.
 */
export const weeksGen: Gen<ReadonlyArray<Weekday>> = (source) => {
	const ran = Arr.filter(OUTCOMES, (outcome) => outcome !== "missed")
	const drawn = source.draw(
		array(
			(inner) => ({
				outcome: inner.draw(element(OUTCOMES)),
				orders: inner.draw(array(element(["buy", "sell"] as const), { min: 0, max: 4 })),
				rerun: inner.draw(boolean)
			}),
			{ min: 1, max: 30 }
		)
	)
	return Arr.map(drawn, (weekday, at) => ({
		day: weekdayAt(at),
		outcome:
			at === 0 || at === drawn.length - 1
				? Arr.getUnsafe(ran, OUTCOMES.indexOf(weekday.outcome) % ran.length)
				: weekday.outcome,
		orders: weekday.orders,
		rerun: weekday.rerun
	}))
}

/** The decision a drawn weekday's runs stored: its purchases of $50 and its harvests of one and a half shares of a lot. */
const decisionOf = (weekday: Weekday, verdict: "dry-run" | "trade" | "held"): DecidedDay => {
	const cik = Arr.getUnsafe(CIKS, 0)
	return decidedOf(
		weekday.day,
		verdict,
		Arr.flatMap(weekday.orders, (kind) =>
			kind === "buy" ? [{ cik, dollars: cents(5_000), mid: cents(10_000) }] : []
		),
		Arr.flatMap(weekday.orders, (kind) =>
			kind === "sell"
				? [
						{
							cik,
							reason: "harvest" as const,
							mid: cents(10_000),
							parts: [[{ lot: LotId.make("event sold"), shares: millionths(1_500_000) }]] as const
						}
					]
				: []
		),
		new Map([[LotId.make("event sold"), "broker sold"]])
	)
}

/** A drawn weekday as the ledger holds it: its runs in the order begun, and the decision one of them stored. */
type Held = Readonly<{
	day: Day
	runs: ReadonlyArray<Run>
	decided: Option.Option<DecidedDay>
}>

/**
 * The ledger's runs of the drawn weekdays, newest first: a closed day's run finding the market shut; a decided day's run
 * done, with its decision; a crashed day's run crashed at the settle, and a rerun that finished it with a dry run; an
 * unfinished day's run with no end; and a killed run with no end before a closed or decided day's run.
 */
export const heldOf = (weeks: ReadonlyArray<Weekday>): ReadonlyArray<Held> =>
	Arr.reverse(
		Arr.flatMap(weeks, (weekday): ReadonlyArray<Held> => {
			const runAt = (at: number, outcome: Run["outcome"]): Run => ({
				at: BigInt(weekday.day) * 10n + BigInt(at),
				day: weekday.day,
				outcome
			})
			const killed = weekday.rerun ? [runAt(0, Option.none())] : []
			switch (weekday.outcome) {
				case "missed":
					return []
				case "crashed":
					return [
						{
							day: weekday.day,
							runs: [
								runAt(0, Option.some({ kind: "crashed", stage: "settle" })),
								...(weekday.rerun ? [runAt(1, Option.some({ kind: "done" }))] : [])
							],
							decided: weekday.rerun ? Option.some(decisionOf(weekday, "dry-run")) : Option.none()
						}
					]
				case "unfinished":
					return [
						{ day: weekday.day, runs: [...killed, runAt(1, Option.none())], decided: Option.none() }
					]
				case "closed":
					return [
						{
							day: weekday.day,
							runs: [...killed, runAt(1, Option.some({ kind: "closed" }))],
							decided: Option.none()
						}
					]
				case "dry-run":
				case "trade":
				case "held":
					return [
						{
							day: weekday.day,
							runs: [...killed, runAt(1, Option.some({ kind: "done" }))],
							decided: Option.some(decisionOf(weekday, weekday.outcome))
						}
					]
			}
		})
	)

/** Whether a drawn weekday decided: a dry run or a traded day. */
export const decidedDay = (weekday: Weekday): boolean =>
	weekday.outcome === "dry-run" || weekday.outcome === "trade"

/** Whether a drawn weekday is clean: decided, or closed. */
export const cleanDay = (weekday: Weekday): boolean =>
	decidedDay(weekday) || weekday.outcome === "closed"

/** The orders a drawn weekday decided, as the shadow report counts them: none unless it decided. */
export const ordersDecided = (weekday: Weekday): number =>
	decidedDay(weekday) ? weekday.orders.length : 0
