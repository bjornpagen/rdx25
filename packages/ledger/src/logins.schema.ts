import * as g from "@bjornpagen/grizzle/schema"
import { Account } from "#account.schema.ts"
import { Config, EditionNo } from "#config.schema.ts"
import { Side, Server, Desk, TradingDay } from "#desk.schema.ts"
import { Cik, Instant } from "#domains.schema.ts"
import { RefreshDay, Sec } from "#sec.schema.ts"

export const editions = g.snapshot("editions", Config).bodies((q) => ({
	editions: q.scans(Config.relations.Edition).rule((r) => {
		const { row } = r.vars({ row: Config.relations.Edition })
		return r.atom(Config.relations.Edition, row).project(row)
	})
}))

export const oneEdition = g
	.snapshot("oneEdition", Config)
	.params({ edition: EditionNo })
	.bodies((q, params) => ({
		trading: q.rule((r) => {
			const row = r.vars({ trading: Config.relations.Trading }).trading
			return r
				.atom(Config.relations.Trading, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		decision: q.rule((r) => {
			const row = r.vars({ decision: Config.relations.Decision }).decision
			return r
				.atom(Config.relations.Decision, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		indexRule: q.rule((r) => {
			const row = r.vars({ indexRule: Config.relations.IndexRule }).indexRule
			return r
				.atom(Config.relations.IndexRule, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		operations: q.rule((r) => {
			const row = r.vars({ operations: Config.relations.Operations }).operations
			return r
				.atom(Config.relations.Operations, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		alerts: q.rule((r) => {
			const row = r.vars({ alerts: Config.relations.Alerts }).alerts
			return r
				.atom(Config.relations.Alerts, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		sender: q.rule((r) => {
			const row = r.vars({ sender: Config.relations.Sender }).sender
			return r
				.atom(Config.relations.Sender, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		recipients: q.rule((r) => {
			const row = r.vars({ recipients: Config.relations.Recipient }).recipients
			return r
				.atom(Config.relations.Recipient, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		laws: q.rule((r) => {
			const row = r.vars({ laws: Config.relations.Law }).laws
			return r
				.atom(Config.relations.Law, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		candidates: q.rule((r) => {
			const row = r.vars({ candidates: Config.relations.Candidate }).candidates
			return r
				.atom(Config.relations.Candidate, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		identities: q.rule((r) => {
			const row = r.vars({ identities: Config.relations.Identity }).identities
			return r
				.atom(Config.relations.Identity, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		aliases: q.rule((r) => {
			const row = r.vars({ aliases: Config.relations.Alias }).aliases
			return r
				.atom(Config.relations.Alias, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		rdOverrides: q.rule((r) => {
			const row = r.vars({ rdOverrides: Config.relations.RdOverride }).rdOverrides
			return r
				.atom(Config.relations.RdOverride, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		rdConcepts: q.rule((r) => {
			const row = r.vars({ rdConcepts: Config.relations.RdConcept }).rdConcepts
			return r
				.atom(Config.relations.RdConcept, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		handIntensities: q.rule((r) => {
			const row = r.vars({ handIntensities: Config.relations.HandIntensity }).handIntensities
			return r
				.atom(Config.relations.HandIntensity, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		handShares: q.rule((r) => {
			const row = r.vars({ handShares: Config.relations.HandShares }).handShares
			return r
				.atom(Config.relations.HandShares, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		depositaries: q.rule((r) => {
			const row = r.vars({ depositaries: Config.relations.Depositary }).depositaries
			return r
				.atom(Config.relations.Depositary, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		}),
		listings: q.rule((r) => {
			const row = r.vars({ listings: Config.relations.Listing }).listings
			return r
				.atom(Config.relations.Listing, row)
				.select(g.eq(row.edition, params.edition))
				.project(row)
		})
	}))

export const facts = g.snapshot("facts", Account).bodies((q) => ({
	lastYearTax: q.scans(Account.relations.LastYearTax).rule((r) => {
		const { row } = r.vars({ row: Account.relations.LastYearTax })
		return r.atom(Account.relations.LastYearTax, row).project(row)
	}),
	withheld: q.scans(Account.relations.Withheld).rule((r) => {
		const { row } = r.vars({ row: Account.relations.Withheld })
		return r.atom(Account.relations.Withheld, row).project(row)
	}),
	carriedIn: q.scans(Account.relations.CarriedIn).rule((r) => {
		const { row } = r.vars({ row: Account.relations.CarriedIn })
		return r.atom(Account.relations.CarriedIn, row).project(row)
	}),
	realizedOutside: q.scans(Account.relations.RealizedOutside).rule((r) => {
		const { row } = r.vars({ row: Account.relations.RealizedOutside })
		return r.atom(Account.relations.RealizedOutside, row).project(row)
	}),
	dividends: q.scans(Account.relations.Dividends).rule((r) => {
		const { row } = r.vars({ row: Account.relations.Dividends })
		return r.atom(Account.relations.Dividends, row).project(row)
	}),
	roth: q.scans(Account.relations.Roth).rule((r) => {
		const { row } = r.vars({ row: Account.relations.Roth })
		return r.atom(Account.relations.Roth, row).project(row)
	}),
	ipoRequest: q.scans(Account.relations.IpoRequest).rule((r) => {
		const { row } = r.vars({ row: Account.relations.IpoRequest })
		return r.atom(Account.relations.IpoRequest, row).project(row)
	})
}))

export const refreshes = g.snapshot("refreshes", Sec).bodies((q) => ({
	refreshes: q.scans(Sec.relations.Refresh).rule((r) => {
		const { row } = r.vars({ row: Sec.relations.Refresh })
		return r.atom(Sec.relations.Refresh, row).project(row)
	})
}))

export const refreshSnapshot = g
	.snapshot("refreshSnapshot", Sec)
	.params({ refresh: RefreshDay })
	.bodies((q, params) => ({
		covers: q.rule((r) => {
			const row = r.vars({ cover: Sec.relations.CoverCount }).cover
			return r
				.atom(Sec.relations.CoverCount, row)
				.select(g.eq(row.refresh, params.refresh))
				.project(row)
		}),
		weighteds: q.rule((r) => {
			const row = r.vars({ weighted: Sec.relations.WeightedCount }).weighted
			return r
				.atom(Sec.relations.WeightedCount, row)
				.select(g.eq(row.refresh, params.refresh))
				.project(row)
		}),
		intensities: q.rule((r) => {
			const row = r.vars({ intensity: Sec.relations.AnnualIntensity }).intensity
			return r
				.atom(Sec.relations.AnnualIntensity, row)
				.select(g.eq(row.refresh, params.refresh))
				.project(row)
		})
	}))

export const history = g.snapshot("history", Desk).bodies((q) => ({
	bought: q.scans(Desk.relations.Bought).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.Bought })
		return r.atom(Desk.relations.Bought, row).project(row)
	}),
	adopted: q.scans(Desk.relations.Adopted).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.Adopted })
		return r.atom(Desk.relations.Adopted, row).project(row)
	}),
	splits: q.scans(Desk.relations.Split).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.Split })
		return r.atom(Desk.relations.Split, row).project(row)
	}),
	sold: q
		.scans(Desk.relations.Sold)
		.rule((r) => {
			const { tick, seq, order, day, cik, price, notional, fees, lots } = r.vars({
				sold: Desk.relations.Sold
			}).sold
			return r
				.atom(Desk.relations.Sold, { tick, seq, order, day, cik, price, notional, fees, lots })
				.project({ tick, seq, order, day: g.epochDay(day), cik, price, notional, fees })
		})
		.nest(
			{
				reliefs: (child, sale) =>
					child.rule((r) => {
						const { lot, shares } = r.vars({ relief: Desk.relations.Relief }).relief
						return r
							.atom(Desk.relations.Relief, { tick: sale.tick, seq: sale.seq, lot, shares })
							.project({ lot, shares })
					})
			},
			g.many
		)
}))

export const memberships = g
	.snapshot("memberships", Desk)
	.params({ through: TradingDay, count: g.natural })
	.bodies((q, params) => ({
		memberships: q
			.scans(Desk.relations.Decided)
			.rule((r) => {
				const { day, at, edition, refresh, total, solve, verdict, standings, purchases, sales } =
					r.vars({ decided: Desk.relations.Decided }).decided
				return r
					.atom(Desk.relations.Decided, {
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
					.select(g.le(day, params.through))
					.project({ decided: day, day: g.epochDay(day) })
			})
			.nest(
				{
					standings: (child, decided) =>
						child.rule((r) => {
							const { cik, standing } = r.vars({ stood: Desk.relations.Stood }).stood
							return r
								.atom(Desk.relations.Stood, { day: decided.decided, cik, standing })
								.project({ cik, standing })
						})
				},
				g.many
			)
			.orderBy((h) => [g.desc(h.decided)])
			.take(params.count)
	}))

export const oneDay = g
	.snapshot("oneDay", Desk)
	.params({ day: TradingDay })
	.bodies((q, params) => ({
		decided: q.rule((r) => {
			const row = r.vars({ decided: Desk.relations.Decided }).decided
			return r.atom(Desk.relations.Decided, row).select(g.eq(row.day, params.day)).project(row)
		}),
		stood: q.rule((r) => {
			const row = r.vars({ stood: Desk.relations.Stood }).stood
			return r.atom(Desk.relations.Stood, row).select(g.eq(row.day, params.day)).project(row)
		}),
		targets: q.rule((r) => {
			const row = r.vars({ targets: Desk.relations.Target }).targets
			return r.atom(Desk.relations.Target, row).select(g.eq(row.day, params.day)).project(row)
		}),
		held: q.rule((r) => {
			const row = r.vars({ held: Desk.relations.Held }).held
			return r.atom(Desk.relations.Held, row).select(g.eq(row.day, params.day)).project(row)
		}),
		purchases: q.rule((r) => {
			const row = r.vars({ purchases: Desk.relations.Purchase }).purchases
			return r.atom(Desk.relations.Purchase, row).select(g.eq(row.day, params.day)).project(row)
		}),
		sales: q.rule((r) => {
			const row = r.vars({ sales: Desk.relations.Sale }).sales
			return r.atom(Desk.relations.Sale, row).select(g.eq(row.day, params.day)).project(row)
		}),
		parts: q.rule((r) => {
			const row = r.vars({ parts: Desk.relations.Part }).parts
			return r.atom(Desk.relations.Part, row).select(g.eq(row.day, params.day)).project(row)
		}),
		names: q.rule((r) => {
			const row = r.vars({ names: Desk.relations.Names }).names
			return r.atom(Desk.relations.Names, row).select(g.eq(row.day, params.day)).project(row)
		}),
		paired: q.rule((r) => {
			const row = r.vars({ paired: Desk.relations.Paired }).paired
			return r.atom(Desk.relations.Paired, row).select(g.eq(row.day, params.day)).project(row)
		}),
		claims: q.rule((r) => {
			const row = r.vars({ claims: Desk.relations.Claim }).claims
			return r.atom(Desk.relations.Claim, row).select(g.eq(row.on, params.day)).project(row)
		}),
		placed: q.rule((r) => {
			const row = r.vars({ placed: Desk.relations.Placed }).placed
			return r.atom(Desk.relations.Placed, row).select(g.eq(row.on, params.day)).project(row)
		}),
		awaiting: q.rule((r) => {
			const row = r.vars({ awaiting: Desk.relations.Awaiting }).awaiting
			return r.atom(Desk.relations.Awaiting, row).select(g.eq(row.on, params.day)).project(row)
		}),
		refused: q.rule((r) => {
			const row = r.vars({ refused: Desk.relations.Refused }).refused
			return r.atom(Desk.relations.Refused, row).select(g.eq(row.on, params.day)).project(row)
		}),
		mailed: q.rule((r) => {
			const row = r.vars({ mailed: Desk.relations.Mailed }).mailed
			return r.atom(Desk.relations.Mailed, row).select(g.eq(row.on, params.day)).project(row)
		})
	}))

export const unrecorded = g
	.query("unrecorded", Desk)
	.rule((r) => {
		const { order, on, cik, side, part } = r.vars({ placed: Desk.relations.Placed }).placed
		return r
			.atom(Desk.relations.Placed, { order, on, cik, side, part })
			.select(g.and(g.eq(side, Side.value.sell), r.antijoin(Desk.relations.Sold, { order })))
			.project({ order, on, day: g.epochDay(on), cik, part })
	})
	.nest(
		{
			names: (child, placed) =>
				child.rule((r) => {
					const { lot, shares } = r.vars({ names: Desk.relations.Names }).names
					return r
						.atom(Desk.relations.Names, {
							day: placed.on,
							cik: placed.cik,
							part: placed.part,
							lot,
							shares
						})
						.project({ lot, shares })
				})
		},
		g.many
	)

export const awaiting = g
	.query("awaiting", Desk)
	.scans(Desk.relations.Awaiting)
	.rule((r) => {
		const { approval, on, cik, side, part } = r.vars({ awaiting: Desk.relations.Awaiting }).awaiting
		return r
			.atom(Desk.relations.Awaiting, { approval, on, cik, side, part })
			.select(r.antijoin(Desk.relations.Placed, { on, cik, side, part }))
			.project({ approval, on, day: g.epochDay(on), cik, side, part })
	})

export const runs = g
	.query("runs", Desk)
	.scans(Desk.relations.Run)
	.params({ since: g.date })
	.rule((r, params) => {
		const { at, day } = r.vars({ run: Desk.relations.Run }).run
		return r
			.atom(Desk.relations.Run, { at, day })
			.select(g.ge(day, params.since))
			.project({ at, day: g.epochDay(day) })
	})
	.nest(
		{
			finished: (child, run) =>
				child.rule((r) => {
					const { outcome } = r.vars({ finished: Desk.relations.Finished }).finished
					return r.atom(Desk.relations.Finished, { at: run.at, outcome }).project({ outcome })
				})
		},
		g.many
	)

export const totals = g
	.query("totals", Desk)
	.scans(Desk.relations.Decided)
	.params({ since: TradingDay })
	.rule((r, params) => {
		const { day, at, edition, refresh, total, solve, verdict, standings, purchases, sales } =
			r.vars({ decided: Desk.relations.Decided }).decided
		return r
			.atom(Desk.relations.Decided, {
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
			.select(g.ge(day, params.since))
			.project({ day: g.epochDay(day), total, solve, verdict })
	})

export const grants = g.snapshot("grants", Desk).bodies((q) => ({
	grants: q.scans(Desk.relations.Grant).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.Grant })
		return r.atom(Desk.relations.Grant, row).project(row)
	}),
	secrets: q.scans(Desk.relations.ClientSecret).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.ClientSecret })
		return r.atom(Desk.relations.ClientSecret, row).project(row)
	}),
	scopes: q.scans(Desk.relations.GrantedScope).rule((r) => {
		const { row } = r.vars({ row: Desk.relations.GrantedScope })
		return r.atom(Desk.relations.GrantedScope, row).project(row)
	})
}))

export const edit = g.updateProgram(
	"edit",
	Account,
	g.call,
	g
		.transition(Account)
		.params({
			edition: g.tuplesOf(Account.relations.Edition),
			trading: g.tuplesOf(Account.relations.Trading),
			decision: g.tuplesOf(Account.relations.Decision),
			indexRule: g.tuplesOf(Account.relations.IndexRule),
			operations: g.tuplesOf(Account.relations.Operations),
			alerts: g.tuplesOf(Account.relations.Alerts),
			sender: g.tuplesOf(Account.relations.Sender),
			recipient: g.tuplesOf(Account.relations.Recipient),
			law: g.tuplesOf(Account.relations.Law),
			candidate: g.tuplesOf(Account.relations.Candidate),
			identity: g.tuplesOf(Account.relations.Identity),
			alias: g.tuplesOf(Account.relations.Alias),
			rdOverride: g.tuplesOf(Account.relations.RdOverride),
			rdConcept: g.tuplesOf(Account.relations.RdConcept),
			handIntensity: g.tuplesOf(Account.relations.HandIntensity),
			handShares: g.tuplesOf(Account.relations.HandShares),
			depositary: g.tuplesOf(Account.relations.Depositary),
			listing: g.tuplesOf(Account.relations.Listing)
		})
		.changes((u, p) => [
			u.insert(Account.relations.Edition, p.edition),
			u.insert(Account.relations.Trading, p.trading),
			u.insert(Account.relations.Decision, p.decision),
			u.insert(Account.relations.IndexRule, p.indexRule),
			u.insert(Account.relations.Operations, p.operations),
			u.insert(Account.relations.Alerts, p.alerts),
			u.insert(Account.relations.Sender, p.sender),
			u.insert(Account.relations.Recipient, p.recipient),
			u.insert(Account.relations.Law, p.law),
			u.insert(Account.relations.Candidate, p.candidate),
			u.insert(Account.relations.Identity, p.identity),
			u.insert(Account.relations.Alias, p.alias),
			u.insert(Account.relations.RdOverride, p.rdOverride),
			u.insert(Account.relations.RdConcept, p.rdConcept),
			u.insert(Account.relations.HandIntensity, p.handIntensity),
			u.insert(Account.relations.HandShares, p.handShares),
			u.insert(Account.relations.Depositary, p.depositary),
			u.insert(Account.relations.Listing, p.listing),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Account.relations.Edition)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Trading)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Decision)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.IndexRule)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Operations)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Alerts)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Sender)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Recipient)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Law)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Candidate)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Identity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Alias)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.RdOverride)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.RdConcept)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.HandIntensity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.HandShares)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Depositary)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Listing)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const state = g.updateProgram(
	"state",
	Account,
	g.call,
	g
		.transition(Account)
		.params({
			lastYearTax: g.tuplesOf(Account.relations.LastYearTax),
			withheld: g.tuplesOf(Account.relations.Withheld),
			carriedIn: g.tuplesOf(Account.relations.CarriedIn),
			realizedOutside: g.tuplesOf(Account.relations.RealizedOutside),
			dividends: g.tuplesOf(Account.relations.Dividends),
			roth: g.tuplesOf(Account.relations.Roth),
			ipoRequest: g.tuplesOf(Account.relations.IpoRequest)
		})
		.changes((u, p) => [
			u.insert(Account.relations.LastYearTax, p.lastYearTax),
			u.insert(Account.relations.Withheld, p.withheld),
			u.insert(Account.relations.CarriedIn, p.carriedIn),
			u.insert(Account.relations.RealizedOutside, p.realizedOutside),
			u.insert(Account.relations.Dividends, p.dividends),
			u.insert(Account.relations.Roth, p.roth),
			u.insert(Account.relations.IpoRequest, p.ipoRequest),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Account.relations.LastYearTax)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Withheld)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.CarriedIn)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.RealizedOutside)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Dividends)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.Roth)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Account.relations.IpoRequest)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const oneRefresh = g.updateProgram(
	"publishRefresh",
	Sec,
	g.call,
	g
		.transition(Sec)
		.params({
			refresh: g.tuplesOf(Sec.relations.Refresh),
			fetched: g.tuplesOf(Sec.relations.Fetched),
			coverCount: g.tuplesOf(Sec.relations.CoverCount),
			weightedCount: g.tuplesOf(Sec.relations.WeightedCount),
			annualIntensity: g.tuplesOf(Sec.relations.AnnualIntensity),
			spanned: g.tuplesOf(Sec.relations.Spanned),
			stated: g.tuplesOf(Sec.relations.Stated)
		})
		.changes((u, p) => [
			u.insert(Sec.relations.Refresh, p.refresh),
			u.insert(Sec.relations.Fetched, p.fetched),
			u.insert(Sec.relations.CoverCount, p.coverCount),
			u.insert(Sec.relations.WeightedCount, p.weightedCount),
			u.insert(Sec.relations.AnnualIntensity, p.annualIntensity),
			u.insert(Sec.relations.Spanned, p.spanned),
			u.insert(Sec.relations.Stated, p.stated),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Sec.relations.Refresh)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.Fetched)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.CoverCount)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.WeightedCount)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.AnnualIntensity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.Spanned)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Sec.relations.Stated)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const begin = g.updateProgram(
	"begin",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({ run: g.tuplesOf(Desk.relations.Run) })
		.changes((u, p) => [u.insert(Desk.relations.Run, p.run)]),
	[],
	[],
	() => []
)

export const finish = g.updateProgram(
	"finish",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({ finished: g.tuplesOf(Desk.relations.Finished) })
		.changes((u, p) => [
			u.insert(Desk.relations.Finished, p.finished),
			u.readBack("changes", (q) =>
				q.rule((r) => {
					const added = g.added(Desk.relations.Finished)
					const { row } = r.vars({ row: added })
					return r.atom(added, row).project({ changed: g.bool.of(true) })
				})
			)
		]),
	[],
	[],
	() => []
)

export const decide = g.updateProgram(
	"decide",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({
			decided: g.tuplesOf(Desk.relations.Decided),
			stood: g.tuplesOf(Desk.relations.Stood),
			target: g.tuplesOf(Desk.relations.Target),
			held: g.tuplesOf(Desk.relations.Held),
			purchase: g.tuplesOf(Desk.relations.Purchase),
			sale: g.tuplesOf(Desk.relations.Sale),
			part: g.tuplesOf(Desk.relations.Part),
			names: g.tuplesOf(Desk.relations.Names),
			paired: g.tuplesOf(Desk.relations.Paired)
		})
		.changes((u, p) => [
			u.insert(Desk.relations.Decided, p.decided),
			u.insert(Desk.relations.Stood, p.stood),
			u.insert(Desk.relations.Target, p.target),
			u.insert(Desk.relations.Held, p.held),
			u.insert(Desk.relations.Purchase, p.purchase),
			u.insert(Desk.relations.Sale, p.sale),
			u.insert(Desk.relations.Part, p.part),
			u.insert(Desk.relations.Names, p.names),
			u.insert(Desk.relations.Paired, p.paired),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Desk.relations.Decided)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Stood)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Target)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Held)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Purchase)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Sale)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Part)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Names)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Paired)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const claim = g.updateProgram(
	"claim",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({ on: TradingDay, cik: Cik, side: Side.one, part: g.natural, holder: Instant })
		.changes((u, p) => [
			u.insert(Desk.relations.Claim, (r) =>
				r.project({ on: p.on, cik: p.cik, side: p.side, part: p.part, holder: p.holder })
			),
			u.readBack("claim", (q) =>
				q.rule((r) => {
					const { row } = r.vars({ row: Desk.relations.Claim })
					return r
						.atom(Desk.relations.Claim, {
							on: p.on,
							cik: p.cik,
							side: p.side,
							part: p.part,
							holder: row.holder
						})
						.project({ holder: row.holder })
				})
			)
		]),
	[],
	[],
	() => []
)

export const answer = g.updateProgram(
	"answer",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({
			placed: g.tuplesOf(Desk.relations.Placed),
			awaiting: g.tuplesOf(Desk.relations.Awaiting),
			refused: g.tuplesOf(Desk.relations.Refused)
		})
		.changes((u, p) => [
			u.insert(Desk.relations.Placed, p.placed),
			u.insert(Desk.relations.Awaiting, p.awaiting),
			u.insert(Desk.relations.Refused, p.refused),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Desk.relations.Placed)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Awaiting)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Refused)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const record = g.updateProgram(
	"record",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({
			issuer: g.tuplesOf(Desk.relations.Issuer),
			tick: g.tuplesOf(Desk.relations.Tick),
			event: g.tuplesOf(Desk.relations.Event),
			bought: g.tuplesOf(Desk.relations.Bought),
			sold: g.tuplesOf(Desk.relations.Sold),
			relief: g.tuplesOf(Desk.relations.Relief),
			adopted: g.tuplesOf(Desk.relations.Adopted),
			lot: g.tuplesOf(Desk.relations.Lot),
			split: g.tuplesOf(Desk.relations.Split)
		})
		.changes((u, p) => [
			u.insert(Desk.relations.Issuer, p.issuer),
			u.insert(Desk.relations.Tick, p.tick),
			u.insert(Desk.relations.Event, p.event),
			u.insert(Desk.relations.Bought, p.bought),
			u.insert(Desk.relations.Sold, p.sold),
			u.insert(Desk.relations.Relief, p.relief),
			u.insert(Desk.relations.Adopted, p.adopted),
			u.insert(Desk.relations.Lot, p.lot),
			u.insert(Desk.relations.Split, p.split),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = g.added(Desk.relations.Issuer)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Tick)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Event)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Bought)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Sold)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Relief)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Adopted)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Lot)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
					.rule((r) => {
						const added = g.added(Desk.relations.Split)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: g.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const mail = g.updateProgram(
	"mail",
	Desk,
	g.call,
	g
		.transition(Desk)
		.params({ mailed: g.tuplesOf(Desk.relations.Mailed) })
		.changes((u, p) => [
			u.insert(Desk.relations.Mailed, p.mailed),
			u.readBack("changes", (q) =>
				q.rule((r) => {
					const added = g.added(Desk.relations.Mailed)
					const { row } = r.vars({ row: added })
					return r.atom(added, row).project({ changed: g.bool.of(true) })
				})
			)
		]),
	[],
	[],
	() => []
)

export const grant = g.updateProgram(
	"grant",
	Desk,
	g.call,
	g.sequential(
		g
			.transition(Desk)
			.params({ server: Server.one })
			.changes((u, p) => [
				u.delete(Desk.relations.ClientSecret, (r) => {
					const { row } = r.vars({ row: Desk.relations.ClientSecret })
					return r
						.atom(Desk.relations.ClientSecret, row)
						.select(g.eq(row.server, p.server))
						.project({ server: row.server })
				}),
				u.delete(Desk.relations.GrantedScope, (r) => {
					const { row } = r.vars({ row: Desk.relations.GrantedScope })
					return r
						.atom(Desk.relations.GrantedScope, row)
						.select(g.eq(row.server, p.server))
						.project({ server: row.server, scope: row.scope })
				})
			]),
		g
			.transition(Desk)
			.params({
				grant: g.tuplesOf(Desk.relations.Grant),
				clientSecret: g.tuplesOf(Desk.relations.ClientSecret),
				grantedScope: g.tuplesOf(Desk.relations.GrantedScope)
			})
			.changes((u, p) => [
				u.put(Desk.relations.Grant, p.grant),
				u.insert(Desk.relations.ClientSecret, p.clientSecret),
				u.insert(Desk.relations.GrantedScope, p.grantedScope)
			])
	),
	[],
	[],
	() => []
)

export const editorPrincipal = g.principal(
	"editor",
	Account,
	[],
	[editions, oneEdition, facts],
	[edit, state],
	[],
	[],
	[
		g.policy(Account.relations.Alerts, g.allTuples),
		g.policy(Account.relations.Alias, g.allTuples),
		g.policy(Account.relations.Candidate, g.allTuples),
		g.policy(Account.relations.CarriedIn, g.allTuples),
		g.policy(Account.relations.Decision, g.allTuples),
		g.policy(Account.relations.Depositary, g.allTuples),
		g.policy(Account.relations.Dividends, g.allTuples),
		g.policy(Account.relations.Edition, g.allTuples),
		g.policy(Account.relations.HandIntensity, g.allTuples),
		g.policy(Account.relations.HandShares, g.allTuples),
		g.policy(Account.relations.Identity, g.allTuples),
		g.policy(Account.relations.IndexRule, g.allTuples),
		g.policy(Account.relations.IpoRequest, g.allTuples),
		g.policy(Account.relations.LastYearTax, g.allTuples),
		g.policy(Account.relations.Law, g.allTuples),
		g.policy(Account.relations.Listing, g.allTuples),
		g.policy(Account.relations.Operations, g.allTuples),
		g.policy(Account.relations.RdConcept, g.allTuples),
		g.policy(Account.relations.RdOverride, g.allTuples),
		g.policy(Account.relations.RealizedOutside, g.allTuples),
		g.policy(Account.relations.Recipient, g.allTuples),
		g.policy(Account.relations.Roth, g.allTuples),
		g.policy(Account.relations.Sender, g.allTuples),
		g.policy(Account.relations.Trading, g.allTuples),
		g.policy(Account.relations.Withheld, g.allTuples)
	],
	[],
	[]
)
export const Owner = g.loginRole("owner", Desk, [editorPrincipal], 4, 30_000)

export const refresherPrincipal = g.principal(
	"refresher",
	Sec,
	[],
	[refreshes, editions, oneEdition],
	[oneRefresh],
	[],
	[],
	[
		g.policy(Sec.relations.Alerts, g.allTuples),
		g.policy(Sec.relations.Alias, g.allTuples),
		g.policy(Sec.relations.AnnualIntensity, g.allTuples),
		g.policy(Sec.relations.Candidate, g.allTuples),
		g.policy(Sec.relations.CoverCount, g.allTuples),
		g.policy(Sec.relations.Decision, g.allTuples),
		g.policy(Sec.relations.Depositary, g.allTuples),
		g.policy(Sec.relations.Edition, g.allTuples),
		g.policy(Sec.relations.Fetched, g.allTuples),
		g.policy(Sec.relations.HandIntensity, g.allTuples),
		g.policy(Sec.relations.HandShares, g.allTuples),
		g.policy(Sec.relations.Identity, g.allTuples),
		g.policy(Sec.relations.IndexRule, g.allTuples),
		g.policy(Sec.relations.Law, g.allTuples),
		g.policy(Sec.relations.Listing, g.allTuples),
		g.policy(Sec.relations.Operations, g.allTuples),
		g.policy(Sec.relations.RdConcept, g.allTuples),
		g.policy(Sec.relations.RdOverride, g.allTuples),
		g.policy(Sec.relations.Recipient, g.allTuples),
		g.policy(Sec.relations.Refresh, g.allTuples),
		g.policy(Sec.relations.Sender, g.allTuples),
		g.policy(Sec.relations.Spanned, g.allTuples),
		g.policy(Sec.relations.Stated, g.allTuples),
		g.policy(Sec.relations.Trading, g.allTuples),
		g.policy(Sec.relations.WeightedCount, g.allTuples)
	],
	[],
	[]
)
export const Refreshing = g.loginRole("refresh", Desk, [refresherPrincipal], 2, 60_000)

export const keeperPrincipal = g.principal(
	"keeper",
	Desk,
	[],
	[
		history,
		memberships,
		oneDay,
		unrecorded,
		awaiting,
		runs,
		totals,
		grants,
		editions,
		oneEdition,
		refreshes,
		refreshSnapshot,
		facts
	],
	[begin, finish, decide, claim, answer, record, mail, grant],
	[],
	[],
	[
		g.policy(Desk.relations.Adopted, g.allTuples),
		g.policy(Desk.relations.Alerts, g.allTuples),
		g.policy(Desk.relations.Alias, g.allTuples),
		g.policy(Desk.relations.AnnualIntensity, g.allTuples),
		g.policy(Desk.relations.Awaiting, g.allTuples),
		g.policy(Desk.relations.Bought, g.allTuples),
		g.policy(Desk.relations.Candidate, g.allTuples),
		g.policy(Desk.relations.CarriedIn, g.allTuples),
		g.policy(Desk.relations.Claim, g.allTuples),
		g.policy(Desk.relations.ClientSecret, g.allTuples),
		g.policy(Desk.relations.CoverCount, g.allTuples),
		g.policy(Desk.relations.Decided, g.allTuples),
		g.policy(Desk.relations.Decision, g.allTuples),
		g.policy(Desk.relations.Depositary, g.allTuples),
		g.policy(Desk.relations.Dividends, g.allTuples),
		g.policy(Desk.relations.Edition, g.allTuples),
		g.policy(Desk.relations.Event, g.allTuples),
		g.policy(Desk.relations.Finished, g.allTuples),
		g.policy(Desk.relations.Grant, g.allTuples),
		g.policy(Desk.relations.GrantedScope, g.allTuples),
		g.policy(Desk.relations.HandIntensity, g.allTuples),
		g.policy(Desk.relations.HandShares, g.allTuples),
		g.policy(Desk.relations.Held, g.allTuples),
		g.policy(Desk.relations.Identity, g.allTuples),
		g.policy(Desk.relations.IndexRule, g.allTuples),
		g.policy(Desk.relations.IpoRequest, g.allTuples),
		g.policy(Desk.relations.Issuer, g.allTuples),
		g.policy(Desk.relations.LastYearTax, g.allTuples),
		g.policy(Desk.relations.Law, g.allTuples),
		g.policy(Desk.relations.Listing, g.allTuples),
		g.policy(Desk.relations.Lot, g.allTuples),
		g.policy(Desk.relations.Mailed, g.allTuples),
		g.policy(Desk.relations.Names, g.allTuples),
		g.policy(Desk.relations.Operations, g.allTuples),
		g.policy(Desk.relations.Paired, g.allTuples),
		g.policy(Desk.relations.Part, g.allTuples),
		g.policy(Desk.relations.Placed, g.allTuples),
		g.policy(Desk.relations.Purchase, g.allTuples),
		g.policy(Desk.relations.RdConcept, g.allTuples),
		g.policy(Desk.relations.RdOverride, g.allTuples),
		g.policy(Desk.relations.RealizedOutside, g.allTuples),
		g.policy(Desk.relations.Recipient, g.allTuples),
		g.policy(Desk.relations.Refresh, g.allTuples),
		g.policy(Desk.relations.Refused, g.allTuples),
		g.policy(Desk.relations.Relief, g.allTuples),
		g.policy(Desk.relations.Roth, g.allTuples),
		g.policy(Desk.relations.Run, g.allTuples),
		g.policy(Desk.relations.Sale, g.allTuples),
		g.policy(Desk.relations.Sender, g.allTuples),
		g.policy(Desk.relations.Sold, g.allTuples),
		g.policy(Desk.relations.Split, g.allTuples),
		g.policy(Desk.relations.Stood, g.allTuples),
		g.policy(Desk.relations.Target, g.allTuples),
		g.policy(Desk.relations.Tick, g.allTuples),
		g.policy(Desk.relations.Trading, g.allTuples),
		g.policy(Desk.relations.WeightedCount, g.allTuples),
		g.policy(Desk.relations.Withheld, g.allTuples)
	],
	[],
	[]
)
export const Bot = g.loginRole("bot", Desk, [keeperPrincipal], 6, 30_000)
