import type { TaxLot } from "@rdx25/adapters/robinhood"
import { type Cik, type Day, lotOfEvent } from "@rdx25/core/model"
import type { Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr } from "effect"

/** A recorded split: the issuer's CIK, the day it took effect and its ratio. */
export type RecordedSplit = Extract<Recorded, Readonly<{ kind: "Split" }>>

/**
 * What adopting an account comes to: a lot still syncing its cost, whose basis is not yet known; an account holding no
 * lot, which leaves nothing to record (its cash is the broker's, which the ledger never records); or the lots adopted.
 */
type Adoption =
	| Readonly<{ kind: "syncing"; lot: string }>
	| Readonly<{ kind: "empty" }>
	| Readonly<{ kind: "events"; events: Arr.NonEmptyReadonlyArray<Recorded> }>

/**
 * The events that adopt an account the bot did not build (§10 cutover, and the recorded day): each tax lot adopted at
 * its whole cost as the broker states it on the day it was acquired, each named by the broker's id of it.
 */
export const adoptionOf = (lots: ReadonlyArray<readonly [TaxLot, Cik]>): Adoption => {
	const adopted: Array<Recorded> = []
	for (const [lot, cik] of lots) {
		if (lot.basis.kind === "syncing") {
			return { kind: "syncing", lot: lot.id }
		}
		adopted.push({
			kind: "Adopted",
			lot: lotOfEvent(lot.id),
			acquired: lot.basis.acquired,
			cik,
			shares: lot.shares,
			cost: lot.basis.cost
		})
	}
	return Arr.match(adopted, {
		onEmpty: (): Adoption => ({ kind: "empty" }),
		onNonEmpty: (events): Adoption => ({ kind: "events", events })
	})
}

/**
 * The event of a split the owner records (§6.1): `issued` new shares of the issuer for every `surrendered` old ones,
 * effective on `day`. The ledger refuses a ratio of one.
 */
export const splitEventOf = (
	cik: Cik,
	day: Day,
	issued: bigint,
	surrendered: bigint
): RecordedSplit => ({ kind: "Split", day, cik, issued, surrendered })
