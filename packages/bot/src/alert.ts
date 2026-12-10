import { marketDayOf } from "@rdx25/adapters/time"
import type { Alert, Trouble } from "@rdx25/emails/payloads"
import { render } from "@rdx25/emails/templates"
import { alertView } from "@rdx25/emails/views"
import { DateTime, Effect } from "effect"
import { Mailer } from "#mail.ts"
import { readSettings } from "#settings.ts"

/**
 * An immediate alert (§8.1) about what ended a run of the tick or the digest: today's day in New York, rendered and
 * sent to the recipients of the edition in force today.
 */
export const alert = Effect.fn("rdx25.bot.alert")(function* (trouble: Trouble) {
	const mailer = yield* Mailer
	const now = yield* DateTime.now
	const day = marketDayOf(now)
	const settings = yield* readSettings(day)
	const sent: Alert = { day, trouble }
	const rendered = yield* render(alertView(sent))
	yield* mailer
		.send(settings.email.from, settings.email.to, rendered)
		.pipe(
			Effect.tapError((error) =>
				Effect.logError(
					`alert ${trouble.kind} email failed (${error.step}: ${error.message}): ${rendered.subject}\n${rendered.text}`
				)
			)
		)
	yield* Effect.log(`alert ${trouble.kind}: sent`)
})
