/**
 * The issuers the configuration declares one (identity.ts, §3.1, §6.3): a merger's predecessor and its successor are
 * one holding, one ticker map and one candidate, whichever CIK each purchase was recorded under. Oracle: §6.3's key,
 * one issuer for every CIK declared the same as it.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { issuerOfCik } from "@rdx25/core/model"
import { fold, quantity } from "@rdx25/core/tax"
import { LAW } from "@rdx25/core/test/scenarios"
import { eventOf } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Effect } from "effect"
import { recordedAs, tickersAs, universeAs } from "#identity.ts"
import { exact } from "#test/bot.fixtures.ts"
import {
	IDENTITIES,
	NEW_TICKER,
	OLD_TICKER,
	PREDECESSOR,
	purchasesGen,
	SUCCESSOR,
	THROUGH,
	UNIVERSE
} from "#test/identity.fixtures.ts"

export const successorIsOneIssuer = property.explore(purchasesGen, {
	needs: {},
	situations: [
		"purchases under both CIKs",
		"purchases under the predecessor alone",
		"purchases under the successor alone"
	],
	check: (_resources, c) => (purchases) =>
		Effect.sync(() => {
			const under = Arr.dedupe(Arr.map(purchases, (event) => event.cik))
			c.note(
				under.length > 1
					? "purchases under both CIKs"
					: Arr.contains(under, PREDECESSOR)
						? "purchases under the predecessor alone"
						: "purchases under the successor alone"
			)
			const bought = BigDecimal.sumAll(Arr.map(purchases, (event) => event.shares))
			const book = fold(
				LAW,
				Arr.map(purchases, (event) => eventOf(recordedAs(IDENTITIES)(event))),
				THROUGH
			)
			const universe = universeAs(IDENTITIES, UNIVERSE)
			const tickers = tickersAs(IDENTITIES, UNIVERSE)
			assert.deepEqual(
				{
					held: [
						exact(quantity(book, issuerOfCik(SUCCESSOR))),
						exact(quantity(book, issuerOfCik(PREDECESSOR)))
					],
					candidates: Arr.map(universe.candidates, (candidate) => [
						candidate.cik,
						candidate.ticker
					]),
					tickers: Arr.fromIterable(tickers)
				},
				{
					held: [exact(bought), exact(BigDecimal.fromBigInt(0n))],
					candidates: [[SUCCESSOR, NEW_TICKER]],
					tickers: [
						[OLD_TICKER, SUCCESSOR],
						[NEW_TICKER, SUCCESSOR]
					]
				},
				"the predecessor's purchases are the successor's holding, its ticker reads as the successor, and it is no candidate"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§6.3: one key per issuer, overrides in the configuration"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/identity.ts",
			original:
				"export const cikAs = (identities: Identities, cik: Cik): Cik => identities.of.get(cik) ?? cik",
			replacement: "export const cikAs = (identities: Identities, cik: Cik): Cik => cik",
			why: "A predecessor's lots stay under its own CIK, so the reconcile sees two holdings where the broker holds one."
		},
		{
			file: "packages/bot/src/identity.ts",
			original: "\t\tidentities.of.has(candidate.cik)",
			replacement: "\t\tfalse",
			why: "The predecessor stays a candidate of its own, so one company can fill two places in the index."
		}
	]
})
