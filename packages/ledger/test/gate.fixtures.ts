import type * as gRuntime from "@bjornpagen/grizzle/runtime"
import { array, bytes, type Gen } from "@bjornpagen/testing/gen"
import { Option } from "effect"

/** The binary frames the gate sends a run, in order: one to eight, each of up to 64 bytes, an empty one included. */
export const framesGen: Gen<ReadonlyArray<Uint8Array>> = array(bytes({ min: 0, max: 64 }), {
	min: 1,
	max: 8
})

/**
 * A Worker's runtime answering the door's upgrade, as Workers' WebSocket does from compatibility date 2026-03-17: a 101
 * whose socket reads its `binaryType` when it is accepted ("blob" unless the door set another), then, once the door has
 * listened, delivers each frame as that type and closes.
 */
export const runtimeOf = (frames: ReadonlyArray<Uint8Array>) => {
	const listeners = new Map<string, ReadonlyArray<(event: unknown) => void>>()
	const emit = (type: string, event: unknown) => {
		for (const listener of listeners.get(type) ?? []) {
			listener(event)
		}
	}
	const socket: gRuntime.FetchUpgradedWebSocket = {
		binaryType: "blob",
		accept: () => {
			const delivered = socket.binaryType
			void Promise.resolve().then(() => {
				for (const frame of frames) {
					emit("message", {
						data:
							delivered === "arraybuffer"
								? Uint8Array.from(frame).buffer
								: new Blob([Uint8Array.from(frame)])
					})
				}
				emit("close", { code: 1000, reason: "", wasClean: true })
			})
		},
		send: () => undefined,
		close: () => undefined,
		addEventListener: (type, listener) => {
			listeners.set(type, [...(listeners.get(type) ?? []), listener])
		}
	}
	const answer = Object.assign(
		Object.defineProperty(new Response(null), "status", { value: 101 }),
		{
			webSocket: socket
		}
	)
	const stub: typeof globalThis.fetch = (_input, init) => {
		const auth = new Headers(init?.headers).get("authorization")
		if (auth === null || auth === "") {
			return Promise.resolve(new Response(null, { status: 404 }))
		}
		return Promise.resolve(answer)
	}
	return stub
}

/** A message's data as the bytes of an ArrayBuffer, or none for anything else (a Blob, a text). */
export const arrayBufferBytesOf = (event: unknown): Option.Option<ReadonlyArray<number>> =>
	typeof event === "object" &&
	event !== null &&
	"data" in event &&
	event.data instanceof ArrayBuffer
		? Option.some(Array.from(new Uint8Array(event.data)))
		: Option.none()
