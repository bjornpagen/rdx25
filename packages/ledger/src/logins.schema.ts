import * as gSchema from "@bjornpagen/grizzle/schema"
import { Account } from "#account.schema.ts"
import { Config, EditionNo } from "#config.schema.ts"
import { Side, Server, Desk, TradingDay } from "#desk.schema.ts"
import { Cik, Instant } from "#domains.schema.ts"
import { RefreshDay, Sec } from "#sec.schema.ts"

export const editions = gSchema.snapshot("editions", Config).bodies((q) => ({
	editions: q.scans(Config.relations.Edition).rule((r) => {
		const { row } = r.vars({ row: Config.relations.Edition })
		return r.atom(Config.relations.Edition, row).project(row)
	})
}))

export const oneEdition = gSchema
	.snapshot("oneEdition", Config)
	.params({ edition: EditionNo })
	.bodies((q, params) => ({
		trading: q.rule((r) => {
			const row = r.vars({ trading: Config.relations.Trading }).trading
			return r
				.atom(Config.relations.Trading, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		decision: q.rule((r) => {
			const row = r.vars({ decision: Config.relations.Decision }).decision
			return r
				.atom(Config.relations.Decision, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		indexRule: q.rule((r) => {
			const row = r.vars({ indexRule: Config.relations.IndexRule }).indexRule
			return r
				.atom(Config.relations.IndexRule, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		operations: q.rule((r) => {
			const row = r.vars({ operations: Config.relations.Operations }).operations
			return r
				.atom(Config.relations.Operations, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		alerts: q.rule((r) => {
			const row = r.vars({ alerts: Config.relations.Alerts }).alerts
			return r
				.atom(Config.relations.Alerts, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		sender: q.rule((r) => {
			const row = r.vars({ sender: Config.relations.Sender }).sender
			return r
				.atom(Config.relations.Sender, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		recipients: q.rule((r) => {
			const row = r.vars({ recipients: Config.relations.Recipient }).recipients
			return r
				.atom(Config.relations.Recipient, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		laws: q.rule((r) => {
			const row = r.vars({ laws: Config.relations.Law }).laws
			return r
				.atom(Config.relations.Law, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		candidates: q.rule((r) => {
			const row = r.vars({ candidates: Config.relations.Candidate }).candidates
			return r
				.atom(Config.relations.Candidate, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		identities: q.rule((r) => {
			const row = r.vars({ identities: Config.relations.Identity }).identities
			return r
				.atom(Config.relations.Identity, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		aliases: q.rule((r) => {
			const row = r.vars({ aliases: Config.relations.Alias }).aliases
			return r
				.atom(Config.relations.Alias, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		rdOverrides: q.rule((r) => {
			const row = r.vars({ rdOverrides: Config.relations.RdOverride }).rdOverrides
			return r
				.atom(Config.relations.RdOverride, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		rdConcepts: q.rule((r) => {
			const row = r.vars({ rdConcepts: Config.relations.RdConcept }).rdConcepts
			return r
				.atom(Config.relations.RdConcept, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		handIntensities: q.rule((r) => {
			const row = r.vars({ handIntensities: Config.relations.HandIntensity }).handIntensities
			return r
				.atom(Config.relations.HandIntensity, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		handShares: q.rule((r) => {
			const row = r.vars({ handShares: Config.relations.HandShares }).handShares
			return r
				.atom(Config.relations.HandShares, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		depositaries: q.rule((r) => {
			const row = r.vars({ depositaries: Config.relations.Depositary }).depositaries
			return r
				.atom(Config.relations.Depositary, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		}),
		listings: q.rule((r) => {
			const row = r.vars({ listings: Config.relations.Listing }).listings
			return r
				.atom(Config.relations.Listing, row)
				.select(gSchema.eq(row.edition, params.edition))
				.project(row)
		})
	}))

export const facts = gSchema.snapshot("facts", Account).bodies((q) => ({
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

export const refreshes = gSchema.snapshot("refreshes", Sec).bodies((q) => ({
	refreshes: q.scans(Sec.relations.Refresh).rule((r) => {
		const { row } = r.vars({ row: Sec.relations.Refresh })
		return r.atom(Sec.relations.Refresh, row).project(row)
	})
}))

export const refreshSnapshot = gSchema
	.snapshot("refreshSnapshot", Sec)
	.params({ refresh: RefreshDay })
	.bodies((q, params) => ({
		covers: q.rule((r) => {
			const row = r.vars({ cover: Sec.relations.CoverCount }).cover
			return r
				.atom(Sec.relations.CoverCount, row)
				.select(gSchema.eq(row.refresh, params.refresh))
				.project(row)
		}),
		weighteds: q.rule((r) => {
			const row = r.vars({ weighted: Sec.relations.WeightedCount }).weighted
			return r
				.atom(Sec.relations.WeightedCount, row)
				.select(gSchema.eq(row.refresh, params.refresh))
				.project(row)
		}),
		intensities: q.rule((r) => {
			const row = r.vars({ intensity: Sec.relations.AnnualIntensity }).intensity
			return r
				.atom(Sec.relations.AnnualIntensity, row)
				.select(gSchema.eq(row.refresh, params.refresh))
				.project(row)
		})
	}))

export const history = gSchema.snapshot("history", Desk).bodies((q) => ({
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
				.project({ tick, seq, order, day: gSchema.epochDay(day), cik, price, notional, fees })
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
			gSchema.many
		)
}))

export const memberships = gSchema
	.snapshot("memberships", Desk)
	.params({ through: TradingDay, count: gSchema.natural })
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
					.select(gSchema.le(day, params.through))
					.project({ decided: day, day: gSchema.epochDay(day) })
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
				gSchema.many
			)
			.orderBy((h) => [gSchema.desc(h.decided)])
			.take(params.count)
	}))

export const oneDay = gSchema
	.snapshot("oneDay", Desk)
	.params({ day: TradingDay })
	.bodies((q, params) => ({
		decided: q.rule((r) => {
			const row = r.vars({ decided: Desk.relations.Decided }).decided
			return r
				.atom(Desk.relations.Decided, row)
				.select(gSchema.eq(row.day, params.day))
				.project(row)
		}),
		stood: q.rule((r) => {
			const row = r.vars({ stood: Desk.relations.Stood }).stood
			return r.atom(Desk.relations.Stood, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		targets: q.rule((r) => {
			const row = r.vars({ targets: Desk.relations.Target }).targets
			return r.atom(Desk.relations.Target, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		held: q.rule((r) => {
			const row = r.vars({ held: Desk.relations.Held }).held
			return r.atom(Desk.relations.Held, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		purchases: q.rule((r) => {
			const row = r.vars({ purchases: Desk.relations.Purchase }).purchases
			return r
				.atom(Desk.relations.Purchase, row)
				.select(gSchema.eq(row.day, params.day))
				.project(row)
		}),
		sales: q.rule((r) => {
			const row = r.vars({ sales: Desk.relations.Sale }).sales
			return r.atom(Desk.relations.Sale, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		parts: q.rule((r) => {
			const row = r.vars({ parts: Desk.relations.Part }).parts
			return r.atom(Desk.relations.Part, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		names: q.rule((r) => {
			const row = r.vars({ names: Desk.relations.Names }).names
			return r.atom(Desk.relations.Names, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		paired: q.rule((r) => {
			const row = r.vars({ paired: Desk.relations.Paired }).paired
			return r.atom(Desk.relations.Paired, row).select(gSchema.eq(row.day, params.day)).project(row)
		}),
		claims: q.rule((r) => {
			const row = r.vars({ claims: Desk.relations.Claim }).claims
			return r.atom(Desk.relations.Claim, row).select(gSchema.eq(row.on, params.day)).project(row)
		}),
		placed: q.rule((r) => {
			const row = r.vars({ placed: Desk.relations.Placed }).placed
			return r.atom(Desk.relations.Placed, row).select(gSchema.eq(row.on, params.day)).project(row)
		}),
		awaiting: q.rule((r) => {
			const row = r.vars({ awaiting: Desk.relations.Awaiting }).awaiting
			return r
				.atom(Desk.relations.Awaiting, row)
				.select(gSchema.eq(row.on, params.day))
				.project(row)
		}),
		refused: q.rule((r) => {
			const row = r.vars({ refused: Desk.relations.Refused }).refused
			return r.atom(Desk.relations.Refused, row).select(gSchema.eq(row.on, params.day)).project(row)
		}),
		mailed: q.rule((r) => {
			const row = r.vars({ mailed: Desk.relations.Mailed }).mailed
			return r.atom(Desk.relations.Mailed, row).select(gSchema.eq(row.on, params.day)).project(row)
		})
	}))

export const unrecorded = gSchema
	.query("unrecorded", Desk)
	.rule((r) => {
		const { order, on, cik, side, part } = r.vars({ placed: Desk.relations.Placed }).placed
		return r
			.atom(Desk.relations.Placed, { order, on, cik, side, part })
			.select(
				gSchema.and(gSchema.eq(side, Side.value.sell), r.antijoin(Desk.relations.Sold, { order }))
			)
			.project({ order, on, day: gSchema.epochDay(on), cik, part })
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
		gSchema.many
	)

export const awaiting = gSchema
	.query("awaiting", Desk)
	.scans(Desk.relations.Awaiting)
	.rule((r) => {
		const { approval, on, cik, side, part } = r.vars({ awaiting: Desk.relations.Awaiting }).awaiting
		return r
			.atom(Desk.relations.Awaiting, { approval, on, cik, side, part })
			.select(r.antijoin(Desk.relations.Placed, { on, cik, side, part }))
			.project({ approval, on, day: gSchema.epochDay(on), cik, side, part })
	})

export const runs = gSchema
	.query("runs", Desk)
	.scans(Desk.relations.Run)
	.params({ since: gSchema.date })
	.rule((r, params) => {
		const { at, day } = r.vars({ run: Desk.relations.Run }).run
		return r
			.atom(Desk.relations.Run, { at, day })
			.select(gSchema.ge(day, params.since))
			.project({ at, day: gSchema.epochDay(day) })
	})
	.nest(
		{
			finished: (child, run) =>
				child.rule((r) => {
					const { outcome } = r.vars({ finished: Desk.relations.Finished }).finished
					return r.atom(Desk.relations.Finished, { at: run.at, outcome }).project({ outcome })
				})
		},
		gSchema.many
	)

export const totals = gSchema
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
			.select(gSchema.ge(day, params.since))
			.project({ day: gSchema.epochDay(day), total, solve, verdict })
	})

export const grants = gSchema.snapshot("grants", Desk).bodies((q) => ({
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

export const edit = gSchema.updateProgram(
	"edit",
	Account,
	gSchema.call,
	gSchema
		.transition(Account)
		.params({
			edition: gSchema.tuplesOf(Account.relations.Edition),
			trading: gSchema.tuplesOf(Account.relations.Trading),
			decision: gSchema.tuplesOf(Account.relations.Decision),
			indexRule: gSchema.tuplesOf(Account.relations.IndexRule),
			operations: gSchema.tuplesOf(Account.relations.Operations),
			alerts: gSchema.tuplesOf(Account.relations.Alerts),
			sender: gSchema.tuplesOf(Account.relations.Sender),
			recipient: gSchema.tuplesOf(Account.relations.Recipient),
			law: gSchema.tuplesOf(Account.relations.Law),
			candidate: gSchema.tuplesOf(Account.relations.Candidate),
			identity: gSchema.tuplesOf(Account.relations.Identity),
			alias: gSchema.tuplesOf(Account.relations.Alias),
			rdOverride: gSchema.tuplesOf(Account.relations.RdOverride),
			rdConcept: gSchema.tuplesOf(Account.relations.RdConcept),
			handIntensity: gSchema.tuplesOf(Account.relations.HandIntensity),
			handShares: gSchema.tuplesOf(Account.relations.HandShares),
			depositary: gSchema.tuplesOf(Account.relations.Depositary),
			listing: gSchema.tuplesOf(Account.relations.Listing)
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
						const added = gSchema.added(Account.relations.Edition)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Trading)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Decision)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.IndexRule)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Operations)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Alerts)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Sender)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Recipient)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Law)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Candidate)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Identity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Alias)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.RdOverride)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.RdConcept)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.HandIntensity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.HandShares)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Depositary)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Listing)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const state = gSchema.updateProgram(
	"state",
	Account,
	gSchema.call,
	gSchema
		.transition(Account)
		.params({
			lastYearTax: gSchema.tuplesOf(Account.relations.LastYearTax),
			withheld: gSchema.tuplesOf(Account.relations.Withheld),
			carriedIn: gSchema.tuplesOf(Account.relations.CarriedIn),
			realizedOutside: gSchema.tuplesOf(Account.relations.RealizedOutside),
			dividends: gSchema.tuplesOf(Account.relations.Dividends),
			roth: gSchema.tuplesOf(Account.relations.Roth),
			ipoRequest: gSchema.tuplesOf(Account.relations.IpoRequest)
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
						const added = gSchema.added(Account.relations.LastYearTax)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Withheld)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.CarriedIn)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.RealizedOutside)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Dividends)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.Roth)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Account.relations.IpoRequest)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const oneRefresh = gSchema.updateProgram(
	"publishRefresh",
	Sec,
	gSchema.call,
	gSchema
		.transition(Sec)
		.params({
			refresh: gSchema.tuplesOf(Sec.relations.Refresh),
			fetched: gSchema.tuplesOf(Sec.relations.Fetched),
			coverCount: gSchema.tuplesOf(Sec.relations.CoverCount),
			weightedCount: gSchema.tuplesOf(Sec.relations.WeightedCount),
			annualIntensity: gSchema.tuplesOf(Sec.relations.AnnualIntensity),
			spanned: gSchema.tuplesOf(Sec.relations.Spanned),
			stated: gSchema.tuplesOf(Sec.relations.Stated)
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
						const added = gSchema.added(Sec.relations.Refresh)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.Fetched)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.CoverCount)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.WeightedCount)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.AnnualIntensity)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.Spanned)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Sec.relations.Stated)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const begin = gSchema.updateProgram(
	"begin",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({ run: gSchema.tuplesOf(Desk.relations.Run) })
		.changes((u, p) => [u.insert(Desk.relations.Run, p.run)]),
	[],
	[],
	() => []
)

export const finish = gSchema.updateProgram(
	"finish",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({ finished: gSchema.tuplesOf(Desk.relations.Finished) })
		.changes((u, p) => [
			u.insert(Desk.relations.Finished, p.finished),
			u.readBack("changes", (q) =>
				q.rule((r) => {
					const added = gSchema.added(Desk.relations.Finished)
					const { row } = r.vars({ row: added })
					return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
				})
			)
		]),
	[],
	[],
	() => []
)

export const decide = gSchema.updateProgram(
	"decide",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({
			decided: gSchema.tuplesOf(Desk.relations.Decided),
			stood: gSchema.tuplesOf(Desk.relations.Stood),
			target: gSchema.tuplesOf(Desk.relations.Target),
			held: gSchema.tuplesOf(Desk.relations.Held),
			purchase: gSchema.tuplesOf(Desk.relations.Purchase),
			sale: gSchema.tuplesOf(Desk.relations.Sale),
			part: gSchema.tuplesOf(Desk.relations.Part),
			names: gSchema.tuplesOf(Desk.relations.Names),
			paired: gSchema.tuplesOf(Desk.relations.Paired)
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
						const added = gSchema.added(Desk.relations.Decided)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Stood)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Target)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Held)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Purchase)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Sale)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Part)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Names)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Paired)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const claim = gSchema.updateProgram(
	"claim",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({ on: TradingDay, cik: Cik, side: Side.one, part: gSchema.natural, holder: Instant })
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

export const answer = gSchema.updateProgram(
	"answer",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({
			placed: gSchema.tuplesOf(Desk.relations.Placed),
			awaiting: gSchema.tuplesOf(Desk.relations.Awaiting),
			refused: gSchema.tuplesOf(Desk.relations.Refused)
		})
		.changes((u, p) => [
			u.insert(Desk.relations.Placed, p.placed),
			u.insert(Desk.relations.Awaiting, p.awaiting),
			u.insert(Desk.relations.Refused, p.refused),
			u.readBack("changes", (q) =>
				q
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Placed)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Awaiting)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Refused)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const record = gSchema.updateProgram(
	"record",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({
			issuer: gSchema.tuplesOf(Desk.relations.Issuer),
			tick: gSchema.tuplesOf(Desk.relations.Tick),
			event: gSchema.tuplesOf(Desk.relations.Event),
			bought: gSchema.tuplesOf(Desk.relations.Bought),
			sold: gSchema.tuplesOf(Desk.relations.Sold),
			relief: gSchema.tuplesOf(Desk.relations.Relief),
			adopted: gSchema.tuplesOf(Desk.relations.Adopted),
			lot: gSchema.tuplesOf(Desk.relations.Lot),
			split: gSchema.tuplesOf(Desk.relations.Split)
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
						const added = gSchema.added(Desk.relations.Issuer)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Tick)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Event)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Bought)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Sold)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Relief)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Adopted)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Lot)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
					.rule((r) => {
						const added = gSchema.added(Desk.relations.Split)
						const { row } = r.vars({ row: added })
						return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
					})
			)
		]),
	[],
	[],
	() => []
)

export const mail = gSchema.updateProgram(
	"mail",
	Desk,
	gSchema.call,
	gSchema
		.transition(Desk)
		.params({ mailed: gSchema.tuplesOf(Desk.relations.Mailed) })
		.changes((u, p) => [
			u.insert(Desk.relations.Mailed, p.mailed),
			u.readBack("changes", (q) =>
				q.rule((r) => {
					const added = gSchema.added(Desk.relations.Mailed)
					const { row } = r.vars({ row: added })
					return r.atom(added, row).project({ changed: gSchema.bool.of(true) })
				})
			)
		]),
	[],
	[],
	() => []
)

export const grant = gSchema.updateProgram(
	"grant",
	Desk,
	gSchema.call,
	gSchema.sequential(
		gSchema
			.transition(Desk)
			.params({ server: Server.one })
			.changes((u, p) => [
				u.delete(Desk.relations.ClientSecret, (r) => {
					const { row } = r.vars({ row: Desk.relations.ClientSecret })
					return r
						.atom(Desk.relations.ClientSecret, row)
						.select(gSchema.eq(row.server, p.server))
						.project({ server: row.server })
				}),
				u.delete(Desk.relations.GrantedScope, (r) => {
					const { row } = r.vars({ row: Desk.relations.GrantedScope })
					return r
						.atom(Desk.relations.GrantedScope, row)
						.select(gSchema.eq(row.server, p.server))
						.project({ server: row.server, scope: row.scope })
				})
			]),
		gSchema
			.transition(Desk)
			.params({
				grant: gSchema.tuplesOf(Desk.relations.Grant),
				clientSecret: gSchema.tuplesOf(Desk.relations.ClientSecret),
				grantedScope: gSchema.tuplesOf(Desk.relations.GrantedScope)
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

export const editorPrincipal = gSchema.principal(
	"editor",
	Account,
	[],
	[editions, oneEdition, facts],
	[edit, state],
	[],
	[],
	[
		gSchema.policy(Account.relations.Alerts, gSchema.allTuples),
		gSchema.policy(Account.relations.Alias, gSchema.allTuples),
		gSchema.policy(Account.relations.Candidate, gSchema.allTuples),
		gSchema.policy(Account.relations.CarriedIn, gSchema.allTuples),
		gSchema.policy(Account.relations.Decision, gSchema.allTuples),
		gSchema.policy(Account.relations.Depositary, gSchema.allTuples),
		gSchema.policy(Account.relations.Dividends, gSchema.allTuples),
		gSchema.policy(Account.relations.Edition, gSchema.allTuples),
		gSchema.policy(Account.relations.HandIntensity, gSchema.allTuples),
		gSchema.policy(Account.relations.HandShares, gSchema.allTuples),
		gSchema.policy(Account.relations.Identity, gSchema.allTuples),
		gSchema.policy(Account.relations.IndexRule, gSchema.allTuples),
		gSchema.policy(Account.relations.IpoRequest, gSchema.allTuples),
		gSchema.policy(Account.relations.LastYearTax, gSchema.allTuples),
		gSchema.policy(Account.relations.Law, gSchema.allTuples),
		gSchema.policy(Account.relations.Listing, gSchema.allTuples),
		gSchema.policy(Account.relations.Operations, gSchema.allTuples),
		gSchema.policy(Account.relations.RdConcept, gSchema.allTuples),
		gSchema.policy(Account.relations.RdOverride, gSchema.allTuples),
		gSchema.policy(Account.relations.RealizedOutside, gSchema.allTuples),
		gSchema.policy(Account.relations.Recipient, gSchema.allTuples),
		gSchema.policy(Account.relations.Roth, gSchema.allTuples),
		gSchema.policy(Account.relations.Sender, gSchema.allTuples),
		gSchema.policy(Account.relations.Trading, gSchema.allTuples),
		gSchema.policy(Account.relations.Withheld, gSchema.allTuples)
	],
	[],
	[]
)
export const Owner = gSchema.loginRole("owner", Desk, [editorPrincipal], 4, 30_000)

export const refresherPrincipal = gSchema.principal(
	"refresher",
	Sec,
	[],
	[refreshes, editions, oneEdition],
	[oneRefresh],
	[],
	[],
	[
		gSchema.policy(Sec.relations.Alerts, gSchema.allTuples),
		gSchema.policy(Sec.relations.Alias, gSchema.allTuples),
		gSchema.policy(Sec.relations.AnnualIntensity, gSchema.allTuples),
		gSchema.policy(Sec.relations.Candidate, gSchema.allTuples),
		gSchema.policy(Sec.relations.CoverCount, gSchema.allTuples),
		gSchema.policy(Sec.relations.Decision, gSchema.allTuples),
		gSchema.policy(Sec.relations.Depositary, gSchema.allTuples),
		gSchema.policy(Sec.relations.Edition, gSchema.allTuples),
		gSchema.policy(Sec.relations.Fetched, gSchema.allTuples),
		gSchema.policy(Sec.relations.HandIntensity, gSchema.allTuples),
		gSchema.policy(Sec.relations.HandShares, gSchema.allTuples),
		gSchema.policy(Sec.relations.Identity, gSchema.allTuples),
		gSchema.policy(Sec.relations.IndexRule, gSchema.allTuples),
		gSchema.policy(Sec.relations.Law, gSchema.allTuples),
		gSchema.policy(Sec.relations.Listing, gSchema.allTuples),
		gSchema.policy(Sec.relations.Operations, gSchema.allTuples),
		gSchema.policy(Sec.relations.RdConcept, gSchema.allTuples),
		gSchema.policy(Sec.relations.RdOverride, gSchema.allTuples),
		gSchema.policy(Sec.relations.Recipient, gSchema.allTuples),
		gSchema.policy(Sec.relations.Refresh, gSchema.allTuples),
		gSchema.policy(Sec.relations.Sender, gSchema.allTuples),
		gSchema.policy(Sec.relations.Spanned, gSchema.allTuples),
		gSchema.policy(Sec.relations.Stated, gSchema.allTuples),
		gSchema.policy(Sec.relations.Trading, gSchema.allTuples),
		gSchema.policy(Sec.relations.WeightedCount, gSchema.allTuples)
	],
	[],
	[]
)
export const Refreshing = gSchema.loginRole("refresh", Desk, [refresherPrincipal], 2, 60_000)

export const keeperPrincipal = gSchema.principal(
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
		gSchema.policy(Desk.relations.Adopted, gSchema.allTuples),
		gSchema.policy(Desk.relations.Alerts, gSchema.allTuples),
		gSchema.policy(Desk.relations.Alias, gSchema.allTuples),
		gSchema.policy(Desk.relations.AnnualIntensity, gSchema.allTuples),
		gSchema.policy(Desk.relations.Awaiting, gSchema.allTuples),
		gSchema.policy(Desk.relations.Bought, gSchema.allTuples),
		gSchema.policy(Desk.relations.Candidate, gSchema.allTuples),
		gSchema.policy(Desk.relations.CarriedIn, gSchema.allTuples),
		gSchema.policy(Desk.relations.Claim, gSchema.allTuples),
		gSchema.policy(Desk.relations.ClientSecret, gSchema.allTuples),
		gSchema.policy(Desk.relations.CoverCount, gSchema.allTuples),
		gSchema.policy(Desk.relations.Decided, gSchema.allTuples),
		gSchema.policy(Desk.relations.Decision, gSchema.allTuples),
		gSchema.policy(Desk.relations.Depositary, gSchema.allTuples),
		gSchema.policy(Desk.relations.Dividends, gSchema.allTuples),
		gSchema.policy(Desk.relations.Edition, gSchema.allTuples),
		gSchema.policy(Desk.relations.Event, gSchema.allTuples),
		gSchema.policy(Desk.relations.Finished, gSchema.allTuples),
		gSchema.policy(Desk.relations.Grant, gSchema.allTuples),
		gSchema.policy(Desk.relations.GrantedScope, gSchema.allTuples),
		gSchema.policy(Desk.relations.HandIntensity, gSchema.allTuples),
		gSchema.policy(Desk.relations.HandShares, gSchema.allTuples),
		gSchema.policy(Desk.relations.Held, gSchema.allTuples),
		gSchema.policy(Desk.relations.Identity, gSchema.allTuples),
		gSchema.policy(Desk.relations.IndexRule, gSchema.allTuples),
		gSchema.policy(Desk.relations.IpoRequest, gSchema.allTuples),
		gSchema.policy(Desk.relations.Issuer, gSchema.allTuples),
		gSchema.policy(Desk.relations.LastYearTax, gSchema.allTuples),
		gSchema.policy(Desk.relations.Law, gSchema.allTuples),
		gSchema.policy(Desk.relations.Listing, gSchema.allTuples),
		gSchema.policy(Desk.relations.Lot, gSchema.allTuples),
		gSchema.policy(Desk.relations.Mailed, gSchema.allTuples),
		gSchema.policy(Desk.relations.Names, gSchema.allTuples),
		gSchema.policy(Desk.relations.Operations, gSchema.allTuples),
		gSchema.policy(Desk.relations.Paired, gSchema.allTuples),
		gSchema.policy(Desk.relations.Part, gSchema.allTuples),
		gSchema.policy(Desk.relations.Placed, gSchema.allTuples),
		gSchema.policy(Desk.relations.Purchase, gSchema.allTuples),
		gSchema.policy(Desk.relations.RdConcept, gSchema.allTuples),
		gSchema.policy(Desk.relations.RdOverride, gSchema.allTuples),
		gSchema.policy(Desk.relations.RealizedOutside, gSchema.allTuples),
		gSchema.policy(Desk.relations.Recipient, gSchema.allTuples),
		gSchema.policy(Desk.relations.Refresh, gSchema.allTuples),
		gSchema.policy(Desk.relations.Refused, gSchema.allTuples),
		gSchema.policy(Desk.relations.Relief, gSchema.allTuples),
		gSchema.policy(Desk.relations.Roth, gSchema.allTuples),
		gSchema.policy(Desk.relations.Run, gSchema.allTuples),
		gSchema.policy(Desk.relations.Sale, gSchema.allTuples),
		gSchema.policy(Desk.relations.Sender, gSchema.allTuples),
		gSchema.policy(Desk.relations.Sold, gSchema.allTuples),
		gSchema.policy(Desk.relations.Split, gSchema.allTuples),
		gSchema.policy(Desk.relations.Stood, gSchema.allTuples),
		gSchema.policy(Desk.relations.Target, gSchema.allTuples),
		gSchema.policy(Desk.relations.Tick, gSchema.allTuples),
		gSchema.policy(Desk.relations.Trading, gSchema.allTuples),
		gSchema.policy(Desk.relations.WeightedCount, gSchema.allTuples),
		gSchema.policy(Desk.relations.Withheld, gSchema.allTuples)
	],
	[],
	[]
)
export const Bot = gSchema.loginRole("bot", Desk, [keeperPrincipal], 6, 30_000)
