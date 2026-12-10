import { standard } from "@bjornpagen/devtools/preset"
import {
	CASE_LISTS,
	CLOCK_RULES,
	EVERY_FILE_RULES,
	MODULE_RULES,
	TEST_RULES
} from "@bjornpagen/testing/oxlint"
import { defineConfig } from "oxlint"
import toolchain from "#toolchain.config.ts"

const { lintConfig } = standard(toolchain)

/** rdx25's lists for the lint standard; everything else comes from the dev tools' preset. */
export default defineConfig(
	lintConfig({
		ignorePatterns: [
			"vendor/**",
			"packages/backtest/history/**",
			"packages/cli/**",
			"packages/ledger/migrations/**"
		],
		restrictedImports: {
			paths: [
				{
					name: "zod",
					message:
						'Zod is banned. Admit outside values with Effect Schema (`import { Schema } from "effect"`), where a Schema shares its type\'s name.'
				}
			],
			patterns: []
		},
		restrictedGlobals: [],
		restrictedProperties: [],
		unassignedImports: [],
		environment: { library: [], readers: [] },
		ceremony: ["**/*.test.ts"],
		plugin: {
			"bearer-owners": {
				owners: [
					"packages/adapters/src/gmail.ts",
					"packages/adapters/src/oauth.ts",
					"packages/bot/src/run.ts",
					"packages/ledger/src/gate.ts"
				]
			},
			"brands-sole-mint": { mints: [] },
			"import-doors": {
				doors: [
					{
						module: "@modelcontextprotocol/sdk/client/index.js",
						guards: { kind: "module" },
						doors: ["packages/adapters/src/oauth.ts"],
						message: "MCP sessions open only in adapters/src/oauth.ts (connect)."
					},
					{
						module: "@modelcontextprotocol/sdk/client/streamableHttp.js",
						guards: { kind: "module" },
						doors: ["packages/adapters/src/oauth.ts"],
						message: "MCP sessions open only in adapters/src/oauth.ts (connect)."
					},
					{
						module: "@modelcontextprotocol/sdk/client/auth.js",
						guards: { kind: "module" },
						doors: ["packages/adapters/src/oauth.ts"],
						message:
							"MCP OAuth runs only in adapters/src/oauth.ts, which pins the scope the SDK would widen."
					},
					{
						module: "@bjornpagen/grizzle",
						guards: { kind: "module" },
						doors: [
							"packages/ledger/grizzle.config.ts",
							"packages/ledger/src/account.ts",
							"packages/ledger/src/config.ts",
							"packages/ledger/src/configuration.ts",
							"packages/ledger/src/desk.ts",
							"packages/ledger/src/domains.ts",
							"packages/ledger/src/facts.ts",
							"packages/ledger/src/ingest.ts",
							"packages/ledger/src/installations.ts",
							"packages/ledger/src/ledger.ts",
							"packages/ledger/src/logins.ts",
							"packages/ledger/src/owner.ts",
							"packages/ledger/src/sec.ts",
							"packages/ledger/src/wire.ts",
							"packages/ledger/test/grizzle.config.ts",
							"packages/ledger/test/ledger.fixtures.ts"
						],
						message:
							"grizzle and its database handle are the ledger's: only packages/ledger imports them; the bot reaches the ledger through @rdx25/ledger/ledger."
					},
					{
						module: "@bjornpagen/grizzle/runtime",
						guards: { kind: "module" },
						doors: [
							"packages/ledger/src/ingest.ts",
							"packages/ledger/src/ledger.ts",
							"packages/ledger/src/owner.ts",
							"packages/ledger/test/grizzle.config.ts",
							"packages/ledger/test/ledger.fixtures.ts"
						],
						message:
							"grizzle's runtime, which serves each login its committed workload, is the ledger's: only the logins' modules (ledger.ts, owner.ts, ingest.ts) import it, and the properties' fixtures, which serve each worker's logins under its own role prefix."
					},
					{
						module: "@bjornpagen/grizzle/http",
						guards: { kind: "module" },
						doors: ["packages/ledger/src/owner.ts"],
						message: "grizzle's HTTP door is served only through packages/ledger/src/owner.ts."
					}
				]
			},
			"no-case-list": {
				searches: CASE_LISTS.searches,
				generators: CASE_LISTS.generators,
				mints: CASE_LISTS.mints,
				cases: [],
				dictionaries: []
			},
			"no-dynamic-imports": {
				allowed: [{ file: "packages/ledger/grizzle.config.ts", specifier: "#installations.ts" }]
			},
			"no-raw-sql": { sources: [], writers: [] },
			"single-permit-owners": { owners: [] },
			"no-spread-argument": { tuples: [] }
		},
		ownPlugins: [],
		tests: {
			library: "installed",
			jsPlugin: "@bjornpagen/testing/oxlint",
			rules: TEST_RULES,
			modules: MODULE_RULES,
			everyFile: EVERY_FILE_RULES,
			clock: { files: [], rules: CLOCK_RULES }
		},
		overrides: []
	})
)
