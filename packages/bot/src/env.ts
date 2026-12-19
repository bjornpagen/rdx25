import type { GmailRoute, GmailBinding } from "@rdx25/adapters/gmail"
import { SecUserAgent } from "@rdx25/adapters/sec"
import type { LedgerConnection } from "@rdx25/ledger/ledger"
import { Config, Effect, Option, Schema } from "effect"

/** What the owner's commands on a machine read: the ledger, over the cluster's socket or a forward of it. */
export type OwnerEnvironment = Readonly<{ ledger: LedgerConnection }>

/** What a Worker reads: the ledger through cloudflare-gate's door under its gate secret, and its way out for email. */
export type WorkerEnvironment = Readonly<{ ledger: LedgerConnection; gmail: GmailRoute }>

/** The deployment policy fixes the app, service account and scope. Local jobs have no mail capability. */
const isGmailBinding = (value: unknown): value is GmailBinding =>
	typeof value === "object" &&
	value !== null &&
	"fetch" in value &&
	typeof value.fetch === "function"

const mailBinding = (bindings: unknown): GmailRoute => {
	const candidate =
		typeof bindings === "object" && bindings !== null && "GOOGLE_RDX25_SEND" in bindings
			? bindings.GOOGLE_RDX25_SEND
			: undefined
	return isGmailBinding(candidate) ? Option.some(candidate) : Option.none()
}

/** The ledger's database: rdx25, on every cluster that holds it. */
const database = Config.String("RDX25_LEDGER_DATABASE").pipe(Config.withDefault("rdx25"))

/**
 * The owner's commands' environment: RDX25_LEDGER_SOCKET, the directory of the cluster's socket or of its forward
 * (none by default: only the owner knows where the forward lands), RDX25_LEDGER_PORT, the port that names the socket
 * file (PostgreSQL's default, 5432), and RDX25_LEDGER_DATABASE.
 */
export const ownerEnvironment = Effect.gen(function* () {
	const found: OwnerEnvironment = {
		ledger: {
			via: {
				kind: "socket",
				directory: yield* Config.NonEmptyString("RDX25_LEDGER_SOCKET"),
				port: yield* Config.Port("RDX25_LEDGER_PORT").pipe(Config.withDefault(5432))
			},
			database: yield* database
		}
	}
	return found
})

/** Supplied as a constant by the private Worker build. Never read the destination zone from a request or binding. */
declare const __RDX25_DEPLOYMENT_ZONE__: string

const runUrl = (zone: string) =>
	Config.schema(
		Schema.Literals([`https://rdx25-tick.${zone}/`, `https://rdx25-refresh.${zone}/`]),
		"RDX25_RUN_URL"
	)

/** Worker gate, scoped Gmail binding and ledger name. */
export const workerEnvironmentFor = Effect.fn("rdx25.bot.env.worker")(function* (
	bindings: unknown,
	waitUntil: (promise: Promise<unknown>) => void,
	zone: string
) {
	yield* runUrl(zone)
	yield* Config.schema(Schema.Literal(`wss://db.${zone}/`), "RDX25_LEDGER_URL")
	const gate = yield* Config.Redacted("RDX25_GATE_SECRET")
	const found: WorkerEnvironment = {
		ledger: {
			via: {
				kind: "gate",
				endpoint: `https://db.${zone}/`,
				waitUntil,
				secret: gate
			},
			database: yield* database
		},
		gmail: mailBinding(bindings)
	}
	return found
})

/** The public Worker entry points always use the build's zone. */
export const workerEnvironment = (
	bindings: unknown,
	waitUntil: (promise: Promise<unknown>) => void
) => workerEnvironmentFor(bindings, waitUntil, __RDX25_DEPLOYMENT_ZONE__)

/**
 * SEC_USER_AGENT, the refresh's User-Agent: a name, then the contact address SEC reads to reach the operator of a client
 * it would otherwise block. There is no default: a User-Agent without a contact is refused.
 */
export const secUserAgent = Config.schema(SecUserAgent, "SEC_USER_AGENT")

/**
 * RDX25_GRANT_KEY, the key the broker's grant is sealed under: 32 bytes, written base64url, which a
 * Worker holds as a secret binding and the owner's commands read from their environment. There is no default: a run
 * that reads or keeps a grant refuses to start without it.
 */
export const grantKeyText = Config.Redacted("RDX25_GRANT_KEY")

/**
 * A Worker's run route: RDX25_RUN_URL, the Worker's own HTTPS route in its zone where its cron sends the run,
 * and RDX25_GATE_SECRET, which the run's request carries. There is no default for either.
 */
export const runRoute = Effect.suspend(() =>
	Config.all({
		url: runUrl(__RDX25_DEPLOYMENT_ZONE__),
		secret: Config.Redacted("RDX25_GATE_SECRET")
	})
)
