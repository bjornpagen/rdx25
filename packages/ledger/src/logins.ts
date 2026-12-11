import * as g from "@bjornpagen/grizzle"
import { Account } from "#account.ts"
import { Config, EditionNo } from "#config.ts"
import { Desk, TradingDay } from "#desk.ts"
import { RefreshDay, Sec } from "#sec.ts"

/** The relations an edition holds, every one written whole by the transaction that makes the edition. */
const EDITION = [
	"Edition",
	"Trading",
	"Decision",
	"IndexRule",
	"Operations",
	"Alerts",
	"Sender",
	"Recipient",
	"Law",
	"Candidate",
	"Identity",
	"Alias",
	"RdOverride",
	"RdConcept",
	"HandIntensity",
	"HandShares",
	"Depositary",
	"Listing"
] as const

/** The owner's dated facts of the return, and the IPO requests the owner made. */
const FACTS = [
	"LastYearTax",
	"Withheld",
	"CarriedIn",
	"RealizedOutside",
	"Dividends",
	"Roth",
	"IpoRequest"
] as const

/** Every edition's header: its number, when it was made, the first day it governs and why. */
const editions = g.query(Config).reads(g.rowsOf(Config, { editions: Config.relations.Edition }))

const tradingAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Trading, "trading")
	return r
		.match(Config.relations.Trading, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const decisionAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Decision, "decision")
	return r
		.match(Config.relations.Decision, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const indexRuleAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.IndexRule, "indexRule")
	return r
		.match(Config.relations.IndexRule, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const operationsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Operations, "operations")
	return r
		.match(Config.relations.Operations, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const alertsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Alerts, "alerts")
	return r
		.match(Config.relations.Alerts, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const senderAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Sender, "sender")
	return r
		.match(Config.relations.Sender, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const recipientsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Recipient, "recipients")
	return r
		.match(Config.relations.Recipient, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const lawsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Law, "laws")
	return r
		.match(Config.relations.Law, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const candidatesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Candidate, "candidates")
	return r
		.match(Config.relations.Candidate, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const identitiesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Identity, "identities")
	return r
		.match(Config.relations.Identity, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const aliasesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Alias, "aliases")
	return r
		.match(Config.relations.Alias, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const rdOverridesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.RdOverride, "rdOverrides")
	return r
		.match(Config.relations.RdOverride, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const rdConceptsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.RdConcept, "rdConcepts")
	return r
		.match(Config.relations.RdConcept, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const handIntensitiesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.HandIntensity, "handIntensities")
	return r
		.match(Config.relations.HandIntensity, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const handSharesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.HandShares, "handShares")
	return r
		.match(Config.relations.HandShares, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const depositariesAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Depositary, "depositaries")
	return r
		.match(Config.relations.Depositary, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

const listingsAt = g.query(Config).rule((r) => {
	const row = g.v(Config.relations.Listing, "listings")
	return r
		.match(Config.relations.Listing, row)
		.where(g.Logic.eq(row.edition, g.param("edition", EditionNo)))
		.find(row)
})

/** One edition whole: every relation's rows at its number. */
const oneEdition = g.query(Config).reads({
	trading: tradingAt,
	decision: decisionAt,
	indexRule: indexRuleAt,
	operations: operationsAt,
	alerts: alertsAt,
	sender: senderAt,
	recipients: recipientsAt,
	laws: lawsAt,
	candidates: candidatesAt,
	identities: identitiesAt,
	aliases: aliasesAt,
	rdOverrides: rdOverridesAt,
	rdConcepts: rdConceptsAt,
	handIntensities: handIntensitiesAt,
	handShares: handSharesAt,
	depositaries: depositariesAt,
	listings: listingsAt
})

/** The owner's editing role: the configuration and the account's facts read whole; editions and facts appended. */
const Editor = g.role(Account, "editor", g.wholeEntriesOf(Account), {
	writes: g.writesUnder("insert", [...EDITION, ...FACTS]),
	contexts: [],
	scope: {}
})

/** One edition, made whole: its header and every relation's rows, in one transaction. */
const edit = g.ChangeSet.empty(Editor)
	.insert(Editor.relations.Edition, [])
	.insert(Editor.relations.Trading, [])
	.insert(Editor.relations.Decision, [])
	.insert(Editor.relations.IndexRule, [])
	.insert(Editor.relations.Operations, [])
	.insert(Editor.relations.Alerts, [])
	.insert(Editor.relations.Sender, [])
	.insert(Editor.relations.Recipient, [])
	.insert(Editor.relations.Law, [])
	.insert(Editor.relations.Candidate, [])
	.insert(Editor.relations.Identity, [])
	.insert(Editor.relations.Alias, [])
	.insert(Editor.relations.RdOverride, [])
	.insert(Editor.relations.RdConcept, [])
	.insert(Editor.relations.HandIntensity, [])
	.insert(Editor.relations.HandShares, [])
	.insert(Editor.relations.Depositary, [])
	.insert(Editor.relations.Listing, [])

/** Facts the owner states of the return and requests made, appended as stated. */
const state = g.ChangeSet.empty(Editor)
	.insert(Editor.relations.LastYearTax, [])
	.insert(Editor.relations.Withheld, [])
	.insert(Editor.relations.CarriedIn, [])
	.insert(Editor.relations.RealizedOutside, [])
	.insert(Editor.relations.Dividends, [])
	.insert(Editor.relations.Roth, [])
	.insert(Editor.relations.IpoRequest, [])

/** Every dated fact the owner stated, and every IPO request, in one snapshot. */
const facts = g.query(Account).reads(
	g.rowsOf(Account, {
		lastYearTax: Account.relations.LastYearTax,
		withheld: Account.relations.Withheld,
		carriedIn: Account.relations.CarriedIn,
		realizedOutside: Account.relations.RealizedOutside,
		dividends: Account.relations.Dividends,
		roth: Account.relations.Roth,
		ipoRequest: Account.relations.IpoRequest
	})
)

/**
 * The owner's login: it makes editions of the configuration and states the return's facts, and reads both. It holds
 * nothing of the desk or of the broker's OAuth grants.
 */
export const Owner = g.login(Account, "owner", [Editor], {
	connections: 4,
	sla: { millis: 30_000 },
	workload: [
		g.workload(Editor, {
			edit,
			state,
			editions: g.answered(editions),
			edition: g.answered(oneEdition),
			facts: g.answered(facts)
		})
	]
})

/** The refresh's role: the configuration read whole, SEC's deduplicated archive & compact refresh snapshot appended. */
const Refresher = g.role(Sec, "refresher", g.wholeEntriesOf(Sec), {
	writes: g.writesUnder("insert", [
		"Refresh",
		"Fetched",
		"CoverCount",
		"WeightedCount",
		"AnnualIntensity",
		"Spanned",
		"Stated"
	]),
	contexts: [],
	scope: {}
})

/** One refresh, made whole: sealed per-refresh observations + idempotent inserts into the deduplicated raw archive. */
const oneRefresh = g.ChangeSet.empty(Refresher)
	.insert(Refresher.relations.Refresh, [])
	.insert(Refresher.relations.Fetched, [])
	.insert(Refresher.relations.CoverCount, [])
	.insert(Refresher.relations.WeightedCount, [])
	.insert(Refresher.relations.AnnualIntensity, [])
	.insert(Refresher.relations.Spanned, [])
	.insert(Refresher.relations.Stated, [])

/** Every refresh's day and how many candidates SEC answered for on it. */
const refreshes = g.query(Sec).reads(g.rowsOf(Sec, { refreshes: Sec.relations.Refresh }))

const coverCountsOf = g.query(Sec).rule((r) => {
	const row = g.v(Sec.relations.CoverCount, "cover")
	return r
		.match(Sec.relations.CoverCount, row)
		.where(g.Logic.eq(row.refresh, g.param("refresh", RefreshDay)))
		.find(row)
})

const weightedCountsOf = g.query(Sec).rule((r) => {
	const row = g.v(Sec.relations.WeightedCount, "weighted")
	return r
		.match(Sec.relations.WeightedCount, row)
		.where(g.Logic.eq(row.refresh, g.param("refresh", RefreshDay)))
		.find(row)
})

const annualIntensitiesOf = g.query(Sec).rule((r) => {
	const row = g.v(Sec.relations.AnnualIntensity, "intensity")
	return r
		.match(Sec.relations.AnnualIntensity, row)
		.where(g.Logic.eq(row.refresh, g.param("refresh", RefreshDay)))
		.find(row)
})

/** One refresh's entire compact universe snapshot in a single query (~1,900 rows, ~150 kB). */
const refreshSnapshot = g.query(Sec).reads({
	covers: coverCountsOf,
	weighteds: weightedCountsOf,
	intensities: annualIntensitiesOf
})

/** The refresh's login: it reads the configuration's editions and writes SEC's facts, a refresh at a time. */
export const Refreshing = g.login(Sec, "refresh", [Refresher], {
	connections: 2,
	sla: { millis: 60_000 },
	workload: [
		g.workload(Refresher, {
			refresh: oneRefresh,
			refreshes: g.answered(refreshes),
			editions: g.answered(editions),
			edition: g.answered(oneEdition)
		})
	]
})

/**
 * The bot's role: everything read whole; the log, the desk and the grants written. The log and the desk are closed,
 * so it inserts and holds no UPDATE or DELETE of them; the grants are mutable, each refresh replacing its server's.
 */
const Keeper = g.role(Desk, "keeper", g.wholeEntriesOf(Desk), {
	writes: g.wholeWritesOf(Desk),
	contexts: [],
	scope: {}
})

const K = Keeper.relations

const begin = g.ChangeSet.empty(Keeper).insert(K.Run, [])
const finish = g.ChangeSet.empty(Keeper).insert(K.Finished, [])

const decide = g.ChangeSet.empty(Keeper)
	.insert(K.Decided, [])
	.insert(K.Stood, [])
	.insert(K.Target, [])
	.insert(K.Held, [])
	.insert(K.Purchase, [])
	.insert(K.Sale, [])
	.insert(K.Part, [])
	.insert(K.Names, [])
	.insert(K.Paired, [])

const claim = g.ChangeSet.empty(Keeper)
	.insert(K.Claim, [])
	.read("claim", () =>
		g.query(Keeper).rule((r) => {
			const { on, cik, side, part, holder } = g.v(K.Claim, "claim")
			return r
				.match(K.Claim, { on, cik, side, part, holder })
				.where(
					g.Logic.and([
						g.Logic.eq(on, g.param("on", TradingDay)),
						g.Logic.eq(cik, g.param("cik", Desk.relations.Claim.fields.cik)),
						g.Logic.eq(side, g.param("side", Desk.relations.Claim.fields.side)),
						g.Logic.eq(part, g.param("part", g.natural))
					])
				)
				.find({ holder })
		})
	)

const answer = g.ChangeSet.empty(Keeper)
	.insert(K.Placed, [])
	.insert(K.Awaiting, [])
	.insert(K.Refused, [])

const record = g.ChangeSet.empty(Keeper)
	.insert(K.Issuer, [])
	.insert(K.Tick, [])
	.insert(K.Event, [])
	.insert(K.Bought, [])
	.insert(K.Sold, [])
	.insert(K.Relief, [])
	.insert(K.Adopted, [])
	.insert(K.Lot, [])
	.insert(K.Split, [])

const mail = g.ChangeSet.empty(Keeper).insert(K.Mailed, [])

const grant = g.ChangeSet.empty(Keeper)
	.put(K.Grant, [])
	.deleteWhere({ ClientSecret: { server: g.param("server", Desk.relations.Grant.fields.server) } })
	.deleteWhere({ GrantedScope: { server: g.param("server", Desk.relations.Grant.fields.server) } })
	.insert(K.ClientSecret, [])
	.insert(K.GrantedScope, [])

const history = g.query(Desk).reads({
	...g.rowsOf(Desk, {
		bought: Desk.relations.Bought,
		adopted: Desk.relations.Adopted,
		splits: Desk.relations.Split
	}),
	sold: g
		.query(Desk)
		.rule((r) => {
			const { tick, seq, order, day, cik, price, notional, fees, lots } = g.v(
				Desk.relations.Sold,
				"sold"
			)
			return r
				.match(Desk.relations.Sold, { tick, seq, order, day, cik, price, notional, fees, lots })
				.find({ tick, seq, order, day: g.Time.epochDay(day), cik, price, notional, fees })
		})
		.attach(
			"reliefs",
			(sale) =>
				g.query(Desk).rule((r) => {
					const { lot, shares } = g.v(Desk.relations.Relief, "relief")
					return r
						.match(Desk.relations.Relief, { tick: sale.tick, seq: sale.seq, lot, shares })
						.find({ lot, shares })
				}),
			"array"
		)
})

const memberships = g
	.query(Desk)
	.rule((r) => {
		const { day, at, edition, refresh, total, solve, verdict, standings, purchases, sales } = g.v(
			Desk.relations.Decided,
			"decided"
		)
		return r
			.match(Desk.relations.Decided, {
				day,
				at,
				edition,
				refresh,
				total,
				solve,
				verdict,
				standings,
				purchases,
				sales
			})
			.where(g.Logic.le(day, g.param("through", TradingDay)))
			.find({ decided: day, day: g.Time.epochDay(day) })
	})
	.attach(
		"standings",
		(decided) =>
			g.query(Desk).rule((r) => {
				const { cik, standing } = g.v(Desk.relations.Stood, "stood")
				return r
					.match(Desk.relations.Stood, { day: decided.decided, cik, standing })
					.find({ cik, standing })
			}),
		"array"
	)
	.orderBy(["decided", "desc"])
	.take("count")

const decidedOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Decided, "decided")
	return r
		.match(Desk.relations.Decided, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const stoodOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Stood, "stood")
	return r
		.match(Desk.relations.Stood, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const targetsOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Target, "targets")
	return r
		.match(Desk.relations.Target, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const heldOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Held, "held")
	return r
		.match(Desk.relations.Held, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const purchasesOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Purchase, "purchases")
	return r
		.match(Desk.relations.Purchase, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const salesOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Sale, "sales")
	return r
		.match(Desk.relations.Sale, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const partsOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Part, "parts")
	return r
		.match(Desk.relations.Part, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const pairedOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Paired, "paired")
	return r
		.match(Desk.relations.Paired, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const namesOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Names, "names")
	return r
		.match(Desk.relations.Names, row)
		.where(g.Logic.eq(row.day, g.param("day", TradingDay)))
		.find(row)
})

const claimsOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Claim, "claims")
	return r
		.match(Desk.relations.Claim, row)
		.where(g.Logic.eq(row.on, g.param("day", TradingDay)))
		.find(row)
})

const placedOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Placed, "placed")
	return r
		.match(Desk.relations.Placed, row)
		.where(g.Logic.eq(row.on, g.param("day", TradingDay)))
		.find(row)
})

const awaitingOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Awaiting, "awaiting")
	return r
		.match(Desk.relations.Awaiting, row)
		.where(g.Logic.eq(row.on, g.param("day", TradingDay)))
		.find(row)
})

const refusedOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Refused, "refused")
	return r
		.match(Desk.relations.Refused, row)
		.where(g.Logic.eq(row.on, g.param("day", TradingDay)))
		.find(row)
})

const mailedOn = g.query(Desk).rule((r) => {
	const row = g.v(Desk.relations.Mailed, "mailed")
	return r
		.match(Desk.relations.Mailed, row)
		.where(g.Logic.eq(row.on, g.param("day", TradingDay)))
		.find(row)
})

const oneDay = g.query(Desk).reads({
	decided: decidedOn,
	stood: stoodOn,
	targets: targetsOn,
	held: heldOn,
	purchases: purchasesOn,
	sales: salesOn,
	parts: partsOn,
	names: namesOn,
	paired: pairedOn,
	claims: claimsOn,
	placed: placedOn,
	awaiting: awaitingOn,
	refused: refusedOn,
	mailed: mailedOn
})

const unrecorded = g
	.query(Desk)
	.rule((r) => {
		const { order, on, cik, side, part } = g.v(Desk.relations.Placed, "placed")
		return r
			.match(Desk.relations.Placed, { order, on, cik, side, part })
			.where(g.Logic.and([g.Logic.eq(side, "sell"), r.not(Desk.relations.Sold, { order })]))
			.find({ order, on, day: g.Time.epochDay(on), cik, part })
	})
	.attach(
		"names",
		(placed) =>
			g.query(Desk).rule((r) => {
				const { lot, shares } = g.v(Desk.relations.Names, "names")
				return r
					.match(Desk.relations.Names, {
						day: placed.on,
						cik: placed.cik,
						part: placed.part,
						lot,
						shares
					})
					.find({ lot, shares })
			}),
		"array"
	)

const awaiting = g.query(Desk).rule((r) => {
	const { approval, on, cik, side, part } = g.v(Desk.relations.Awaiting, "awaiting")
	return r
		.match(Desk.relations.Awaiting, { approval, on, cik, side, part })
		.where(r.not(Desk.relations.Placed, { on, cik, side, part }))
		.find({ approval, on, day: g.Time.epochDay(on), cik, side, part })
})

const runs = g
	.query(Desk)
	.rule((r) => {
		const { at, day } = g.v(Desk.relations.Run, "run")
		return r
			.match(Desk.relations.Run, { at, day })
			.where(g.Logic.ge(day, g.param("since", g.date)))
			.find({ at, day: g.Time.epochDay(day) })
	})
	.attach(
		"finished",
		(run) =>
			g.query(Desk).rule((r) => {
				const { outcome } = g.v(Desk.relations.Finished, "finished")
				return r.match(Desk.relations.Finished, { at: run.at, outcome }).find({ outcome })
			}),
		"array"
	)

const totals = g.query(Desk).rule((r) => {
	const { day, at, edition, refresh, total, solve, verdict, standings, purchases, sales } = g.v(
		Desk.relations.Decided,
		"decided"
	)
	return r
		.match(Desk.relations.Decided, {
			day,
			at,
			edition,
			refresh,
			total,
			solve,
			verdict,
			standings,
			purchases,
			sales
		})
		.where(g.Logic.ge(day, g.param("since", TradingDay)))
		.find({ day: g.Time.epochDay(day), total, solve, verdict })
})

const grants = g.query(Desk).reads(
	g.rowsOf(Desk, {
		grants: Desk.relations.Grant,
		secrets: Desk.relations.ClientSecret,
		scopes: Desk.relations.GrantedScope
	})
)

/**
 * The bot's login: the keeper, which begins and finishes runs, decides days, claims and answers parts, records the log,
 * marks emails sent and keeps the grants; and every read a run makes, each answered at its call.
 */
export const Bot = g.login(Desk, "bot", [Keeper], {
	connections: 6,
	sla: { millis: 30_000 },
	workload: [
		g.workload(Keeper, {
			begin,
			finish,
			decide,
			claim,
			answer,
			record,
			mail,
			grant,
			history: g.answered(history),
			memberships: g.answered(memberships),
			day: g.answered(oneDay),
			unrecorded: g.answered(unrecorded),
			awaiting: g.answered(awaiting),
			runs: g.answered(runs),
			totals: g.answered(totals),
			grants: g.answered(grants),
			editions: g.answered(editions),
			edition: g.answered(oneEdition),
			refreshes: g.answered(refreshes),
			refreshSnapshot: g.answered(refreshSnapshot),
			facts: g.answered(facts)
		})
	]
})
