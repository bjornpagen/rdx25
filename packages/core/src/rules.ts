import { Array as Arr, Option, Order } from "effect"
import type { Day, Issuer } from "#model.ts"
import type { IndexRule } from "#policy.ts"

/** One fiscal year's r&d intensity of an issuer (r&d over revenue), counted from the day its filing was available. */
export type Filing = Readonly<{ issuer: Issuer; available: Day; intensity: number }>

/**
 * Where the screen reads an issuer's r&d intensity: its filings in the order they became available (a later filing
 * available the same day wins, as the prototype's table read it), and the hand-classified issuers whose filings carry
 * no usable annual numbers, at a fixed intensity.
 */
export type Intensities = Readonly<{
	filings: ReadonlyMap<Issuer, ReadonlyArray<Filing>>
	hand: ReadonlyMap<Issuer, number>
}>

/** The intensities of a filing table, grouped by issuer in table order, with the hand-classified issuers. */
export const intensitiesOf = (
	filings: ReadonlyArray<Filing>,
	hand: ReadonlyMap<Issuer, number>
): Intensities => {
	const grouped = new Map<Issuer, Array<Filing>>()
	for (const filing of filings) {
		const list = grouped.get(filing.issuer) ?? []
		list.push(filing)
		grouped.set(filing.issuer, list)
	}
	return { filings: grouped, hand }
}

/** An issuer's r&d intensity as of a day: its latest fiscal year filed by then, or none before its first filing. */
export const intensityOn = (
	intensities: Intensities,
	issuer: Issuer,
	today: Day
): Option.Option<number> => {
	const hand = intensities.hand.get(issuer)
	if (hand !== undefined) {
		return Option.some(hand)
	}
	return Option.map(
		Arr.findLast(intensities.filings.get(issuer) ?? [], (filing) => filing.available <= today),
		(filing) => filing.intensity
	)
}

/** What the screen sees of one issuer on a day: its total market value, for issuers that also have a price that day. */
export type Sized = Readonly<{ issuer: Issuer; cap: number }>

const byCapDescending = Order.mapInput(Order.flip(Order.Number), (sized: Sized) => sized.cap)

/**
 * The day's raw membership (§3.2–§3.3): issuers ranked by total market value, the r&d screen read for the top
 * `rankWindow`; incumbents stay while ranked within the buffer and at or above the stay bar, the rest of the
 * `size` places go to the largest issuers at or above the entry bar. Members come back in rank order.
 */
export const rawMembership = (
	rule: IndexRule,
	intensities: Intensities,
	today: Day,
	sized: ReadonlyArray<Sized>,
	incumbents: ReadonlyArray<Issuer>
): ReadonlyArray<Issuer> => {
	const ranked = Arr.map(Arr.sort(sized, byCapDescending), (entry) => entry.issuer)
	const window = Arr.take(ranked, rule.rankWindow)
	const screened = new Map(
		Arr.map(window, (issuer) => [issuer, intensityOn(intensities, issuer, today)] as const)
	)
	const passes = (issuer: Issuer, bar: number) =>
		Option.exists(screened.get(issuer) ?? Option.none(), (intensity) => intensity >= bar)
	const incumbent = new Set(incumbents)
	const keep = new Set(
		Arr.take(
			Arr.filter(
				Arr.take(ranked, rule.buffer),
				(issuer) => incumbent.has(issuer) && passes(issuer, rule.stay)
			),
			rule.size
		)
	)
	for (const issuer of window) {
		if (keep.size >= rule.size) {
			break
		}
		if (passes(issuer, rule.enter)) {
			keep.add(issuer)
		}
	}
	return Arr.filter(ranked, (issuer) => keep.has(issuer))
}

/**
 * The persisted membership (§3.3): the members in force, in name order, and how many consecutive days each issuer
 * whose raw membership differs from it has differed.
 */
export type Persisted = Readonly<{
	members: ReadonlyArray<Issuer>
	differing: ReadonlyArray<readonly [Issuer, number]>
}>

const byName = Order.mapInput(Order.String, (issuer: Issuer) => issuer)

/** The persisted membership on the first day: the raw membership itself. */
export const persistedFrom = (raw: ReadonlyArray<Issuer>): Persisted => ({
	members: Arr.sort(raw, byName),
	differing: []
})

/**
 * The persisted membership after a day's raw membership: an issuer joins or leaves once its raw membership has
 * differed from the members in force for `persist` consecutive trading days.
 */
export const persist = (
	rule: IndexRule,
	before: Persisted,
	raw: ReadonlyArray<Issuer>
): Persisted => {
	const members = new Set(before.members)
	const rawSet = new Set(raw)
	const previous = new Map(before.differing)
	const differing = Arr.filter(
		Arr.dedupe([...raw, ...before.members]),
		(issuer) => members.has(issuer) !== rawSet.has(issuer)
	)
	const counts = Arr.map(differing, (issuer) => [issuer, (previous.get(issuer) ?? 0) + 1] as const)
	for (const [issuer, count] of counts) {
		if (count < rule.persist) {
			continue
		}
		if (rawSet.has(issuer)) {
			members.add(issuer)
		} else {
			members.delete(issuer)
		}
	}
	return {
		members: Arr.sort(Arr.fromIterable(members), byName),
		differing: Arr.filter(counts, ([, count]) => count < rule.persist)
	}
}

/** The cap weights of the members in force (§3.3): members without a cap that day are left out. */
export const targetWeights = (
	members: ReadonlyArray<Issuer>,
	cap: (issuer: Issuer) => Option.Option<number>
): ReadonlyArray<readonly [Issuer, number]> => {
	const sized = Arr.flatMap(members, (issuer) =>
		cap(issuer).pipe(
			Option.map((value) => [issuer, value] as const),
			Option.toArray
		)
	)
	const total = Arr.reduce(sized, 0, (sum, [, value]) => sum + value)
	return Arr.map(sized, ([issuer, value]) => [issuer, value / total] as const)
}
