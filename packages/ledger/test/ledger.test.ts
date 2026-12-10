/**
 * The ledger (ledger.ts, owner.ts and their conversions over the Desk, §6.1), each case on a ledger of its own. Ticks
 * recorded at their instants read back as the log, every event once, by its tick's instant and its place in the tick,
 * every amount exact; the same tick again changes nothing, and a sale fills only an order the broker placed. A day
 * decided reads back whole, once and never otherwise, and its membership carries as decided. A part is held by the
 * first run to claim it, whatever runs at once. What the broker made of each part reads back, the placed parts of a
 * sale stand unrecorded until their fill is logged, and an approval waits until an order answers it. Runs read back
 * with what they came to. An edition the owner makes and the facts the owner states read back as made, and the edition
 * in force on a day and the fact standing on it are the latest by then. A write that breaks a rule is refused whole,
 * naming it. Oracles: the drawn writes, PostgreSQL holding the schema, the persistence rule, and the fills' dollars and
 * the latest by a day computed apart.
 */
import { assert, assertVariant, nonEmpty } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { issuerOfCik } from "@rdx25/core/model"
import { persist, persistedFrom } from "@rdx25/core/rules"
import { Array as Arr, BigDecimal, Effect, Option, Order } from "effect"
import { inForce } from "#configuration.ts"
import { standing } from "#facts.ts"
import {
	answer,
	awaiting,
	begin,
	carriedOf,
	claim,
	day,
	decide,
	edition,
	editions,
	eventOf,
	facts,
	finish,
	history,
	mailed,
	membershipOf,
	memberships,
	record,
	runs,
	totals,
	unrecorded
} from "#ledger.ts"
import {
	edit,
	edition as ownedEdition,
	editions as ownedEditions,
	facts as ownedFacts,
	state
} from "#owner.ts"
import {
	answersGen,
	approvalOf,
	at,
	breachingOf,
	breakingGen,
	breaks,
	carriedInOrder,
	chainGen,
	cikOfIssuer,
	claimsGen,
	DESK_LOTS,
	dayOfOffset,
	decidedDaysOf,
	decidedOn,
	dollarsOfFill,
	editionsGen,
	factsGen,
	fatedOf,
	fillGen,
	fillOf,
	FIRST_DAY,
	firstAnswers,
	grantedAnswers,
	grantedOrder,
	inForceApart,
	lawsOf,
	ledgerNeed,
	logGen,
	namesOf,
	normalAnswers,
	normalClaims,
	normalConfiguration,
	normalDay,
	normalFacts,
	normalized,
	normalMails,
	normalPending,
	normalUnrecorded,
	OPENING,
	otherOutcome,
	partsOf,
	placedOrder,
	recordedFill,
	recordedOf,
	type RecordedTick,
	RUN_AT,
	RUNNERS,
	runDayOf,
	runsGen,
	saleDayOf,
	salePartOf,
	sinceOf,
	standingApart,
	daysGen,
	type HeldPart,
	noFacts,
	normalYearDollars,
	noteOfAnswer,
	runnerOf,
	sameKey
} from "#test/ledger.fixtures.ts"

export const logReadsBack = property.explore(logGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"ticks recorded out of instant order",
		"a tick of several events",
		"a sale of several lots",
		"a split",
		"an adopted lot"
	],
	check: (resources, c) => (planned) =>
		Effect.gen(function* () {
			const { bot } = yield* resources.ledger
			const ticks = recordedOf(planned)
			const events = Arr.flatMap(ticks, (tick) => tick.events)
			if (Arr.some(ticks, (tick) => tick.events.length > 1)) {
				c.note("a tick of several events")
			}
			if (Arr.some(events, (event) => event.kind === "Sold" && event.lots.length > 1)) {
				c.note("a sale of several lots")
			}
			if (Arr.some(events, (event) => event.kind === "Split")) {
				c.note("a split")
			}
			if (Arr.some(events, (event) => event.kind === "Adopted")) {
				c.note("an adopted lot")
			}
			const inOrder = Arr.sort(
				ticks,
				Order.mapInput(Order.BigInt, (tick: RecordedTick) => tick.at)
			)
			if (Arr.some(inOrder, (tick, index) => tick.at !== Arr.getUnsafe(ticks, index).at)) {
				c.note("ticks recorded out of instant order")
			}
			const run = yield* begin(FIRST_DAY).pipe(at(RUN_AT), Effect.provide(bot))
			for (const tick of ticks) {
				for (const sold of tick.sales) {
					const decided = yield* decide(run, saleDayOf(sold)).pipe(Effect.provide(bot))
					const holder = yield* claim(run, sold.day, salePartOf(sold)).pipe(Effect.provide(bot))
					const answered = yield* answer(sold.day, [
						[salePartOf(sold), { kind: "placed", order: sold.order }]
					]).pipe(Effect.provide(bot))
					assert.deepEqual(
						[decided.kind, holder ? "held" : "lost", answered.kind],
						["accepted", "held", "accepted"],
						"a sale's order is decided, claimed and placed before its fill is recorded"
					)
				}
				const first = yield* record(tick.events).pipe(at(tick.at), Effect.provide(bot))
				assert.equal(first.kind, "accepted", "a tick of valid events is stored")
				const again = yield* record(tick.events).pipe(at(tick.at), Effect.provide(bot))
				assert.equal(again.kind, "unchanged", "the same tick at the same instant adds nothing")
			}
			const log = yield* history().pipe(Effect.provide(bot))
			assert.deepEqual(
				normalized(log),
				normalized(Arr.flatMap(inOrder, (tick) => tick.events)),
				"the log reads back each event once, exact, by its tick's instant and its place in the tick"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§6.1: the log holds each event once, in the order recorded"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original:
				"\tconst placed = Arr.map(events, (event, seq) => ({ tick: at, seq: BigInt(seq), event }))",
			replacement:
				"\tconst placed = Arr.map(events, (event, seq) => ({ tick: at, seq: BigInt(events.length - 1 - seq), event }))",
			why: "A tick's events are numbered backwards, so a sale is folded before the purchase it sold from."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\tlots: reliefsOf(row.reliefs)",
			replacement: "\t\t\t\tlots: [Arr.headNonEmpty(reliefsOf(row.reliefs))]",
			why: "A sale of several lots reads back relieving its first alone, so the others stay open in the fold."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "cost: event.cost.pipe(numericOf, dollarsOf)",
			replacement: "cost: event.shares.pipe(numericOf, dollarsOf)",
			why: "An adopted lot is stored at its shares for its cost, so its basis is wrong."
		}
	]
})

export const decidedDaysReadBack = property.explore(daysGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"a joining issuer",
		"a leaving issuer",
		"a sale of several parts",
		"a day whose lots paired",
		"a day held by a gate",
		"a read asking past what was decided"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const { bot } = yield* resources.ledger
			const written = decidedDaysOf(drawn.days)
			const kinds = Arr.flatMap(written, (decided) =>
				Arr.map(decided.membership.standings, ([, stood]) => stood.kind)
			)
			if (Arr.contains(kinds, "joining")) {
				c.note("a joining issuer")
			}
			if (Arr.contains(kinds, "leaving")) {
				c.note("a leaving issuer")
			}
			if (
				Arr.some(written, (decided) => Arr.some(decided.sales, (sale) => sale.parts.length > 1))
			) {
				c.note("a sale of several parts")
			}
			if (Arr.some(written, (decided) => decided.pairing.size > 0)) {
				c.note("a day whose lots paired")
			}
			if (Arr.some(written, (decided) => decided.held.length > 0)) {
				c.note("a day held by a gate")
			}
			if (drawn.asked > written.length) {
				c.note("a read asking past what was decided")
			}
			const opened = yield* record(DESK_LOTS).pipe(at(RUN_AT), Effect.provide(bot))
			assert.equal(opened.kind, "accepted", "the lots the days' sales name are opened")
			const run = yield* begin(FIRST_DAY).pipe(at(RUN_AT), Effect.provide(bot))
			for (const decided of written) {
				const first = yield* decide(run, decided).pipe(Effect.provide(bot))
				assert.equal(first.kind, "accepted", "a decided day is stored")
				const again = yield* decide(run, decided).pipe(Effect.provide(bot))
				assert.equal(again.kind, "unchanged", "a day decided again alike changes nothing")
				const read = yield* day(decided.day).pipe(Effect.provide(bot))
				assert.deepEqual(
					Option.map(read.decided, normalDay),
					Option.some(normalDay(decided)),
					"a decided day reads back whole: its membership, targets, gates, orders, parts and pairing"
				)
			}
			const first = Arr.headNonEmpty(written)
			const otherwise = yield* decide(run, {
				...first,
				total: BigDecimal.sum(first.total, BigDecimal.make(1n, 6))
			}).pipe(Effect.provide(bot))
			assert.equal(otherwise.kind, "refused", "a day already decided is never decided otherwise")
			const newestFirst = Arr.reverse(written)
			const last = Arr.headNonEmpty(newestFirst)
			const read = yield* memberships(last.day, drawn.asked).pipe(Effect.provide(bot))
			assert.deepEqual(
				read,
				Arr.map(Arr.take(newestFirst, drawn.asked), (decided) => decided.membership),
				"the latest decided days read back newest first, each with its standings"
			)
			const through = yield* memberships(first.day, 1).pipe(Effect.provide(bot))
			assert.deepEqual(through, [first.membership], "a read through a day sees no later one")
			const since = sinceOf(drawn.since)
			const series = yield* totals(since).pipe(Effect.provide(bot))
			assert.deepEqual(
				Arr.sort(
					Arr.map(series, (total) => ({ ...total, total: BigDecimal.normalize(total.total) })),
					Order.mapInput(Order.Number, (total: Readonly<{ day: number }>) => total.day)
				),
				Arr.flatMap(written, (decided) =>
					decided.day >= since
						? [
								{
									day: decided.day,
									total: BigDecimal.normalize(decided.total),
									solve: decided.solve,
									verdict: decided.verdict
								}
							]
						: []
				),
				"every decided day since a day reads back with its total, solve and verdict"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§1.3, §3.3: a day is decided once and whole, and its membership is the one the next day carries"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t: { tag: standing.kind, days: streakOf(BigInt(standing.days)) }",
			replacement: "\t\t: { tag: standing.kind, days: streakOf(BigInt(standing.days + 1)) }",
			why: "A streak is written a day longer than it ran, so an issuer joins or leaves the index a day early."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "{ kind: stored.tag, days: Number(stored.days) }",
			replacement: "{ kind: stored.tag, days: 1 }",
			why: "A streak restarts each day it is read, so an issuer never persists into or out of the index."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "weight: fractionOf(numericOfNumber(weight, FRACTION_SCALE))",
			replacement: "weight: fractionOf(numericOfNumber(weight, 4))",
			why: "A target weight is stored to four places, so the day's targets read back otherwise than decided."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original:
				"const byPart = Order.mapInput(Order.BigInt, (row: Readonly<{ part: bigint }>) => row.part)",
			replacement:
				"const byPart = Order.flip(Order.mapInput(Order.BigInt, (row: Readonly<{ part: bigint }>) => row.part))",
			why: "A sale's parts read back last first, so a resumed run sends each part's lots under another part's tag."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\t\t\t\t\t\t\tOption.fromUndefinedOr(decided.pairing.get(named.lot)),",
			replacement: "\t\t\t\t\t\t\t\t\t\tOption.none(),",
			why: "A day's lots are stored unpaired, so its sales name no broker lot and go out under the broker's default."
		}
	]
})

export const claimsHeldOnce = property.explore(claimsGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"a race for a part",
		"a part claimed again by its holder",
		"a part lost to another run"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const ledger = yield* resources.ledger
			const decided = decidedOn(drawn.day)
			const parts = nonEmpty(partsOf(decided), "a sending day sends at least one order")
			yield* record(DESK_LOTS).pipe(at(RUN_AT), Effect.provide(ledger.bot))
			const [ours, theirs] = RUNNERS
			yield* begin(decided.day).pipe(at(ours), Effect.provide(ledger.bot))
			yield* begin(decided.day).pipe(at(theirs), Effect.provide(ledger.bot))
			const stored = yield* decide(ours, decided).pipe(Effect.provide(ledger.bot))
			assert.equal(stored.kind, "accepted", "the day whose parts the runs claim is decided")
			const outcome = yield* Effect.reduce(
				drawn.attempts,
				() => ({
					holders: Arr.empty<HeldPart>(),
					read: Arr.empty<bigint>(),
					expected: Arr.empty<bigint>()
				}),
				(so, attempt) =>
					Effect.gen(function* () {
						const key = Arr.getUnsafe(parts, attempt.pick % parts.length)
						const held = Arr.findFirst(so.holders, (claimed) => sameKey(claimed.key, key))
						const mine = runnerOf(attempt.runner)
						const other = runnerOf(attempt.runner === 0 ? 1 : 0)
						if (attempt.race && Option.isNone(held)) {
							c.note("a race for a part")
							const [first, second] = yield* Effect.all(
								[
									claim(ours, decided.day, key).pipe(Effect.provide(ledger.bot)),
									claim(theirs, decided.day, key).pipe(Effect.provide(ledger.rival))
								],
								{ concurrency: "unbounded" }
							)
							const winners = [...(first ? [ours] : []), ...(second ? [theirs] : [])]
							assert.equal(
								winners.length,
								1,
								"of two runs claiming a part at once, exactly one holds it"
							)
							return {
								holders: Arr.append(so.holders, { key, holder: Arr.getUnsafe(winners, 0) }),
								read: so.read,
								expected: so.expected
							}
						}
						if (Option.isSome(held)) {
							c.note(
								held.value.holder === mine
									? "a part claimed again by its holder"
									: "a part lost to another run"
							)
						}
						const won = yield* claim(mine, decided.day, key).pipe(Effect.provide(ledger.bot))
						const holder = Option.match(held, {
							onNone: () => mine,
							onSome: (claimed) => claimed.holder
						})
						return {
							holders: Option.isNone(held) ? Arr.append(so.holders, { key, holder }) : so.holders,
							read: Arr.append(so.read, won ? mine : other),
							expected: Arr.append(so.expected, holder)
						}
					})
			)
			assert.deepEqual(
				outcome.read,
				outcome.expected,
				"a claim holds its part exactly when its run was the first to claim it"
			)
			const read = yield* day(decided.day).pipe(Effect.provide(ledger.bot))
			assert.deepEqual(
				normalClaims(read.claims),
				normalClaims(outcome.holders),
				"each claimed part reads back held by the run that claimed it first"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§5: no order goes out twice whatever runs at once: the first claim of a part holds it"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original:
				"\treturn Arr.some(Arr.fromIterable(claimed.reads.claim), (row) => row.holder === holder)",
			replacement: "\treturn Arr.some(Arr.fromIterable(claimed.reads.claim), () => true)",
			why: "Every run reads that it holds every part it claims, so a second run sends an order the first already sent."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\tpart: Number(row.part)\n})",
			replacement: "\tpart: 0\n})",
			why: "Every claimed part reads back as the first of its sale, so a run resumes the wrong part."
		}
	]
})

export const answersReadBack = property.explore(answersGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"an order placed",
		"an approval waiting",
		"an approval granted",
		"a refusal",
		"a sale's fill recorded",
		"a sale's fill pending",
		"an email sent"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const { bot } = yield* resources.ledger
			const decided = decidedOn(drawn.day)
			const fated = fatedOf(partsOf(decided), drawn.fates)
			yield* record(DESK_LOTS).pipe(at(RUN_AT), Effect.provide(bot))
			const run = yield* begin(decided.day).pipe(at(RUN_AT), Effect.provide(bot))
			const stored = yield* decide(run, decided).pipe(Effect.provide(bot))
			assert.equal(stored.kind, "accepted", "the day whose parts are answered is decided")
			yield* Effect.forEach(
				fated,
				({ key }) => claim(run, decided.day, key).pipe(Effect.provide(bot)),
				{
					discard: true
				}
			)
			const firsts = firstAnswers(fated)
			const granted = grantedAnswers(fated)
			const answeredFirst = yield* answer(decided.day, firsts).pipe(Effect.provide(bot))
			const answeredLater = yield* answer(decided.day, granted).pipe(Effect.provide(bot))
			assert.deepEqual(
				[answeredFirst.kind, answeredLater.kind],
				[
					firsts.length > 0 ? "accepted" : "unchanged",
					granted.length > 0 ? "accepted" : "unchanged"
				],
				"what the broker made of each claimed part is stored"
			)
			const placedSells = Arr.flatMap(fated, ({ key, index, fate }) => {
				const orders =
					fate.answer.kind === "placed"
						? [placedOrder(index)]
						: fate.answer.kind === "awaiting" && fate.answer.granted
							? [grantedOrder(index)]
							: []
				return key.side === "sell"
					? Arr.map(orders, (order) => ({ key, order, filled: fate.filled }))
					: []
			})
			const fills = Arr.flatMap(placedSells, ({ key, order, filled }) =>
				filled ? [fillOf(decided, key, order)] : []
			)
			for (const [index, fill] of Arr.map(fills, (fill, index) => [index, fill] as const)) {
				const filled = yield* record([fill]).pipe(
					at(RUN_AT + 1n + BigInt(index)),
					Effect.provide(bot)
				)
				assert.equal(filled.kind, "accepted", "a placed part's fill is recorded")
			}
			yield* Effect.forEach(
				drawn.mails,
				(mail) => mailed(decided.day, mail).pipe(at(RUN_AT), Effect.provide(bot)),
				{
					discard: true
				}
			)
			for (const { fate } of fated) {
				Option.map(noteOfAnswer(fate), c.note)
			}
			for (const { filled } of placedSells) {
				c.note(filled ? "a sale's fill recorded" : "a sale's fill pending")
			}
			if (drawn.mails.length > 0) {
				c.note("an email sent")
			}
			const read = yield* day(decided.day).pipe(Effect.provide(bot))
			assert.deepEqual(
				normalAnswers(read.answers),
				normalAnswers([...firsts, ...granted]),
				"a day reads back what the broker made of each of its parts"
			)
			assert.deepEqual(
				normalMails(read.mailed),
				normalMails(drawn.mails),
				"a day reads back the emails sent for it"
			)
			const pending = yield* unrecorded().pipe(Effect.provide(bot))
			assert.deepEqual(
				normalUnrecorded(pending),
				normalUnrecorded(
					Arr.flatMap(placedSells, ({ key, order, filled }) =>
						filled
							? []
							: [
									{
										order,
										on: decided.day,
										key,
										names: Option.getOrThrow(
											Option.liftPredicate(namesOf(decided, key), Arr.isReadonlyArrayNonEmpty)
										)
									}
								]
					)
				),
				"every placed part of a sale whose fill the log lacks reads back with the lots it names"
			)
			const waiting = yield* awaiting().pipe(Effect.provide(bot))
			assert.deepEqual(
				normalPending(waiting),
				normalPending(
					Arr.flatMap(fated, ({ key, index, fate }) =>
						fate.answer.kind === "awaiting" && !fate.answer.granted
							? [{ approval: approvalOf(index), on: decided.day, key }]
							: []
					)
				),
				"every approval no order answers reads back waiting"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§5, §8: each order's answer is kept, and a run records each placed sale's fill once"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original: 'key: { cik: Cik.make(row.cik), side: "sell", part: Number(row.part) },',
			replacement: 'key: { cik: Cik.make(row.cik), side: "sell", part: 0 },',
			why: "A placed part of a sale reads back as its first, so its fill is recorded against the wrong lots."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "approval: row.approval,\n\t\ton: dayOfEpoch(row.day),",
			replacement: "approval: row.approval,\n\t\ton: dayOfEpoch(row.day + 1),",
			why: "A waiting approval reads back on the next day, so the run looks for its order on a day that sent none."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\tfacts: { insert: { Mailed: [{ on: tradingDay(on), mail, at }] } }",
			replacement:
				'\t\t\tfacts: { insert: { Mailed: [{ on: tradingDay(on), mail: "tick", at }] } }',
			why: "Every email is marked as the tick's, so the digest is sent again on every run."
		}
	]
})

export const runsReadBack = property.explore(runsGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"a run that crashed",
		"a run that recorded no outcome",
		"a run before the day asked from"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const { bot } = yield* resources.ledger
			for (const { at: instant, run } of drawn.runs) {
				const began = yield* begin(runDayOf(run.dayOffset)).pipe(
					at(BigInt(instant)),
					Effect.provide(bot)
				)
				assert.equal<bigint>(
					began,
					BigInt(instant),
					"a run is named by the clock's instant it began at"
				)
				if (Option.isSome(run.outcome)) {
					const finished = yield* finish(began, run.outcome.value).pipe(Effect.provide(bot))
					const again = yield* finish(began, run.outcome.value).pipe(Effect.provide(bot))
					const otherwise = yield* finish(began, otherOutcome(run.outcome.value)).pipe(
						Effect.provide(bot)
					)
					assert.deepEqual(
						[finished.kind, again.kind, otherwise.kind],
						["accepted", "unchanged", "refused"],
						"a run comes to one outcome, recorded once"
					)
				}
				c.note(
					Option.match(run.outcome, {
						onNone: () => "a run that recorded no outcome",
						onSome: (outcome) =>
							outcome.kind === "crashed" ? "a run that crashed" : "a run that recorded no outcome"
					})
				)
				if (run.dayOffset < drawn.since) {
					c.note("a run before the day asked from")
				}
			}
			const since = runDayOf(drawn.since)
			const read = yield* runs(since).pipe(Effect.provide(bot))
			assert.deepEqual(
				Arr.sort(
					read,
					Order.mapInput(Order.BigInt, (run: Readonly<{ at: bigint }>) => run.at)
				),
				Arr.sort(
					Arr.flatMap(drawn.runs, ({ at: instant, run }) =>
						runDayOf(run.dayOffset) >= since
							? [{ at: BigInt(instant), day: runDayOf(run.dayOffset), outcome: run.outcome }]
							: []
					),
					Order.mapInput(Order.BigInt, (run: Readonly<{ at: bigint }>) => run.at)
				),
				"every run since a day reads back with its day and what it came to"
			)
		}),
	oracle: { kind: "specification", name: "§6.1: a run and its outcome as the bot recorded them" },
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original:
				"const now = Effect.map(Clock.currentTimeNanos, (nanos) => instantOf(nanos / 1000n))",
			replacement:
				"const now = Effect.map(Clock.currentTimeNanos, (nanos) => instantOf(nanos / 1000n + 1n))",
			why: "A run is stamped at another instant than the clock's, so its claims name a run that never began."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\t\t\t\t\t\t? { tag: outcome.kind, stage: outcome.stage }",
			replacement: '\t\t\t\t\t\t\t\t\t? { tag: outcome.kind, stage: "observe" }',
			why: "A crash is recorded at the first stage, so the owner never learns how far the run got."
		}
	]
})

export const editionsReadBack = property.explore(editionsGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"several editions",
		"an identity with aliases",
		"a day before every edition",
		"a day an edition starts on"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const ledger = yield* resources.ledger
			if (drawn.configurations.length > 1) {
				c.note("several editions")
			}
			if (
				Arr.some(drawn.configurations, (configuration) =>
					Arr.some(configuration.identities, (identity) => identity.sameAs.length > 0)
				)
			) {
				c.note("an identity with aliases")
			}
			for (const configuration of drawn.configurations) {
				const made = yield* edit(configuration).pipe(Effect.provide(ledger.owner))
				assert.equal(made.kind, "accepted", "an edition is made whole")
			}
			const headers = Arr.map(drawn.configurations, (configuration) => configuration.header)
			const asOwner = yield* ownedEditions().pipe(Effect.provide(ledger.owner))
			const asBot = yield* editions().pipe(Effect.provide(ledger.bot))
			const byNumber = Order.mapInput(
				Order.BigInt,
				(header: Readonly<{ edition: bigint }>) => header.edition
			)
			assert.deepEqual(
				Arr.sort(asOwner, byNumber),
				headers,
				"every edition's header reads back to the owner as made"
			)
			assert.deepEqual(
				Arr.sort(asBot, byNumber),
				headers,
				"every edition's header reads back to the bot as made"
			)
			for (const configuration of drawn.configurations) {
				const owned = yield* ownedEdition(configuration.header).pipe(Effect.provide(ledger.owner))
				const served = yield* edition(configuration.header).pipe(Effect.provide(ledger.bot))
				assert.deepEqual(
					[normalConfiguration(owned), normalConfiguration(served)],
					[normalConfiguration(configuration), normalConfiguration(configuration)],
					"an edition reads back whole, every number as the owner stated it"
				)
			}
			const asked = drawn.asked
			if (Arr.every(headers, (header) => header.from > asked)) {
				c.note("a day before every edition")
			}
			if (Arr.some(headers, (header) => header.from === asked)) {
				c.note("a day an edition starts on")
			}
			assert.deepEqual(
				inForce(asBot, asked),
				inForceApart(headers, asked),
				"the edition in force on a day is the latest whose first day is on or before it"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§3, §4, §8: the owner's configuration, each edition whole, the latest begun governing a day"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/configuration.ts",
			original: "\t\t\tArr.filter(editions, (header) => header.from <= day),",
			replacement: "\t\t\tArr.filter(editions, (header) => header.from < day),",
			why: "An edition governs from the day after its first, so the day it starts on is decided under the one before."
		},
		{
			file: "packages/ledger/src/configuration.ts",
			original:
				"\tconst fraction = (value: number) => fractionOf(numericOfNumber(value, FRACTION_SCALE))",
			replacement: "\tconst fraction = (value: number) => fractionOf(numericOfNumber(value, 4))",
			why: "A rate is stored to four places, so the strategy runs on rates the owner never set."
		},
		{
			file: "packages/ledger/src/configuration.ts",
			original: "\t\t\t\talias.of === row.cik ? [Cik.make(alias.cik)] : []",
			replacement: "\t\t\t\talias.of === row.cik ? [Cik.make(alias.of)] : []",
			why: "An identity's aliases read back as itself, so an alias's shares never count toward membership or wash sales."
		},
		{
			file: "packages/ledger/src/configuration.ts",
			original: "\tfrom: dayOfCalendar(row.from),",
			replacement: "\tfrom: dayOfCalendar(row.made),",
			why: "An edition reads back governing from the day it was made, so a change reaches days decided before it."
		}
	]
})

export const factsReadBack = property.explore(factsGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"a loss realized outside",
		"a fact stated twice for a year",
		"a day before every fact"
	],
	check: (resources, c) => (drawn) =>
		Effect.gen(function* () {
			const ledger = yield* resources.ledger
			if (Arr.some(drawn.facts.realizedOutside, (row) => BigDecimal.isNegative(row.dollars))) {
				c.note("a loss realized outside")
			}
			const ofYear = Arr.filter(drawn.facts.withheld, (row) => row.year === drawn.year)
			if (ofYear.length > 1) {
				c.note("a fact stated twice for a year")
			}
			const asked = dayOfOffset(drawn.day)
			if (Arr.every(ofYear, (row) => row.asOf > asked)) {
				c.note("a day before every fact")
			}
			const stated = yield* state(drawn.facts).pipe(Effect.provide(ledger.owner))
			const again = yield* state(drawn.facts).pipe(Effect.provide(ledger.owner))
			assert.deepEqual(
				[stated.kind, again.kind],
				[noFacts(drawn.facts) ? "unchanged" : "accepted", "unchanged"],
				"the facts are stated, and the same facts stated again add nothing"
			)
			const asOwner = yield* ownedFacts().pipe(Effect.provide(ledger.owner))
			const asBot = yield* facts().pipe(Effect.provide(ledger.bot))
			assert.deepEqual(
				[normalFacts(asOwner), normalFacts(asBot)],
				[normalFacts(drawn.facts), normalFacts(drawn.facts)],
				"every fact the owner stated reads back as stated, to the owner and to the bot"
			)
			assert.deepEqual(
				Option.map(
					standing(
						Arr.filter(asBot.withheld, (row) => row.year === drawn.year),
						asked
					),
					normalYearDollars
				),
				Option.map(standingApart(ofYear, asked), normalYearDollars),
				"the fact standing on a day is the latest stated on or before it"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§4.2, §8.2: the owner's dated facts, the latest by a day standing"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/facts.ts",
			original: "\twithheld: Arr.map(rows.withheld, yearOf),",
			replacement: "\twithheld: Arr.map(rows.dividends, yearOf),",
			why: "The year's dividends read as its withholding, so the safe harbor counts tax never paid."
		},
		{
			file: "packages/ledger/src/facts.ts",
			original: "\t\t\tArr.filter(facts, (fact) => fact.asOf <= day),",
			replacement: "\t\t\tArr.filter(facts, (fact) => fact.asOf < day),",
			why: "A fact stated on a day does not stand on it, so the day's tick reads the one before."
		},
		{
			file: "packages/ledger/src/facts.ts",
			original: "\tcharacter: row.character,",
			replacement: '\tcharacter: "short",',
			why: "Every carried loss reads as short-term, so schedule D nets it against the wrong gains."
		}
	]
})

export const breachesRefused = property.explore(breakingGen, {
	needs: { ledger: ledgerNeed },
	situations: [
		"price",
		"fees",
		"splits",
		"lot",
		"relogged",
		"unplaced",
		"unopened",
		"foreign",
		"resold",
		"streak",
		"soldBeforeOpening",
		"decidedBeforeRefresh"
	],
	check: (resources, c) => (breaking) =>
		Effect.gen(function* () {
			const { bot } = yield* resources.ledger
			c.note(breaking.breach)
			const breaching = breachingOf(breaking.breach, breaking.nonPositive)
			const opened = yield* record(OPENING).pipe(at(RUN_AT), Effect.provide(bot))
			assert.equal(opened.kind, "accepted", "the lots the breach is written beside are opened")
			const run = yield* begin(FIRST_DAY).pipe(at(RUN_AT), Effect.provide(bot))
			if (Option.isSome(breaching.placed)) {
				const sold = breaching.placed.value
				yield* decide(run, saleDayOf(sold)).pipe(Effect.provide(bot))
				yield* claim(run, sold.day, salePartOf(sold)).pipe(Effect.provide(bot))
				yield* answer(sold.day, [[salePartOf(sold), { kind: "placed", order: sold.order }]]).pipe(
					Effect.provide(bot)
				)
			}
			for (const [index, events] of Arr.map(
				breaching.before,
				(events, index) => [index, events] as const
			)) {
				const stored = yield* record(events).pipe(
					at(RUN_AT + 1n + BigInt(index)),
					Effect.provide(bot)
				)
				assert.equal(stored.kind, "accepted", "the tick before the breach is stored")
			}
			const before = yield* history().pipe(Effect.provide(bot))
			const outcome =
				breaching.writing.kind === "record"
					? yield* record(breaching.writing.events).pipe(at(RUN_AT + 100n), Effect.provide(bot))
					: yield* decide(run, breaching.writing.decided).pipe(Effect.provide(bot))
			assertVariant(outcome, "kind", "refused", "a write breaking a rule is refused")
			assert.notDeepEqual(
				Arr.filter(lawsOf(outcome.broken), breaks[breaking.breach]),
				[],
				"the refusal names the rule the write broke"
			)
			const after = yield* history().pipe(Effect.provide(bot))
			assert.deepEqual(
				normalized(after),
				normalized(before),
				"a refused write stores none of its rows"
			)
		}),
	oracle: {
		kind: "postgresql",
		name: "the Desk's domains, patterns, checks, keys and containments"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original: '\t\tEffect.succeed<Written>({ kind: "refused", broken: error.refused }),',
			replacement: '\t\tEffect.succeed<Written>({ kind: "unchanged" }),',
			why: "A refused write reads as already stored, so the bot believes fills the ledger never kept."
		}
	]
})

export const standingsCarry = property.explore(chainGen, {
	needs: {},
	situations: ["a joining issuer", "a leaving issuer", "a member"],
	check:
		(_resources, c) =>
		({ persist: days, raws }) =>
			Effect.sync(() => {
				const rule = { size: 3, enter: 0, stay: 0, buffer: 5, persist: days, rankWindow: 5 }
				const issuers = Arr.map(raws, (raw) => Arr.map(raw, issuerOfCik))
				const start = Arr.getUnsafe(issuers, 0)
				const chain = Arr.scan(
					Arr.drop(issuers, 1),
					{ raw: start, ...persistedFrom(start) },
					(carried, raw) => ({
						raw,
						...persist(rule, carried, raw)
					})
				)
				for (const carried of chain) {
					const expected = carriedInOrder({
						raw: Arr.map(carried.raw, cikOfIssuer),
						members: Arr.map(carried.members, cikOfIssuer),
						differing: Arr.map(
							carried.differing,
							([issuer, streak]) => [cikOfIssuer(issuer), streak] as const
						)
					})
					const membership = membershipOf(FIRST_DAY, expected)
					for (const [, stood] of membership.standings) {
						c.note(
							stood.kind === "joining"
								? "a joining issuer"
								: stood.kind === "leaving"
									? "a leaving issuer"
									: "a member"
						)
					}
					assert.deepEqual(
						carriedInOrder(carriedOf(membership)),
						expected,
						"a decided day's standings carry exactly the raw membership, the members and the streaks"
					)
				}
			}),
	oracle: {
		kind: "specification",
		name: "§3.3: the persisted state is the members and each differing issuer's streak"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\t\tArr.filter(carried.members, (cik) => ranked.has(cik)),",
			replacement: "\t\t\t\t\tArr.filter(carried.members, () => true),",
			why: "A member ranked out stands as a member, so its leaving streak is lost and it never leaves."
		}
	]
})

export const fillsFoldExact = property.explore(fillGen, {
	needs: {},
	situations: ["Bought", "Sold", "Adopted"],
	check: (_resources, c) => (fill) =>
		Effect.sync(() => {
			c.note(fill.kind)
			const event = eventOf(recordedFill(fill))
			const dollars =
				event.kind === "bought"
					? event.cost
					: event.kind === "sold"
						? event.proceeds
						: assert.fail("a fill folds as a purchase or a sale")
			assert.deepEqual(
				BigDecimal.normalize(dollars),
				BigDecimal.normalize(dollarsOfFill(fill)),
				"a purchase costs its execution notional plus its fees, a sale yields its execution notional less its fees, exactly"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§6.1: a lot's basis and a sale's proceeds as the broker states the fill"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\tcost: BigDecimal.sum(recorded.notional, recorded.fees),",
			replacement: "\t\t\t\tcost: BigDecimal.subtract(recorded.notional, recorded.fees),",
			why: "A purchase's fees are taken off its basis, so its sale reports a gain too large."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\tcost: BigDecimal.sum(recorded.notional, recorded.fees),",
			replacement:
				"\t\t\t\tcost: BigDecimal.sum(BigDecimal.multiply(recorded.shares, recorded.price), recorded.fees),",
			why: "A purchase multiplies shares by rounded average_price instead of using its stored execution notional."
		},
		{
			file: "packages/ledger/src/ledger.ts",
			original: "\t\t\t\tproceeds: BigDecimal.subtract(recorded.notional, recorded.fees)",
			replacement: "\t\t\t\tproceeds: BigDecimal.sum(recorded.notional, recorded.fees)",
			why: "A sale's fees are added to its proceeds instead of taken off, overstating realized gains."
		}
	]
})
