import type { GmailRoute, OidcTokenBinding } from "@rdx25/adapters/gmail"
import { SecUserAgent } from "@rdx25/adapters/sec"
import type { LedgerConnection } from "@rdx25/ledger/ledger"
import { Config, Effect, Schema } from "effect"

/** What the owner's commands on a machine read: the ledger, over the cluster's socket or a forward of it. */
export type OwnerEnvironment = Readonly<{ ledger: LedgerConnection }>

/** What a Worker reads: the ledger through cloudflare-gate's door under its gate secret, and its way out for email. */
export type WorkerEnvironment = Readonly<{ ledger: LedgerConnection; gmail: GmailRoute }>

/** The Worker's `GOOGLE_OIDC` (`oidc_tokens`) binding is absent or malformed in the runtime bindings object. */
class OidcBindingMissing extends Schema.TaggedError<
	OidcBindingMissing,
	{ readonly brand: unique symbol }
>()("OidcBindingMissing", { message: Schema.String }) {}

/** Extracts the Cloudflare `oidc_tokens` binding (`GOOGLE_OIDC`) from the Worker's raw runtime bindings. */
const oidcBindingOf = Effect.fn("rdx25.bot.env.oidcBinding")(function* (bindings: unknown) {
	const candidate =
		typeof bindings === "object" && bindings !== null && "GOOGLE_OIDC" in bindings
			? bindings.GOOGLE_OIDC
			: undefined
	if (
		typeof candidate !== "object" ||
		candidate === null ||
		!("getToken" in candidate) ||
		typeof candidate.getToken !== "function"
	) {
		return yield* OidcBindingMissing.make({
			message: "missing Cloudflare oidc_tokens binding GOOGLE_OIDC"
		})
	}
	const getToken = candidate.getToken
	const oidc: OidcTokenBinding = {
		getToken: () => Promise.resolve(getToken.call(candidate))
	}
	return oidc
})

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

/**
 * A Worker's environment, its bindings: RDX25_GATE_SECRET, the secret the database gate admits the Worker by;
 * RDX25_LEDGER_URL, the WebSocket URL of the database gate; GOOGLE_OIDC, the Cloudflare `oidc_tokens` binding;
 * GOOGLE_WIF_PROVIDER, the workload identity provider's resource name (Google's token service audience);
 * GOOGLE_MAIL_ACCOUNT, the mail service account's address; and RDX25_LEDGER_DATABASE.
 */
export const workerEnvironment = Effect.fn("rdx25.bot.env.worker")(function* (bindings: unknown) {
	const gate = yield* Config.Redacted("RDX25_GATE_SECRET")
	const oidc = yield* oidcBindingOf(bindings)
	const found: WorkerEnvironment = {
		ledger: {
			via: {
				kind: "gate",
				url: yield* Config.NonEmptyString("RDX25_LEDGER_URL"),
				secret: gate
			},
			database: yield* database
		},
		gmail: {
			oidc,
			provider: yield* Config.NonEmptyString("GOOGLE_WIF_PROVIDER"),
			account: yield* Config.NonEmptyString("GOOGLE_MAIL_ACCOUNT")
		}
	}
	return found
})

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
export const runRoute = Config.all({
	url: Config.NonEmptyString("RDX25_RUN_URL"),
	secret: Config.Redacted("RDX25_GATE_SECRET")
})
