import net from "node:net"
import * as g from "@bjornpagen/grizzle"
import { Config, Effect, Option } from "effect"
import pgDriver from "pg"

/**
 * The ledger's grizzle configuration: the Ledger schema and the bot's login (src/installations.ts, imported only by
 * `grizzle generate` and `grizzle check`), the migrations beside this file, every role at its stem, and where `grizzle
 * migrate` and `grizzle drift` reach the ledger as the role that owns it. RDX25_LEDGER_SOCKET present names the box's
 * cluster, reached over its socket or a forward of it and signed in by peer as the owner's account, mapped to the
 * owning role: the box's ledger has no password. Its absence names the local cluster, over verify-full TLS with the
 * facts scripts/with-cluster.sh exports from the cluster's own state, so every grizzle command runs through it (`pnpm
 * generate`, `pnpm migrations`, `pnpm migrate`, `pnpm drift`). Only migrate and drift read them.
 */
export default g.defineConfig({
	installations: () => import("#installations.ts"),
	migrations: "migrations",
	rolePrefixBytes: 0,
	planAdvice: "pinned",
	connection: Effect.gen(function* () {
		const role = yield* Config.String("RDX25_LEDGER_ROLE")
		const database = yield* Config.String("RDX25_LEDGER_DATABASE").pipe(Config.withDefault("rdx25"))
		const socket = yield* Config.option(Config.NonEmptyString("RDX25_LEDGER_SOCKET"))
		if (Option.isSome(socket)) {
			return {
				driver: pgDriver,
				transport: {
					kind: "unixSocket",
					directory: socket.value,
					port: yield* Config.Port("RDX25_LEDGER_PORT").pipe(Config.withDefault(5432))
				},
				database,
				roleSpace: { kind: "stems" },
				role,
				signIn: () => Effect.succeed<g.SignIn>({ kind: "peer" })
			} as const
		}
		const facts = yield* Config.all({
			host: Config.String("RDX25_LEDGER_HOST"),
			port: Config.Port("RDX25_LEDGER_PORT"),
			ca: Config.NonEmptyString("RDX25_LEDGER_CA")
		})
		const password = () =>
			Config.Redacted("RDX25_LEDGER_OWNER_PASSWORD").pipe(
				Effect.mapError((cause) => new g.CredentialRefused({ cause }))
			)
		return {
			driver: pgDriver,
			transport: {
				kind: "directTls",
				host: facts.host,
				port: facts.port,
				open: () => new net.Socket(),
				ca: facts.ca,
				servername: facts.host,
				routing: { kind: "direct" },
				credential: { kind: "password", password }
			},
			database,
			roleSpace: { kind: "stems" },
			role,
			signIn: () => Effect.map(password(), (pw): g.SignIn => ({ kind: "password", password: pw }))
		} as const
	})
})
