/**
 * The §8 gates (gates.ts) and the week's membership count (plan.ts): each fails exactly when its rule says, every
 * amount compared exactly. Oracle: §8 and §6.1 as written, each rule restated over the drawn case.
 */
import { assert } from "@bjornpagen/testing/assert"
import { element, finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { ACCOUNT_TYPES } from "@rdx25/adapters/robinhood"
import { holdings, quantity } from "@rdx25/core/tax"
import { Array as Arr, BigDecimal, DateTime, Duration, Effect } from "effect"
import {
	limitedMarginEnabled,
	membershipSteady,
	quotesFresh,
	sharesApart,
	soldWithin,
	spreadTight,
	weightsValid
} from "#gates.ts"
import { membershipChanges } from "#plan.ts"
import {
	ACCOUNT_NOT_LIMITED_MARGIN,
	bookOf,
	CIKS,
	cents,
	exact,
	NOW,
	OPS,
	quoteGen,
	SINGLE_SALE,
	sharesGen,
	tenths,
	TOTAL_SOLD,
	tradingGen,
	weekGen,
	weightsGen
} from "#test/bot.fixtures.ts"

export const tradedCapsHold = property.explore(tradingGen, {
	needs: {},
	situations: [
		"over the total cap, membership unchanged",
		"over the total cap, membership changed",
		"a trim over its cap",
		"a harvest over the trim cap",
		"within every cap"
	],
	check:
		(_resources, c) =>
		({ account, changed, orders }) =>
			Effect.sync(() => {
				const total = BigDecimal.sumAll(Arr.map(orders, (order) => order.dollars))
				const over = BigDecimal.isGreaterThan(total, BigDecimal.multiply(account, tenths(3)))
				const large = Arr.filter(orders, (order) =>
					BigDecimal.isGreaterThan(order.dollars, BigDecimal.multiply(account, tenths(1)))
				)
				const singles = Arr.filter(large, (order) => order.reason === "trim")
				if (over) {
					c.note(
						changed
							? "over the total cap, membership changed"
							: "over the total cap, membership unchanged"
					)
				}
				if (singles.length > 0) {
					c.note("a trim over its cap")
				}
				if (large.length > singles.length) {
					c.note("a harvest over the trim cap")
				}
				if (!over && large.length === 0) {
					c.note("within every cap")
				}
				assert.deepEqual(
					Arr.map(soldWithin(OPS, account, changed, orders), (failure) => failure.gate),
					[...(over && !changed ? [TOTAL_SOLD] : []), ...Arr.map(singles, () => SINGLE_SALE)],
					"the sales fail over 30% of V in total unless membership changed, and each trim over 10%"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§8: sold ≤ 30% of V unless membership changed, each trim ≤ 10% of V"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t!membershipChanged && BigDecimal.isGreaterThan(sold, share(ops.maxSoldShare))",
			replacement: "\t\tBigDecimal.isGreaterThan(sold, share(ops.maxSoldShare))",
			why: "A day whose membership changed is held to the total cap it is exempt from."
		},
		{
			file: "packages/bot/src/gates.ts",
			original:
				'\t\torder.reason === "trim" && BigDecimal.isGreaterThan(order.dollars, share(ops.maxSaleShare))',
			replacement:
				'\t\torder.reason === "trim" && BigDecimal.isGreaterThan(order.dollars, share(ops.maxSoldShare))',
			why: "A trim of 10% to 30% of the account passes the single-sale gate."
		},
		{
			file: "packages/bot/src/gates.ts",
			original:
				'\t\torder.reason === "trim" && BigDecimal.isGreaterThan(order.dollars, share(ops.maxSaleShare))',
			replacement: "\t\tBigDecimal.isGreaterThan(order.dollars, share(ops.maxSaleShare))",
			why: "A whole-name harvest of a name weighing more than 10% is held every day its loss lasts."
		}
	]
})

export const weekOfChangesCounted = property.explore(weekGen, {
	needs: {},
	situations: ["more than five changes", "five or fewer changes", "a departure"],
	check: (_resources, c) => (week) =>
		Effect.sync(() => {
			let changes = 0
			for (const [before, after] of Arr.zip(week, Arr.drop(week, 1))) {
				for (const cik of CIKS) {
					if (Arr.contains(before, cik) !== Arr.contains(after, cik)) {
						changes++
					}
					if (Arr.contains(before, cik) && !Arr.contains(after, cik)) {
						c.note("a departure")
					}
				}
			}
			c.note(
				changes > OPS.maxMembershipChangesPerWeek
					? "more than five changes"
					: "five or fewer changes"
			)
			assert.equal(membershipChanges(week), changes, "every join and every departure counts")
			assert.equal(
				membershipSteady(OPS, membershipChanges(week)).length,
				changes > OPS.maxMembershipChangesPerWeek ? 1 : 0,
				"more than five changes in a week goes to manual review"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§8: membership changes ≤ 5 a week, each join and departure one"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/plan.ts",
			original: "\t\t\tArr.filter(before, (member) => !is.has(member)).length",
			replacement: "\t\t\t0",
			why: "Departures go uncounted, so a week of names leaving passes as steady."
		}
	]
})

export const quotesJudged = property.explore(quoteGen, {
	needs: {},
	situations: ["a wide spread", "a tight spread", "a stale quote", "a fresh quote"],
	check: (_resources, c) => (quoted) =>
		Effect.sync(() => {
			const spread = BigDecimal.subtract(quoted.ask, quoted.bid)
			const tight = spread.pipe(
				BigDecimal.multiply(BigDecimal.fromBigInt(1000n)),
				BigDecimal.isLessThan(
					quoted.ask.pipe(BigDecimal.sum(quoted.bid), BigDecimal.multiply(BigDecimal.make(25n, 1)))
				)
			)
			const stale = DateTime.toEpochMillis(NOW) - DateTime.toEpochMillis(quoted.at) > 60_000
			c.note(tight ? "a tight spread" : "a wide spread")
			c.note(stale ? "a stale quote" : "a fresh quote")
			assert.equal(spreadTight(OPS, quoted), tight, "a name quoted 0.5% wide or wider is skipped")
			assert.deepEqual(
				Arr.map(quotesFresh(OPS, NOW, [quoted]), (failure) =>
					failure.gate === "quote-stale" ? Duration.toMillis(failure.age) : -1
				),
				stale ? [DateTime.toEpochMillis(NOW) - DateTime.toEpochMillis(quoted.at)] : [],
				"a quote older than 60 s fails the gate, naming its age"
			)
		}),
	oracle: { kind: "specification", name: "§5 and §8: spread < 0.5%, quotes fresher than 60 s" },
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\tquoted.ask.pipe(\n\t\tBigDecimal.subtract(quoted.bid),",
			replacement: "\tquoted.bid.pipe(\n\t\tBigDecimal.subtract(quoted.ask),",
			why: "Every spread reads as negative, so a wide name is traded."
		},
		{
			file: "packages/bot/src/gates.ts",
			original:
				"const ageOf = (now: DateTime.Utc, at: DateTime.Utc): Duration.Duration => DateTime.distance(at, now)",
			replacement:
				"const ageOf = (now: DateTime.Utc, at: DateTime.Utc): Duration.Duration => DateTime.distance(now, at)",
			why: "Age is read backwards, so a stale quote passes."
		}
	]
})

export const weightsJudged = property.explore(weightsGen, {
	needs: {},
	situations: ["valid weights", "a weight not positive", "no weights"],
	check: (_resources, c) => (weights) =>
		Effect.sync(() => {
			const total = Arr.reduce(weights, 0, (sum, [, weight]) => sum + weight)
			const positive = Arr.every(weights, ([, weight]) => Number.isFinite(weight) && weight > 0)
			const valid =
				weights.length > 0 && positive && Math.abs(total - 1) <= weights.length * Number.EPSILON
			c.note(
				weights.length === 0 ? "no weights" : positive ? "valid weights" : "a weight not positive"
			)
			assert.equal(
				weightsValid(weights).length,
				valid ? 0 : 1,
				"weights are some, positive and finite, summing to 1"
			)
		}),
	oracle: { kind: "specification", name: "§8: the weights are valid" },
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\treturn invalid > 0 || !(Math.abs(sum - 1) <= weightSum(weights.length))",
			replacement: "\treturn invalid > 0",
			why: "Weights that do not sum to 1, or none at all, pass as valid."
		}
	]
})

export const sharesReconcileExactly = property.explore(sharesGen, {
	needs: {},
	situations: ["apart by a millionth or more", "a lot the ledger never had", "agreeing"],
	check:
		(_resources, c) =>
		({ lots, broker, apart }) =>
			Effect.sync(() => {
				const book = bookOf(lots, cents(0))
				c.note(
					apart === 0
						? "agreeing"
						: Arr.length(broker) > lots.length
							? "a lot the ledger never had"
							: "apart by a millionth or more"
				)
				const issuers = Arr.dedupe([...holdings(book), ...Arr.map(broker, (lot) => lot.issuer)])
				const expected = Arr.flatMap(issuers, (issuer) => {
					const ledger = quantity(book, issuer)
					const held = BigDecimal.sumAll(
						Arr.flatMap(broker, (lot) => (lot.issuer === issuer ? [lot.shares] : []))
					)
					return BigDecimal.equals(ledger, held) ? [] : [[issuer, exact(ledger), exact(held)]]
				})
				assert.deepEqual(
					Arr.map(sharesApart(book, broker), (failure) =>
						failure.gate === "shares-apart"
							? [failure.issuer, exact(failure.ledger), exact(failure.broker)]
							: []
					),
					expected,
					"an issuer whose shares differ by any amount is apart, naming both counts exactly"
				)
				assert.equal(
					expected.length > 0,
					apart !== 0,
					"the drawn difference is the one the reconcile names"
				)
			}),
	oracle: {
		kind: "specification",
		name: "§6.1: the ledger and the broker hold the same shares of every issuer, exactly"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/gates.ts",
			original: "\t\t\treturn BigDecimal.equals(ledger, held)",
			replacement:
				"\t\t\treturn BigDecimal.isLessThan(BigDecimal.abs(BigDecimal.subtract(ledger, held)), BigDecimal.make(1n, 4))",
			why: "A broker a few millionths of a share apart reconciles, and the sale that names the lot asks for shares it lacks."
		}
	]
})

export const limitedMarginRequired = property.exhaust(
	finite((source) => source.draw(element(ACCOUNT_TYPES))),
	{
		box: "all 3 Robinhood account trading-permission types (cash, margin, limited_margin)",
		needs: {},
		situations: ["limited_margin", "cash", "margin"],
		check: (_resources, c) => (type) =>
			Effect.sync(() => {
				c.note(type)
				const failures = limitedMarginEnabled({ number: "500000000", type })
				assert.deepEqual(
					Arr.map(failures, (failure) => failure.gate),
					type === "limited_margin" ? [] : [ACCOUNT_NOT_LIMITED_MARGIN],
					"only a limited_margin account passes the limited-margin gate"
				)
			}),
		oracle: {
			kind: "specification",
			name: "§5: the Agentic account must be limited_margin so sale proceeds settle into buying power immediately"
		},
		kept: [],
		kills: [
			{
				file: "packages/bot/src/gates.ts",
				original: '\taccount.type === "limited_margin"',
				replacement: "\ttrue",
				why: "A cash account passes the gate, and buys sized against same-day sale proceeds fail at the broker."
			}
		]
	}
)
