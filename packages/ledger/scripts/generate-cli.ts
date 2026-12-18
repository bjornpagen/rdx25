import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import { Console, Effect, Path } from "effect"
import { ChildProcess, ChildProcessSpawner } from "effect/process"

const check = process.argv.includes("--check")

const program = Effect.scoped(
	Effect.gen(function* () {
		const path = yield* Path.Path
		const spawner = yield* ChildProcessSpawner.ChildProcessSpawner

		const root = yield* path.fromFileUrl(new URL("../../..", import.meta.url))
		const spec = yield* path.fromFileUrl(
			new URL("../migrations/config/openapi/owner.json", import.meta.url)
		)
		const config = yield* path.fromFileUrl(new URL("./cli-owner.config.json", import.meta.url))
		const out = yield* path.fromFileUrl(new URL("../../cli", import.meta.url))
		const bin = yield* path.fromFileUrl(
			new URL("../../../vendor/grizzle/packages/cli-generator/src/bin.ts", import.meta.url)
		)

		const proc = yield* spawner.spawn(
			ChildProcess.make(
				process.execPath,
				[bin, "generate", spec, "--config", config, "--out", out, ...(check ? ["--check"] : [])],
				{
					cwd: root,
					stdout: "inherit",
					stderr: "inherit"
				}
			)
		)
		const code = yield* proc.exitCode
		if (code !== 0) {
			return yield* Effect.fail(`grizzle-cli-generator exited ${String(code)}`)
		}
		yield* Console.log(
			check ? "Verified @rdx25/cli against owner.json" : "Generated @rdx25/cli from owner.json"
		)
	})
)

NodeRuntime.runMain(program.pipe(Effect.provide(NodeServices.layer)))
