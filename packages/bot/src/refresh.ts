import { Sec } from "@rdx25/adapters/sec"
import { marketDayOf } from "@rdx25/adapters/time"
import { isoOf } from "@rdx25/core/model"
import {
	conceptsOf,
	observeCandidate,
	readingFromObserved,
	type Screen,
	screenedOf
} from "@rdx25/core/universe"
import type { Review } from "@rdx25/emails/payloads"
import { type Configuration, inForce } from "@rdx25/ledger/configuration"
import { edition, editions, refresh } from "@rdx25/ledger/ingest"
import { Array as Arr, DateTime, Effect, Option, Schema, Stream } from "effect"
import { refusalOf } from "#store.ts"

/** No edition of the configuration is in force on the day of a refresh: the owner's first edition names the candidates. */
class EditionMissing extends Schema.TaggedError<
	EditionMissing,
	{ readonly brand: unique symbol }
>()("EditionMissing", { day: Schema.Finite }) {}

/** The ledger did not take a day's refresh, in its words: a day is refreshed once. */
class RefreshRefused extends Schema.TaggedError<
	RefreshRefused,
	{ readonly brand: unique symbol }
>()("RefreshRefused", { day: Schema.Finite, message: Schema.String }) {}

/**
 * A refresh's review, and who it goes to: the edition's own sender and recipients, read by the refresh's login, which
 * reads no other settings of the bot.
 */
type Refreshed = Readonly<{ review: Review; email: Configuration["email"] }>

/** What the screen reads of an edition. */
const screenOf = (configuration: Configuration): Screen => ({
	candidates: configuration.candidates,
	rdOverrides: configuration.rdOverrides,
	hand: new Map(Arr.map(configuration.hand, (entry) => [entry.ticker, entry.intensity] as const)),
	shareCounts: new Map(
		Arr.map(
			configuration.shares,
			(entry) => [entry.ticker, { end: entry.asOf, shares: entry.shares }] as const
		)
	),
	depositary: new Map(
		Arr.map(
			configuration.depositaries,
			(entry) => [entry.ticker, entry.ordinaryPerReceipt] as const
		)
	)
})

/**
 * The refresh of the screen's SEC facts (§3.2, §3.3) as the refresh's login, on the trading day of now. Every candidate
 * of the edition in force is read at once, each issuer's companyfacts streamed through the SEC client, which keeps only
 * the facts of the concepts the screen reads, and of those the refresh keeps only the facts a reading reads (`screenedOf`);
 * SEC's rate limit paces the requests, and the runtime's own bound on open connections paces the bodies. Every fact
 * kept is written to the ledger as filed, the day's refresh whole in one write. What it returns is the refresh's review (the issuers whose cover count disagrees with their weighted-average
 * count, and those with no count, which the owner reviews) and the edition's sender and recipients to mail it with.
 */
export const refreshFacts = Effect.gen(function* () {
	const now = yield* DateTime.now
	const day = marketDayOf(now)
	const headers = yield* editions()
	const header = yield* Effect.fromOption(inForce(headers, day)).pipe(
		Effect.mapError(() => EditionMissing.make({ day }))
	)
	const configuration = yield* edition(header)
	const screen = screenOf(configuration)
	const sec = yield* Sec
	const answered = yield* Stream.fromIterable(screen.candidates).pipe(
		Stream.mapEffect(
			(candidate) =>
				sec.facts(candidate.cik, conceptsOf(screen, candidate.cik)).pipe(
					Stream.runCollect,
					Effect.map((filed) => {
						const screened = screenedOf(filed)
						const observed = observeCandidate(screen, candidate, screened)
						return { candidate, screened, observed }
					})
				),
			{ concurrency: "unbounded" }
		),
		Stream.runCollect
	)
	const written = yield* refresh({
		day,
		answered: Arr.map(
			answered,
			({ candidate, screened, observed }) => [candidate.cik, screened, observed] as const
		)
	})
	yield* Option.match(refusalOf(written), {
		onNone: () => Effect.void,
		onSome: (message) => Effect.fail(RefreshRefused.make({ day, message }))
	})
	const readings = Arr.map(answered, ({ candidate, observed }) =>
		readingFromObserved(screen, candidate, observed)
	)
	const review: Review = {
		day,
		edition: header.edition,
		candidates: readings.length,
		counted: Arr.filter(readings, (reading) => Option.isSome(reading.shares)).length,
		disagreements: Arr.flatMap(readings, (reading) =>
			reading.disagreement.pipe(
				Option.map((disagreement) => ({
					ticker: reading.ticker,
					...disagreement
				})),
				Option.toArray
			)
		),
		uncounted: Arr.flatMap(readings, (reading) =>
			Option.isNone(reading.shares) ? [reading.ticker] : []
		)
	}
	yield* Effect.log(
		`refresh ${isoOf(day)}: ${String(review.counted)} of ${String(review.candidates)} candidates of edition ${String(header.edition)} counted, their facts written to the ledger`
	)
	const refreshed: Refreshed = { review, email: configuration.email }
	return refreshed
}).pipe(Effect.withSpan("rdx25.refresh"))
