import {
	array,
	boolean,
	constant,
	element,
	type Gen,
	int,
	oneOf,
	option,
	production,
	weighted
} from "@bjornpagen/testing/gen"
import { addDays, type Day, dayOf, Issuer, isoOf, SALE_REASONS, Ticker } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Duration, Formatter, Option, String as Str } from "effect"
import {
	ALERT_KINDS,
	type Alert,
	type Cadence,
	type Decided,
	type Digest,
	type Fill,
	fillOf,
	type Gate,
	GATES,
	type GateFailure,
	type Limits,
	type Review,
	type Sent,
	TICK_ALERT_KINDS,
	type Tick,
	type TickAlert,
	type Trouble,
	type Unfilled,
	type Verdict
} from "#payloads.ts"
import { alertView, digestView, gateLine, refreshView, tickView, type View } from "#views.ts"

const START = Option.getOrThrow(dayOf("2024-01-01"))

/** Text a broker, a gate or a server may hand the emails that is markup or breaks out of it: every one is laid out as text. */
const HOSTILE = [
	"<script>alert(1)</script>",
	"</td></tr><img src=x onerror=alert(1)>",
	`Tom & Jerry "quoted" 'single'`
] as const

const TICKERS = ["AAPL", "NVDA", "SPCX", "ANT", "INTC", ...HOSTILE] as const

const tickerGen: Gen<Ticker> = (source) => Ticker.make(source.draw(element(TICKERS)))

const issuerGen: Gen<Issuer> = (source) =>
	Issuer.make(source.draw(element(["0000320193", "0001045810", ...HOSTILE])))

/** Free text as the bot hands it to an email: plain, or hostile now and then. */
const textGen = (plain: string): Gen<string> =>
	weighted([
		[2, constant(plain)],
		[1, element(HOSTILE)]
	])

/** An exact amount of `scale` decimals, its unscaled digits between `lo` and `hi`. */
const decimalGen =
	(lo: number, hi: number, scale: number): Gen<BigDecimal.BigDecimal> =>
	(source) =>
		BigDecimal.make(BigInt(source.draw(int(lo, hi))), scale)

/** Whole cents between `lo` and `hi` dollars. */
const centsGen = (lo: number, hi: number): Gen<BigDecimal.BigDecimal> =>
	decimalGen(lo * 100, hi * 100, 2)

/**
 * A gain or loss to the micro-dollar the ledger keeps: within a cent of nothing now and then, where a sign decided on
 * the unrounded amount would write `-$0.00`, or up to a thousand dollars either way.
 */
const gainGen: Gen<BigDecimal.BigDecimal> = weighted([
	[1, decimalGen(-4999, -1, 6)],
	[1, decimalGen(-9999, 9999, 6)],
	[2, decimalGen(-1_000_000_000, 1_000_000_000, 6)]
])

/** A share of something as a double: a hair below nothing now and then, where a sign decided unrounded writes `-0.0`. */
const nearZeroGen = (lo: number, hi: number, per: number): Gen<number> =>
	weighted([
		[1, constant(-0.000_04)],
		[3, (source) => source.draw(int(lo, hi)) / per]
	])

/** A day from 2024 through 2026, leap day and year ends among them. */
const dayGen: Gen<Day> = (source) => addDays(START, source.draw(int(0, 1095)))

const midGen = decimalGen(1000, 90_000, 2)

const decidedGen: Gen<Decided> = (source) =>
	source.draw(boolean)
		? { side: "buy", ticker: source.draw(tickerGen), mid: source.draw(midGen) }
		: {
				side: "sell",
				reason: source.draw(element(SALE_REASONS)),
				ticker: source.draw(tickerGen),
				mid: source.draw(midGen)
			}

const unfilledGen: Gen<Unfilled> = oneOf<Unfilled>([
	(source) => ({ kind: "refused", why: source.draw(textGen("the order check refused it")) }),
	(source) => ({ kind: "failed", message: source.draw(textGen("the MCP server answered 503")) }),
	constant({ kind: "awaiting-approval" }),
	constant({ kind: "lapsed" })
])

/** A fill at a price within 10 bp of the mid, to the broker's millionth: shares to the millionth, dollars exact. */
const fillGen =
	(mid: BigDecimal.BigDecimal): Gen<Option.Option<Fill>> =>
	(source) => {
		const shares = source.draw(decimalGen(1, 50_000_000, 6))
		const price = BigDecimal.round(
			BigDecimal.multiply(mid, BigDecimal.make(BigInt(10_000 + source.draw(int(-10, 10))), 4)),
			{ scale: 6, mode: "half-even" }
		)
		return fillOf(shares, BigDecimal.multiply(shares, price))
	}

const sentGen: Gen<Sent> = (source) => {
	const ticker = source.draw(tickerGen)
	const mid = source.draw(midGen)
	const filled = source.draw(boolean)
	const fill = Option.getOrThrow(source.draw(fillGen(mid)))
	return source.draw(boolean)
		? {
				side: "buy",
				ticker,
				mid,
				outcome: filled ? { kind: "filled", fill } : source.draw(unfilledGen)
			}
		: {
				side: "sell",
				reason: source.draw(element(SALE_REASONS)),
				ticker,
				mid,
				outcome: filled
					? { kind: "filled", fill, realized: source.draw(gainGen) }
					: source.draw(unfilledGen)
			}
}

/** A failure of the gate drawn, with facts of its own kind. */
const failureOf =
	(gate: Gate): Gen<GateFailure> =>
	(source) => {
		switch (gate) {
			case "unknown-symbol":
				return { gate, symbol: source.draw(textGen("SPCX")) }
			case "shares-apart":
				return {
					gate,
					issuer: source.draw(issuerGen),
					ledger: source.draw(decimalGen(0, 9_000_000_000, 6)),
					broker: source.draw(decimalGen(0, 9_000_000_000, 6))
				}
			case "lots-apart":
				return {
					gate,
					issuer: source.draw(issuerGen),
					ledger: source.draw(int(0, 40)),
					broker: source.draw(int(0, 40))
				}
			case "account-unread":
				return {
					gate,
					account: source.draw(textGen("5RH00001")),
					why: source.draw(textGen("the MCP server answered 503"))
				}
			case "account-not-limited-margin":
				return {
					gate,
					account: source.draw(textGen("Robinhood …6010")),
					type: source.draw(element(["cash", "margin"] as const))
				}
			case "foreign-buy":
				return { gate, issuer: source.draw(issuerGen), order: source.draw(textGen("a1b2c3")) }
			case "membership-churn":
				return { gate, changes: source.draw(int(6, 12)), limit: 5 }
			case "weights-invalid":
				return {
					gate,
					count: source.draw(int(0, 25)),
					sum: source.draw(int(0, 2000)) / 1000,
					invalid: source.draw(int(0, 3))
				}
			case "cash-deficit":
				return { gate, owed: source.draw(centsGen(1, 500_000)) }
			case "solver-status":
				return { gate, status: source.draw(textGen("max-iterations")) }
			case "total-sold":
				return {
					gate,
					sold: source.draw(centsGen(0, 500_000)),
					account: source.draw(centsGen(0, 500_000)),
					limit: 0.3
				}
			case "single-sale":
				return {
					gate,
					issuer: source.draw(issuerGen),
					sold: source.draw(centsGen(0, 500_000)),
					account: source.draw(centsGen(0, 500_000)),
					limit: 0.1
				}
			case "unquoted":
				return { gate, issuer: source.draw(issuerGen) }
			case "quote-stale":
				return {
					gate,
					issuer: source.draw(issuerGen),
					age: Duration.millis(source.draw(int(60_001, 600_000)))
				}
		}
	}

const gateGen: Gen<GateFailure> = (source) => source.draw(failureOf(source.draw(element(GATES))))

/** A failed gate's line, as the ledger keeps a held day's gates and the tick email shows them. */
const gateLineGen: Gen<string> = (source) => gateLine(source.draw(gateGen))

/** A tick alert of the kind drawn, with facts of its own kind. */
const tickAlertGen: Gen<TickAlert> = (source) => {
	const kind = source.draw(element(TICK_ALERT_KINDS))
	switch (kind) {
		case "fills-refused":
			return { kind, why: source.draw(textGen("a fill names a lot the book does not hold")) }
		case "caught-up":
			return { kind, fills: source.draw(int(1, 4)) }
		case "universe-stale":
			return { kind, days: source.draw(int(93, 200)) }
	}
}

const verdictGen: Gen<Verdict> = oneOf<Verdict>([
	constant({ kind: "closed" }),
	(source) => ({
		kind: "held",
		gates: [source.draw(gateLineGen), ...source.draw(array(gateLineGen, { min: 0, max: 1 }))],
		orders: source.draw(array(decidedGen, { min: 0, max: 3 }))
	}),
	(source) => ({ kind: "dry-run", orders: source.draw(array(decidedGen, { min: 0, max: 3 })) }),
	(source) => ({ kind: "traded", orders: source.draw(array(sentGen, { min: 0, max: 4 })) })
])

/** A tick: what the day came to, closed, held, a dry run or traded, and an alert now and then. */
export const tickGen: Gen<Tick> = (source) => ({
	day: source.draw(dayGen),
	verdict: source.draw(verdictGen),
	alerts: source.draw(array(tickAlertGen, { min: 0, max: 1 }))
})

/** The safe harbor in force, 110% of last year's tax, or 100% for a lower income. */
const cents = (count: number): BigDecimal.BigDecimal => BigDecimal.make(BigInt(count), 2)

const harborGen: Gen<BigDecimal.BigDecimal> = production(BigDecimal.make(11n, 1), [
	BigDecimal.fromBigInt(1n)
])

/**
 * A tax line as of `day`: last year's tax in whole dollars and withholding in cents, now and then on December 31 with
 * withholding exactly the safe harbor's share of last year's tax, the line a product of the two read as doubles crosses.
 */
const cadenceGen: Gen<Readonly<{ day: Day; cadence: Cadence }>> = (source) => {
	const day = source.draw(dayGen)
	if (source.draw(boolean)) {
		return { day, cadence: { kind: "weekly" } }
	}
	const safeHarbor = source.draw(harborGen)
	const lastYearTax = BigDecimal.fromBigInt(BigInt(source.draw(int(0, 150_000))))
	const yearEnd = source.draw(boolean)
	return {
		day: yearEnd
			? Option.getOrThrow(dayOf(source.draw(element(["2024-12-31", "2025-12-31", "2026-12-31"]))))
			: day,
		cadence: {
			kind: "monthly",
			tax: {
				shortTerm: source.draw(gainGen),
				longTerm: source.draw(gainGen),
				qualifiedDividends: source.draw(centsGen(0, 2000)),
				ordinaryDividends: source.draw(centsGen(0, 500)),
				interest: source.draw(centsGen(0, 800)),
				added: source.draw(gainGen),
				lastYearTax,
				withheld: yearEnd
					? BigDecimal.multiply(safeHarbor, lastYearTax)
					: source.draw(centsGen(0, 160_000)),
				safeHarbor
			}
		}
	}
}

/**
 * A digest: weekly or monthly, slippage around its ceiling, the ceiling itself included, the ceiling in force five draws
 * in six.
 */
export const digestGen: Gen<Digest> = (source) => {
	const limits: Limits = {
		slippageCeiling: source.draw(production(5, [3, 7.5]))
	}
	const { day, cadence } = source.draw(cadenceGen)
	return {
		day,
		value: source.draw(centsGen(10_000, 500_000)),
		period: { own: source.draw(nearZeroGen(-50, 50, 1000)), qqq: source.draw(int(-50, 50)) / 1000 },
		yearToDate: {
			own: source.draw(int(-300, 300)) / 1000,
			qqq: source.draw(int(-300, 300)) / 1000
		},
		weights: source.draw(
			array(
				(inner) => {
					const target = inner.draw(int(0, 150)) / 1000
					return {
						ticker: inner.draw(tickerGen),
						target,
						held: target + inner.draw(nearZeroGen(-150, 150, 1000))
					}
				},
				{ min: 0, max: 5 }
			)
		),
		roth: source.draw(centsGen(0, 200_000)),
		execution: source.draw(
			option((inner) => ({
				weighted: inner.draw(
					weighted([
						[1, constant(limits.slippageCeiling)],
						[3, (deeper) => limits.slippageCeiling + deeper.draw(int(-20, 20)) / 10]
					])
				),
				worst: { ticker: inner.draw(tickerGen), bps: inner.draw(int(0, 200)) / 10 },
				orders: inner.draw(int(1, 40))
			}))
		),
		ipo: source.draw(
			array(
				(inner) => ({
					ticker: Ticker.make("NEWCO"),
					weight: inner.draw(int(1, 60)) / 1000,
					request: inner.draw(centsGen(100, 20_000))
				}),
				{ min: 0, max: 1 }
			)
		),
		cadence,
		limits
	}
}

/** What the Worker reports, of the kind drawn. */
const troubleGen: Gen<Trouble> = (source) => {
	const kind = source.draw(element(ALERT_KINDS))
	switch (kind) {
		case "oauth-expired":
			return { kind }
		case "tick-crashed":
		case "digest-crashed":
			return { kind, failure: source.draw(textGen("LedgerFailed: the gate answered 404")) }
	}
}

/** An alert of any kind. */
const alertGen: Gen<Alert> = (source) => ({
	day: source.draw(dayGen),
	trouble: source.draw(troubleGen)
})

/** A refresh's review: the candidates counted, those whose two counts disagree, and those no source counts. */
const reviewGen: Gen<Review> = (source) => {
	const counted = source.draw(int(0, 30))
	const uncounted = source.draw(array(tickerGen, { min: 0, max: 3 }))
	return {
		day: source.draw(dayGen),
		edition: BigInt(source.draw(int(1, 40))),
		candidates: counted + uncounted.length,
		counted,
		disagreements: source.draw(
			array(
				(inner) => ({
					ticker: inner.draw(tickerGen),
					cover: inner.draw(int(1_000_000, 30_000_000_000)),
					weighted: inner.draw(int(1_000_000, 30_000_000_000))
				}),
				{ min: 0, max: 3 }
			)
		),
		uncounted
	}
}

/** One email of each template, drawn. */
type Drawn =
	| Readonly<{ kind: "tick"; tick: Tick }>
	| Readonly<{ kind: "digest"; digest: Digest }>
	| Readonly<{ kind: "alert"; alert: Alert }>
	| Readonly<{ kind: "refresh"; review: Review }>

/** A tick, a digest or an alert: the emails that write amounts. */
export const amountsGen: Gen<Drawn> = oneOf<Drawn>([
	(source) => ({ kind: "tick", tick: source.draw(tickGen) }),
	(source) => ({ kind: "digest", digest: source.draw(digestGen) }),
	(source) => ({ kind: "alert", alert: source.draw(alertGen) })
])

/** A tick, a digest, an alert or a refresh's review. */
export const emailGen: Gen<Drawn> = weighted<Drawn>([
	[3, amountsGen],
	[1, (source) => ({ kind: "refresh", review: source.draw(reviewGen) })]
])

/** A drawn email's view, and the day it reports. */
export const viewOf = (drawn: Drawn): readonly [View, Day] => {
	switch (drawn.kind) {
		case "tick":
			return [tickView(drawn.tick), drawn.tick.day]
		case "digest":
			return [digestView(drawn.digest), drawn.digest.day]
		case "alert":
			return [alertView(drawn.alert), drawn.alert.day]
		case "refresh":
			return [refreshView(drawn.review), drawn.review.day]
	}
}

/**
 * The days of a calendar year gone by the end of an ISO day, and the days in that year, as a second reading of the
 * safe harbor's proration from the day's text.
 */
export const yearGone = (of: Day): Readonly<{ gone: bigint; days: bigint }> => {
	const day = isoOf(of)
	const year = Number(Str.slice(0, 4)(day))
	const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
	const start = Option.getOrThrow(dayOf(`${String(year)}-01-01`))
	const today = Option.getOrThrow(dayOf(day))
	return { gone: BigInt(today - start + 1), days: leap ? 366n : 365n }
}

/** Whether a drawn email carries hostile text anywhere the bot hands it in. */
export const hostile = (drawn: Drawn): boolean =>
	Arr.some(HOSTILE, (text) => Str.includes(text)(Formatter.format(drawn)))

/** What surrounds a number in an email's text without being part of it. */
const PUNCTUATION = ["(", ")", ",", ";", ":", "%", "$"] as const

/**
 * Whether a word of an email's text is a signed zero, `-$0.00`, `+0.0` or `-0.000` among them: a sign, a dollar sign or
 * none, then only zeros and a point.
 */
export const signedZero = (word: string): boolean =>
	Arr.match(
		Arr.filter(Str.split("")(word), (character) => !Arr.contains(PUNCTUATION, character)),
		{
			onEmpty: () => false,
			onNonEmpty: ([sign, ...body]) =>
				(sign === "-" || sign === "+") &&
				Arr.contains(body, "0") &&
				Arr.every(body, (character) => character === "0" || character === ".")
		}
	)

/** A tick held on a deficit alone: the account owes a drawn amount in cents, from a cent to $50,000. */
export const deficitTickGen: Gen<Readonly<{ tick: Tick; owed: BigDecimal.BigDecimal }>> = (
	source
) => {
	const owed = source.draw(centsGen(0, 50_000))
	const owing = BigDecimal.isPositive(owed) ? owed : cents(1)
	return {
		owed: owing,
		tick: {
			day: source.draw(dayGen),
			verdict: {
				kind: "held",
				gates: [gateLine({ gate: "cash-deficit", owed: owing })],
				orders: []
			},
			alerts: []
		}
	}
}
