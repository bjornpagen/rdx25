DROP VIEW "__sec_4c44k27c67"."stated";

DROP VIEW "__sec_4c44k27c67"."spanned";

DROP VIEW "__desk_nmwiuazmn2"."sale";

DROP VIEW "__desk_nmwiuazmn2"."refused";

DROP VIEW "__desk_nmwiuazmn2"."placed";

DROP VIEW "__desk_nmwiuazmn2"."mailed";

DROP VIEW "__desk_nmwiuazmn2"."held";

DROP VIEW "__desk_nmwiuazmn2"."granted_scope";

DROP VIEW "__desk_nmwiuazmn2"."grant";

DROP VIEW "__desk_nmwiuazmn2"."decided";

DROP VIEW "__desk_nmwiuazmn2"."client_secret";

DROP VIEW "__desk_nmwiuazmn2"."claim";

DROP VIEW "__desk_nmwiuazmn2"."awaiting";

DROP VIEW "__account_p4wwjwf3ss"."realized_outside";

DROP VIEW "__account_p4wwjwf3ss"."lot";

DROP VIEW "__account_p4wwjwf3ss"."event";

DROP VIEW "__account_p4wwjwf3ss"."carried_in";

ALTER TABLE "account"."adopted"
  ALTER COLUMN "lot" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4,
  ALTER COLUMN "cost" SET COMPRESSION lz4;

ALTER TABLE "account"."bought"
  ALTER COLUMN "lot" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4,
  ALTER COLUMN "price" SET COMPRESSION lz4,
  ALTER COLUMN "notional" SET COMPRESSION lz4,
  ALTER COLUMN "fees" SET COMPRESSION lz4;

ALTER TABLE "account"."carried_in" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."dividends" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."ipo_request"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "ticker" SET COMPRESSION lz4,
  ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."issuer" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "account"."last_year_tax" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."lot"
  ALTER COLUMN "id" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "__id_ylrv7tp56f" SET COMPRESSION lz4,
  ALTER COLUMN "__id_sig67xwxem" SET COMPRESSION lz4;

ALTER TABLE "account"."realized_outside" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."relief"
  ALTER COLUMN "lot" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4;

ALTER TABLE "account"."roth" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "account"."sold"
  ALTER COLUMN "order" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "price" SET COMPRESSION lz4,
  ALTER COLUMN "notional" SET COMPRESSION lz4,
  ALTER COLUMN "fees" SET COMPRESSION lz4;

ALTER TABLE "account"."split" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "account"."withheld" ALTER COLUMN "dollars" SET COMPRESSION lz4;

ALTER TABLE "config"."alerts" ALTER COLUMN "slippage_ceiling" SET COMPRESSION lz4;

ALTER TABLE "config"."alias"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "of" SET COMPRESSION lz4;

ALTER TABLE "config"."candidate"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "ticker" SET COMPRESSION lz4;

ALTER TABLE "config"."decision"
  ALTER COLUMN "gamma" SET COMPRESSION lz4,
  ALTER COLUMN "kappa" SET COMPRESSION lz4,
  ALTER COLUMN "basis_value" SET COMPRESSION lz4,
  ALTER COLUMN "carry_discount" SET COMPRESSION lz4,
  ALTER COLUMN "gain_flow" SET COMPRESSION lz4;

ALTER TABLE "config"."depositary"
  ALTER COLUMN "ticker" SET COMPRESSION lz4,
  ALTER COLUMN "ordinary_per_receipt" SET COMPRESSION lz4,
  ALTER COLUMN "reason" SET COMPRESSION lz4;

ALTER TABLE "config"."edition" ALTER COLUMN "note" SET COMPRESSION lz4;

ALTER TABLE "config"."hand_intensity"
  ALTER COLUMN "ticker" SET COMPRESSION lz4,
  ALTER COLUMN "intensity" SET COMPRESSION lz4,
  ALTER COLUMN "reason" SET COMPRESSION lz4;

ALTER TABLE "config"."hand_shares"
  ALTER COLUMN "ticker" SET COMPRESSION lz4,
  ALTER COLUMN "reason" SET COMPRESSION lz4;

ALTER TABLE "config"."identity"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "primary_ticker" SET COMPRESSION lz4;

ALTER TABLE "config"."index_rule"
  ALTER COLUMN "enter" SET COMPRESSION lz4,
  ALTER COLUMN "stay" SET COMPRESSION lz4;

ALTER TABLE "config"."law"
  ALTER COLUMN "ordinary_taxable" SET COMPRESSION lz4,
  ALTER COLUMN "long_term_top" SET COMPRESSION lz4,
  ALTER COLUMN "ordinary" SET COMPRESSION lz4,
  ALTER COLUMN "niit" SET COMPRESSION lz4,
  ALTER COLUMN "long_term_low" SET COMPRESSION lz4,
  ALTER COLUMN "long_term_high" SET COMPRESSION lz4,
  ALTER COLUMN "loss_offset" SET COMPRESSION lz4,
  ALTER COLUMN "safe_harbor" SET COMPRESSION lz4;

ALTER TABLE "config"."listing"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "ticker" SET COMPRESSION lz4,
  ALTER COLUMN "price" SET COMPRESSION lz4,
  ALTER COLUMN "intensity" SET COMPRESSION lz4;

ALTER TABLE "config"."operations"
  ALTER COLUMN "max_sold_share" SET COMPRESSION lz4,
  ALTER COLUMN "max_sale_share" SET COMPRESSION lz4,
  ALTER COLUMN "max_spread" SET COMPRESSION lz4;

ALTER TABLE "config"."rd_concept"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "concept" SET COMPRESSION lz4;

ALTER TABLE "config"."rd_override"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "sentence" SET COMPRESSION lz4;

ALTER TABLE "config"."recipient" ALTER COLUMN "to" SET COMPRESSION lz4;

ALTER TABLE "config"."sender" ALTER COLUMN "from" SET COMPRESSION lz4;

ALTER TABLE "desk"."awaiting"
  ALTER COLUMN "approval" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "desk"."claim" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "desk"."client_secret" ALTER COLUMN "secret" SET COMPRESSION lz4;

ALTER TABLE "desk"."decided" ALTER COLUMN "total" SET COMPRESSION lz4;

ALTER TABLE "desk"."finished" ALTER COLUMN "outcome" SET COMPRESSION lz4;

ALTER TABLE "desk"."grant"
  ALTER COLUMN "issuer" SET COMPRESSION lz4,
  ALTER COLUMN "client" SET COMPRESSION lz4,
  ALTER COLUMN "refresh" SET COMPRESSION lz4;

ALTER TABLE "desk"."granted_scope" ALTER COLUMN "scope" SET COMPRESSION lz4;

ALTER TABLE "desk"."held" ALTER COLUMN "line" SET COMPRESSION lz4;

ALTER TABLE "desk"."names"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "lot" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4;

ALTER TABLE "desk"."paired"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "lot" SET COMPRESSION lz4,
  ALTER COLUMN "broker_lot" SET COMPRESSION lz4;

ALTER TABLE "desk"."part" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "desk"."placed"
  ALTER COLUMN "order" SET COMPRESSION lz4,
  ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "desk"."purchase"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "dollars" SET COMPRESSION lz4,
  ALTER COLUMN "mid" SET COMPRESSION lz4;

ALTER TABLE "desk"."refused" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "desk"."sale"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "mid" SET COMPRESSION lz4;

ALTER TABLE "desk"."stood"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "standing" SET COMPRESSION lz4;

ALTER TABLE "desk"."target"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "weight" SET COMPRESSION lz4;

ALTER TABLE "sec"."annual_intensity"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "intensity" SET COMPRESSION lz4;

ALTER TABLE "sec"."cover_count"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4;

ALTER TABLE "sec"."fetched" ALTER COLUMN "cik" SET COMPRESSION lz4;

ALTER TABLE "sec"."spanned"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "concept" SET COMPRESSION lz4,
  ALTER COLUMN "unit" SET COMPRESSION lz4,
  ALTER COLUMN "accession" SET COMPRESSION lz4,
  ALTER COLUMN "value" SET COMPRESSION lz4,
  ALTER COLUMN "form" SET COMPRESSION lz4;

ALTER TABLE "sec"."stated"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "concept" SET COMPRESSION lz4,
  ALTER COLUMN "unit" SET COMPRESSION lz4,
  ALTER COLUMN "accession" SET COMPRESSION lz4,
  ALTER COLUMN "value" SET COMPRESSION lz4,
  ALTER COLUMN "form" SET COMPRESSION lz4;

ALTER TABLE "sec"."weighted_count"
  ALTER COLUMN "cik" SET COMPRESSION lz4,
  ALTER COLUMN "shares" SET COMPRESSION lz4;

CREATE TABLE "config"."__judge_secret" ("secret") AS SELECT "pg_catalog"."sha256"("pg_catalog"."uuid_send"("pg_catalog"."gen_random_uuid"()) || "pg_catalog"."uuid_send"("pg_catalog"."gen_random_uuid"()));

ALTER TABLE "config"."__judge_secret" ALTER COLUMN "secret" SET COMPRESSION lz4;

REVOKE ALL ON TABLE "config"."__judge_secret" FROM PUBLIC;

ALTER TABLE "account"."adopted" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."bought" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."carried_in" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."dividends" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."event" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."ipo_request" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."issuer" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."last_year_tax" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."lot" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."realized_outside" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."relief" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."roth" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."sold" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."split" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."tick" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "account"."withheld" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."alerts" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."alias" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."candidate" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."decision" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."depositary" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."edition" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."hand_intensity" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."hand_shares" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."identity" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."index_rule" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."law" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."listing" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."operations" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."rd_concept" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."rd_override" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."recipient" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."sender" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "config"."trading" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."awaiting" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."claim" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."decided" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."finished" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."grant" SET (fillfactor = 74);

ALTER TABLE "desk"."held" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."mailed" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."names" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."paired" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."part" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."placed" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."purchase" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."refused" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."run" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."sale" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."stood" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "desk"."target" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."annual_intensity" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."cover_count" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."fetched" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."refresh" SET (autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."spanned" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."stated" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

ALTER TABLE "sec"."weighted_count" SET (autovacuum_freeze_min_age = 0, toast.autovacuum_freeze_min_age = 0);

DROP TABLE "config"."__day_unit_founding_yn2k6hokz4";

CREATE TABLE "config"."__day_unit_founding_yn2k6hokz4" (
  "day" "pg_catalog"."date" NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  "__judged" "pg_catalog"."uuid" NOT NULL,
  CONSTRAINT "__day_unit_founding_pk_735or2nyjg" PRIMARY KEY ("day")
);

REVOKE ALL ON TABLE "config"."__day_unit_founding_yn2k6hokz4" FROM PUBLIC;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r1" ("day", "__founder", "__judged")
SELECT "r2"."c1", "r2"."c2", "r2"."c3" FROM (SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."decided" AS "r3" OFFSET 0) AS "r2"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r4" ("day", "__founder", "__judged")
SELECT "r5"."c1", "r5"."c2", "r5"."c3" FROM (SELECT DISTINCT "r6"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."held" AS "r6" OFFSET 0) AS "r5"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r7" ("day", "__founder", "__judged")
SELECT "r8"."c1", "r8"."c2", "r8"."c3" FROM (SELECT DISTINCT "r9"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."names" AS "r9" OFFSET 0) AS "r8"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r10" ("day", "__founder", "__judged")
SELECT "r11"."c1", "r11"."c2", "r11"."c3" FROM (SELECT DISTINCT "r12"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."paired" AS "r12" OFFSET 0) AS "r11"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r13" ("day", "__founder", "__judged")
SELECT "r14"."c1", "r14"."c2", "r14"."c3" FROM (SELECT DISTINCT "r15"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."part" AS "r15" OFFSET 0) AS "r14"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r16" ("day", "__founder", "__judged")
SELECT "r17"."c1", "r17"."c2", "r17"."c3" FROM (SELECT DISTINCT "r18"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."purchase" AS "r18" OFFSET 0) AS "r17"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r19" ("day", "__founder", "__judged")
SELECT "r20"."c1", "r20"."c2", "r20"."c3" FROM (SELECT DISTINCT "r21"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."sale" AS "r21" OFFSET 0) AS "r20"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r22" ("day", "__founder", "__judged")
SELECT "r23"."c1", "r23"."c2", "r23"."c3" FROM (SELECT DISTINCT "r24"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."stood" AS "r24" OFFSET 0) AS "r23"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r25" ("day", "__founder", "__judged")
SELECT "r26"."c1", "r26"."c2", "r26"."c3" FROM (SELECT DISTINCT "r27"."day", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "desk"."target" AS "r27" OFFSET 0) AS "r26"("c1", "c2", "c3")
ON CONFLICT ("day") DO NOTHING;

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__day_unit_founding_yn2k6hokz4"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

DROP TABLE "config"."__edition_unit_founding_sc7vwlap6r";

CREATE TABLE "config"."__edition_unit_founding_sc7vwlap6r" (
  "edition" bigint NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  "__judged" "pg_catalog"."uuid" NOT NULL,
  CONSTRAINT "__edition_unit_founding_pk_kbpjrebblo" PRIMARY KEY ("edition")
);

REVOKE ALL ON TABLE "config"."__edition_unit_founding_sc7vwlap6r" FROM PUBLIC;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r28" ("edition", "__founder", "__judged")
SELECT "r29"."c1", "r29"."c2", "r29"."c3" FROM (SELECT DISTINCT "r30"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."alerts" AS "r30" OFFSET 0) AS "r29"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r31" ("edition", "__founder", "__judged")
SELECT "r32"."c1", "r32"."c2", "r32"."c3" FROM (SELECT DISTINCT "r33"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."alias" AS "r33" OFFSET 0) AS "r32"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r34" ("edition", "__founder", "__judged")
SELECT "r35"."c1", "r35"."c2", "r35"."c3" FROM (SELECT DISTINCT "r36"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."candidate" AS "r36" OFFSET 0) AS "r35"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r37" ("edition", "__founder", "__judged")
SELECT "r38"."c1", "r38"."c2", "r38"."c3" FROM (SELECT DISTINCT "r39"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."decision" AS "r39" OFFSET 0) AS "r38"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r40" ("edition", "__founder", "__judged")
SELECT "r41"."c1", "r41"."c2", "r41"."c3" FROM (SELECT DISTINCT "r42"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."depositary" AS "r42" OFFSET 0) AS "r41"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r43" ("edition", "__founder", "__judged")
SELECT "r44"."c1", "r44"."c2", "r44"."c3" FROM (SELECT DISTINCT "r45"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."edition" AS "r45" OFFSET 0) AS "r44"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r46" ("edition", "__founder", "__judged")
SELECT "r47"."c1", "r47"."c2", "r47"."c3" FROM (SELECT DISTINCT "r48"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."hand_intensity" AS "r48" OFFSET 0) AS "r47"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r49" ("edition", "__founder", "__judged")
SELECT "r50"."c1", "r50"."c2", "r50"."c3" FROM (SELECT DISTINCT "r51"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."hand_shares" AS "r51" OFFSET 0) AS "r50"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r52" ("edition", "__founder", "__judged")
SELECT "r53"."c1", "r53"."c2", "r53"."c3" FROM (SELECT DISTINCT "r54"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."identity" AS "r54" OFFSET 0) AS "r53"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r55" ("edition", "__founder", "__judged")
SELECT "r56"."c1", "r56"."c2", "r56"."c3" FROM (SELECT DISTINCT "r57"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."index_rule" AS "r57" OFFSET 0) AS "r56"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r58" ("edition", "__founder", "__judged")
SELECT "r59"."c1", "r59"."c2", "r59"."c3" FROM (SELECT DISTINCT "r60"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."law" AS "r60" OFFSET 0) AS "r59"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r61" ("edition", "__founder", "__judged")
SELECT "r62"."c1", "r62"."c2", "r62"."c3" FROM (SELECT DISTINCT "r63"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."listing" AS "r63" OFFSET 0) AS "r62"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r64" ("edition", "__founder", "__judged")
SELECT "r65"."c1", "r65"."c2", "r65"."c3" FROM (SELECT DISTINCT "r66"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."operations" AS "r66" OFFSET 0) AS "r65"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r67" ("edition", "__founder", "__judged")
SELECT "r68"."c1", "r68"."c2", "r68"."c3" FROM (SELECT DISTINCT "r69"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."rd_concept" AS "r69" OFFSET 0) AS "r68"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r70" ("edition", "__founder", "__judged")
SELECT "r71"."c1", "r71"."c2", "r71"."c3" FROM (SELECT DISTINCT "r72"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."rd_override" AS "r72" OFFSET 0) AS "r71"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r73" ("edition", "__founder", "__judged")
SELECT "r74"."c1", "r74"."c2", "r74"."c3" FROM (SELECT DISTINCT "r75"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."recipient" AS "r75" OFFSET 0) AS "r74"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r76" ("edition", "__founder", "__judged")
SELECT "r77"."c1", "r77"."c2", "r77"."c3" FROM (SELECT DISTINCT "r78"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."sender" AS "r78" OFFSET 0) AS "r77"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r79" ("edition", "__founder", "__judged")
SELECT "r80"."c1", "r80"."c2", "r80"."c3" FROM (SELECT DISTINCT "r81"."edition", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "config"."trading" AS "r81" OFFSET 0) AS "r80"("c1", "c2", "c3")
ON CONFLICT ("edition") DO NOTHING;

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__edition_unit_founding_sc7vwlap6r"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

DROP TABLE "config"."__refresh_unit_founding_zsecixga7h";

CREATE TABLE "config"."__refresh_unit_founding_zsecixga7h" (
  "refresh" "pg_catalog"."date" NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  "__judged" "pg_catalog"."uuid" NOT NULL,
  CONSTRAINT "__refresh_unit_founding_pk_rlz4qgrfwl" PRIMARY KEY ("refresh")
);

REVOKE ALL ON TABLE "config"."__refresh_unit_founding_zsecixga7h" FROM PUBLIC;

INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r82" ("refresh", "__founder", "__judged")
SELECT "r83"."c1", "r83"."c2", "r83"."c3" FROM (SELECT DISTINCT "r84"."refresh", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "sec"."annual_intensity" AS "r84" OFFSET 0) AS "r83"("c1", "c2", "c3")
ON CONFLICT ("refresh") DO NOTHING;

INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r85" ("refresh", "__founder", "__judged")
SELECT "r86"."c1", "r86"."c2", "r86"."c3" FROM (SELECT DISTINCT "r87"."refresh", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "sec"."cover_count" AS "r87" OFFSET 0) AS "r86"("c1", "c2", "c3")
ON CONFLICT ("refresh") DO NOTHING;

INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r88" ("refresh", "__founder", "__judged")
SELECT "r89"."c1", "r89"."c2", "r89"."c3" FROM (SELECT DISTINCT "r90"."refresh", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "sec"."fetched" AS "r90" OFFSET 0) AS "r89"("c1", "c2", "c3")
ON CONFLICT ("refresh") DO NOTHING;

INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r91" ("refresh", "__founder", "__judged")
SELECT "r92"."c1", "r92"."c2", "r92"."c3" FROM (SELECT DISTINCT "r93"."refresh", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "sec"."refresh" AS "r93" OFFSET 0) AS "r92"("c1", "c2", "c3")
ON CONFLICT ("refresh") DO NOTHING;

INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r94" ("refresh", "__founder", "__judged")
SELECT "r95"."c1", "r95"."c2", "r95"."c3" FROM (SELECT DISTINCT "r96"."refresh", "pg_catalog"."pg_current_xact_id"(), 'ffffffff-ffff-ffff-ffff-ffffffffffff'::"pg_catalog"."uuid" FROM "sec"."weighted_count" AS "r96" OFFSET 0) AS "r95"("c1", "c2", "c3")
ON CONFLICT ("refresh") DO NOTHING;

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__refresh_unit_founding_zsecixga7h"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

ALTER TABLE "account"."adopted"
  DROP CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b",
  ADD CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."bought"
  DROP CONSTRAINT "__bought_nfc_cik_pn6v55abpf",
  ADD CONSTRAINT "__bought_nfc_cik_pn6v55abpf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."ipo_request"
  DROP CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7",
  ADD CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."issuer"
  DROP CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf",
  ADD CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."lot"
  DROP CONSTRAINT "__lot_nfc_cik_ldtq6ouxae",
  ADD CONSTRAINT "__lot_nfc_cik_ldtq6ouxae" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."relief"
  DROP CONSTRAINT "__relief_nfc_cik_i4e7orm2dd",
  ADD CONSTRAINT "__relief_nfc_cik_i4e7orm2dd" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."sold"
  DROP CONSTRAINT "__sold_nfc_cik_stpeyzuoy4",
  ADD CONSTRAINT "__sold_nfc_cik_stpeyzuoy4" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "account"."split"
  DROP CONSTRAINT "__split_nfc_cik_f3b35vofgq",
  ADD CONSTRAINT "__split_nfc_cik_f3b35vofgq" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "config"."alias"
  DROP CONSTRAINT "__alias_nfc_cik_y5wudp3rf6",
  DROP CONSTRAINT "__alias_nfc_of_4fpoibzbne",
  ADD CONSTRAINT "__alias_nfc_cik_y5wudp3rf6" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID,
  ADD CONSTRAINT "__alias_nfc_of_4fpoibzbne" CHECK (("pg_catalog"."octet_length"("of") = "pg_catalog"."char_length"("of") OR "config"."__row_7lebznz4p5"("of")) IS TRUE) NOT VALID;

ALTER TABLE "config"."candidate"
  DROP CONSTRAINT "__candidate_nfc_cik_ainaro3fzw",
  ADD CONSTRAINT "__candidate_nfc_cik_ainaro3fzw" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "config"."depositary"
  DROP CONSTRAINT "__depositary_nfc_reason_xg2hujisck",
  ADD CONSTRAINT "__depositary_nfc_reason_xg2hujisck" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "config"."__row_7b6rypwc2f"("reason")) IS TRUE) NOT VALID;

ALTER TABLE "config"."edition"
  DROP CONSTRAINT "__edition_nfc_note_ov57ipa35e",
  ADD CONSTRAINT "__edition_nfc_note_ov57ipa35e" CHECK (("pg_catalog"."octet_length"("note") = "pg_catalog"."char_length"("note") OR "config"."__row_7b6rypwc2f"("note")) IS TRUE) NOT VALID;

ALTER TABLE "config"."hand_intensity"
  DROP CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb",
  ADD CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "config"."__row_7b6rypwc2f"("reason")) IS TRUE) NOT VALID;

ALTER TABLE "config"."hand_shares"
  DROP CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj",
  ADD CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "config"."__row_7b6rypwc2f"("reason")) IS TRUE) NOT VALID;

ALTER TABLE "config"."identity"
  DROP CONSTRAINT "__identity_nfc_cik_x7qagh6bkb",
  ADD CONSTRAINT "__identity_nfc_cik_x7qagh6bkb" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "config"."listing"
  DROP CONSTRAINT "__listing_nfc_cik_ydlwkptkak",
  ADD CONSTRAINT "__listing_nfc_cik_ydlwkptkak" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "config"."rd_concept"
  DROP CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw",
  ADD CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "config"."rd_override"
  DROP CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn",
  DROP CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u",
  ADD CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID,
  ADD CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u" CHECK (("pg_catalog"."octet_length"("sentence") = "pg_catalog"."char_length"("sentence") OR "config"."__row_7b6rypwc2f"("sentence")) IS TRUE) NOT VALID;

ALTER TABLE "config"."recipient"
  DROP CONSTRAINT "__recipient_nfc_to_juyu4k7oox",
  ADD CONSTRAINT "__recipient_nfc_to_juyu4k7oox" CHECK (("pg_catalog"."octet_length"("to") = "pg_catalog"."char_length"("to") OR "config"."__row_gwn5w7dgvu"("to")) IS TRUE) NOT VALID;

ALTER TABLE "config"."sender"
  DROP CONSTRAINT "__sender_nfc_from_np7gkwxoeu",
  ADD CONSTRAINT "__sender_nfc_from_np7gkwxoeu" CHECK (("pg_catalog"."octet_length"("from") = "pg_catalog"."char_length"("from") OR "config"."__row_gwn5w7dgvu"("from")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."awaiting"
  DROP CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi",
  ADD CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."claim"
  DROP CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf",
  ADD CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."held"
  DROP CONSTRAINT "__held_nfc_line_dkbfxrq4js",
  ADD CONSTRAINT "__held_nfc_line_dkbfxrq4js" CHECK (("pg_catalog"."octet_length"("line") = "pg_catalog"."char_length"("line") OR "config"."__row_mti7lf2kh4"("line")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."names"
  DROP CONSTRAINT "__names_nfc_cik_a2fv5ubt2t",
  ADD CONSTRAINT "__names_nfc_cik_a2fv5ubt2t" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."paired"
  DROP CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb",
  ADD CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."part"
  DROP CONSTRAINT "__part_nfc_cik_wmbpf26dlv",
  ADD CONSTRAINT "__part_nfc_cik_wmbpf26dlv" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."placed"
  DROP CONSTRAINT "__placed_nfc_cik_kdggm5ujb2",
  ADD CONSTRAINT "__placed_nfc_cik_kdggm5ujb2" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."purchase"
  DROP CONSTRAINT "__purchase_nfc_cik_tebergoisz",
  ADD CONSTRAINT "__purchase_nfc_cik_tebergoisz" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."refused"
  DROP CONSTRAINT "__refused_nfc_cik_6en54fcro4",
  ADD CONSTRAINT "__refused_nfc_cik_6en54fcro4" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."sale"
  DROP CONSTRAINT "__sale_nfc_cik_swvkblgwrh",
  ADD CONSTRAINT "__sale_nfc_cik_swvkblgwrh" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."stood"
  DROP CONSTRAINT "__stood_nfc_cik_ppxivgjove",
  ADD CONSTRAINT "__stood_nfc_cik_ppxivgjove" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."target"
  DROP CONSTRAINT "__target_nfc_cik_mmz5zt5bnh",
  ADD CONSTRAINT "__target_nfc_cik_mmz5zt5bnh" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."annual_intensity"
  DROP CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc",
  ADD CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."cover_count"
  DROP CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv",
  ADD CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."fetched"
  DROP CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs",
  ADD CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."spanned"
  DROP CONSTRAINT "__spanned_nfc_cik_2psiv37yd7",
  ADD CONSTRAINT "__spanned_nfc_cik_2psiv37yd7" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."stated"
  DROP CONSTRAINT "__stated_nfc_cik_md3wx3q7uf",
  ADD CONSTRAINT "__stated_nfc_cik_md3wx3q7uf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."weighted_count"
  DROP CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm",
  ADD CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "config"."__row_7lebznz4p5"("cik")) IS TRUE) NOT VALID;

CREATE VIEW "__account_p4wwjwf3ss"."carried_in" ("year", "character", "character_name", "as_of", "dollars") AS
SELECT "CARRIED_IN"."year", "CARRIED_IN"."character", ("config"."__character_names_3dhvoadupw"())["CARRIED_IN"."character" + 1]::"pg_catalog"."text", "CARRIED_IN"."as_of", "CARRIED_IN"."dollars"
FROM "account"."carried_in" AS "CARRIED_IN";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."carried_in" TO :"account__editor";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."carried_in" TO :"desk__keeper";

CREATE VIEW "__account_p4wwjwf3ss"."event" ("tick", "seq", "kind", "kind_name") AS
SELECT "EVENT"."tick", "EVENT"."seq", "EVENT"."kind", ("config"."__kind_names_jens2j3odz"())["EVENT"."kind" + 1]::"pg_catalog"."text"
FROM "account"."event" AS "EVENT";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."event" TO :"account__editor";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."event" TO :"desk__keeper";

CREATE VIEW "__account_p4wwjwf3ss"."lot" ("id", "cik", "opened", "opening", "opening_name") AS
SELECT "LOT"."id", "LOT"."cik", "LOT"."opened", "LOT"."opening", ("config"."__kind_names_jens2j3odz"())["LOT"."opening" + 1]::"pg_catalog"."text"
FROM "account"."lot" AS "LOT";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."lot" TO :"account__editor";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."lot" TO :"desk__keeper";

CREATE VIEW "__account_p4wwjwf3ss"."realized_outside" ("year", "character", "character_name", "as_of", "dollars") AS
SELECT "REALIZED_OUTSIDE"."year", "REALIZED_OUTSIDE"."character", ("config"."__character_names_3dhvoadupw"())["REALIZED_OUTSIDE"."character" + 1]::"pg_catalog"."text", "REALIZED_OUTSIDE"."as_of", "REALIZED_OUTSIDE"."dollars"
FROM "account"."realized_outside" AS "REALIZED_OUTSIDE";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."realized_outside" TO :"account__editor";

GRANT SELECT ON TABLE "__account_p4wwjwf3ss"."realized_outside" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."awaiting" ("approval", "on", "cik", "side", "side_name", "part") AS
SELECT "AWAITING"."approval", "AWAITING"."on", "AWAITING"."cik", "AWAITING"."side", ("config"."__side_names_kvwpgwxwuw"())["AWAITING"."side" + 1]::"pg_catalog"."text", "AWAITING"."part"
FROM "desk"."awaiting" AS "AWAITING";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."awaiting" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."claim" ("on", "cik", "side", "side_name", "part", "holder") AS
SELECT "CLAIM"."on", "CLAIM"."cik", "CLAIM"."side", ("config"."__side_names_kvwpgwxwuw"())["CLAIM"."side" + 1]::"pg_catalog"."text", "CLAIM"."part", "CLAIM"."holder"
FROM "desk"."claim" AS "CLAIM";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."claim" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."client_secret" ("server", "server_name", "secret") AS
SELECT "CLIENT_SECRET"."server", ("config"."__server_names_mpkr6kng5j"())["CLIENT_SECRET"."server" + 1]::"pg_catalog"."text", "CLIENT_SECRET"."secret"
FROM "desk"."client_secret" AS "CLIENT_SECRET";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."client_secret" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."decided" ("day", "at", "edition", "refresh", "total", "solve", "solve_name", "verdict", "verdict_name", "standings", "purchases", "sales") AS
SELECT "DECIDED"."day", "DECIDED"."at", "DECIDED"."edition", "DECIDED"."refresh", "DECIDED"."total", "DECIDED"."solve", ("config"."__solve_names_gjmutpw4my"())["DECIDED"."solve" + 1]::"pg_catalog"."text", "DECIDED"."verdict", ("config"."__verdict_names_hjp2vuimxy"())["DECIDED"."verdict" + 1]::"pg_catalog"."text", "DECIDED"."standings", "DECIDED"."purchases", "DECIDED"."sales"
FROM "desk"."decided" AS "DECIDED";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."decided" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."grant" ("server", "server_name", "issuer", "client", "refresh") AS
SELECT "GRANT"."server", ("config"."__server_names_mpkr6kng5j"())["GRANT"."server" + 1]::"pg_catalog"."text", "GRANT"."issuer", "GRANT"."client", "GRANT"."refresh"
FROM "desk"."grant" AS "GRANT";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."grant" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."granted_scope" ("server", "server_name", "scope") AS
SELECT "GRANTED_SCOPE"."server", ("config"."__server_names_mpkr6kng5j"())["GRANTED_SCOPE"."server" + 1]::"pg_catalog"."text", "GRANTED_SCOPE"."scope"
FROM "desk"."granted_scope" AS "GRANTED_SCOPE";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."granted_scope" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."held" ("day", "gate", "gate_name", "line") AS
SELECT "HELD"."day", "HELD"."gate", ("config"."__gate_names_7mve2qhgiz"())["HELD"."gate" + 1]::"pg_catalog"."text", "HELD"."line"
FROM "desk"."held" AS "HELD";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."held" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."mailed" ("on", "mail", "mail_name", "at") AS
SELECT "MAILED"."on", "MAILED"."mail", ("config"."__mail_names_nhpzibelkx"())["MAILED"."mail" + 1]::"pg_catalog"."text", "MAILED"."at"
FROM "desk"."mailed" AS "MAILED";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."mailed" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."placed" ("order", "on", "cik", "side", "side_name", "part") AS
SELECT "PLACED"."order", "PLACED"."on", "PLACED"."cik", "PLACED"."side", ("config"."__side_names_kvwpgwxwuw"())["PLACED"."side" + 1]::"pg_catalog"."text", "PLACED"."part"
FROM "desk"."placed" AS "PLACED";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."placed" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."refused" ("on", "cik", "side", "side_name", "part", "refusal", "refusal_name") AS
SELECT "REFUSED"."on", "REFUSED"."cik", "REFUSED"."side", ("config"."__side_names_kvwpgwxwuw"())["REFUSED"."side" + 1]::"pg_catalog"."text", "REFUSED"."part", "REFUSED"."refusal", ("config"."__refusal_kind_names_py4qyizsio"())["REFUSED"."refusal" + 1]::"pg_catalog"."text"
FROM "desk"."refused" AS "REFUSED";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."refused" TO :"desk__keeper";

CREATE VIEW "__desk_nmwiuazmn2"."sale" ("day", "cik", "reason", "reason_name", "mid", "parts") AS
SELECT "SALE"."day", "SALE"."cik", "SALE"."reason", ("config"."__sale_reason_names_mt3vuoqqhr"())["SALE"."reason" + 1]::"pg_catalog"."text", "SALE"."mid", "SALE"."parts"
FROM "desk"."sale" AS "SALE";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."sale" TO :"desk__keeper";

CREATE VIEW "__sec_4c44k27c67"."spanned" ("cik", "taxonomy", "taxonomy_name", "concept", "unit", "accession", "start", "end", "value", "form", "filed") AS
SELECT "SPANNED"."cik", "SPANNED"."taxonomy", ("config"."__taxonomy_names_p7qth2gtfx"())["SPANNED"."taxonomy" + 1]::"pg_catalog"."text", "SPANNED"."concept", "SPANNED"."unit", "SPANNED"."accession", "SPANNED"."start", "SPANNED"."end", "SPANNED"."value", "SPANNED"."form", "SPANNED"."filed"
FROM "sec"."spanned" AS "SPANNED";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."spanned" TO :"account__editor";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."spanned" TO :"desk__keeper";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."spanned" TO :"sec__refresher";

CREATE VIEW "__sec_4c44k27c67"."stated" ("cik", "taxonomy", "taxonomy_name", "concept", "unit", "accession", "end", "value", "form", "filed") AS
SELECT "STATED"."cik", "STATED"."taxonomy", ("config"."__taxonomy_names_p7qth2gtfx"())["STATED"."taxonomy" + 1]::"pg_catalog"."text", "STATED"."concept", "STATED"."unit", "STATED"."accession", "STATED"."end", "STATED"."value", "STATED"."form", "STATED"."filed"
FROM "sec"."stated" AS "STATED";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."stated" TO :"account__editor";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."stated" TO :"desk__keeper";

GRANT SELECT ON TABLE "__sec_4c44k27c67"."stated" TO :"sec__refresher";

COMMENT ON CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b" ON "account"."adopted" IS 'NFC check of Adopted.cik';

COMMENT ON CONSTRAINT "__bought_nfc_cik_pn6v55abpf" ON "account"."bought" IS 'NFC check of Bought.cik';

COMMENT ON CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7" ON "account"."ipo_request" IS 'NFC check of IpoRequest.cik';

COMMENT ON CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf" ON "account"."issuer" IS 'NFC check of Issuer.cik';

COMMENT ON CONSTRAINT "__lot_nfc_cik_ldtq6ouxae" ON "account"."lot" IS 'NFC check of Lot.cik';

COMMENT ON CONSTRAINT "__relief_nfc_cik_i4e7orm2dd" ON "account"."relief" IS 'NFC check of Relief.cik';

COMMENT ON CONSTRAINT "__sold_nfc_cik_stpeyzuoy4" ON "account"."sold" IS 'NFC check of Sold.cik';

COMMENT ON CONSTRAINT "__split_nfc_cik_f3b35vofgq" ON "account"."split" IS 'NFC check of Split.cik';

COMMENT ON CONSTRAINT "__alias_nfc_cik_y5wudp3rf6" ON "config"."alias" IS 'NFC check of Alias.cik';

COMMENT ON CONSTRAINT "__alias_nfc_of_4fpoibzbne" ON "config"."alias" IS 'NFC check of Alias.of';

COMMENT ON CONSTRAINT "__candidate_nfc_cik_ainaro3fzw" ON "config"."candidate" IS 'NFC check of Candidate.cik';

COMMENT ON CONSTRAINT "__depositary_nfc_reason_xg2hujisck" ON "config"."depositary" IS 'NFC check of Depositary.reason';

COMMENT ON CONSTRAINT "__edition_nfc_note_ov57ipa35e" ON "config"."edition" IS 'NFC check of Edition.note';

COMMENT ON CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb" ON "config"."hand_intensity" IS 'NFC check of HandIntensity.reason';

COMMENT ON CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj" ON "config"."hand_shares" IS 'NFC check of HandShares.reason';

COMMENT ON CONSTRAINT "__identity_nfc_cik_x7qagh6bkb" ON "config"."identity" IS 'NFC check of Identity.cik';

COMMENT ON CONSTRAINT "__listing_nfc_cik_ydlwkptkak" ON "config"."listing" IS 'NFC check of Listing.cik';

COMMENT ON CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw" ON "config"."rd_concept" IS 'NFC check of RdConcept.cik';

COMMENT ON CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn" ON "config"."rd_override" IS 'NFC check of RdOverride.cik';

COMMENT ON CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u" ON "config"."rd_override" IS 'NFC check of RdOverride.sentence';

COMMENT ON CONSTRAINT "__recipient_nfc_to_juyu4k7oox" ON "config"."recipient" IS 'NFC check of Recipient.to';

COMMENT ON CONSTRAINT "__sender_nfc_from_np7gkwxoeu" ON "config"."sender" IS 'NFC check of Sender.from';

COMMENT ON CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi" ON "desk"."awaiting" IS 'NFC check of Awaiting.cik';

COMMENT ON CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf" ON "desk"."claim" IS 'NFC check of Claim.cik';

COMMENT ON CONSTRAINT "__held_nfc_line_dkbfxrq4js" ON "desk"."held" IS 'NFC check of Held.line';

COMMENT ON CONSTRAINT "__names_nfc_cik_a2fv5ubt2t" ON "desk"."names" IS 'NFC check of Names.cik';

COMMENT ON CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb" ON "desk"."paired" IS 'NFC check of Paired.cik';

COMMENT ON CONSTRAINT "__part_nfc_cik_wmbpf26dlv" ON "desk"."part" IS 'NFC check of Part.cik';

COMMENT ON CONSTRAINT "__placed_nfc_cik_kdggm5ujb2" ON "desk"."placed" IS 'NFC check of Placed.cik';

COMMENT ON CONSTRAINT "__purchase_nfc_cik_tebergoisz" ON "desk"."purchase" IS 'NFC check of Purchase.cik';

COMMENT ON CONSTRAINT "__refused_nfc_cik_6en54fcro4" ON "desk"."refused" IS 'NFC check of Refused.cik';

COMMENT ON CONSTRAINT "__sale_nfc_cik_swvkblgwrh" ON "desk"."sale" IS 'NFC check of Sale.cik';

COMMENT ON CONSTRAINT "__stood_nfc_cik_ppxivgjove" ON "desk"."stood" IS 'NFC check of Stood.cik';

COMMENT ON CONSTRAINT "__target_nfc_cik_mmz5zt5bnh" ON "desk"."target" IS 'NFC check of Target.cik';

COMMENT ON CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc" ON "sec"."annual_intensity" IS 'NFC check of AnnualIntensity.cik';

COMMENT ON CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv" ON "sec"."cover_count" IS 'NFC check of CoverCount.cik';

COMMENT ON CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs" ON "sec"."fetched" IS 'NFC check of Fetched.cik';

COMMENT ON CONSTRAINT "__spanned_nfc_cik_2psiv37yd7" ON "sec"."spanned" IS 'NFC check of Spanned.cik';

COMMENT ON CONSTRAINT "__stated_nfc_cik_md3wx3q7uf" ON "sec"."stated" IS 'NFC check of Stated.cik';

COMMENT ON CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm" ON "sec"."weighted_count" IS 'NFC check of WeightedCount.cik';

COMMENT ON TABLE "config"."__day_unit_founding_yn2k6hokz4" IS 'founding of unit DayUnit';

COMMENT ON CONSTRAINT "__day_unit_founding_pk_735or2nyjg" ON "config"."__day_unit_founding_yn2k6hokz4" IS 'key of the founding of unit DayUnit';

COMMENT ON TABLE "config"."__edition_unit_founding_sc7vwlap6r" IS 'founding of unit EditionUnit';

COMMENT ON CONSTRAINT "__edition_unit_founding_pk_kbpjrebblo" ON "config"."__edition_unit_founding_sc7vwlap6r" IS 'key of the founding of unit EditionUnit';

COMMENT ON TABLE "config"."__refresh_unit_founding_zsecixga7h" IS 'founding of unit RefreshUnit';

COMMENT ON CONSTRAINT "__refresh_unit_founding_pk_rlz4qgrfwl" ON "config"."__refresh_unit_founding_zsecixga7h" IS 'key of the founding of unit RefreshUnit';
