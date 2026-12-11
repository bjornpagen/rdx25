-- grizzle: no-transaction

DROP INDEX CONCURRENTLY IF EXISTS "desk"."__awaiting_ix_on_ayycmaz4mf";

CREATE INDEX CONCURRENTLY "__awaiting_ix_on_ayycmaz4mf" ON "desk"."awaiting" USING btree ("on");

COMMENT ON INDEX "desk"."__awaiting_ix_on_ayycmaz4mf" IS 'btree index Awaiting(on)';
