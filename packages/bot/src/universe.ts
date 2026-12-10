import { type Day, dayOf } from "@rdx25/core/model"
import {
	type ObservedAnnualFiling,
	type ObservedCandidate,
	type ObservedShareCount,
	readingFromObserved,
	readUniverse
} from "@rdx25/core/universe"
import { Array as Arr, Effect, Option, Schema } from "effect"
import type { Settings } from "#settings.ts"
import { LedgerStore, type RefreshSnapshot } from "#store.ts"

/** No refresh of SEC's facts was made on or before a day: the rdx25-refresh Worker makes one each weekday morning. */
export class UniverseUnrefreshed extends Schema.TaggedError<
	UniverseUnrefreshed,
	{ readonly brand: unique symbol }
>()("UniverseUnrefreshed", { day: Schema.Finite }) {}

/** The day of a date the ledger stored: every stored date is a valid ISO date, so one that is not is a defect. */
const dayOfDate = (date: string): Day => Option.getOrThrow(dayOf(date))

const EMPTY_OBSERVED: ObservedCandidate = {
	cover: Option.none(),
	weighted: Option.none(),
	filings: []
}

/** Indexes a single-query refresh snapshot by candidate CIK for pure in-memory universe assembly. */
const observedByCik = (snapshot: RefreshSnapshot): ReadonlyMap<string, ObservedCandidate> => {
	const covers = new Map<string, ObservedShareCount>(
		Arr.map(snapshot.covers, (row) => [
			row.cik,
			{ end: dayOfDate(row.end), shares: Number(row.shares.toString()) }
		])
	)
	const weighteds = new Map<string, ObservedShareCount>(
		Arr.map(snapshot.weighteds, (row) => [
			row.cik,
			{ end: dayOfDate(row.end), shares: Number(row.shares.toString()) }
		])
	)
	const filings = new Map<string, Array<ObservedAnnualFiling>>()
	for (const row of snapshot.intensities) {
		const list = filings.get(row.cik)
		const entry: ObservedAnnualFiling = {
			end: dayOfDate(row.end),
			available: dayOfDate(row.available),
			intensity: Number(row.intensity.toString())
		}
		if (list === undefined) {
			filings.set(row.cik, [entry])
		} else {
			list.push(entry)
		}
	}
	const ciks = Arr.dedupe([...covers.keys(), ...weighteds.keys(), ...filings.keys()])
	return new Map(
		Arr.map(ciks, (cik): readonly [string, ObservedCandidate] => [
			cik,
			{
				cover: Option.fromUndefinedOr(covers.get(cik)),
				weighted: Option.fromUndefinedOr(weighteds.get(cik)),
				filings: filings.get(cik) ?? []
			}
		])
	)
}

/**
 * The live universe of a day: core's universe from the latest refresh of SEC's facts on or before the day, under the
 * day's settings. Reads the entire refresh's compact observations in a single query (`refreshSnapshot`), then applies
 * the edition's hand counts and depositary ratios in memory.
 */
export const liveUniverse = Effect.fn("rdx25.bot.universe.live")(function* (
	day: Day,
	settings: Settings
) {
	const store = yield* LedgerStore
	const refreshes = yield* store.refreshes
	const refresh = yield* Effect.fromOption(Arr.findLast(refreshes, (made) => made <= day)).pipe(
		Effect.mapError(() => UniverseUnrefreshed.make({ day }))
	)
	const snapshot = yield* store.refreshSnapshot(refresh)
	const observed = observedByCik(snapshot)
	const readings = Arr.map(settings.candidates, (candidate) =>
		readingFromObserved(settings, candidate, observed.get(candidate.cik) ?? EMPTY_OBSERVED)
	)
	return readUniverse(settings, readings, refresh)
})
