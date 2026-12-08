import {
	DOLLAR_SCALE,
	type Day,
	type Issuer,
	type SaleReason,
	type Ticker
} from "@rdx25/core/model"
import { type Array as Arr, BigDecimal, Brand, type Duration, Option } from "effect"

/**
 * What a fill traded, exactly as the broker states it: its shares and its dollars at the broker's average price. Its
 * price is derived from the two, never carried beside them, so the three cannot disagree; its shares are more than
 * none, which `fillOf` alone proves, so the price always exists.
 */
export type Fill = Readonly<{ shares: BigDecimal.BigDecimal; dollars: BigDecimal.BigDecimal }> &
	Brand.Brand<"Fill">

const fill = Brand.nominal<Fill>()

/** The fill of shares traded for dollars, or none when no share traded. */
export const fillOf = (
	shares: BigDecimal.BigDecimal,
	dollars: BigDecimal.BigDecimal
): Option.Option<Fill> =>
	BigDecimal.isPositive(shares) ? Option.some(fill({ shares, dollars })) : Option.none()

/**
 * A fill's price per share: its dollars over its shares, to the micro-dollar (the ledger's scale), half to even. The
 * email writes it to the cent; the execution audit reads it as an estimate.
 */
export const priceOf = (filled: Fill): BigDecimal.BigDecimal =>
	BigDecimal.round(BigDecimal.divideUnsafe(filled.dollars, filled.shares), {
		scale: DOLLAR_SCALE,
		mode: "half-even"
	})

/**
 * Why an order sent went unfilled: the broker's review refused it, with its reason; the send failed, with the call's
 * message; it was still waiting on the owner's approval in the app at the settle window's end, and was declined; or it
 * was placed and had not filled by the window's end, and was cancelled.
 */
export type Unfilled = Readonly<
	| { kind: "refused"; why: string }
	| { kind: "failed"; message: string }
	| { kind: "awaiting-approval" }
	| { kind: "lapsed" }
>

/**
 * An order the decision made and nothing sent (§5): a purchase, or a sale and why it sells, each by its name and its
 * 15:30 mid.
 */
export type Decided = Readonly<
	| { side: "buy"; ticker: Ticker; mid: BigDecimal.BigDecimal }
	| { side: "sell"; reason: SaleReason; ticker: Ticker; mid: BigDecimal.BigDecimal }
>

/**
 * An order sent (§5), by its name and its 15:30 mid, and what became of it: a purchase filled, or a sale filled and the
 * gain or loss it realized, every part of a sale together; or why it did not fill. Only a sale realizes a gain.
 */
export type Sent = Readonly<
	| {
			side: "buy"
			ticker: Ticker
			mid: BigDecimal.BigDecimal
			outcome: Readonly<{ kind: "filled"; fill: Fill }> | Unfilled
	  }
	| {
			side: "sell"
			reason: SaleReason
			ticker: Ticker
			mid: BigDecimal.BigDecimal
			outcome: Readonly<{ kind: "filled"; fill: Fill; realized: BigDecimal.BigDecimal }> | Unfilled
	  }
>

/**
 * The §8 gates, each by the way it fails: a symbol the broker holds that the universe does not know, an issuer's shares
 * or lots apart from the broker's (the ledger reconciles); another account of the login unread (§6.3); a buy the bot
 * did not place (the DRIP preflight); too many membership changes in a week; invalid target weights; settled cash in
 * deficit, which no day trades through; a solver status that is not traded; too much sold in total or in one trim; and
 * a quote missing or stale.
 */
export const GATES = [
	"unknown-symbol",
	"shares-apart",
	"lots-apart",
	"account-unread",
	"foreign-buy",
	"membership-churn",
	"weights-invalid",
	"cash-deficit",
	"solver-status",
	"total-sold",
	"single-sale",
	"unquoted",
	"quote-stale"
] as const

export type Gate = (typeof GATES)[number]

/**
 * A §8 gate that failed, and what it saw: shares exactly as the ledger and the broker count them, dollars exact,
 * weights as the estimates they are, a limit as the share of the account the configuration states, a quote's age as
 * a duration.
 */
export type GateFailure = Readonly<
	| { gate: "unknown-symbol"; symbol: string }
	| {
			gate: "shares-apart"
			issuer: Issuer
			ledger: BigDecimal.BigDecimal
			broker: BigDecimal.BigDecimal
	  }
	| { gate: "lots-apart"; issuer: Issuer; ledger: number; broker: number }
	| { gate: "account-unread"; account: string; why: string }
	| { gate: "foreign-buy"; issuer: Issuer; order: string }
	| { gate: "membership-churn"; changes: number; limit: number }
	| { gate: "weights-invalid"; count: number; sum: number; invalid: number }
	| { gate: "cash-deficit"; owed: BigDecimal.BigDecimal }
	| { gate: "solver-status"; status: string }
	| {
			gate: "total-sold"
			sold: BigDecimal.BigDecimal
			account: BigDecimal.BigDecimal
			limit: number
	  }
	| {
			gate: "single-sale"
			issuer: Issuer
			sold: BigDecimal.BigDecimal
			account: BigDecimal.BigDecimal
			limit: number
	  }
	| { gate: "unquoted"; issuer: Issuer }
	| { gate: "quote-stale"; issuer: Issuer; age: Duration.Duration }
>

/**
 * What the day came to (§8): the market was shut, so nothing was decided; a gate failed, so the decided orders were
 * held, each gate by its line (gateLine), as the ledger keeps it; the edition in force runs dry, so the decided orders
 * were not sent; or the orders went out, each with what became of it. Only orders sent can fill.
 */
export type Verdict = Readonly<
	| { kind: "closed" }
	| {
			kind: "held"
			gates: Arr.NonEmptyReadonlyArray<string>
			orders: ReadonlyArray<Decided>
	  }
	| { kind: "dry-run"; orders: ReadonlyArray<Decided> }
	| { kind: "traded"; orders: ReadonlyArray<Sent> }
>

/** What a tick alerts the owner to (§8.1), beside its orders and gates. */
export const TICK_ALERT_KINDS = ["fills-refused", "caught-up", "universe-stale"] as const

/**
 * A tick's alert and what it saw: the ledger refused the day's fills, with the ledger's reason; fills a previous run
 * placed and did not record were recorded, so many; the universe snapshot is older than a quarter, by so many days.
 */
export type TickAlert = Readonly<
	| { kind: "fills-refused"; why: string }
	| { kind: "caught-up"; fills: number }
	| { kind: "universe-stale"; days: number }
>

/** The 15:30 tick as the bot leaves it: the day, what it came to, and its alerts. */
export type Tick = Readonly<{ day: Day; verdict: Verdict; alerts: ReadonlyArray<TickAlert> }>

/** A name's target weight and the weight held, as shares of the account. */
export type Weight = Readonly<{ ticker: Ticker; target: number; held: number }>

/** A log return of the account and of QQQ's total return over the same days. */
export type Returns = Readonly<{ own: number; qqq: number }>

/**
 * Execution quality over the last 20 trading days with fills (§8.2): the dollar-weighted slippage in log basis points,
 * the worst order by its name and its slippage, and how many orders it covers.
 */
export type Execution = Readonly<{
	weighted: number
	worst: Readonly<{ ticker: Ticker; bps: number }>
	orders: number
}>

/**
 * The year's tax line (§8.2), year to date and exact: realized short- and long-term gains after schedule D netting,
 * qualified and ordinary dividends and cash-sweep interest; the tax rdx25 adds (negative when it saves); last year's
 * total tax; tax withholding entered by hand; and the safe harbor, the share of last year's tax that withholding
 * must reach for no underpayment penalty, as the configuration states it.
 */
export type TaxLine = Readonly<{
	shortTerm: BigDecimal.BigDecimal
	longTerm: BigDecimal.BigDecimal
	qualifiedDividends: BigDecimal.BigDecimal
	ordinaryDividends: BigDecimal.BigDecimal
	interest: BigDecimal.BigDecimal
	added: BigDecimal.BigDecimal
	lastYearTax: BigDecimal.BigDecimal
	withheld: BigDecimal.BigDecimal
	safeHarbor: BigDecimal.BigDecimal
}>

/** An IPO Access suggestion (§5.1): the listing, the weight it would have today and the dollars to request. */
export type IpoSuggestion = Readonly<{
	ticker: Ticker
	weight: number
	request: BigDecimal.BigDecimal
}>

/** Which digest it is: the weekly one, or the monthly one, which adds the year's tax line. */
export type Cadence = Readonly<{ kind: "weekly" } | { kind: "monthly"; tax: TaxLine }>

/** The limits a digest alerts past, as the configuration states them: rolling slippage above the ceiling in log basis points (§8.2). */
export type Limits = Readonly<{ slippageCeiling: number }>

/**
 * A digest (§8.1): the account's value and its log returns against QQQ's over the period and the year, target against
 * held weights, the static Roth IRA balance for net worth, execution quality when there were fills, IPO
 * Access suggestions, the cadence, and the limits it alerts past.
 */
export type Digest = Readonly<{
	day: Day
	value: BigDecimal.BigDecimal
	period: Returns
	yearToDate: Returns
	weights: ReadonlyArray<Weight>
	roth: BigDecimal.BigDecimal
	execution: Option.Option<Execution>
	ipo: ReadonlyArray<IpoSuggestion>
	cadence: Cadence
	limits: Limits
}>

/** What an alert sent on its own is about (§8.1): what the Worker saw end a run of the tick or the digest. */
export const ALERT_KINDS = ["oauth-expired", "tick-crashed", "digest-crashed"] as const

/**
 * An alert's trouble and what the Worker saw: the tick is signed out of Robinhood; the tick or the digest failed, with
 * its failure's tag and message.
 */
export type Trouble = Readonly<
	| { kind: "oauth-expired" }
	| { kind: "tick-crashed"; failure: string }
	| { kind: "digest-crashed"; failure: string }
>

/** An alert: the day, and its trouble. */
export type Alert = Readonly<{ day: Day; trouble: Trouble }>

/** An issuer whose cover page's count of shares stands too far from its weighted-average count (§8): both counts. */
export type Disagreeing = Readonly<{ ticker: Ticker; cover: number; weighted: number }>

/**
 * A refresh's review (§3.3, §8): the day SEC was read, the edition whose candidates it read, how many of them it
 * counted, and the issuers the owner reviews: each whose cover count disagrees with its weighted-average count, which a
 * hand count in the configuration corrects, and each with no count of its shares, which the screen leaves out until a
 * hand count states one.
 */
export type Review = Readonly<{
	day: Day
	edition: bigint
	candidates: number
	counted: number
	disagreements: ReadonlyArray<Disagreeing>
	uncounted: ReadonlyArray<Ticker>
}>
