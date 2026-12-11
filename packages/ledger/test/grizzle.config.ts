import net from "node:net"
import * as g from "@bjornpagen/grizzle"
import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { Config, Effect, Result } from "effect"
import pgDriver from "pg"
import * as installations from "#installations.ts"

/**
 * The bytes of the role prefix a worker of the ledger's properties installs its ledger under: `lt`, then eight hex
 * digits the worker draws.
 *
 * @formatConstant the length of ledger.fixtures.ts's role prefix, `lt` and eight hex digits
 */
export const TEST_ROLE_PREFIX_BYTES = 10

/**
 * The ledger's grizzle configuration for its properties: the package's installation and migrations, installed by
 * `grizzle migrate` into a worker's own database on the test cluster under the worker's own role prefix, since
 * PostgreSQL's roles are the cluster's and another installation's roles may stand at their stems there. Every fact of
 * where to connect is the worker's, which ledger.fixtures.ts hands the command in its environment.
 */
export default g.defineConfig({
	installations: () => Promise.resolve(installations),
	migrations: "../migrations",
	rolePrefixBytes: TEST_ROLE_PREFIX_BYTES,
	planAdvice: "pinned",
	connection: Effect.gen(function* () {
		const facts = yield* Config.all({
			port: Config.Port("RDX25_LEDGER_PORT"),
			role: Config.String("RDX25_LEDGER_ROLE"),
			database: Config.String("RDX25_LEDGER_DATABASE"),
			ca: Config.NonEmptyString("RDX25_LEDGER_CA"),
			rolePrefix: Config.String("RDX25_LEDGER_ROLE_PREFIX")
		})
		const prefix = yield* Result.match(gRuntime.rolePrefixOf(facts.rolePrefix), {
			onSuccess: Effect.succeed,
			onFailure: (fault) =>
				Effect.fail(new g.CredentialRefused({ cause: gRuntime.rolePrefixFaultText(fault) }))
		})
		const password = () =>
			Config.Redacted("RDX25_LEDGER_OWNER_PASSWORD").pipe(
				Effect.mapError((cause) => new g.CredentialRefused({ cause }))
			)
		return {
			driver: pgDriver,
			transport: {
				kind: "directTls",
				host: "localhost",
				port: facts.port,
				open: () => new net.Socket(),
				ca: facts.ca,
				servername: "localhost",
				routing: { kind: "direct" },
				credential: { kind: "password", password }
			},
			database: facts.database,
			roleSpace: { kind: "prefixed", prefix },
			role: facts.role,
			signIn: () => Effect.map(password(), (pw): g.SignIn => ({ kind: "password", password: pw }))
		} as const
	})
})
