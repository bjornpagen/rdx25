import { array, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, Cik, dayOf, issuerOfCik, LotId } from "@rdx25/core/model"
import { LAW } from "@rdx25/core/test/scenarios"
import type { Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Option } from "effect"
import type { BrokerLot } from "#inputs.ts"
import type { SplitRules } from "#split.ts"
import { cents, millionths } from "#test/bot.fixtures.ts"

/** The issuer whose lots split. */
export const SPLIT_CIK = Cik.make("0000000021")

const FIRST = Option.getOrThrow(dayOf("2026-01-02"))

/** The day the split takes effect, after every drawn lot was bought. */
export const SPLIT_DAY = addDays(FIRST, 40)

/** The day the owner records it, through which the fold reads the ledger. */
export const RECORDED = addDays(SPLIT_DAY, 3)

/** The locked law, and no identities. */
export const RULES: SplitRules = { law: LAW, identities: { of: new Map(), primary: new Map() } }

/** A split as announced: new shares issued for old ones surrendered. */
export type Announced = readonly [issued: bigint, surrendered: bigint]

/** Splits as companies announce them, forward and reverse, a fractional one among them. */
const ANNOUNCED: ReadonlyArray<Announced> = [
	[2n, 1n],
	[3n, 1n],
	[4n, 1n],
	[10n, 1n],
	[20n, 1n],
	[3n, 2n],
	[1n, 2n],
	[1n, 10n],
	[1n, 20n]
]

/** A lot the ledger holds before the split: its shares in millionths, its whole cost in cents, the day bought. */
type Bought = Readonly<{ shares: number; cost: number; at: number }>

/**
 * One to five lots of the issuer, each at least one share, so a reverse split of twenty leaves every lot a millionth or
 * more; the split the broker applied, and another split that is not it.
 */
export const splitGen: Gen<
	Readonly<{ lots: ReadonlyArray<Bought>; applied: Announced; other: Announced }>
> = (source) => {
	const at = source.draw(int(0, ANNOUNCED.length - 1))
	const apart = source.draw(int(1, ANNOUNCED.length - 1))
	return {
		lots: source.draw(
			array(
				(inner) => ({
					shares: inner.draw(int(1_000_000, 1_000_000_000)),
					cost: inner.draw(int(100, 50_000_000)),
					at: inner.draw(int(0, 30))
				}),
				{ min: 1, max: 5 }
			)
		),
		applied: Arr.getUnsafe(ANNOUNCED, at),
		other: Arr.getUnsafe(ANNOUNCED, (at + apart) % ANNOUNCED.length)
	}
}

/** The ledger's history: each lot adopted at its whole cost on the day it was bought. */
export const historyOf = (lots: ReadonlyArray<Bought>): ReadonlyArray<Recorded> =>
	Arr.map(lots, (lot, at) => ({
		kind: "Adopted" as const,
		lot: LotId.make(`event adopt-${String(at)}`),
		acquired: addDays(FIRST, lot.at),
		cik: SPLIT_CIK,
		shares: millionths(lot.shares),
		cost: cents(lot.cost)
	}))

/**
 * The broker's lots after it applied `split`: each lot's shares times new over old, rounded down to the broker's
 * millionth, at the same whole cost, opened the day the lot was bought.
 */
export const splitLotsOf = (
	lots: ReadonlyArray<Bought>,
	[issued, surrendered]: Announced
): ReadonlyArray<BrokerLot> =>
	Arr.map(lots, (lot, at) => ({
		issuer: issuerOfCik(SPLIT_CIK),
		id: `lot-${String(at)}`,
		shares: BigDecimal.floor(
			millionths(lot.shares).pipe(
				BigDecimal.multiply(BigDecimal.fromBigInt(issued)),
				BigDecimal.divideUnsafe(BigDecimal.fromBigInt(surrendered))
			),
			6
		),
		basis: { kind: "synced" as const, cost: cents(lot.cost), acquired: addDays(FIRST, lot.at) }
	}))

/** No split: the broker's lots are the ledger's. */
export const UNSPLIT: Announced = [1n, 1n]
