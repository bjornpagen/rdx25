CREATE OR REPLACE FUNCTION "config"."__immutable_alerts_tzxysokskc"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."slippage_ceiling"), (NEW."edition", NEW."slippage_ceiling")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

-- The full violation query of law __granted_scope_in_grant_xkrwxngwcz.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c7" FROM (SELECT DISTINCT "r2"."server" FROM "account"."granted_scope" AS "r2" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."server" FROM "account"."grant" AS "r4" WHERE "r4"."server" = "r2"."server" OFFSET 0) AS "r3"("c6"))) AS "r1"("c7")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __granted_scope_in_grant_xkrwxngwcz is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__granted_scope_in_grant_xkrwxngwcz'::"pg_catalog"."text"; END IF;
END
$$;

-- The full violation query of law __client_secret_in_grant_doqlokatml.
DO $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c7" FROM (SELECT DISTINCT "r6"."server" FROM "account"."client_secret" AS "r6" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "account"."grant" AS "r8" WHERE "r8"."server" = "r6"."server" OFFSET 0) AS "r7"("c6"))) AS "r5"("c7")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __client_secret_in_grant_doqlokatml is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__client_secret_in_grant_doqlokatml'::"pg_catalog"."text"; END IF;
END
$$;

COMMENT ON FUNCTION "config"."__immutable_alerts_tzxysokskc"() IS 'immutability guard of Alerts';
