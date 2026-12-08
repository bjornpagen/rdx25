import { defineRunner, noMutation } from "@bjornpagen/testing/runner"
import { Layer } from "effect"

/**
 * The ledger's runner: its properties, each worker over a ledger of its own on the test cluster, migrated under the
 * worker's role prefix and cloned for every case (test/ledger.fixtures.ts).
 */
export default defineRunner({
	include: ["test/*.test.ts"],
	smallStack: [],
	conditions: [],
	layer: Layer.empty,
	mutation: noMutation
})
