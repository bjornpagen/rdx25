import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * The emails' runner: their properties, which need no service. They render through the built templates (`pnpm build`
 * runs before `test` and `load`), since Node runs no `.tsx`.
 */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
