import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { Redacted } from "effect"

/**
 * A WebSocket to the database gate as grizzle's `webSocket` transport opens one: delegates to
 * `@bjornpagen/grizzle/runtime`'s `fetchWebSocket` with `Authorization: Bearer <secret>`.
 */
export const gateWebSocket =
	(fetch: typeof globalThis.fetch, secret: Redacted.Redacted) =>
	(url: string): gRuntime.PgWebSocket => {
		const bearer = `Bearer ${Redacted.value(secret)}`
		return gRuntime.fetchWebSocket({
			fetch,
			headers: { authorization: bearer }
		})(url)
	}
