import { regex } from "arkregex"
import { Effect, Option, Redacted, String as Str } from "effect"

/** What a listener of the door's WebSocket is handed. */
type Listener = (event: unknown) => void

/**
 * The WebSocket grizzle's webSocket transport drives (its PgWebSocket), as the door makes it: binary messages as
 * ArrayBuffers, each write sent as one, and the events `open`, `message`, one `close` and `error`.
 */
type DoorSocket = {
	binaryType: "arraybuffer"
	send: (data: Uint8Array) => void
	close: () => void
	addEventListener: (type: "open" | "message" | "close" | "error", listener: Listener) => void
}

/**
 * The WebSocket a Worker's fetch answers a 101 with (Workers' `Response.webSocket`), as far as the door uses it. Its
 * `binaryType` is "blob" by default from compatibility date 2026-03-17 (`websocket_standard_binary_type`), so a binary
 * frame arrives as a Blob unless the door asks for ArrayBuffers before it accepts.
 */
export type WorkerSocket = {
	binaryType: "arraybuffer" | "blob"
	readonly accept: () => void
	readonly send: (data: Uint8Array) => void
	readonly close: () => void
	readonly addEventListener: (
		type: "message" | "close" | "error",
		listener: (event: unknown) => void
	) => void
}

/** A fetch answer as a Worker's runtime makes it: a 101 carries its WebSocket, any other answer none. */
type Upgraded = Response & Readonly<{ webSocket?: WorkerSocket }>

/**
 * RFC 6455 section 7.4.1: the close code of a connection closed with no close frame.
 *
 * @formatConstant a WebSocket close code
 */
const ABNORMAL_CLOSURE = 1006

/**
 * The status of an upgrade the server took (RFC 9110 section 15.2.2).
 *
 * @formatConstant an HTTP status code
 */
const SWITCHING_PROTOCOLS = 101

/** The WebSocket a Worker's runtime answered an upgrade with: a 101's, or none. */
const upgradedOf = (response: Upgraded): Option.Option<WorkerSocket> =>
	response.status === SWITCHING_PROTOCOLS
		? Option.fromUndefinedOr(response.webSocket)
		: Option.none()

/**
 * A WebSocket to cloudflare-gate's database door as grizzle's webSocket transport opens one, made the one way a Worker
 * can carry a header on it: the runtime's fetch (Effect's `FetchHttpClient.Fetch`) with `Upgrade: websocket` and the
 * program's gate secret, whose 101 answer holds the socket. Effect's HTTP client refuses an upgrade, and a browser's
 * `new WebSocket(url)` sends no header, so neither could carry the secret. The upgrade starts only after a yield, so
 * every listener grizzle adds when the socket is made hears how it ends, and nothing is sent until the answer comes:
 * grizzle's stream waits for `open`. Any other answer (the gate's 404 for a secret it does not know, the edge's 403
 * for a request from outside the zone) or a fetch that fails fails the socket as a runtime reports a refused upgrade:
 * an `error`, then a close with no frame whose reason names the status, never the secret.
 */
export const gateWebSocket =
	(fetch: typeof globalThis.fetch, secret: Redacted.Redacted) =>
	(url: string): DoorSocket => {
		const listeners = new Map<string, ReadonlyArray<Listener>>()
		const dispatch = (type: string, event: unknown) => {
			for (const listener of listeners.get(type) ?? []) {
				listener(event)
			}
		}
		const state: { socket: Option.Option<WorkerSocket>; closed: boolean } = {
			socket: Option.none(),
			closed: false
		}
		const refused = (reason: string) => {
			dispatch("error", {})
			dispatch("close", { code: ABNORMAL_CLOSURE, reason, wasClean: false })
		}
		const accepted = (socket: WorkerSocket) => {
			socket.binaryType = "arraybuffer"
			socket.accept()
			state.socket = Option.some(socket)
			socket.addEventListener("message", (event) => dispatch("message", event))
			socket.addEventListener("close", (event) => dispatch("close", event))
			socket.addEventListener("error", (event) => dispatch("error", event))
			if (state.closed) {
				socket.close()
			} else {
				dispatch("open", {})
			}
		}
		const upgrade = Effect.tryPromise({
			try: (): Promise<Upgraded> =>
				fetch(Str.replace(regex("^wss:"), "https:")(url), {
					headers: {
						upgrade: "websocket",
						authorization: `Bearer ${Redacted.value(secret)}`
					}
				}),
			catch: (cause) => String(cause)
		})
		Effect.runFork(
			Effect.yieldNow.pipe(
				Effect.andThen(upgrade),
				Effect.match({
					onFailure: (failed) => refused(`the gate's upgrade failed: ${failed}`),
					onSuccess: (response) =>
						Option.match(upgradedOf(response), {
							onNone: () => refused(`the gate answered ${String(response.status)}`),
							onSome: accepted
						})
				})
			)
		)
		return {
			binaryType: "arraybuffer",
			addEventListener: (type, listener) => {
				listeners.set(type, [...(listeners.get(type) ?? []), listener])
			},
			send: (data) => {
				Option.getOrThrowWith(
					state.socket,
					() => new Error("grizzle sent on the gate's WebSocket before it opened")
				).send(data)
			},
			close: () => {
				state.closed = true
				Option.map(state.socket, (socket) => socket.close())
			}
		}
	}
