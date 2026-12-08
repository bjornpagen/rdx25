import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/** adapters' runner: its properties, against in-process servers and recorded transcripts; no network. */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
