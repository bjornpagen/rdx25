import { Effect, Stdio } from "effect";
import { CliOutput, Command } from "effect/cli";
import { root } from "./cli/root.ts";
import * as Output from "./runtime/output.ts";

export const run = Stdio.Stdio.use((stdio) => stdio.args).pipe(
  Effect.flatMap(root),
  Effect.flatMap((command) =>
    Command.run(command, { renderErrors: false, version: "1.0.0" }).pipe(
      Effect.provideService(CliOutput.Formatter, Output.formatter(command)),
    ),
  ),
  Output.exitForHelp,
  Output.finalCatch([], { envPrefix: "RDX25" }),
);
