import type { Cik, Ticker } from "@rdx25/core/model"
import type { Candidate, Universe } from "@rdx25/core/universe"
import type { Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr } from "effect"

/**
 * One issuer is one key (§3.1, §6.3): each CIK the configuration declares the same as another (an ADR and its ordinary shares,
 * a merger's predecessor and its successor) mapped to that one, and the ticker each such issuer trades through. The
 * ledger keeps every fact under the CIK it was recorded with; the identities apply wherever an issuer is read, so a
 * predecessor's lots and its successor's are one holding, one wash-sale key and one member.
 */
export type Identities = Readonly<{
	of: ReadonlyMap<Cik, Cik>
	primary: ReadonlyMap<Cik, Ticker>
}>

/** The CIK a CIK is one with: the one the configuration names it the same as, or itself, when it names none. */
export const cikAs = (identities: Identities, cik: Cik): Cik => identities.of.get(cik) ?? cik

/** A recorded event as the fold reads it: under the CIK its own is one with. */
export const recordedAs =
	(identities: Identities) =>
	(recorded: Recorded): Recorded => {
		switch (recorded.kind) {
			case "Bought":
			case "Sold":
			case "Adopted":
			case "Split":
				return { ...recorded, cik: cikAs(identities, recorded.cik) }
		}
	}

/**
 * The universe as the screen ranks it: a CIK declared the same as another is no candidate of its own, and an issuer
 * with a declared ticker trades through it.
 */
export const universeAs = (identities: Identities, universe: Universe): Universe => ({
	...universe,
	candidates: Arr.flatMap(universe.candidates, (candidate): ReadonlyArray<Candidate> =>
		identities.of.has(candidate.cik)
			? []
			: [{ ...candidate, ticker: identities.primary.get(candidate.cik) ?? candidate.ticker }]
	)
})

/**
 * Each ticker's CIK: every candidate's ticker, a declared one's included, under the CIK its own is one with, so a lot
 * or purchase of a predecessor's or an ADR's ticker reads as the one issuer.
 */
export const tickersAs = (identities: Identities, universe: Universe): ReadonlyMap<Ticker, Cik> =>
	new Map([
		...Arr.map(
			universe.candidates,
			(candidate) => [candidate.ticker, cikAs(identities, candidate.cik)] as const
		),
		...Arr.map(Arr.fromIterable(identities.primary), ([cik, ticker]) => [ticker, cik] as const)
	])
