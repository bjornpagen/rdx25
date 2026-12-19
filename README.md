# rdx25

**A deterministic, tax-aware direct-indexing trading engine** — TypeScript, Rust/WebAssembly (Clarabel), Effect, and PostgreSQL 19 (`grizzle`) on Cloudflare Workers.

`rdx25` manages a single taxable brokerage account as a private stock index: the **25 largest US-listed companies spending at least 4% of revenue on R&D**, weighted by total market capitalization across all share classes. Once per trading day at 15:30 ET it reconciles the broker's tax lots against its own append-only PostgreSQL ledger, solves a single convex quadratic program in WebAssembly balancing tracking error against lot-level capital-gains tax, wash-sale locks, and trading cost (Moehle, Kochenderfer, Boyd & Ang), and executes day market orders — each sale naming its exact tax lots.

No forecasting, no stock picking, and no AI in the decision path. Given identical inputs, the engine produces identical orders.

[Specification (`rdx25-v1-locked.md`)](rdx25-v1-locked.md)
· [Engineering conventions (`AGENTS.md`)](AGENTS.md)
· [Operator runbook (`EMERGENCY.md`)](EMERGENCY.md)

## How a trading day runs

```text
SEC EDGAR XBRL (11:00 UTC) ──▶ rdx25-refresh Worker ──▶ PostgreSQL 19 Ledger (grizzle)
                                                               │
Robinhood Trading MCP ◄─── 15:30 ET rdx25-tick Worker ─────────┘
        │                        │
        │  reconcile lots        ▼
        │  & wash locks    @rdx25/core (pure TS) + @rdx25/qp (Clarabel Rust → WASM)
        │                        │  min  γ dᵀΣd + (1/V) Σ τ_ℓ x_ℓ q_ℓ (P − B_ℓ) + (κ/V)‖trade‖₁
        ▼                        ▼
  sells first (named lots), then buys (settled cash) ──▶ ledger append + React Email digest
```

1. **Lot-for-lot reconciliation:** Reads current positions, tax lots, open orders, and settled cash from the Robinhood Trading MCP (`@rdx25/adapters`) and verifies an exact maximum matching against the ledger's pure lot fold. Any mismatch halts execution.
2. **Point-in-time index construction:** Screens SEC 10-K/20-F XBRL filings for R&D intensity (`≥ 4%` entry, `≥ 3%` hold), ranks by total market value across share classes, applies a top-30 buffer and 5-day persistence, and estimates the covariance matrix via Ledoit–Wolf shrinkage over 252 trading days.
3. **Hard legal & broker locks:** Enforces 31-day buy blackouts after realized losses, 30-day sell locks after buys across all accounts of the login (including IRA wash-sale protection), and short-to-long-term cliff protection.
4. **Convex optimization in WebAssembly:** Formulates the lot-level portfolio problem in Clarabel's standard form (`@rdx25/core`) and solves it via the Rust Clarabel solver compiled to `wasm32-wasip1` (`@rdx25/qp`), pricing every lot from the exact marginal slope of Schedule D + capital loss carryover.
5. **Safety gates & execution:** Runs pure pre-trade safety gates (reconciliation, DRIP preflight, share-count cross-check, turnover caps, quote freshness, spread ceiling), persists the decided day once into the ledger (`desk`), places sells before buys using exact decimals (`BigDecimal`), and sends tick/weekly/monthly emails (`@rdx25/emails`).

## Architecture & Packages

| Package             | Responsibility                                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/core`     | Pure Effect-data strategy core (no IO, clock, or randomness): index rules, Ledoit–Wolf covariance, Cholesky factorization, Schedule D & carryover lot pricing, Clarabel QP construction, wash-sale lot fold, slippage audit. |
| `packages/qp`       | Rust `clarabel` solver compiled to `qp.wasm` (`wasm32-wasip1`) with a thin TypeScript WASI loader shared identically by Node and Cloudflare Workers.                                                                         |
| `packages/ledger`   | Grizzle Next installation across `rdx25_config`, `rdx25_sec`, `rdx25_account` and `rdx25_next`. The owner, refresh and bot logins have separate programs.                                                                    |
| `packages/adapters` | Robinhood Trading MCP client (OAuth 2.0 DCR + PKCE, schema-checked wire payloads), streaming SEC EDGAR XBRL companyfacts reader, and managed Gmail sender.                                                                   |
| `packages/bot`      | `rdx25-tick` and `rdx25-refresh` Cloudflare Workers, AES-256-GCM grant sealing, safety gates, digests, and operator CLIs (`auth.ts`, `adopt.ts`, `record-split.ts`, `report-shadow.ts`).                                     |
| `packages/emails`   | React Email templates (`Tick`, `Digest`, `Alert`, `Refresh`) composed from [`@bjornpagen/email`](https://github.com/bjornpagen/email), bundled via esbuild for Workers and Node.                                             |
| `packages/backtest` | 10-year historical replay (`2016–2026`) over frozen market inputs (`history/inputs/`) plus optimality, KKT, and metamorphic property tests against the live WASM solver.                                                     |
| `packages/sim`      | Full end-to-end simulation running the real daily bot against a schema-checked simulated Robinhood broker (fills, approvals, faults, crashes, half-days, IRA buys) and an in-memory ledger.                                  |
| `packages/json`     | Streaming JSON selector for large SEC XBRL payloads and total JSON serializer.                                                                                                                                               |

Submodules: [`vendor/toolchain`](https://github.com/bjornpagen/toolchain) (property/mutation test runner & custom `oxlint` rules), [`vendor/grizzle`](https://github.com/bjornpagen/grizzle) (PostgreSQL 19 relational compiler), and [`vendor/email`](https://github.com/bjornpagen/email) (shared React Email primitives).

## Verification

Every package is verified with choice-stream property tests, mutation ("kill") checks, architectural zone rules (`fallow`), and strict `@effect/tsgo` typechecking:

- **`core` & `backtest`:** Cap-weight invariants, 5-day persistence, bidirectional IRS §1091 wash-sale basis conservation, Schedule D carryover, scale invariance, KKT conditions, and exact optimality on small instances against the real Clarabel WASM build.
- **`ledger`:** Isolated PostgreSQL 19 test clusters verifying append-only immutability, exact `numeric` round-trips, edition/fact effective dating, and law refusals.
- **`sim`:** Runs the real `bot/day.ts` over drawn multi-year histories and the full 10-year corpus (`pnpm --filter @rdx25/sim report`) asserting zero broker violations, zero self-inflicted wash sales, zero crashes, and exact ledger-to-broker convergence across crashed ticks and broker faults.

## Requirements

- **Node.js >=26.15.1 <27**, **pnpm 12.30.1**
- **PostgreSQL 19** with `pg_config` on `PATH` (for local `toolchain-pg` development/test clusters)
- **Rust stable** with the `wasm32-wasip1` target (`rustup target add wasm32-wasip1`) to rebuild `packages/qp/qp.wasm`
- Clone with submodules: `git clone --recurse-submodules https://github.com/bjornpagen/rdx25.git`

## Commands

| Command                                  | Purpose                                                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `pnpm install`                           | Install dependencies and patch Effect's TypeScript language service                                       |
| `pnpm build:qp`                          | Compile `packages/qp/crate` to `packages/qp/qp.wasm` (`wasm32-wasip1`, release)                           |
| `pnpm types`                             | Typecheck every workspace package with fresh compiler state                                               |
| `pnpm check`                             | Full static gate: typecheck, `oxlint`, `oxfmt`, `fallow` dead-code & architecture, workspace gate, dedupe |
| `pnpm check:full`                        | Rerun the complete static gate with Turbo's `--force`                                                     |
| `pnpm test`                              | Run all property and mutation suites across the workspace                                                 |
| `pnpm --filter @rdx25/sim report`        | Replay the full 10-year history through both the backtest and the live bot path                           |
| `pnpm --filter @rdx25/ledger generate`   | Generate the native clients and administrator module                                                      |
| `pnpm --filter @rdx25/ledger migrations` | Verify all generated artifacts against the installed compiler                                             |

For direct Git pushes, run `git config --local core.hooksPath hooks` once in this checkout.
The commit hook runs types, formatting and syntax lint. The push hook runs `pnpm trunk`
(the full static gate and the property suite) on the clean tip being sent.

## Ledger operations

After the crossing, the bot uses `l__rdx25_next__bot`, refresh uses `l__rdx25_next__refresh` and the local editor uses `l__rdx25_next__owner`. The two Workers reach the database through Gate. The editor connects to the private PostgreSQL socket.

With `RDX25_LEDGER_SOCKET` set to the socket directory, this read-only check prints the number of published editions.

```sh
cd packages/ledger
node --input-type=module <<'JS'
import { Effect } from "effect"
import { editions, ownerLayer } from "./src/owner.ts"
const directory = process.env.RDX25_LEDGER_SOCKET
if (!directory) throw new Error("Set RDX25_LEDGER_SOCKET")
const db = ownerLayer({via: {kind: "socket", directory, port: 5432}, database: "rdx25"})
const headers = await Effect.runPromise(editions().pipe(Effect.provide(db)))
console.log(headers.length)
JS
```

Use [owner.ts](packages/ledger/src/owner.ts) for typed operations. Read a whole configuration with `edition(header)` and publish an authorized replacement with `edit(configuration)`. Use `facts()` and `state` for owner facts. A refusal leaves the transaction unchanged. Reconcile any unknown commit before attempting another write.

## License

[0BSD](LICENSE).
