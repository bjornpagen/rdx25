import type { Trouble } from "@rdx25/emails/payloads"
import { Cause, Effect, Exit, Formatter, Option, Schema } from "effect"
import { alert } from "#alert.ts"
import { digest } from "#digest.ts"
import { SignedOut, tick } from "#tick.ts"

/** What ended a run, as an alert names it: the failure the cause holds, a defect's, or an interruption. */
const failureOf = <E>(cause: Cause.Cause<E>): string => cause.pipe(Cause.squash, Formatter.format)

/** The trouble of a failed tick: signed out of the broker, or crashed with its failure. */
const tickTrouble = <E>(cause: Cause.Cause<E>): Trouble =>
	cause.pipe(
		Cause.findErrorOption,
		Option.filter(Schema.is(SignedOut)),
		Option.match({
			onNone: (): Trouble => ({ kind: "tick-crashed", failure: failureOf(cause) }),
			onSome: (): Trouble => ({ kind: "oauth-expired" })
		})
	)

/**
 * The 15:30 job (§1.3): the tick, then the digest, which sends only on Fridays and the month's first trading day. A
 * tick that fails sends its alert (`oauth-expired` when it is signed out of the broker, `tick-crashed` otherwise) and
 * the digest does not run; a digest that fails sends `digest-crashed`. Each failure is logged whole before its alert,
 * so the Worker's logs hold what the email names.
 */
export const job = Effect.gen(function* () {
	const ticked = yield* Effect.exit(tick)
	if (Exit.isFailure(ticked)) {
		yield* Effect.logError("the tick failed", ticked.cause)
		return yield* ticked.cause.pipe(tickTrouble, alert)
	}
	const digested = yield* Effect.exit(digest)
	if (Exit.isFailure(digested)) {
		yield* Effect.logError("the digest failed", digested.cause)
		return yield* alert({ kind: "digest-crashed", failure: failureOf(digested.cause) })
	}
})
