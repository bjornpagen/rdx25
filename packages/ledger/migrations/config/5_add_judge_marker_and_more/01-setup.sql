CREATE FUNCTION "config"."__row_7lebznz4p5"("p1" "config"."__domain_aiwg6pz34x") RETURNS boolean
LANGUAGE plpgsql IMMUTABLE PARALLEL SAFE SET search_path = "pg_catalog", "pg_temp"
AS $$
BEGIN
  RETURN CASE WHEN "pg_catalog"."octet_length"($1::"config"."__domain_aiwg6pz34x") > 178956971 THEN "pg_catalog"."octet_length"($1::"config"."__domain_aiwg6pz34x") = "pg_catalog"."char_length"($1::"config"."__domain_aiwg6pz34x") ELSE NOT $1::"config"."__domain_aiwg6pz34x" ~ '[^\x01-\u02ff]'::"pg_catalog"."text" OR "pg_catalog"."is_normalized"($1::"config"."__domain_aiwg6pz34x", 'NFC'::"pg_catalog"."text") END;
END
$$;

REVOKE ALL ON FUNCTION "config"."__row_7lebznz4p5"("config"."__domain_aiwg6pz34x") FROM PUBLIC;

CREATE FUNCTION "config"."__row_gwn5w7dgvu"("p1" "config"."__text_7l3vykhg4t") RETURNS boolean
LANGUAGE plpgsql IMMUTABLE PARALLEL SAFE SET search_path = "pg_catalog", "pg_temp"
AS $$
BEGIN
  RETURN CASE WHEN "pg_catalog"."octet_length"($1::"config"."__text_7l3vykhg4t") > 178956971 THEN "pg_catalog"."octet_length"($1::"config"."__text_7l3vykhg4t") = "pg_catalog"."char_length"($1::"config"."__text_7l3vykhg4t") ELSE NOT $1::"config"."__text_7l3vykhg4t" ~ '[^\x01-\u02ff]'::"pg_catalog"."text" OR "pg_catalog"."is_normalized"($1::"config"."__text_7l3vykhg4t", 'NFC'::"pg_catalog"."text") END;
END
$$;

REVOKE ALL ON FUNCTION "config"."__row_gwn5w7dgvu"("config"."__text_7l3vykhg4t") FROM PUBLIC;

CREATE FUNCTION "config"."__row_mti7lf2kh4"("p1" "config"."__text_rkug5i72ft") RETURNS boolean
LANGUAGE plpgsql IMMUTABLE PARALLEL SAFE SET search_path = "pg_catalog", "pg_temp"
AS $$
BEGIN
  RETURN CASE WHEN "pg_catalog"."octet_length"($1::"config"."__text_rkug5i72ft") > 178956971 THEN "pg_catalog"."octet_length"($1::"config"."__text_rkug5i72ft") = "pg_catalog"."char_length"($1::"config"."__text_rkug5i72ft") ELSE NOT $1::"config"."__text_rkug5i72ft" ~ '[^\x01-\u02ff]'::"pg_catalog"."text" OR "pg_catalog"."is_normalized"($1::"config"."__text_rkug5i72ft", 'NFC'::"pg_catalog"."text") END;
END
$$;

REVOKE ALL ON FUNCTION "config"."__row_mti7lf2kh4"("config"."__text_rkug5i72ft") FROM PUBLIC;

CREATE FUNCTION "config"."__row_7b6rypwc2f"("p1" "config"."__text_nntkbzkfxk") RETURNS boolean
LANGUAGE plpgsql IMMUTABLE PARALLEL SAFE SET search_path = "pg_catalog", "pg_temp"
AS $$
BEGIN
  RETURN CASE WHEN "pg_catalog"."octet_length"($1::"config"."__text_nntkbzkfxk") > 178956971 THEN "pg_catalog"."octet_length"($1::"config"."__text_nntkbzkfxk") = "pg_catalog"."char_length"($1::"config"."__text_nntkbzkfxk") ELSE NOT $1::"config"."__text_nntkbzkfxk" ~ '[^\x01-\u02ff]'::"pg_catalog"."text" OR "pg_catalog"."is_normalized"($1::"config"."__text_nntkbzkfxk", 'NFC'::"pg_catalog"."text") END;
END
$$;

REVOKE ALL ON FUNCTION "config"."__row_7b6rypwc2f"("config"."__text_nntkbzkfxk") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__borrow"("ids" bigint[], "exclusive" boolean[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "taken" "pg_catalog"."text";
BEGIN
  FOR "at" IN 1 .. "pg_catalog"."cardinality"("ids") LOOP "taken" := CASE WHEN ("exclusive")["at"] THEN "pg_catalog"."pg_advisory_xact_lock"(("ids")["at"]) ELSE "pg_catalog"."pg_advisory_xact_lock_shared"(("ids")["at"]) END::"pg_catalog"."text"; END LOOP;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__borrow"(bigint[], boolean[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__borrow_escalating"("ids" bigint[], "exclusive" boolean[], "reserve" bigint, "bulk" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r4@r2) JOIN_ORDER(r8@r7 r9@r7) HASH_JOIN(r9@r7) NO_GATHER(r6) NO_GATHER(r7) NO_GATHER(r10)'
AS $$
DECLARE
  "taken_id" bigint;
  "taken_exclusive" boolean;
  "taken_ids" bigint[];
  "taken_modes" boolean[];
  "taken_place" bigint;
BEGIN
  "taken_ids" := '{}'::bigint[];
  "taken_modes" := '{}'::boolean[];
  FOR "taken_id", "taken_exclusive", "taken_place" IN WITH "r1"("c1", "c2", "c3", "c4") AS (SELECT ("ids")["r3"."c3"], ("exclusive")["r3"."c3"], "r3"."c3", ("ids")["r3"."c3"] & (-281474976710656)::bigint FROM "pg_catalog"."generate_subscripts"("ids", 1) AS "r3"("c3")), "r2"("c4", "c6", "c7", "c8") AS (SELECT "r4"."c4", "r4"."c6", "r4"."c7", ("r4"."c5" + 1::bigint) * "pg_catalog"."sum"(CASE WHEN "r4"."c7" THEN 1::bigint ELSE 0::bigint END) OVER () <= "pg_catalog"."current_setting"('max_locks_per_transaction'::"pg_catalog"."text")::integer - "reserve" - COALESCE(NULLIF("pg_catalog"."current_setting"('grizzle.__borrow_held'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '0'::"pg_catalog"."text")::integer - "pg_catalog"."sum"(CASE WHEN "r4"."c7" THEN 0::bigint ELSE "r4"."c5" END) OVER () FROM (SELECT "r5"."c4", "pg_catalog"."count"(*), "pg_catalog"."min"("r5"."c3"), "r5"."c4" = ANY ("bulk") AND NOT "r5"."c4" = ANY (COALESCE(NULLIF("pg_catalog"."current_setting"('grizzle.__borrow_shared_kinds'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[]) FROM "r1" AS "r5" GROUP BY "r5"."c4") AS "r4"("c4", "c5", "c6", "c7")) SELECT DISTINCT "r6"."c1", "r6"."c2", "r6"."c3" FROM (SELECT "r7"."c1", "r7"."c2", "r7"."c3" FROM (SELECT "r8"."c1", "r8"."c2", "r8"."c3" FROM "r1" AS "r8" JOIN "r2" AS "r9" ON "r9"."c4" = "r8"."c4" WHERE NOT "r9"."c7" OR "r9"."c8" OFFSET 0) AS "r7"("c1", "c2", "c3") UNION ALL SELECT "r10"."c1", "r10"."c2", "r10"."c3" FROM (SELECT "r11"."c4", NOT "r11"."c8", "r11"."c6" FROM "r2" AS "r11" WHERE "r11"."c7" OFFSET 0) AS "r10"("c1", "c2", "c3")) AS "r6"("c1", "c2", "c3") ORDER BY "r6"."c3", "r6"."c1" LOOP PERFORM CASE WHEN "taken_exclusive" THEN "pg_catalog"."pg_advisory_xact_lock"("taken_id") ELSE "pg_catalog"."pg_advisory_xact_lock_shared"("taken_id") END; "taken_ids" := "taken_ids" || "taken_id"; "taken_modes" := "taken_modes" || "taken_exclusive"; END LOOP;
  PERFORM "pg_catalog"."set_config"('grizzle.__borrow_held'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"('grizzle.__borrow_held'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '0'::"pg_catalog"."text")::integer + "pg_catalog"."cardinality"("taken_ids"))::"pg_catalog"."text", true), "pg_catalog"."set_config"('grizzle.__borrow_shared_kinds'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"('grizzle.__borrow_shared_kinds'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || ARRAY(SELECT ("taken_ids")["r12"."c1"] FROM "pg_catalog"."generate_subscripts"("taken_ids", 1) AS "r12"("c1") WHERE NOT ("taken_modes")["r12"."c1"] AND ("taken_ids")["r12"."c1"] = ("taken_ids")["r12"."c1"] & (-281474976710656)::bigint ORDER BY "r12"."c1"))::"pg_catalog"."text", true);
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__borrow_escalating"(bigint[], boolean[], bigint, bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__snapshot_guard"("fingerprint" "pg_catalog"."text") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'SEQ_SCAN(r2@r1) NO_GATHER(r2@r1)'
AS $$
DECLARE
  "verdict" "pg_catalog"."text";
BEGIN
  "verdict" := COALESCE((SELECT "r1"."c1" FROM (SELECT CASE WHEN NOT "r2"."complete" THEN 'migrating'::"pg_catalog"."text" WHEN "r2"."target" = "pg_catalog"."decode"("fingerprint", 'hex'::"pg_catalog"."text") THEN 'admitted'::"pg_catalog"."text" ELSE 'migrated'::"pg_catalog"."text" END FROM "config"."__ledger_head" AS "r2" OFFSET 0) AS "r1"("c1")), 'migrated'::"pg_catalog"."text");
  IF "verdict" = 'migrating'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a grizzle migration of this schema is running or stopped part-way' USING ERRCODE = '55Z02'::"pg_catalog"."text"; ELSIF "verdict" <> 'admitted'::"pg_catalog"."text" THEN RAISE EXCEPTION 'the latest grizzle migration of this schema is not the snapshot of this Db' USING ERRCODE = '55Z01'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__seal_session"() RETURNS "pg_catalog"."uuid"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "begun" bigint;
  "sealed" "pg_catalog"."uuid";
BEGIN
  IF NOT EXISTS (SELECT 1 FROM "pg_catalog"."pg_get_loaded_modules"() AS "r1"("c1", "c2", "c3") WHERE "r1"."c1" = 'pg_plan_advice'::"pg_catalog"."text") THEN RAISE EXCEPTION 'pg_plan_advice is not loaded in this session: a superuser loads it for the database (ALTER DATABASE ... SET session_preload_libraries = ''pg_plan_advice'') or for the server (shared_preload_libraries = ''pg_plan_advice'')' USING ERRCODE = '55Z04'::"pg_catalog"."text"; END IF;
  "begun" := (SELECT ("pg_catalog"."extract"('epoch'::"pg_catalog"."text", "r2"."c11") * 1000000::numeric)::bigint FROM "pg_catalog"."pg_stat_get_activity"("pg_catalog"."pg_backend_pid"()) AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11"));
  INSERT INTO "config"."__sessions" AS "r3" ("__pid", "__started", "__secret") VALUES ("pg_catalog"."pg_backend_pid"(), "begun", "pg_catalog"."gen_random_uuid"()) ON CONFLICT ("__pid") DO UPDATE SET "__started" = EXCLUDED."__started", "__secret" = EXCLUDED."__secret" WHERE "r3"."__started" <> EXCLUDED."__started" RETURNING "r3"."__secret" INTO "sealed";
  IF "pg_catalog"."num_nulls"("sealed") = 1 THEN RAISE EXCEPTION 'a session is sealed once: this one is sealed already' USING ERRCODE = '55Z05'::"pg_catalog"."text"; END IF;
  RETURN "sealed";
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__seal_session"() FROM PUBLIC;

COMMENT ON FUNCTION "config"."__row_7lebznz4p5"("config"."__domain_aiwg6pz34x") IS 'row function 5e17abbd925ab83e4d61da0b0a2c9a848ae352b00ded9f70f02b68acee6b2a96';

COMMENT ON FUNCTION "config"."__row_gwn5w7dgvu"("config"."__text_7l3vykhg4t") IS 'row function 58a58684f5636febea6b8a48672d853f10b59b2c060e6ada289ff5f89fa8f51d';

COMMENT ON FUNCTION "config"."__row_mti7lf2kh4"("config"."__text_rkug5i72ft") IS 'row function 009dc77bac4b4493c33d2beba11842afb14cede7dab0e448a457a2ffb1cd0a13';

COMMENT ON FUNCTION "config"."__row_7b6rypwc2f"("config"."__text_nntkbzkfxk") IS 'row function b45c2eaa3ad35154091e5899d0e642f059de025689b968b555319d27cad2a5e3';
