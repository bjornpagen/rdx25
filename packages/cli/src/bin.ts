#!/usr/bin/env node

import * as NodeHttpClient from "@effect/platform-node/NodeHttpClient";
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import type { Dispatcher } from "@effect/platform-node/Undici";
import { Agent, EnvHttpProxyAgent } from "@effect/platform-node/Undici";
import { Effect, Layer, References } from "effect";
import { CliConfig, CliOutput } from "effect/cli";
import { HttpClient } from "effect/http";
import { services } from "./cli/root.ts";
import { run } from "./main.ts";
import * as Client from "./runtime/client.ts";
import * as Output from "./runtime/output.ts";
import * as Redact from "./runtime/redact.ts";

const direct = (options: Agent.Options) =>
  Effect.acquireRelease(
    Effect.sync(() => new Agent(options)),
    (pool) => Effect.promise(() => pool.close()),
  );

const environment = (options: EnvHttpProxyAgent.Options) =>
  Effect.acquireRelease(
    Effect.sync(() => new EnvHttpProxyAgent(options)),
    (pool) => Effect.promise(() => pool.close()),
  );

const clientOver = (dispatcher: Dispatcher) =>
  Effect.provideService(NodeHttpClient.makeUndici, NodeHttpClient.Dispatcher, dispatcher);

const pathClients = (directOptions: Agent.Options, environmentOptions: EnvHttpProxyAgent.Options) =>
  Effect.all({
    direct: Effect.flatMap(direct(directOptions), clientOver),
    environment: Effect.flatMap(environment(environmentOptions), clientOver),
  });

const transport = Layer.effect(
  Client.Transport,
  Effect.all({ plain: pathClients({}, {}) }).pipe(
    Effect.map((clients) => Client.plainClients(clients.plain)),
  ),
);

const clientPolicy = Layer.succeed(Output.ClientPolicy, { binName: "rdx25", version: "1.0.0" });

const entry = Layer.mergeAll(
  NodeServices.layer,
  transport,
  clientPolicy,
  services,
  Redact.runCredentialsLayer,
  Output.runRecordLayer,
  CliOutput.layerPresenter(Output.presenter),
  CliConfig.layer({ builtIns: Output.builtIns }),
  Layer.succeed(References.LogToStderr, true),
  Layer.succeed(HttpClient.TracerPropagationEnabled, false),
);

run.pipe(Effect.provide(entry), NodeRuntime.runMain({ disableErrorReporting: true }));
