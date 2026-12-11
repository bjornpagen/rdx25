/**
 * An admitted run (run.ts ran) answers 204 when its job ends and 500 when it fails, having logged the failure's whole
 * cause at error level, so a run whose alert also fails still leaves its cause in the Worker's logs. Oracle: answer's
 * own statement of its answers.
 */
import { agree, exact } from "@bjornpagen/testing/oracle"
import { property } from "@bjornpagen/testing/property"
import { Array as Arr, Cause, Effect, Logger, type LogLevel, Option, Schema } from "effect"
import { ran } from "#run.ts"
import { JobFailed, jobGen } from "#test/run.fixtures.ts"

export const failedRunLogsItsCause = property.explore(jobGen, {
	needs: {},
	situations: ["a run that ends", "a run that fails"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.fails ? "a run that fails" : "a run that ends")
			const logged: Array<Readonly<{ level: LogLevel.LogLevel; cause: Cause.Cause<unknown> }>> = []
			const recorder = Logger.make((options) => {
				logged.push({ level: options.logLevel, cause: options.cause })
			})
			const job = drawn.fails ? Effect.fail(JobFailed.make({ number: drawn.number })) : Effect.void
			const response = yield* ran(job).pipe(
				Effect.provideService(Logger.CurrentLoggers, new Set([recorder]))
			)
			const failures = Arr.filter(
				logged,
				(entry) =>
					entry.level === "Error" &&
					entry.cause.pipe(
						Cause.findErrorOption,
						Option.exists((error) => Schema.is(JobFailed)(error) && error.number === drawn.number)
					)
			)
			yield* agree(
				[
					["the answer's status", response.status],
					["the status the job's end names", drawn.fails ? 500 : 204]
				],
				exact
			)
			yield* agree(
				[
					["failures logged at error level", failures.length],
					["the job's failures", drawn.fails ? 1 : 0]
				],
				exact
			)
		}),
	oracle: {
		kind: "specification",
		name: "run.ts answer: 204 when the job ends, 500 when it fails, its cause logged"
	},
	kept: [],
	kills: [
		{
			file: "packages/bot/src/run.ts",
			original:
				'\tEffect.exit(job.pipe(Effect.tapCause((cause) => Effect.logError("the run failed", cause)))).pipe(',
			replacement: "\tEffect.exit(job).pipe(",
			why: "A run that fails answers 500 with nothing logged, so a run whose alert also fails leaves no cause anywhere."
		}
	]
})
