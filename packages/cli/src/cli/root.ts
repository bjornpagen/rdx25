import { Layer } from "effect";
import { Command } from "effect/cli";
import { security } from "../api/security.ts";
import { servers } from "../api/servers.ts";
import * as Auth from "../runtime/auth.ts";
import * as BaseUrl from "../runtime/base-url.ts";
import * as Client from "../runtime/client.ts";
import * as Describe from "../runtime/describe.ts";
import * as Groups from "../runtime/groups.ts";
import * as Input from "../runtime/input.ts";
import * as Output from "../runtime/output.ts";

export const table = [{ load: () => import("./editor.ts"), name: "editor" }];

export const root = (args: readonly string[]) =>
  Groups.root(
    table,
    (groups) =>
      Command.make("rdx25").pipe(
        Command.withSubcommands(groups),
        Command.withGlobalFlags([
          BaseUrl.baseUrlSetting,
          BaseUrl.serverSetting,
          BaseUrl.serverVariableSetting,
          Auth.allowCredentialsForBaseUrl,
          Output.OutputPath,
          Output.Force,
          Describe.describeFlag,
          Client.timeoutSetting,
          Output.idleTimeoutSetting,
          Client.retriesSetting,
          Client.retryUnsafeSetting,
          Client.verboseSetting,
          Output.Raw,
          Output.MaxRecordBytes,
          Output.errorFormatSetting,
          Output.dryRunSetting,
        ]),
      ),
    args,
  );

export const services = Layer.mergeAll(
  BaseUrl.layer(servers, "RDX25"),
  Auth.layer(security, []),
  Auth.redactedNames(security),
  Input.stdinClaimLayer,
);
