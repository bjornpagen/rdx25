import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/** backtest's runner: the decision's properties against the real solver, which each worker loads as a need. */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
