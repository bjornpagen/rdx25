import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/** The simulation's runner: the bot's real day against the simulated broker, over the market history each worker loads. */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
