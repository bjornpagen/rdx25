import { assert } from "@bjornpagen/testing/assert"
import { finite } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { Effect, Exit, Option, Schema } from "effect"
import { GmailFailed, sendGmail } from "#gmail.ts"
import { outcomeGen, routeOf } from "#test/gmail.fixtures.ts"

export const gmailUsesManagedBinding = property.exhaust(finite(outcomeGen), {
	box: "all outcomes of a send through a managed Gmail binding",
	needs: {},
	situations: ["accepted", "unbound", "rejected", "unavailable", "incomplete", "redirect"],
	check: (_resources, c) => (outcome) =>
		Effect.gen(function* () {
			c.note(outcome)
			const sent = yield* Effect.exit(
				sendGmail(routeOf(outcome), "sender@example.com", ["recipient@example.com"], {
					subject: "notification",
					html: "<p>hi</p>",
					text: "hi"
				})
			)
			if (outcome === "accepted") {
				assert.ok(Exit.isSuccess(sent), "Gmail accepted the message and returned both receipt IDs")
				return
			}
			assert.ok(
				sent.pipe(Exit.findErrorOption, Option.exists(Schema.is(GmailFailed))),
				"Missing or unconfirmed delivery fails as GmailFailed"
			)
		}),
	oracle: {
		kind: "specification",
		name: "Only a confirmed Gmail response through the managed binding succeeds"
	},
	kept: [],
	kills: [
		{
			file: "packages/adapters/src/gmail.ts",
			original: '\tyield* sendViaEmail(route, from, to, message, { boundaryPrefix: "rdx25" })',
			replacement: "",
			why: "Skipping sendViaEmail drops all Gmail delivery and silently succeeds even when the Gmail binding is absent or the request fails."
		}
	]
})
