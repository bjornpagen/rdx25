# Working in rdx25

rdx25 manages the taxable part of one person's portfolio as a private stock index: the 25 largest US-listed
companies that spend at least 4% of revenue on research and development, held by total market value. Once a
trading day, at 15:30 ET, it reads the account, decides lot by lot what to buy and sell with one convex
optimization that weighs tracking the index against taxes, and sends market orders, each sale naming its lots, to a
dedicated Robinhood account. The whole design, its math and its acceptance bar live in `rdx25-v1-locked.md`; this
file is how the code is written.

## Code is the documentation

Code, types and lint rules are the documentation. The only comments are JSDoc on declarations and the
comments other tools read (license headers, `#__PURE__`, bundler hints, triple-slash references, formatter
ignores, the JSX pragma): oxlint's `no-comment` rule refuses every other comment, and `pnpm format:write`
deletes them with its fix. Write JSDoc and Markdown only for what code cannot express: why a design exists,
what it rejects, and outside facts. They state rules in plain words and never narrate history or cite
documents.

Lint (oxlint and the workspace gate) and Effect's diagnostics record owner decisions: strengthen
them, never weaken them to let code through. Inline suppressions are refused (`no-inline-suppression`); a file a
rule must spare is named in config: a lint rule's in an `oxlint.config.ts` override with its reason. Rules
rejected on purpose live in `toolchain.config.ts`'s `rejected.rules`, and Effect's diagnostics in its
`rejected.diagnostics`, each with its reason. They are off in every block, naming one in a block is a type error,
and turning one back on needs the owner. A rule that forces worse code is rejected, never kept with an allow-list
or worked around.

## Design

- **Representation over control flow.** When a new case appears, change the types so it stops being
  special or stops being expressible, instead of adding a branch, flag, guard or sentinel. Parse at the
  boundary once; never re-validate inside. Absence is a variant or an `Option`, never a fallback.
- **Delete before you add.** A fix removes the cause. A new rule, guard or branch needs evidence that
  deleting something could not do the job.
- **Hard cutovers.** A change replaces the old way everywhere in one go: no shims, aliases or readers of an
  old form.
- **Never defend against a trusted component.** Rows grizzle returns pass through as typed; a broken contract
  dies loudly as a defect, never a state with its own arm.
- **One source for the math.** Every rule and number of the strategy lives in `core`, which the live tick and
  the backtest both call. The solver addon knows nothing of lots, taxes or weights: it solves a sparse QP in
  Clarabel's standard form and returns a status and a primal vector.
- **Zero config.** Configuration that restates a library's default is deleted. A fact picks a variant instead of
  a knob: a socket directory present means the cluster's socket, a gate secret the gate's door. Every setting, the strategy's numbers included, lives
  in the ledger as an edition of the configuration, which the owner edits through `packages/ledger/src/owner.ts`;
  a run reads the edition in force on its day once. The environment holds only how to reach things and their secrets.
- **Libraries as they are meant to be used.** Prefer what Effect, grizzle and the MCP SDK already do over a
  home-rolled version; when in doubt, go with what Effect does.

## Workspace

A Turborepo workspace. Every package sits at `packages/<name>`, is named `@rdx25/<name>`, and exports its raw
TypeScript, except the two with a build step:

- `packages/core`: pure. The index rule, Ledoit–Wolf, the daily decision (locks, each lot's tax price, the QP in
  standard form, the side lock, the sweep, the named lots, the broker's minimum), the lot fold, wash sales, schedule D
  with its carryover by character, and the execution audit.
- `packages/qp`: the clarabel crate (`crate/`) built to WebAssembly for `wasm32-wasip1`, its loader and its types.
- `packages/ledger`: the grizzle schema in four levels, each its own PostgreSQL schema: `rdx25_config` (the configuration's
  editions), `rdx25_sec` (SEC filings each refresh read), `rdx25_account` (the owner's facts and the event log) and `rdx25_next` (each
  run, decision, claim, answer and email); the three logins (the bot's, the owner's, the refresh's), their workload
  queries and the migrations.
- `packages/adapters`: the Robinhood MCP client and its OAuth, and SEC filings.
- `packages/emails`: the React Email templates, `.tsx`, composed of `@bjornpagen/email`'s components alone and built
  to `dist/`.
- `packages/bot`: the two Workers' entries (`worker-tick.ts`, the 15:30 job: the tick, then the digests;
  `worker-refresh.ts`, the SEC refresh), the alerts, Gmail as the mailer, the owner's commands, the one-time consent and
  the environment.
- `packages/backtest`: the replay of `history/` through `core` and `qp`, its §11 rates, and the decision's properties
  against the real solver.
- `packages/sim`: the bot's real day against a simulated Robinhood and an in-memory ledger, its properties and the
  report over the whole history.
- `packages/json`: the JSON door: the `Json` type and `jsonTextOf`, total over it.
- `vendor/toolchain`: the toolchain every repository shares (github.com/bjornpagen/toolchain), a git submodule
  pinned at a commit, whose packages join the workspace and run from source: `@bjornpagen/devtools` (the oxlint
  preset and plugin, the tsconfig bases, the style linter, the workspace gate and the hooks' gate) and
  `@bjornpagen/testing` (the choice-stream testing library and its runner). A fix to them lands in the toolchain
  repository, never here.
- `vendor/email`: the one look of every email the owner's apps send (github.com/bjornpagen/email), a git submodule
  pinned at a commit, whose package `@bjornpagen/email` joins the workspace and runs from source: the theme, the
  components and the render every template uses. A template never names a color, a font or a size of its own; a
  change to the look lands in that repository, never here.
- The root holds `toolchain.config.ts` (rdx25's own decisions for the dev tools: the rules and diagnostics it
  rejects, its Effect-free packages and its packs), `oxlint.config.ts`, `oxlint.ast.config.ts`, `turbo.json`, the
  `tsconfig.json` every package extends, `rdx25-v1-locked.md` and `EMERGENCY.md`. Worker deployment definitions
  (crons, bindings, secrets, and mail service account) live outside this repository.

Inside a package, import through its own `#` map with the real extension; across packages, import the
other package's export by name, without an extension (`@rdx25/core/decide`).

A package that uses no Effect opts out of it in three places, which the workspace gate holds together: its
directory goes on `effectFree` in `toolchain.config.ts`, its tsconfig extends
`@bjornpagen/devtools/tsconfig.effect-free.json`, and its `package.json` depends on no `effect` or `@effect/*`
package. oxlint then runs the preset's Effect-free block over it (no `try`, no `new Error`, no `async`, strict
booleans, no `console`, no `process.env`, no `Math.random`). rdx25 has none: `core`'s properties run on the
testing library, which is Effect.

## Toolchain

- Node 26 runs TypeScript directly by type stripping; pnpm installs. No Bun, no bundler for scripts, no
  loaders. A script is `node <file>.ts`. Two packages have a build step, and only these: `@rdx25/qp` (the Rust
  crate, built to `qp.wasm` by `pnpm build:qp`) and `@rdx25/emails` (its `.tsx` templates, built to `dist/`).
- Nothing is configured twice. Every external dependency's version lives once, in the strict pnpm catalog
  (`pnpm-workspace.yaml`), and a package names it `catalog:`. Node is stated once per reader: the root's
  `devEngines` admits Node 26 and newer (pnpm refuses older), and `@types/node` is 26's. pnpm's settings live in
  `pnpm-workspace.yaml` (exact saves, strict engines, pnpm's own day of release age made strict), never in an `.npmrc`. Private
  workspace packages carry no version, and the dev tools' tsconfig base holds every shared compiler option.
- TypeScript 7.1 beta with Effect's language service built in, from `@effect/tsgo`. The typechecks run
  `toolchain-typecheck`, the dev tools' command for `effect-tsgo tsrs`: Effect's build of tsrs, the oxc project's
  Rust port of the TypeScript 7 compiler, with `noEmit`. They are incremental: the dev tools' tsconfig base sets
  `incremental` and puts each program's build info in its own package's `node_modules/.cache/typecheck.tsbuildinfo`
  (`${configDir}`), so `pnpm types`, which runs every package's and the root's `typecheck` through turbo, rechecks
  only what changed since the last run, and so does `pnpm check`. `pnpm check:full` checks the same programs from
  nothing, the same `typecheck` task with `--incremental false` passed through turbo (`turbo run typecheck --
  --incremental false`, which reads and writes no build info), with turbo's `--force`; the push gate runs it once a
  day, so a stale incremental result lives a day at most.
  `pnpm install` runs `effect-tsgo patch`, which swaps Effect's build of the Go compiler into
  `node_modules` for editors. oxlint's type-aware rules run on tsrs, the
  root's `tsrs` package's `tsrs-lint`, which oxlint finds in `node_modules/.bin`, through `toolchain-oxlint`; no other
  check builds a TypeScript program. The
  tsconfig base lists every diagnostic the installed `@effect/tsgo` ships, every one an error except those
  `toolchain.config.ts` rejects, and the workspace gate holds the list to the plugin's own roster (its
  `oxlint-presets`), so a diagnostic a release adds is listed or the gate fails. The root `tsconfig.json` restates
  the plugin once, the repository's one plugin block, and its `overrides` hold every per-file exception, each
  `include` relative to the root; no package tsconfig declares a plugin. It also adds the `WebWorker` library to the
  base's `ESNext`: the solver meets `WebAssembly` and the web's globals in Node and in a Worker alike, and only that
  library types them.
- After an edit, run `pnpm types`, never the root's `pnpm typecheck`, which checks only the root's config files;
  the hooks run the rest. Both hooks run the toolchain's gate (`vendor/toolchain/packages/devtools/bin/gate.sh`)
  on a snapshot of exactly what they let through, never on the working tree, so one lane's unfinished files never
  fail or pass another's commit or push. The pre-commit hook, skipped during merges and rebases, runs on what the
  index holds `pnpm types`, oxfmt in check mode over the staged files and the AST-only oxlint
  (`oxlint.ast.config.ts`: every rule but the type-aware ones, the dev tools' plugin rules included) over the staged
  code, at once, and builds no lint program. The pre-push hook runs `pnpm check`, the whole gate (`pnpm check:full`, the same gate from scratch, once a
  day), on each commit the
  push sends, then `toolchain-test affected` in each package with a `test.config.ts`. It runs on every push, one
  sending the toolchain's gitlink alone, deletions alone or an empty commit included: it is lefthook's script job
  `.lefthook/pre-push/gate.sh`, since lefthook skips a pre-push run job whenever `git diff HEAD @{push}` names no
  file. Both name the pinned lefthook and the gate by path (`lefthook: node_modules/.bin/lefthook`), so a hook
  never passes for want of a binary, and neither is ever skipped (`--no-verify`): a hook that refuses names what to
  fix. Where landings reach upstream through a gatekeeper rather than a git push, the gatekeeper runs `pnpm trunk`:
  the push gate on HEAD.
- `pnpm check` is the gate. It is `turbo run` at one task per logical processor (`"concurrency": "100%"` in
  `turbo.json`, which turbo reads as every logical processor it may use, where its own default is ten tasks; never
  above), a bound on tasks, not on the threads a task runs, over
  rdx25's own packages and the root (`--filter=./packages/* --filter=//`): every package's
  incremental typecheck and oxlint (type-aware through tsrs, with the dev tools' plugin,
  whose rules read syntax alone: the core's and the properties pack's), and the root's repo-wide tasks: oxfmt in check mode (`format`), the workspace gate
  (`workspace-gate`: the tsconfig gate, which holds every tsconfig to the rejected diagnostics, the roster, the one
  plugin block and the Effect-free list, and a TypeScript extension on every file git shows), fallow (`dead-code`
  and `architecture`) and `dedupe` (`pnpm dedupe --check --prefer-offline`). `pnpm lint` runs every linter on its
  own, both fallow tasks and the workspace gate included. Every rule is proven against fixtures or RuleTester cases
  that mark what it must and must not report, in the toolchain's own gate; rdx25 has no rule of its own.
  Turbo replays any task whose inputs did not change; a package's checks rerun when a package it depends on
  changes, the toolchain's included, and `tsconfig.json`, `oxlint.config.ts` or `toolchain.config.ts` reruns
  everything. `turbo run <task>` runs one task of the gate. Nothing in the gate writes files; `pnpm format:write`
  does. Every lint rule lives in oxlint, and no check but the typecheck builds a TypeScript program.
- fallow also holds the architecture, in its own `architecture` task (`fallow architecture`: import cycles,
  zone boundaries and policy rules). `dead-code` still reports the same findings until fallow's next major
  drops them from it, so a boundary finding shows twice until then, and the gate never loses it.
  `.fallowrc.json` puts every file in a zone (`requireAllFiles`): one per package and one per package's suites. A
  zone imports only what its rule allows: `core` imports only the JSON door; `qp` nothing; `ledger`, `adapters` and
  `emails` import `core`; `bot` imports every package; `backtest` imports `core`, `qp` and its history, never
  `bot`, `ledger` or `adapters`; `sim` imports every package. A new import across zones is a decision: widen the rule on purpose or move the
  code. Every fallow suppression carries its reason (`require-suppression-reason`).

## Conventions

- **Imports.** Inside a package, only through its `#` subpath imports with their real extension
  (`#rules.ts`); across packages, by package export (`@rdx25/core/rules`). No relative imports and no
  dynamic imports. Effect is imported from its barrel:
  `import { Effect, Schema } from "effect"`.
- **Names.** kebab-case files. A Schema and its type share one name (`Cik`). Errors are `Schema.TaggedError` classes named
  `<Subject><State>` (`LedgerMismatch`, `SolverFailed`), tag equal to class name. Closed results
  are `kind` unions with kebab-case values. Rosters are SCREAMING plurals with a derived singular type.
- **Functions.** Arrow consts and inline exports, as plain functions: no overloads, no default or optional
  parameters. A function that returns an Effect is an `Effect.fn`. React Email components are function
  declarations, never async.
- **Effect.** Effect is the currency of every package. `core` uses only its pure data modules (`Array`, `Record`,
  `Option`, `Schema`, `Order`): plain data in, plain data out, no service, no IO, clock or randomness, which Effect's
  diagnostics already refuse everywhere (`globalDate`, `globalRandom`, `globalTimers`, `processEnv`, `nodeBuiltinImport`). `Effect.provide` happens once, at an entry point (a Worker's
  `bot/worker-*.ts`, an owner's command, the backtest, the sim's report). Effect's diagnostics refuse `async`, `try` in Effect code,
  a Node built-in Effect's platform covers, `Math.random`, `Date`, timers, `console`, `fetch` and
  `process.env`: use Effect and its FileSystem and ChildProcess, `Random`, `DateTime`/`Clock`,
  `Effect.sleep`, `Effect.log*` and `Config`. Native array, record and string methods give way to Effect's
  `Array`, `Record` and `String`, JSON from outside is read through a Schema and JSON text is written through
  `jsonTextOf` (`@rdx25/json`), total over its `Json` type, and nested calls become a pipe where
  Effect suggests one. A fallback for a nullable value is `??`, never `||`. Regular expressions go through arkregex.
  The bot reads environment only through `bot/env.ts`, every variable declared there (Worker endpoints, gate secret and
  grant key required with no default): a Worker's from its bindings (`ConfigProvider.fromUnknown`), an owner's command's
  from the process.
- **State and caches.** Everything stateful is in the ledger: the configuration, the owner's facts, SEC filings, the
  OAuth grants, each run and what it decided, claimed, sent and recorded. Nothing the bot keeps is a JSON file. What
  can be fetched again is a cache under the XDG cache home (`$XDG_CACHE_HOME/rdx25`, else `~/.cache/rdx25`):
  SEC's companyfacts by day; deleting it loses nothing.
- **Observability.** Spans and logs are Effect's own (`Effect.fn("rdx25.tick.place")`, `Effect.log*`), and a
  Worker's logs are Cloudflare's Workers Logs; nothing exports them further. A run that fails logs its whole cause
  before its alert email names it. Logs are never read back and never the bot's state.
- **Data.** The ledger is PostgreSQL 19 through grizzle (`@bjornpagen/grizzle`, its agent guide at
  `node_modules/@bjornpagen/grizzle/skills/grizzle/SKILL.md`), in `packages/ledger`: tables, rules, roles and
  workload queries declared in TypeScript, compiled to constraints, row-level security and exactly typed queries.
  There is no raw SQL at run time, no interactive transaction and no nullable column; every write is one workload
  call whose outcome is typed (accepted, unchanged, or refused naming the laws it breaks), at the isolation and with
  the key locks `grizzle generate` proves for it, and nothing retries. Money, shares and prices are exact
  `pg.numeric`; an instant is a bigint of epoch microseconds; a trading day is a `date`. The event log is
  append-only by the bot's own code (grizzle's immutable tables refuse UPDATE). Schema changes are `grizzle
  generate` drafts: read the draft's SQL, and once the gate passes, apply the migration to the target ledger. In
  production a Worker reaches the PostgreSQL 19 ledger through a WebSocket database gate (`ledger/gate.ts`) under its
  gate secret, which the gate maps to the Worker's one login, and operator commands and migrations connect through a
  Unix socket (or SSH socket forward) by peer authentication; neither carries a password. The local clusters are the
  toolchain's (`@bjornpagen/testing/pg`, state under `~/.local/var/toolchain-pg/<port>/`): the
  development cluster on 5434, kept, and the test cluster on 5446, whose databases the ledger's properties clone.
- **Code doors.** A module only some files may import is a door in `oxlint.config.ts`'s `import-doors`: the
  solver's WebAssembly only through `@rdx25/qp`, grizzle's database handle only in `packages/ledger`, each MCP client
  only in its adapter. A bearer secret is attached only in its owners (`bearer-owners`): the MCP OAuth, Gmail's
  token chain, the gate's door and the Workers' run door (`bot/run.ts`). A brand is minted only in the module that declares it
  (`brands-sole-mint`). A test names an error's tag or a roster's member through its type, never as a bare string
  the compiler cannot check; `strictEqual(error._tag, "…")` widens its literal to `string`, so assert the class
  instead. No call spreads a variable-length list into its arguments (`no-spread-argument`): loop, or pass the
  array.
- **Limits.** Every number that bounds concurrency, retries, a timeout, an interval, a size, a session or a
  retention is a plain constant in the module that uses it, its evidence in its JSDoc: `@limitKind` `published` (a
  pinned source, quoted), `measured` (the run's record), `derived` (computed from other limits, `@from` naming them)
  or `provisional` (a cap that guards something named, with how its number will be measured), with `@owner`,
  `@unit`, `@scope` and the kind's tags. Before writing one, ask whether the number should exist at all: a cap on our
  own data or on trusted input protects nothing, so it is deleted. The indefensible-numbers skill
  (`.agents/skills/indefensible-numbers`, linked from the toolchain) is the policy.
- **Tests.** Every test is a property on the toolchain's runner (`toolchain-test run`, each package's
  `test.config.ts`; the properties pack refuses a Vitest configuration): it draws its inputs from generators
  (`explore`, `exhaust` over a finite space, `commands` for a state machine) and states its `oracle`. A property
  states the bug it catches as a killed operator mutant of product source, and a property that never caught a bug is
  deleted. The sim's report (`pnpm --filter @rdx25/sim report`) runs the replay and the bot's real day over the whole
  history and fails on any violation the simulated broker sees, any crash, held day or halted solve; it runs before
  any change to `core`, `qp` or `bot` ships. A run's seed
  comes from `TEST_SEED` or a fresh draw and prints first; a failure prints its replay token and a kept-case literal.
  `pnpm mutate <file>...` measures a package's properties by operator mutants of the files. The library's lint rules
  refuse example tables, fixed seeds, sleeps, wall-clock verdicts, error prose, serialized and order-blind
  comparisons, bare boolean asserts, mocks, snapshots and retries. An escaped bug is a generator's bug first: make
  the generator reach it, then keep the case.

## Working here

- Don't stop to ask. When the work is clear, finish it: fix, gate, migrate, commit, push and deploy without waiting
  for a go-ahead, and report what you did. Stop only for what is the owner's alone: placing an order outside the
  bot's own run, changing a broker account setting, a change to the locked math, and anything that needs their hands
  (a password, a consent screen, a payment). Turning `live` on is the owner's call once; after they have said
  to go live, do it as soon as the work is verified.
- The math is locked in `rdx25-v1-locked.md`: a change to §3–§6 needs the owner, a written reason and a clean run of
  the sim's report.
- Leave others' uncommitted changes untouched.
