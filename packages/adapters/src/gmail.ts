import {
	type Address,
	type EffectGmailRoute,
	GmailFailed,
	type GmailMessage,
	type OidcTokenBinding,
	sendGmail as sendViaEmail
} from "@bjornpagen/email/gmail-effect"
import { Effect } from "effect"

export {
	GmailFailed,
	type Address,
	type EffectGmailRoute as GmailRoute,
	type GmailMessage as Message,
	type OidcTokenBinding
}

/**
 * Sends one email as `from` to `to` through Gmail's API, keyless, via `@bjornpagen/email/gmail-effect`.
 */
export const sendGmail = Effect.fn("rdx25.adapters.gmail.send")(function* (
	route: EffectGmailRoute,
	from: Address,
	to: ReadonlyArray<Address>,
	message: GmailMessage
) {
	yield* sendViaEmail(route, from, to, message, { boundaryPrefix: "rdx25" })
})
