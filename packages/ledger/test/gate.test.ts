/**
 * The ledger's door (gate.ts) hands grizzle every binary frame the gate sends as an ArrayBuffer of its bytes, in order,
 * on a Worker whose runtime delivers a WebSocket's binary frames as Blobs unless asked otherwise (compatibility date
 * 2026-03-17 on, `websocket_standard_binary_type`). Oracle: Cloudflare's compatibility flag documentation, modelled by
 * a runtime that reads the socket's binaryType when it is accepted.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Effect, Option, Redacted } from "effect"
import { gateWebSocket } from "#gate.ts"
import { arrayBufferBytesOf, framesGen, runtimeOf } from "#test/gate.fixtures.ts"

export const doorDeliversArrayBuffers = property.explore(framesGen, {
	needs: {},
	situations: ["one frame", "several frames", "an empty frame"],
	check: (_resources, c) => (frames) =>
		Effect.gen(function* () {
			c.note(frames.length === 1 ? "one frame" : "several frames")
			if (Arr.some(frames, (frame) => frame.length === 0)) {
				c.note("an empty frame")
			}
			const door = gateWebSocket(
				runtimeOf(frames),
				Redacted.make("a gate secret")
			)("wss://db.example/")
			const received: Array<unknown> = []
			door.addEventListener("message", (event) => {
				received.push(event)
			})
			yield* Effect.callback<void>((resume) => {
				door.addEventListener("close", () => resume(Effect.void))
			})
			assert.deepEqual(
				Arr.map(received, arrayBufferBytesOf),
				Arr.map(frames, (frame) => Option.some(Array.from(frame))),
				"every frame reaches grizzle as an ArrayBuffer of its bytes, in order"
			)
		}),
	oracle: {
		kind: "specification",
		name: "Workers' websocket_standard_binary_type: binary frames are Blobs unless binaryType is arraybuffer"
	},
	kept: [],
	kills: [
		{
			file: "packages/ledger/src/gate.ts",
			original: '\t\t\tsocket.binaryType = "arraybuffer"',
			replacement: '\t\t\tsocket.binaryType = "blob"',
			why: "Every frame of the server's stream reaches grizzle as a Blob, which it reads as a text message and closes on, so no Worker reads or writes the ledger."
		}
	]
})
