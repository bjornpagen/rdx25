import { array, boolean, type Gen, int, subset } from "@bjornpagen/testing/gen"
import {
	type Book,
	type Cik,
	Cik as CikSchema,
	Day,
	EMPTY_BOOK,
	type Issuer,
	issuerOfCik,
	LotId
} from "@rdx25/core/model"
import type { Gate } from "@rdx25/emails/payloads"
import type { Operations } from "@rdx25/ledger/configuration"
import type { Verdict } from "@rdx25/ledger/desk"
import type { DecidedDay, DecidedPurchase, DecidedSale } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, DateTime, Option } from "effect"
import type { Quoted, Sold } from "#gates.ts"
import type { BrokerLot } from "#inputs.ts"

/** The operating limits the configuration states (§8). */
export const OPS: Operations = {
	maxSoldShare: 0.3,
	maxSaleShare: 0.1,
	quoteFreshnessSeconds: 60,
	maxSpread: 0.005,
	maxMembershipChangesPerWeek: 5
}

/** Six CIKs, enough for orders over and under each cap and a week of membership changes. */
export const CIKS: ReadonlyArray<Cik> = Arr.map(
	["0000000001", "0000000002", "0000000003", "0000000004", "0000000005", "0000000006"],
	(cik) => CikSchema.make(cik)
)

/** The six issuers, keyed by their CIKs. */
export const ISSUERS: ReadonlyArray<Issuer> = Arr.map(CIKS, issuerOfCik)

/** Dollars of a count of cents. */
export const cents = (count: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(count), 2)

/** Shares of a count of millionths, the broker's unit. */
export const millionths = (count: number): BigDecimal.BigDecimal =>
	BigDecimal.make(BigInt(count), 6)

/**
 * A decimal as its digits and scale once trailing zeros are dropped: two amounts are the same amount exactly when these
 * are equal, whatever scale each was computed at.
 */
export const exact = (amount: BigDecimal.BigDecimal): readonly [bigint, number] => {
	const normalized = BigDecimal.normalize(amount)
	return [normalized.value, normalized.scale]
}

/** A day's sales against an account of $10,000 to $500,000 in cents, and whether membership changed that day. */
export const tradingGen: Gen<
	Readonly<{ account: BigDecimal.BigDecimal; changed: boolean; orders: ReadonlyArray<Sold> }>
> = (source) => {
	const account = cents(source.draw(int(1_000_000, 50_000_000)))
	return {
		account,
		changed: source.draw(boolean),
		orders: source.draw(
			array(
				(inner): Sold => ({
					issuer: Arr.getUnsafe(ISSUERS, inner.draw(int(0, ISSUERS.length - 1))),
					dollars: BigDecimal.multiply(
						account,
						BigDecimal.make(BigInt(inner.draw(int(1, 1500))), 4)
					),
					reason: inner.draw(boolean) ? "harvest" : "trim"
				}),
				{ min: 0, max: 6 }
			)
		)
	}
}

/** A week of persisted memberships over the six CIKs, oldest first. */
export const weekGen: Gen<ReadonlyArray<ReadonlyArray<Cik>>> = array(
	(source) => source.draw(subset(CIKS, { min: 0, max: 6 })),
	{ min: 1, max: 6 }
)

/** The decision instant every drawn quote is judged at. */
export const NOW = DateTime.makeUnsafe("2026-06-01T19:30:00Z")

/**
 * A two-sided book around $100 in cents, its spread 0 to 100 basis points, taken 0 to 120 seconds before the decision
 * to the millisecond.
 */
export const quoteGen: Gen<Quoted> = (source) => {
	const half = source.draw(int(0, 50))
	return {
		issuer: Arr.getUnsafe(ISSUERS, 0),
		bid: cents(10_000 - half),
		ask: cents(10_000 + half),
		at: DateTime.subtract(NOW, { milliseconds: source.draw(int(0, 120_000)) })
	}
}

/** Target weights: shares of drawn caps, now and then one of them made zero or negative, now and then none at all. */
export const weightsGen: Gen<ReadonlyArray<readonly [Issuer, number]>> = (source) => {
	const caps = Arr.map(
		source.draw(subset(ISSUERS, { min: 0, max: 6 })),
		(issuer) => [issuer, source.draw(int(1, 100))] as const
	)
	const total = Arr.reduce(caps, 0, (sum, [, cap]) => sum + cap)
	const spoil = source.draw(int(0, 3))
	return Arr.map(
		caps,
		([issuer, cap], at) => [issuer, at === 0 && spoil === 0 ? -cap / total : cap / total] as const
	)
}

/** A lot of the ledger's book: its name, the day bought, its shares and its whole cost. */
export type DrawnLot = Readonly<{
	id: LotId
	issuer: Issuer
	bought: Day
	shares: BigDecimal.BigDecimal
	cost: BigDecimal.BigDecimal
}>

/** A ledger book holding exactly these lots, each in its issuer's position in the order given. */
export const bookOf = (lots: ReadonlyArray<DrawnLot>, cash: BigDecimal.BigDecimal): Book => ({
	...EMPTY_BOOK,
	cash,
	positions: Arr.flatMap(Arr.dedupe(Arr.map(lots, (lot) => lot.issuer)), (issuer) => [
		{
			issuer,
			lots: Arr.flatMap(lots, (lot) =>
				lot.issuer === issuer
					? [
							{
								id: lot.id,
								bought: lot.bought,
								purchased: lot.shares,
								replaced: BigDecimal.fromBigInt(0n),
								holding: Option.some({
									shares: lot.shares,
									cost: lot.cost,
									acquired: lot.bought
								})
							}
						]
					: []
			)
		}
	])
})

/** The broker's lot of a ledger lot: the same shares, opened the day it was bought, its cost as given. */
export const brokerLotOf = (lot: DrawnLot, cost: BigDecimal.BigDecimal): BrokerLot => ({
	issuer: lot.issuer,
	id: `broker ${lot.id}`,
	shares: lot.shares,
	basis: {
		kind: "synced",
		cost,
		acquired: lot.bought
	}
})

/**
 * Lots of up to three issuers on the ledger, and the broker's lots of them with one issuer's shares now and then apart
 * by 1 to 50 millionths, either way, or one lot the broker holds of an issuer the ledger does not.
 */
export const sharesGen: Gen<
	Readonly<{ lots: ReadonlyArray<DrawnLot>; broker: ReadonlyArray<BrokerLot>; apart: number }>
> = (source) => {
	const lots = Arr.map(
		source.draw(array((inner) => inner.draw(int(0, 2)), { min: 1, max: 5 })),
		(at, place): DrawnLot => ({
			id: LotId.make(`lot ${String(place)}`),
			issuer: Arr.getUnsafe(ISSUERS, at),
			bought: Day.make(20_000),
			shares: millionths(source.draw(int(1, 100_000_000))),
			cost: cents(source.draw(int(100, 10_000_000)))
		})
	)
	const apart = source.draw(int(0, 2)) === 0 ? source.draw(int(-50, 50)) : 0
	const first = Arr.getUnsafe(lots, 0)
	const stray = source.draw(int(0, 5)) === 0
	return {
		lots,
		apart: stray ? 1 : apart,
		broker: [
			...Arr.map(lots, (lot, at) =>
				at === 0
					? { ...brokerLotOf(lot, lot.cost), shares: BigDecimal.sum(lot.shares, millionths(apart)) }
					: brokerLotOf(lot, lot.cost)
			),
			...(stray
				? [
						brokerLotOf(
							{ ...first, id: LotId.make("stray"), issuer: Arr.getUnsafe(ISSUERS, 5) },
							first.cost
						)
					]
				: [])
		]
	}
}

/** A share of the account as §8 states it, exactly: tenths. */
export const tenths = (count: number) => BigDecimal.make(BigInt(count), 1)

/** The gate the day's sales in total fail. */
export const TOTAL_SOLD: Gate = "total-sold"
/** The gate one trim too large fails. */
export const SINGLE_SALE: Gate = "single-sale"
/** The gate an Agentic account without limited margin fails. */
export const ACCOUNT_NOT_LIMITED_MARGIN: Gate = "account-not-limited-margin"

/**
 * A trading day decided as the ledger holds it, with these purchases and sales, their lots sold as the broker lots
 * paired with them, and its verdict; a held day held by its lots standing apart.
 */
export const decidedOf = (
	day: Day,
	verdict: Verdict,
	purchases: ReadonlyArray<DecidedPurchase>,
	sales: ReadonlyArray<DecidedSale>,
	pairing: ReadonlyMap<LotId, string>
): DecidedDay => ({
	day,
	edition: 1n,
	refresh: day,
	total: cents(1_000_000),
	solve: "solved",
	verdict,
	membership: { day, standings: [] },
	targets: [],
	held:
		verdict === "held"
			? [{ gate: "lots-apart", line: "lots apart: the ledger holds 2 lots and the broker 1" }]
			: [],
	purchases,
	sales,
	pairing
})
