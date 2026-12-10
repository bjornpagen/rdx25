DROP VIEW "__account"."sold";

DROP VIEW "__account"."bought";

ALTER TABLE "account"."bought" ADD COLUMN "notional" "config"."__domain_3fcmko5jy4" DEFAULT 1::"config"."__domain_3fcmko5jy4" NOT NULL;
ALTER TABLE "account"."bought" ALTER COLUMN "notional" DROP DEFAULT;

ALTER TABLE "account"."sold" ADD COLUMN "notional" "config"."__domain_3fcmko5jy4" DEFAULT 1::"config"."__domain_3fcmko5jy4" NOT NULL;
ALTER TABLE "account"."sold" ALTER COLUMN "notional" DROP DEFAULT;

DO $$
DECLARE
  "recorded" "pg_catalog"."text";
  "dropping" "pg_catalog"."text";
BEGIN
  SELECT "pg_catalog"."set_config"('grizzle.guards'::"pg_catalog"."text", COALESCE("pg_catalog"."string_agg"(DISTINCT "pg_catalog"."concat_ws"(':'::"pg_catalog"."text", "g"."tgrelid"::"pg_catalog"."text", "g"."tgfoid"::"pg_catalog"."text", "g"."tgname"::"pg_catalog"."text"), ','::"pg_catalog"."text" ORDER BY "pg_catalog"."concat_ws"(':'::"pg_catalog"."text", "g"."tgrelid"::"pg_catalog"."text", "g"."tgfoid"::"pg_catalog"."text", "g"."tgname"::"pg_catalog"."text")), ''::"pg_catalog"."text"), true), COALESCE("pg_catalog"."string_agg"(DISTINCT "pg_catalog"."format"('DROP TRIGGER %I ON %I.%I'::"pg_catalog"."text", "g"."tgname", "n"."nspname", "c"."relname"), '; '::"pg_catalog"."text" ORDER BY "pg_catalog"."format"('DROP TRIGGER %I ON %I.%I'::"pg_catalog"."text", "g"."tgname", "n"."nspname", "c"."relname")), 'SELECT'::"pg_catalog"."text") INTO "recorded", "dropping" FROM "pg_catalog"."pg_trigger" AS "g" JOIN "pg_catalog"."pg_class" AS "c" ON "c"."oid" = "g"."tgrelid" JOIN "pg_catalog"."pg_namespace" AS "n" ON "n"."oid" = "c"."relnamespace" WHERE "g"."tgname" = ANY (ARRAY['__immutable'::"pg_catalog"."name", '__immutable_truncate'::"pg_catalog"."name"]::"pg_catalog"."name"[]) AND "g"."tgrelid" = ANY (ARRAY['"account"."adopted"'::"pg_catalog"."regclass", '"account"."bought"'::"pg_catalog"."regclass", '"account"."carried_in"'::"pg_catalog"."regclass", '"account"."dividends"'::"pg_catalog"."regclass", '"account"."event"'::"pg_catalog"."regclass", '"account"."ipo_request"'::"pg_catalog"."regclass", '"account"."issuer"'::"pg_catalog"."regclass", '"account"."last_year_tax"'::"pg_catalog"."regclass", '"account"."lot"'::"pg_catalog"."regclass", '"account"."realized_outside"'::"pg_catalog"."regclass", '"account"."relief"'::"pg_catalog"."regclass", '"account"."roth"'::"pg_catalog"."regclass", '"account"."sold"'::"pg_catalog"."regclass", '"account"."split"'::"pg_catalog"."regclass", '"account"."tick"'::"pg_catalog"."regclass", '"account"."withheld"'::"pg_catalog"."regclass", '"config"."alerts"'::"pg_catalog"."regclass", '"config"."alias"'::"pg_catalog"."regclass", '"config"."candidate"'::"pg_catalog"."regclass", '"config"."decision"'::"pg_catalog"."regclass", '"config"."depositary"'::"pg_catalog"."regclass", '"config"."edition"'::"pg_catalog"."regclass", '"config"."hand_intensity"'::"pg_catalog"."regclass", '"config"."hand_shares"'::"pg_catalog"."regclass", '"config"."identity"'::"pg_catalog"."regclass", '"config"."index_rule"'::"pg_catalog"."regclass", '"config"."law"'::"pg_catalog"."regclass", '"config"."listing"'::"pg_catalog"."regclass", '"config"."operations"'::"pg_catalog"."regclass", '"config"."rd_concept"'::"pg_catalog"."regclass", '"config"."rd_override"'::"pg_catalog"."regclass", '"config"."recipient"'::"pg_catalog"."regclass", '"config"."sender"'::"pg_catalog"."regclass", '"config"."trading"'::"pg_catalog"."regclass", '"desk"."awaiting"'::"pg_catalog"."regclass", '"desk"."claim"'::"pg_catalog"."regclass", '"desk"."decided"'::"pg_catalog"."regclass", '"desk"."finished"'::"pg_catalog"."regclass", '"desk"."held"'::"pg_catalog"."regclass", '"desk"."mailed"'::"pg_catalog"."regclass", '"desk"."names"'::"pg_catalog"."regclass", '"desk"."paired"'::"pg_catalog"."regclass", '"desk"."part"'::"pg_catalog"."regclass", '"desk"."placed"'::"pg_catalog"."regclass", '"desk"."purchase"'::"pg_catalog"."regclass", '"desk"."refused"'::"pg_catalog"."regclass", '"desk"."run"'::"pg_catalog"."regclass", '"desk"."sale"'::"pg_catalog"."regclass", '"desk"."stood"'::"pg_catalog"."regclass", '"desk"."target"'::"pg_catalog"."regclass", '"sec"."fetched"'::"pg_catalog"."regclass", '"sec"."refresh"'::"pg_catalog"."regclass", '"sec"."spanned"'::"pg_catalog"."regclass", '"sec"."stated"'::"pg_catalog"."regclass"]::"pg_catalog"."regclass"[]);
  EXECUTE "dropping";
END
$$;

SET CONSTRAINTS ALL IMMEDIATE;

UPDATE "account"."bought" SET "notional" = "pg_catalog"."round"("shares" * "price", 6)::"config"."__domain_3fcmko5jy4";

UPDATE "account"."sold" AS "s" SET "notional" = "pg_catalog"."round"((SELECT "pg_catalog"."sum"("r"."shares") FROM "account"."relief" AS "r" WHERE "r"."tick" = "s"."tick" AND "r"."seq" = "s"."seq") * "s"."price", 6)::"config"."__domain_3fcmko5jy4";

-- The full violation query of law __event_kind_in_sold_wtar77doo6.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."tick", "r2"."seq" FROM "account"."event" AS "r2" WHERE "r2"."kind" = 2::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r2"."tick" AND "r4"."seq" = "r2"."seq" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_sold_wtar77doo6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_sold_wtar77doo6'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __split_in_event_ca222clvpx.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c22", "r5"."c23" FROM (SELECT DISTINCT "r6"."tick", "r6"."seq" FROM "account"."split" AS "r6" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."tick", "r8"."seq" FROM "account"."event" AS "r8" WHERE "r8"."tick" = "r6"."tick" AND "r8"."seq" = "r6"."seq" AND "r8"."kind" = 3::smallint OFFSET 0) AS "r7"("c20", "c21"))) AS "r5"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __split_in_event_ca222clvpx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__split_in_event_ca222clvpx'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __event_kind_in_bought_jw3c5f72nx.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r9"."c18", "r9"."c19" FROM (SELECT DISTINCT "r10"."tick", "r10"."seq" FROM "account"."event" AS "r10" WHERE "r10"."kind" = 1::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r12"."tick", "r12"."seq" FROM "account"."bought" AS "r12" WHERE "r12"."tick" = "r10"."tick" AND "r12"."seq" = "r10"."seq" OFFSET 0) AS "r11"("c16", "c17"))) AS "r9"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_bought_jw3c5f72nx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_bought_jw3c5f72nx'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __adopted_in_event_23iqg4ictd.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r13"."c22", "r13"."c23" FROM (SELECT DISTINCT "r14"."tick", "r14"."seq" FROM "account"."adopted" AS "r14" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r16"."tick", "r16"."seq" FROM "account"."event" AS "r16" WHERE "r16"."tick" = "r14"."tick" AND "r16"."seq" = "r14"."seq" AND "r16"."kind" = 0::smallint OFFSET 0) AS "r15"("c20", "c21"))) AS "r13"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __adopted_in_event_23iqg4ictd is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__adopted_in_event_23iqg4ictd'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __sold_in_event_w57gzplxym.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r17"."c22", "r17"."c23" FROM (SELECT DISTINCT "r18"."tick", "r18"."seq" FROM "account"."sold" AS "r18" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r20"."tick", "r20"."seq" FROM "account"."event" AS "r20" WHERE "r20"."tick" = "r18"."tick" AND "r20"."seq" = "r18"."seq" AND "r20"."kind" = 2::smallint OFFSET 0) AS "r19"("c20", "c21"))) AS "r17"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __sold_in_event_w57gzplxym is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__sold_in_event_w57gzplxym'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __event_kind_in_split_bli7arvqex.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r21"."c18", "r21"."c19" FROM (SELECT DISTINCT "r22"."tick", "r22"."seq" FROM "account"."event" AS "r22" WHERE "r22"."kind" = 3::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r24"."tick", "r24"."seq" FROM "account"."split" AS "r24" WHERE "r24"."tick" = "r22"."tick" AND "r24"."seq" = "r22"."seq" OFFSET 0) AS "r23"("c16", "c17"))) AS "r21"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_split_bli7arvqex is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_split_bli7arvqex'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __event_kind_in_adopted_zjgq7kfub5.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r25"."c18", "r25"."c19" FROM (SELECT DISTINCT "r26"."tick", "r26"."seq" FROM "account"."event" AS "r26" WHERE "r26"."kind" = 0::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r28"."tick", "r28"."seq" FROM "account"."adopted" AS "r28" WHERE "r28"."tick" = "r26"."tick" AND "r28"."seq" = "r26"."seq" OFFSET 0) AS "r27"("c16", "c17"))) AS "r25"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_adopted_zjgq7kfub5 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_adopted_zjgq7kfub5'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __bought_in_event_k3aw6sfdx2.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r29"."c22", "r29"."c23" FROM (SELECT DISTINCT "r30"."tick", "r30"."seq" FROM "account"."bought" AS "r30" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r32"."tick", "r32"."seq" FROM "account"."event" AS "r32" WHERE "r32"."tick" = "r30"."tick" AND "r32"."seq" = "r30"."seq" AND "r32"."kind" = 1::smallint OFFSET 0) AS "r31"("c20", "c21"))) AS "r29"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __bought_in_event_k3aw6sfdx2 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__bought_in_event_k3aw6sfdx2'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __claim_side_in_part_tdaxyoigjw.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r33"."c25", "r33"."c26", "r33"."c27" FROM (SELECT DISTINCT "r34"."on", "r34"."cik", "r34"."part" FROM "desk"."claim" AS "r34" WHERE "r34"."side" = 1::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r36"."day", "r36"."cik", "r36"."part" FROM "desk"."part" AS "r36" WHERE "r36"."day" = "r34"."on" AND "r36"."cik" = "r34"."cik" AND "r36"."part" = "r34"."part" OFFSET 0) AS "r35"("c22", "c23", "c24"))) AS "r33"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_part_tdaxyoigjw is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_part_tdaxyoigjw'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __claim_side_in_purchase_73whdn46sq.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r37"."c18", "r37"."c19" FROM (SELECT DISTINCT "r38"."on", "r38"."cik" FROM "desk"."claim" AS "r38" WHERE "r38"."side" = 0::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r40"."day", "r40"."cik" FROM "desk"."purchase" AS "r40" WHERE "r40"."day" = "r38"."on" AND "r40"."cik" = "r38"."cik" OFFSET 0) AS "r39"("c16", "c17"))) AS "r37"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_purchase_73whdn46sq is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_purchase_73whdn46sq'::"pg_catalog"."text"; END IF;
END
$$;

DO $$
DECLARE
  "restoring" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."string_agg"(DISTINCT "pg_catalog"."format"(CASE "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 3) WHEN '__immutable'::"pg_catalog"."text" THEN 'CREATE TRIGGER %I BEFORE UPDATE OR DELETE ON %I.%I FOR EACH ROW EXECUTE FUNCTION %I.%I()'::"pg_catalog"."text" ELSE 'CREATE TRIGGER %I BEFORE TRUNCATE ON %I.%I FOR EACH STATEMENT EXECUTE FUNCTION %I.%I()'::"pg_catalog"."text" END, "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 3), "n"."nspname", "c"."relname", "pn"."nspname", "p"."proname"), '; '::"pg_catalog"."text" ORDER BY "pg_catalog"."format"(CASE "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 3) WHEN '__immutable'::"pg_catalog"."text" THEN 'CREATE TRIGGER %I BEFORE UPDATE OR DELETE ON %I.%I FOR EACH ROW EXECUTE FUNCTION %I.%I()'::"pg_catalog"."text" ELSE 'CREATE TRIGGER %I BEFORE TRUNCATE ON %I.%I FOR EACH STATEMENT EXECUTE FUNCTION %I.%I()'::"pg_catalog"."text" END, "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 3), "n"."nspname", "c"."relname", "pn"."nspname", "p"."proname")), 'SELECT'::"pg_catalog"."text") INTO "restoring" FROM "pg_catalog"."unnest"("pg_catalog"."string_to_array"("pg_catalog"."current_setting"('grizzle.guards'::"pg_catalog"."text"), ','::"pg_catalog"."text")) AS "r"("guard") JOIN "pg_catalog"."pg_class" AS "c" ON "c"."oid" = "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 1)::"pg_catalog"."oid" JOIN "pg_catalog"."pg_namespace" AS "n" ON "n"."oid" = "c"."relnamespace" JOIN "pg_catalog"."pg_proc" AS "p" ON "p"."oid" = "pg_catalog"."split_part"("r"."guard", ':'::"pg_catalog"."text", 2)::"pg_catalog"."oid" JOIN "pg_catalog"."pg_namespace" AS "pn" ON "pn"."oid" = "p"."pronamespace";
  EXECUTE "restoring";
END
$$;

CREATE VIEW "__account"."bought" ("tick", "seq", "lot", "day", "cik", "shares", "price", "notional", "fees") AS
SELECT "BOUGHT"."tick", "BOUGHT"."seq", "BOUGHT"."lot", "BOUGHT"."day", "BOUGHT"."cik", "BOUGHT"."shares", "BOUGHT"."price", "BOUGHT"."notional", "BOUGHT"."fees"
FROM "account"."bought" AS "BOUGHT";

GRANT SELECT ON TABLE "__account"."bought" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."bought" TO :"desk__keeper";

CREATE VIEW "__account"."sold" ("tick", "seq", "order", "day", "cik", "price", "notional", "fees", "lots") AS
SELECT "SOLD"."tick", "SOLD"."seq", "SOLD"."order", "SOLD"."day", "SOLD"."cik", "SOLD"."price", "SOLD"."notional", "SOLD"."fees", "SOLD"."lots"
FROM "account"."sold" AS "SOLD";

GRANT SELECT ON TABLE "__account"."sold" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."sold" TO :"desk__keeper";
