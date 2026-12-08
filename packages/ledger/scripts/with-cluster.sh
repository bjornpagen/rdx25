#!/bin/sh
# Runs a command against the ledger's cluster, the one the pg.config.ts of the directory it starts in states (the
# development cluster from packages/ledger, the test cluster from packages/ledger/test): its port, owner, CA text and
# owner password, read from the cluster's own state by `toolchain-pg env`, exported for grizzle.config.ts's Config.
set -eu
facts=$(toolchain-pg env)
eval "$facts"
RDX25_LEDGER_HOST=$TOOLCHAIN_PG_HOST
RDX25_LEDGER_PORT=$TOOLCHAIN_PG_PORT
RDX25_LEDGER_ROLE=$TOOLCHAIN_PG_OWNER
RDX25_LEDGER_CA=$(cat "$TOOLCHAIN_PG_CA")
RDX25_LEDGER_OWNER_PASSWORD=$(cat "$TOOLCHAIN_PG_PASSWORD_FILE")
export RDX25_LEDGER_HOST RDX25_LEDGER_PORT RDX25_LEDGER_ROLE RDX25_LEDGER_CA RDX25_LEDGER_OWNER_PASSWORD
exec "$@"
