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
- **Dry run.** Use the [owner interface](packages/ledger/src/owner.ts) to load the active edition and publish a
  complete replacement with live execution disabled. Check the effective date and read it back before resuming
  any schedule. A dry run may still send email. Keep the trigger paused if the ledger is unavailable.

## Topology

| component     | role                                                                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| brokerage     | Dedicated taxable Robinhood account (orders placed there only; reads span all accounts of the login for wash-sale guards)                               |
| Workers       | `rdx25-tick` (`30 19,20 * * 1-5` UTC; runs tick + digest at 15:30 ET) and `rdx25-refresh` (`0 11 * * 1-5` UTC; SEC filings refresh)                     |
| ledger        | PostgreSQL 19 database `rdx25` (`rdx25_config`, `rdx25_sec`, `rdx25_account`, `rdx25_next`)                                                             |
| database gate | WebSocket proxy terminating Worker requests under `RDX25_GATE_SECRET` (`rdx25-tick` → `l__rdx25_next__bot`, `rdx25-refresh` → `l__rdx25_next__refresh`) |
| mail          | Gmail API via Cloudflare `oidc_tokens` (`GOOGLE_OIDC`) and Google workload identity federation (`GOOGLE_WIF_PROVIDER`, `GOOGLE_MAIL_ACCOUNT`)           |
| secrets       | Worker secret bindings (`RDX25_GATE_SECRET`, `RDX25_GRANT_KEY`); Robinhood OAuth grant sealed with AES-256-GCM inside the ledger                        |

## Operator commands over a forwarded socket

Forward the cluster's Unix socket locally:

```bash
mkdir -m 700 /tmp/rdx25-ledger
ssh -N -L /tmp/rdx25-ledger/.s.PGSQL.5432:/path/to/postgres/.s.PGSQL.5432 <db-host>
```

Use `RDX25_LEDGER_SOCKET=/tmp/rdx25-ledger` for local operator tools. Confirm the [read-only edition check](README.md#ledger-operations)
before any authorized change. The local editor connects as `l__rdx25_next__owner`. Migrations use a separate
installer and libpq environment. A Worker must never hold installer or editor credentials.

## Restore

rdx25 runs no backup job of its own; PostgreSQL backups are owned by the cluster operator, and the broker retains the
authoritative positions and lots.

1. **Lost Workers:** redeploy the Cloudflare Workers with the required bindings (`RDX25_GATE_SECRET`, `RDX25_GRANT_KEY`,
   `RDX25_RUN_URL`, `GOOGLE_OIDC`, `GOOGLE_WIF_PROVIDER`, `GOOGLE_MAIL_ACCOUNT`, and
   `SEC_USER_AGENT` for refresh).
2. **Lost ledger.** Keep both Workers stopped. The crossing depends on the original source catalog. It cannot
   bootstrap an empty database. Establish the last committed generation with the cluster operator before choosing
   a recovery procedure. Reconcile open orders, unsettled claims, cash, tax lots and the wash-sale window with
   the broker. Broker holdings alone cannot reconstruct configuration, approvals or pending writes. Keep live
   execution disabled pending reconciliation and owner review.
