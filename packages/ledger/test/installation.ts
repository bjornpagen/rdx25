import { sha256 } from "@bjornpagen/grizzle/sha256"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { Array as Arr, Effect, FileSystem, Order, Path, String as Str } from "effect"
import { clusterFor } from "#clusters.ts"

/**
 * A fresh template installs fixed PostgreSQL roles shared by the whole cluster.
 * Include the installer, compiler, runtime and fixture inputs in the throwaway
 * family identity so an updated build cannot inherit another template's roles.
 */
const installation = Effect.gen(function* () {
	const fs = yield* FileSystem.FileSystem
	const path = yield* Path.Path
	const root = yield* path.fromFileUrl(new URL("../../../", import.meta.url))
	const ledger = "packages/ledger"
	const grizzle = "vendor/grizzle/packages"
	const sources = yield* fs.readDirectory(path.join(root, ledger, "src"))
	const files = [
		`${ledger}/package.json`,
		`${ledger}/grizzle.config.ts`,
		`${ledger}/src/clusters.ts`,
		`${ledger}/test/ledger.fixtures.ts`,
		`${ledger}/test/installation.ts`,
		...Arr.map(Arr.filter(sources, Str.includes(".schema.")), (file) => `${ledger}/src/${file}`)
	]
	for (const part of ["cli", "engine", "run", "schema", "text"]) {
		const dir = `${grizzle}/${part}/src`
		const entries = yield* fs.readDirectory(path.join(root, dir), { recursive: true })
		for (const entry of entries) {
			if (Str.endsWith(".ts")(entry)) {
				files.push(`${dir}/${entry}`)
			}
		}
	}
	const targets = `${grizzle}/engine/targets`
	for (const target of yield* fs.readDirectory(path.join(root, targets))) {
		files.push(`${targets}/${target}/engine.json`)
	}
	const parts = yield* Effect.forEach(Arr.sort(files, Order.String), (name) =>
		Effect.map(fs.readFile(path.join(root, name)), (bytes) => `${name}\0${sha256(bytes).toHex()}`)
	)
	const identity = sha256(new TextEncoder().encode(Arr.join(parts, "\0"))).toHex()
	return clusterFor(`test_${Str.slice(0, 56)(identity)}`)
})

export const testCluster = await installation.pipe(
	Effect.provide(NodeServices.layer),
	Effect.runPromise
)
