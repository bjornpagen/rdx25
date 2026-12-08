# rdx25 emergency card

rdx25 places day market orders in one taxable Robinhood account once a weekday at 15:30 ET, from a Cloudflare Worker
whose only state is a PostgreSQL 19 ledger. It never leaves an order resting past the trading day, so halting the Worker
leaves the account holding its current positions and nothing else happens.

## Halt it

- **Before the next 15:30 ET:** remove the `rdx25-tick` Worker's cron triggers in the Cloudflare dashboard. No tick or
  digest runs until triggers are restored.
- **Cut it off from the ledger:** remove `rdx25-tick` and `rdx25-refresh` from your database gate's allowed apps. Every
  run fails on its first query and sends nothing to the broker.
- **Without either:** in the Robinhood app, cancel any open order in the trading account (none should rest past
  16:00 ET), then revoke the `rdx25` client under connected apps.
- **Dry run:** `node packages/bot/src/owner.ts set live false --from <YYYY-MM-DD> --note "<why>"` writes an edition in
  force from that day in which every tick decides and emails without placing orders. `owner.ts show` prints the active
  edition; `owner.ts editions` lists all editions.

## Topology

| component     | role                                                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| brokerage     | Dedicated taxable Robinhood account (orders placed there only; reads span all accounts of the login for wash-sale guards)                     |
| Workers       | `rdx25-tick` (`30 19,20 * * 1-5` UTC; runs tick + digest at 15:30 ET) and `rdx25-refresh` (`0 11 * * 1-5` UTC; SEC filings refresh)           |
| ledger        | PostgreSQL 19 database `rdx25` (four grizzle schemas: `config`, `sec`, `account`, `desk`)                                                     |
| database gate | WebSocket proxy terminating Worker requests under `RDX25_GATE_SECRET` (`rdx25-tick` → `desk__bot`, `rdx25-refresh` → `sec__refresh`)          |
| mail          | Gmail API via Cloudflare `oidc_tokens` (`GOOGLE_OIDC`) and Google workload identity federation (`GOOGLE_WIF_PROVIDER`, `GOOGLE_MAIL_ACCOUNT`) |
| secrets       | Worker secret bindings (`RDX25_GATE_SECRET`, `RDX25_GRANT_KEY`); Robinhood OAuth grant sealed with AES-256-GCM inside the ledger              |

## Operator commands over a forwarded socket

Forward the cluster's Unix socket locally:

```bash
mkdir -m 700 /tmp/rdx25-ledger
ssh -N -L /tmp/rdx25-ledger/.s.PGSQL.5432:/path/to/postgres/.s.PGSQL.5432 <db-host>
```

Set `RDX25_LEDGER_SOCKET=/tmp/rdx25-ledger` before running operator commands (`owner.ts`, `auth.ts`, `adopt.ts`,
`record-split.ts`, `report-shadow.ts`), and `RDX25_LEDGER_ROLE=rdx25_owner` before
`pnpm --filter @rdx25/ledger migrate`. If your cluster revokes `CONNECT` from `PUBLIC`, grant connect to the compiled
logins after a fresh migration:

```sql
GRANT CONNECT ON DATABASE rdx25 TO desk__bot, account__owner, sec__refresh;
```

## Restore

rdx25 runs no backup job of its own; PostgreSQL backups are owned by the cluster operator, and the broker retains the
authoritative positions and lots.

1. **Lost Workers:** redeploy the Cloudflare Workers with the required bindings (`RDX25_GATE_SECRET`, `RDX25_GRANT_KEY`,
   `RDX25_LEDGER_URL`, `RDX25_RUN_URL`, `GOOGLE_OIDC`, `GOOGLE_WIF_PROVIDER`, `GOOGLE_MAIL_ACCOUNT`, and
   `SEC_USER_AGENT` for refresh).
2. **Lost ledger:** migrate an empty `rdx25` database (`pnpm --filter @rdx25/ledger migrate`), restore configuration and
   facts (`owner.ts set …`, `owner.ts fact …`), re-authorize (`node packages/bot/src/auth.ts`), and run `adopt.ts` to
   seed the ledger from the broker's current tax lots and settled cash (refuses an account with a sale in the last 31
   days so no active wash window is missed). Keep `live = false` through one dry-run tick to confirm lot-for-lot
   reconciliation before re-enabling live execution.
