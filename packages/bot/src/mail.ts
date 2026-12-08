import { type GmailFailed, type GmailRoute, sendGmail } from "@rdx25/adapters/gmail"
import type { Rendered } from "@rdx25/emails/templates"
import type { Address } from "@rdx25/ledger/configuration"
import { Context, Effect, Layer } from "effect"
import { HttpClient } from "effect/http"

/** Sends a rendered email from a bare address to its recipients; the simulator brings its own. */
export class Mailer extends Context.Service<
	Mailer,
	Readonly<{
		send: (
			from: Address,
			to: ReadonlyArray<Address>,
			rendered: Rendered
		) => Effect.Effect<void, GmailFailed>
	}>
>()("@rdx25/bot/mail/Mailer") {}

/** The Mailer of a Worker: Gmail's API over the route the Worker's bindings name (adapters/gmail.ts). */
export const gmailLayer = (route: GmailRoute) =>
	Layer.effect(
		Mailer,
		Effect.gen(function* () {
			const client = yield* HttpClient.HttpClient
			return Mailer.of({
				send: (from, to, rendered) =>
					sendGmail(route, from, to, rendered).pipe(
						Effect.provideService(HttpClient.HttpClient, client)
					)
			})
		})
	)
