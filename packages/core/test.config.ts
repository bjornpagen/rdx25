import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/** core's runner: its properties, which need no service and no database. */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
