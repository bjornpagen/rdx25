import { SignInLost } from "@rdx25/adapters/oauth"
import { marketDayOf } from "@rdx25/adapters/time"
import { DateTime, Effect, Schema } from "effect"
import { runDay } from "#day.ts"
import { readSettings } from "#settings.ts"
import { worldOf } from "#world.ts"

/** The tick is signed out of the broker until the owner consents again: the job sends `oauth-expired` for it. */
export class SignedOut extends Schema.TaggedError<SignedOut, { readonly brand: unique symbol }>()(
	"SignedOut",
	{ lost: SignInLost }
) {}

/**
 * The 15:30 tick (§1.3): the decision instant's trading day picks the configuration in force and the owner's facts
 * that stand; then one trading day runs (day.ts) against the live world.
 */
export const tick = Effect.gen(function* () {
	const now = yield* DateTime.now
	const settings = yield* now.pipe(marketDayOf, readSettings)
	const world = yield* worldOf(now, settings).pipe(
		Effect.catchIf(Schema.is(SignInLost), (lost) => Effect.fail(SignedOut.make({ lost })))
	)
	yield* runDay(settings, world)
})
