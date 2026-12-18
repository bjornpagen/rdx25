import { standard } from "@bjornpagen/devtools/preset"
import { CASE_LISTS } from "@bjornpagen/testing/oxlint"
import { defineConfig } from "oxlint"
import toolchain from "#toolchain.config.ts"

const { lintConfig } = standard(toolchain)

/** rdx25's lists for the lint standard; everything else comes from the dev tools' preset. */
export default defineConfig(
	lintConfig({
		ignorePatterns: [
			"vendor/**",
			"packages/backtest/history/**",

			"packages/ledger/migrations/**",
			"packages/ledger/admin/rdx25_next.ts",
			"packages/ledger/src/account.schema.g.d.ts",
			"packages/ledger/src/account.schema.g.js",
			"packages/ledger/src/config.schema.g.d.ts",
			"packages/ledger/src/config.schema.g.js",
			"packages/ledger/src/desk.schema.g.d.ts",
			"packages/ledger/src/desk.schema.g.js",
			"packages/ledger/src/logins.schema.g.d.ts",
			"packages/ledger/src/logins.schema.g.js",
			"packages/ledger/src/sec.schema.g.d.ts",
			"packages/ledger/src/sec.schema.g.js"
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
		restrictions: [],
		unassignedImports: [],
		environment: { library: [], readers: [] },
		ceremony: ["**/*.test.ts"],
		plugin: {
			"bearer-owners": {
				owners: [
					"packages/adapters/src/gmail.ts",
					"packages/adapters/src/oauth.ts",
					"packages/bot/src/run.ts",
					"packages/ledger/src/ledger.ts"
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
						doors: ["packages/ledger/grizzle.config.ts"],
						message: "Only the Grizzle configuration imports the compiler."
					},
					{
						module: "@bjornpagen/grizzle/schema",
						guards: { kind: "module" },
						doors: [
							"packages/ledger/src/account.schema.ts",
							"packages/ledger/src/config.schema.ts",
							"packages/ledger/src/constants.schema.ts",
							"packages/ledger/src/desk.schema.ts",
							"packages/ledger/src/domains.schema.ts",
							"packages/ledger/src/logins.schema.ts",
							"packages/ledger/src/scales.schema.ts",
							"packages/ledger/src/sec.schema.ts"
						],
						message: "Define the database schema in the ledger schema modules."
					},
					{
						module: "@bjornpagen/grizzle/run",
						guards: { kind: "module" },
						doors: [
							"packages/ledger/src/ledger.ts",
							"packages/ledger/src/owner.ts",
							"packages/ledger/src/ingest.ts"
						],
						message: "Database sessions belong to the ledger package."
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
			clockFree: []
		},
		overrides: []
	})
)
