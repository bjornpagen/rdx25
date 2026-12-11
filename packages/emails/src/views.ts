import { quality, slippage } from "@rdx25/core/execution"
import { type Day, isoOf } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Option } from "effect"
import {
	bps,
	counted,
	dollars,
	estimate,
	exactPercent,
	logReturn,
	percent,
	points,
	seconds,
	shares,
	signedDollars
} from "#format.ts"
import {
	type Alert,
	type Decided,
	type Digest,
	type Fill,
	type GateFailure,
	priceOf,
	type Review,
	type Sent,
	type TaxLine,
	type Tick,
	type TickAlert,
	type Trouble,
	type Unfilled
} from "#payloads.ts"
import { safeHarbor, slippageHigh } from "#send.ts"

/** A table: its column heads and its rows of cells, every cell already text. */
export type Table = Readonly<{
	head: ReadonlyArray<string>
	rows: ReadonlyArray<ReadonlyArray<string>>
}>

/** A section of an email: its title, whether it is an alert, its lines of prose and an optional table. */
export type Section = Readonly<{
	title: string
	tone: "plain" | "alert"
	lines: ReadonlyArray<string>
	table: Option.Option<Table>
}>

/**
 * An email as it will be laid out: which template, its subject, the preview line a mail client shows, its heading and
 * its sections, every number already written. Everything an email decides is decided here; the templates only lay a
 * view out.
 */
export type View = Readonly<{
	kind: "tick" | "digest" | "alert" | "refresh"
	subject: string
	preview: string
	heading: string
	sections: ReadonlyArray<Section>
}>

const prose = (title: string, tone: "plain" | "alert", lines: ReadonlyArray<string>): Section => ({
	title,
	tone,
	lines,
	table: Option.none()
})

const tabled = (title: string, lines: ReadonlyArray<string>, table: Table): Section => ({
	title,
	tone: "plain",
	lines,
	table: Option.some(table)
})

/**
 * A §8 gate's failure as one line: the gate, then what it saw, as the tick email shows it and the ledger keeps it for
 * the day it held.
 */
export const gateLine = (failure: GateFailure): string => {
	switch (failure.gate) {
		case "unknown-symbol":
			return `ledger reconciles: ${failure.symbol} is held by the broker and unknown to the universe`
		case "shares-apart":
			return `ledger reconciles: ${failure.issuer}: the ledger holds ${shares(failure.ledger)} shares, the broker ${shares(failure.broker)}`
		case "lots-apart":
			return `ledger reconciles: ${failure.issuer}: the ledger's ${counted(failure.ledger, "lot", "lots")} differ from the broker's ${counted(failure.broker, "lot", "lots")}`
		case "account-unread":
			return `other accounts read: ${failure.account}: ${failure.why}`
		case "account-not-limited-margin":
			return `limited margin: ${failure.account} is ${failure.type}, not limited_margin`
		case "foreign-buy":
			return `DRIP preflight: ${failure.issuer}: order ${failure.order} bought shares the bot did not order`
		case "membership-churn":
			return `membership changes: ${counted(failure.changes, "change", "changes")} this week, more than ${String(failure.limit)}: manual review`
		case "weights-invalid":
			return `weights valid: ${counted(failure.count, "weight", "weights")} summing to ${estimate(failure.sum)}, ${String(failure.invalid)} not positive and finite`
		case "cash-deficit":
			return `buying power: the account owes ${dollars(failure.owed)}; nothing is bought or sold until it is cleared`
		case "solver-status":
			return `solver status: ${failure.status}`
		case "total-sold":
			return `total sold: ${dollars(failure.sold)} sold, more than ${percent(failure.limit)} of ${dollars(failure.account)}`
		case "single-sale":
			return `single sale: ${failure.issuer}: ${dollars(failure.sold)} trimmed, more than ${percent(failure.limit)} of ${dollars(failure.account)}`
		case "unquoted":
			return `quotes fresh: ${failure.issuer}: no quote`
		case "quote-stale":
			return `quotes fresh: ${failure.issuer}: quoted ${seconds(failure.age)} before the decision`
	}
}

const tickAlertLine = (alert: TickAlert): string => {
	switch (alert.kind) {
		case "fills-refused":
			return `The ledger refused the day's fills: ${alert.why}`
		case "caught-up":
			return `Recorded ${counted(alert.fills, "fill", "fills")} a previous run placed and did not record.`
		case "universe-stale":
			return `The universe snapshot was read ${counted(alert.days, "day", "days")} ago, past a quarter's filing deadline: run node packages/bot/src/refresh.ts.`
	}
}

const unfilledText = (unfilled: Unfilled): string => {
	switch (unfilled.kind) {
		case "refused":
			return `refused: ${unfilled.why}`
		case "failed":
			return `not sent: ${unfilled.message}`
		case "awaiting-approval":
			return "declined: still waiting on approval in the app at the window's end"
		case "lapsed":
			return "not filled by the window's end"
	}
}

const kindOf = (order: Decided | Sent): string => (order.side === "buy" ? "buy" : order.reason)

/** An order filled, by its side, as the day's totals and the audit read it: only a sale realizes a gain. */
type Filled = Readonly<
	| { side: "buy"; mid: BigDecimal.BigDecimal; fill: Fill }
	| { side: "sell"; mid: BigDecimal.BigDecimal; fill: Fill; realized: BigDecimal.BigDecimal }
>

/** What became of an order sent: filled, or why not. */
const settledOf = (order: Sent): Readonly<{ kind: "filled"; filled: Filled }> | Unfilled => {
	switch (order.side) {
		case "buy":
			return order.outcome.kind === "filled"
				? { kind: "filled", filled: { side: "buy", mid: order.mid, fill: order.outcome.fill } }
				: order.outcome
		case "sell":
			return order.outcome.kind === "filled"
				? {
						kind: "filled",
						filled: {
							side: "sell",
							mid: order.mid,
							fill: order.outcome.fill,
							realized: order.outcome.realized
						}
					}
				: order.outcome
	}
}

const filledOf = (order: Sent): ReadonlyArray<Filled> => {
	const settled = settledOf(order)
	return settled.kind === "filled" ? [settled.filled] : []
}

const slippageOf = (filled: Filled): number =>
	slippage(filled.side, filled.mid, priceOf(filled.fill))

const sentRow = (order: Sent): ReadonlyArray<string> => {
	const settled = settledOf(order)
	const named = [order.ticker, kindOf(order), dollars(order.mid)]
	if (settled.kind !== "filled") {
		return [...named, "not filled", unfilledText(settled), "", ""]
	}
	const filled = settled.filled
	return [
		...named,
		dollars(priceOf(filled.fill)),
		dollars(filled.fill.dollars),
		filled.side === "sell" ? signedDollars(filled.realized) : "",
		bps(slippageOf(filled))
	]
}

const decidedRow =
	(why: string) =>
	(order: Decided): ReadonlyArray<string> => [
		order.ticker,
		kindOf(order),
		dollars(order.mid),
		"not placed",
		why,
		"",
		""
	]

const ORDER_HEAD = ["Name", "Kind", "15:30 mid", "Fill", "Amount", "Realized", "Slippage"] as const

/** The rows of the tick's orders table, and the fills among them. */
const ordersOf = (
	tick: Tick
): Readonly<{ rows: ReadonlyArray<ReadonlyArray<string>>; fills: ReadonlyArray<Filled> }> => {
	switch (tick.verdict.kind) {
		case "closed":
			return { rows: [], fills: [] }
		case "held":
			return { rows: Arr.map(tick.verdict.orders, decidedRow("held")), fills: [] }
		case "dry-run":
			return { rows: Arr.map(tick.verdict.orders, decidedRow("dry run")), fills: [] }
		case "traded":
			return {
				rows: Arr.map(tick.verdict.orders, sentRow),
				fills: Arr.flatMap(tick.verdict.orders, filledOf)
			}
	}
}

/**
 * The tick email's view (§8.1): its alerts and failed gates first, then every order, then the day's totals, every sum
 * exact.
 */
export const tickView = (tick: Tick): View => {
	const { rows, fills } = ordersOf(tick)
	const gates = tick.verdict.kind === "held" ? tick.verdict.gates : []
	const dryRun = tick.verdict.kind === "dry-run" ? tick.verdict.orders : []
	const alerts = [
		...(dryRun.length > 0
			? [
					`Dry run: ${counted(dryRun.length, "order", "orders")} decided and none placed (live is off in the configuration).`
				]
			: []),
		...Arr.map(tick.alerts, tickAlertLine)
	]
	const bought = BigDecimal.sumAll(
		Arr.flatMap(fills, (filled) => (filled.side === "buy" ? [filled.fill.dollars] : []))
	)
	const sold = BigDecimal.sumAll(
		Arr.flatMap(fills, (filled) => (filled.side === "sell" ? [filled.fill.dollars] : []))
	)
	const realized = BigDecimal.sumAll(
		Arr.flatMap(fills, (filled) => (filled.side === "sell" ? [filled.realized] : []))
	)
	const audited = quality(
		Arr.map(fills, (filled) => ({
			side: filled.side,
			mid: filled.mid,
			fill: priceOf(filled.fill),
			dollars: filled.fill.dollars
		}))
	)
	const parts = [
		...(fills.length > 0 ? [counted(fills.length, "order filled", "orders filled")] : []),
		...(gates.length > 0 ? [counted(gates.length, "gate failed", "gates failed")] : []),
		...(alerts.length > 0 ? [counted(alerts.length, "alert", "alerts")] : [])
	]
	const summary = Arr.join(parts, ", ")
	const mode = tick.verdict.kind === "dry-run" ? " (dry run)" : ""
	return {
		kind: "tick",
		subject: `rdx25 tick ${isoOf(tick.day)}${mode}: ${summary}`,
		preview: summary,
		heading: `The 15:30 tick, ${isoOf(tick.day)}${mode}`,
		sections: [
			...(alerts.length > 0 ? [prose("Alerts", "alert", alerts)] : []),
			...(gates.length > 0 ? [prose("Gates failed: no orders went out", "alert", gates)] : []),
			...(rows.length > 0 ? [tabled("Orders", [], { head: ORDER_HEAD, rows })] : []),
			prose("Day totals", "plain", [
				`Bought ${dollars(bought)}, sold ${dollars(sold)}, realized ${signedDollars(realized)}.`,
				Option.match(audited, {
					onNone: () => "No fills today.",
					onSome: (seen) =>
						`Dollar-weighted slippage ${bps(seen.weighted)}; worst order ${bps(seen.worst)}.`
				})
			])
		]
	}
}

const taxSection = (tax: TaxLine, day: Day): Section => {
	const harbor = safeHarbor(tax, day)
	const effect = BigDecimal.isNegative(tax.added)
		? `rdx25 saves ${tax.added.pipe(BigDecimal.negate, dollars)} of this year's tax`
		: `rdx25 adds ${dollars(tax.added)} to this year's tax`
	const share = `${exactPercent(tax.safeHarbor)} of last year's tax`
	const pace = harbor.onPace
		? `Withholding of ${dollars(harbor.withheld)} is on pace for the safe harbor (${dollars(harbor.due)} due by now of ${dollars(harbor.required)}, ${share}).`
		: `Withholding of ${dollars(harbor.withheld)} is short of the safe harbor: ${dollars(harbor.due)} is due by now of ${dollars(harbor.required)}, ${share}. Pay the difference as an estimate by January 15.`
	return prose("Tax this year", harbor.onPace ? "plain" : "alert", [
		`Realized short-term ${signedDollars(tax.shortTerm)}, long-term ${signedDollars(tax.longTerm)}; dividends ${dollars(tax.qualifiedDividends)} qualified and ${dollars(tax.ordinaryDividends)} ordinary; sweep interest ${dollars(tax.interest)}.`,
		`${effect}. ${pace}`
	])
}

/**
 * The digest's view (§8.1): its alerts first (slippage above the ceiling), then the account against QQQ, target against
 * held weights, net worth, execution quality, IPO Access suggestions, and on the monthly digest the year's tax line.
 */
export const digestView = (digest: Digest): View => {
	const cadence = digest.cadence.kind
	const { slippageCeiling } = digest.limits
	const alerts = Option.match(digest.execution, {
		onNone: () => [],
		onSome: (execution) =>
			slippageHigh(execution.weighted, slippageCeiling)
				? [
						`Slippage above ${bps(slippageCeiling)}: ${bps(execution.weighted)} dollar-weighted over the last 20 trading days with fills.`
					]
				: []
	})
	const account = BigDecimal.sum(digest.value, digest.roth)
	return {
		kind: "digest",
		subject: `rdx25 ${cadence} digest ${isoOf(digest.day)}`,
		preview: `Account ${dollars(digest.value)}, ${logReturn(digest.period.own)} against QQQ's ${logReturn(digest.period.qqq)}`,
		heading: `The ${cadence} digest, ${isoOf(digest.day)}`,
		sections: [
			...(alerts.length > 0 ? [prose("Alerts", "alert", alerts)] : []),
			prose("Account", "plain", [
				`Value ${dollars(digest.value)}.`,
				`Log return this period ${logReturn(digest.period.own)}, QQQ ${logReturn(digest.period.qqq)}.`,
				`Log return this year ${logReturn(digest.yearToDate.own)}, QQQ ${logReturn(digest.yearToDate.qqq)}.`
			]),
			tabled("Target and held", [], {
				head: ["Name", "Target", "Held", "Gap (pts)"],
				rows: Arr.map(digest.weights, (weight) => [
					weight.ticker,
					percent(weight.target),
					percent(weight.held),
					points(weight.held - weight.target)
				])
			}),
			prose("Net worth", "plain", [
				`${dollars(account)}: rdx25 ${dollars(digest.value)} and Roth IRA ${dollars(digest.roth)}.`
			]),
			prose("Execution", "plain", [
				Option.match(digest.execution, {
					onNone: () => "No fills in the last 20 trading days.",
					onSome: (execution) =>
						`Dollar-weighted slippage ${bps(execution.weighted)} over ${counted(execution.orders, "order", "orders")} in the last 20 trading days with fills; worst ${execution.worst.ticker} at ${bps(execution.worst.bps)}.`
				})
			]),
			...(digest.ipo.length > 0
				? [
						tabled(
							"IPO Access",
							["Suggested requests for upcoming listings that would join the index."],
							{
								head: ["Listing", "Weight today", "Request"],
								rows: Arr.map(digest.ipo, (listing) => [
									listing.ticker,
									percent(listing.weight),
									dollars(listing.request)
								])
							}
						)
					]
				: []),
			...(digest.cadence.kind === "monthly" ? [taxSection(digest.cadence.tax, digest.day)] : [])
		]
	}
}

const ALERT_TITLES: Readonly<Record<Trouble["kind"], string>> = {
	"oauth-expired": "an OAuth grant expired",
	"tick-crashed": "the tick crashed",
	"digest-crashed": "the digest crashed"
}

const troubleLine = (trouble: Trouble): string => {
	switch (trouble.kind) {
		case "oauth-expired":
			return "The tick is signed out of Robinhood: run node packages/bot/src/auth.ts."
		case "tick-crashed":
			return `The tick failed: ${trouble.failure}. Its run is in the rdx25-tick Worker's logs.`
		case "digest-crashed":
			return `The digest failed: ${trouble.failure}. Its run is in the rdx25-tick Worker's logs.`
	}
}

/** The alert email's view (§8.1): what happened, and where to look. */
export const alertView = (alert: Alert): View => {
	const happened = troubleLine(alert.trouble)
	return {
		kind: "alert",
		subject: `rdx25 alert ${isoOf(alert.day)}: ${ALERT_TITLES[alert.trouble.kind]}`,
		preview: happened,
		heading: `Alert, ${isoOf(alert.day)}: ${ALERT_TITLES[alert.trouble.kind]}`,
		sections: [
			prose("What happened", "alert", [happened]),
			prose("What to do", "plain", [
				"EMERGENCY.md says how to halt, what exists and how to restore. `owner.ts set live false` makes the next tick place nothing, and removing the rdx25-tick Worker's cron triggers stops every run."
			])
		]
	}
}

/**
 * The refresh's email (§3.3, §8): how many of the edition's candidates SEC's facts counted, and every issuer the owner
 * reviews, each with what corrects it.
 */
export const refreshView = (review: Review): View => {
	const toReview = review.disagreements.length + review.uncounted.length
	const summary = `${String(review.counted)} of ${counted(review.candidates, "candidate", "candidates")} counted`
	const reviewed = toReview === 0 ? "" : `, ${counted(toReview, "issuer", "issuers")} to review`
	return {
		kind: "refresh",
		subject: `rdx25 refresh ${isoOf(review.day)}: ${summary}${reviewed}`,
		preview: `${summary}${reviewed}`,
		heading: `SEC refresh, ${isoOf(review.day)}`,
		sections: [
			prose("Counted", "plain", [
				`SEC's facts for edition ${String(review.edition)}'s candidates are in the ledger: ${summary}.`
			]),
			...(Arr.isReadonlyArrayNonEmpty(review.disagreements)
				? [
						{
							title: "Cover page and weighted average disagree",
							tone: "alert" as const,
							lines: [
								"Each issuer's cover page counts its shares far from its weighted-average count; a hand count in the configuration corrects a filer's slip."
							],
							table: Option.some({
								head: ["Ticker", "Cover page", "Weighted average"],
								rows: Arr.map(review.disagreements, (issuer) => [
									issuer.ticker,
									estimate(issuer.cover),
									estimate(issuer.weighted)
								])
							})
						}
					]
				: []),
			...(Arr.isReadonlyArrayNonEmpty(review.uncounted)
				? [
						prose("Left out", "alert", [
							`No source counts the shares of ${Arr.join(review.uncounted, ", ")}: the screen leaves each out until a hand count in the configuration states one.`
						])
					]
				: [])
		]
	}
}
