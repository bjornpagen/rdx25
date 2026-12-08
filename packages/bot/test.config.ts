import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/** The bot's runner: the §8 gates' properties and the runs writer's, which need no service. */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
