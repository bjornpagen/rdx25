import type { AccountType, Book as QuoteBook } from "@rdx25/adapters/robinhood"
import type { Book, ByCharacter, Cik, Day, Issuer, Ticker } from "@rdx25/core/model"
import type { Policy } from "@rdx25/core/policy"
import type { Operations } from "@rdx25/ledger/configuration"
import type { Carried } from "@rdx25/ledger/ledger"
import { BigDecimal, type DateTime, type Option } from "effect"

/**
 * The broker's unleveraged buying power (§5), read once into what it is: cash and unsettled sale proceeds a purchase
 * may spend on limited margin, or a deficit the account owes, which no purchase may deepen and no day trades through.
 */
type BuyingPower =
	| Readonly<{ kind: "available"; dollars: BigDecimal.BigDecimal }>
	| Readonly<{ kind: "deficit"; owed: BigDecimal.BigDecimal }>

/** The broker's unleveraged buying power as what it is: a negative one is a deficit, never zero available. */
export const buyingPowerOf = (amount: BigDecimal.BigDecimal): BuyingPower =>
	BigDecimal.isNegative(amount)
		? { kind: "deficit", owed: BigDecimal.negate(amount) }
		: { kind: "available", dollars: amount }

/** The buying power signed again: available dollars, or the deficit below zero. */
export const signedOf = (buyingPower: BuyingPower): BigDecimal.BigDecimal => {
	switch (buyingPower.kind) {
		case "available":
			return buyingPower.dollars
		case "deficit":
			return BigDecimal.negate(buyingPower.owed)
	}
}

/**
 * One tax lot as the broker reports it: the issuer, the id a sale names it by, its shares, and its basis: synced, its
 * whole cost as the broker states it and the day it was acquired, or still syncing (bought today), with neither, which
 * no sale may name.
 */
export type BrokerLot = Readonly<{
	issuer: Issuer
	id: string
	shares: BigDecimal.BigDecimal
	basis:
		| Readonly<{ kind: "synced"; cost: BigDecimal.BigDecimal; acquired: Day }>
		| Readonly<{ kind: "syncing" }>
}>

/**
 * A quote at the decision: the issuer, the ticker it trades through, the last regular-session trade, none when it never
 * traded, and the book exactly as the broker wrote it.
 */
export type Quote = Readonly<{
	issuer: Issuer
	ticker: Ticker
	traded: Option.Option<DateTime.Utc>
	book: QuoteBook
}>

/** An issuer's daily closes, oldest first, exactly as the broker wrote them. */
type Closes = Readonly<{
	issuer: Issuer
	closes: ReadonlyArray<readonly [Day, BigDecimal.BigDecimal]>
}>

/** One issuer the screen may rank (§3): its CIK, its ticker, shares of every class and r&d filings. */
type Candidate = Readonly<{
	cik: Cik
	ticker: Ticker
	shares: number
	filings: ReadonlyArray<Readonly<{ available: Day; intensity: number }>>
}>

/** A buy the broker filled that violates the DRIP preflight or washes a recent loss (§6.4): which account, which order. */
type ForeignBuy = Readonly<{ issuer: Issuer; account: string; order: string }>

/** The Agentic account's identity and trading-permission type as observed from get_accounts. */
type TradingAccount = Readonly<{ number: string; type: AccountType }>

/**
 * Everything one day's decision reads, and nothing it does not, gathered by observe once: issuers by CIK, every share,
 * dollar and price exact; the decision never reads the world. The account's total value is the broker's own, which the
 * decision does not read and the ledger stores with the day. The return's loss carried in and its gains realized
 * outside this account are the owner's facts, which with the ledger's own gains make the year that prices each lot
 * (§4.2).
 */
export type DecisionInputs = Readonly<{
	day: Day
	now: DateTime.Utc
	live: boolean
	account: TradingAccount
	policy: Policy
	ops: Operations
	book: Book
	buyingPower: BuyingPower
	total: BigDecimal.BigDecimal
	brokerLots: ReadonlyArray<BrokerLot>
	unknownSymbols: ReadonlyArray<string>
	quotes: ReadonlyArray<Quote>
	closes: ReadonlyArray<Closes>
	candidates: ReadonlyArray<Candidate>
	hand: ReadonlyArray<readonly [Cik, number]>
	carried: Option.Option<Carried>
	week: ReadonlyArray<ReadonlyArray<Cik>>
	reserved: BigDecimal.BigDecimal
	flipLocked: ReadonlyArray<Issuer>
	purchases: ReadonlyArray<readonly [Issuer, Day]>
	sales: ReadonlyArray<readonly [Issuer, Day]>
	carriedIn: ByCharacter
	realizedOutside: ByCharacter
	foreignBuys: ReadonlyArray<ForeignBuy>
	foreignUnread: ReadonlyArray<Readonly<{ account: string; why: string }>>
}>
