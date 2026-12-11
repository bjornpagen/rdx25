ALTER TABLE "account"."adopted" VALIDATE CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b";

ALTER TABLE "account"."bought" VALIDATE CONSTRAINT "__bought_nfc_cik_pn6v55abpf";

ALTER TABLE "account"."ipo_request" VALIDATE CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7";

ALTER TABLE "account"."issuer" VALIDATE CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf";

ALTER TABLE "account"."lot" VALIDATE CONSTRAINT "__lot_nfc_cik_ldtq6ouxae";

ALTER TABLE "account"."relief" VALIDATE CONSTRAINT "__relief_nfc_cik_i4e7orm2dd";

ALTER TABLE "account"."sold" VALIDATE CONSTRAINT "__sold_nfc_cik_stpeyzuoy4";

ALTER TABLE "account"."split" VALIDATE CONSTRAINT "__split_nfc_cik_f3b35vofgq";

ALTER TABLE "config"."alias" VALIDATE CONSTRAINT "__alias_nfc_cik_y5wudp3rf6";

ALTER TABLE "config"."alias" VALIDATE CONSTRAINT "__alias_nfc_of_4fpoibzbne";

ALTER TABLE "config"."candidate" VALIDATE CONSTRAINT "__candidate_nfc_cik_ainaro3fzw";

ALTER TABLE "config"."depositary" VALIDATE CONSTRAINT "__depositary_nfc_reason_xg2hujisck";

ALTER TABLE "config"."edition" VALIDATE CONSTRAINT "__edition_nfc_note_ov57ipa35e";

ALTER TABLE "config"."hand_intensity" VALIDATE CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb";

ALTER TABLE "config"."hand_shares" VALIDATE CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj";

ALTER TABLE "config"."identity" VALIDATE CONSTRAINT "__identity_nfc_cik_x7qagh6bkb";

ALTER TABLE "config"."listing" VALIDATE CONSTRAINT "__listing_nfc_cik_ydlwkptkak";

ALTER TABLE "config"."rd_concept" VALIDATE CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw";

ALTER TABLE "config"."rd_override" VALIDATE CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn";

ALTER TABLE "config"."rd_override" VALIDATE CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u";

ALTER TABLE "config"."recipient" VALIDATE CONSTRAINT "__recipient_nfc_to_juyu4k7oox";

ALTER TABLE "config"."sender" VALIDATE CONSTRAINT "__sender_nfc_from_np7gkwxoeu";

ALTER TABLE "desk"."awaiting" VALIDATE CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi";

ALTER TABLE "desk"."claim" VALIDATE CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf";

ALTER TABLE "desk"."held" VALIDATE CONSTRAINT "__held_nfc_line_dkbfxrq4js";

ALTER TABLE "desk"."names" VALIDATE CONSTRAINT "__names_nfc_cik_a2fv5ubt2t";

ALTER TABLE "desk"."paired" VALIDATE CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb";

ALTER TABLE "desk"."part" VALIDATE CONSTRAINT "__part_nfc_cik_wmbpf26dlv";

ALTER TABLE "desk"."placed" VALIDATE CONSTRAINT "__placed_nfc_cik_kdggm5ujb2";

ALTER TABLE "desk"."purchase" VALIDATE CONSTRAINT "__purchase_nfc_cik_tebergoisz";

ALTER TABLE "desk"."refused" VALIDATE CONSTRAINT "__refused_nfc_cik_6en54fcro4";

ALTER TABLE "desk"."sale" VALIDATE CONSTRAINT "__sale_nfc_cik_swvkblgwrh";

ALTER TABLE "desk"."stood" VALIDATE CONSTRAINT "__stood_nfc_cik_ppxivgjove";

ALTER TABLE "desk"."target" VALIDATE CONSTRAINT "__target_nfc_cik_mmz5zt5bnh";

ALTER TABLE "sec"."annual_intensity" VALIDATE CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc";

ALTER TABLE "sec"."cover_count" VALIDATE CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv";

ALTER TABLE "sec"."fetched" VALIDATE CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs";

ALTER TABLE "sec"."spanned" VALIDATE CONSTRAINT "__spanned_nfc_cik_2psiv37yd7";

ALTER TABLE "sec"."stated" VALIDATE CONSTRAINT "__stated_nfc_cik_md3wx3q7uf";

ALTER TABLE "sec"."weighted_count" VALIDATE CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm";

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("__delta_news_client_secret_onjt6xsbsz" "config"."__delta_news_client_secret_onjt6xsbsz"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__client_secret_pk_h2abpziyxv) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c7" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_client_secret_onjt6xsbsz") AS "r6"("c1", "c2") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r6"."c2" OFFSET 0) AS "r7"("c6"))) AS "r5"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_client_secret_onjt6xsbsz") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."server" FROM "desk"."client_secret" AS "r4" WHERE "r4"."server" = "r2"."server" LIMIT 1) AS "r3"("server") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_7jz4ejuc3b'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'client_secret'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("config"."__delta_news_client_secret_onjt6xsbsz"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_5hoayuqszk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_client_secret_onjt6xsbsz" "config"."__delta_news_client_secret_onjt6xsbsz"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_onjt6xsbsz"), '{}'::"config"."__delta_news_client_secret_onjt6xsbsz"[]) INTO "__delta_news_client_secret_onjt6xsbsz"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_onjt6xsbsz"), '{}'::"config"."__delta_news_client_secret_onjt6xsbsz"[]) INTO "__delta_news_client_secret_onjt6xsbsz"; ELSE "__delta_news_client_secret_onjt6xsbsz" := '{}'::"config"."__delta_news_client_secret_onjt6xsbsz"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_client_secret_onjt6xsbsz" := '{}'::"config"."__delta_news_client_secret_onjt6xsbsz"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_client_secret_onjt6xsbsz") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("__delta_news_client_secret_onjt6xsbsz"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_5hoayuqszk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_wfx7yzezws"("__delta_olds_grant_cf3afkufjn" "config"."__delta_olds_grant_cf3afkufjn"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r3@r2) INDEX_ONLY_SCAN(r7@r6 desk.__client_secret_pk_h2abpziyxv) NO_GATHER(r7@r6) NO_GATHER(r6@r5) JOIN_ORDER(r2@r1 r5@r1) NESTED_LOOP_PLAIN(r5@r1) NO_GATHER(r2@r1) NO_GATHER(r5@r1) INDEX_ONLY_SCAN(r9@r8 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r9@r8) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c13" FROM (SELECT "r2"."c5" FROM (SELECT DISTINCT "r3"."c4" FROM (SELECT "r4"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_cf3afkufjn") AS "r4"("c1", "c2", "c3", "c4") OFFSET 0) AS "r3"("c4")) AS "r2"("c5") CROSS JOIN LATERAL (SELECT "r6"."c10" FROM LATERAL (SELECT true FROM "desk"."client_secret" AS "r7" WHERE "r7"."server" = "r2"."c5" LIMIT 1) AS "r6"("c10") OFFSET 0) AS "r5"("c10") OFFSET 0) AS "r1"("c13") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "desk"."grant" AS "r9" WHERE "r9"."server" = "r1"."c13" LIMIT 1) AS "r8"("c19"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_7jz4ejuc3b'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_wfx7yzezws"("config"."__delta_olds_grant_cf3afkufjn"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_noytpkhqx5"("__delta_olds_grant_cf3afkufjn" "config"."__delta_olds_grant_cf3afkufjn"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r4@r3) SEQ_SCAN(r8@r7) NO_GATHER(r8@r7) NO_GATHER(r7@r6) JOIN_ORDER(r3@r2 r6@r2) NESTED_LOOP_PLAIN(r6@r2) NO_GATHER(r3@r2) NO_GATHER(r6@r2) INDEX_ONLY_SCAN(r10@r9 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r10@r9) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25" FROM (SELECT DISTINCT "r2"."c14" FROM (SELECT "r3"."c5" FROM (SELECT DISTINCT "r4"."c4" FROM (SELECT "r5"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_cf3afkufjn") AS "r5"("c1", "c2", "c3", "c4") OFFSET 0) AS "r4"("c4")) AS "r3"("c5") CROSS JOIN LATERAL (SELECT "r7"."c11" FROM LATERAL (SELECT true FROM "desk"."granted_scope" AS "r8" WHERE "r8"."server" = "r3"."c5" LIMIT 1) AS "r7"("c11") OFFSET 0) AS "r6"("c11") OFFSET 0) AS "r2"("c14") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "desk"."grant" AS "r10" WHERE "r10"."server" = "r2"."c14" LIMIT 1) AS "r9"("c20"))) AS "r1"("c25")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_p7b43klym5'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_noytpkhqx5"("config"."__delta_olds_grant_cf3afkufjn"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_grant_i2ki6dp2hi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_olds_grant_cf3afkufjn" "config"."__delta_olds_grant_cf3afkufjn"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN "__delta_olds_grant_cf3afkufjn" := '{}'::"config"."__delta_olds_grant_cf3afkufjn"[]; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_cf3afkufjn"), '{}'::"config"."__delta_olds_grant_cf3afkufjn"[]) INTO "__delta_olds_grant_cf3afkufjn"; ELSE "__delta_olds_grant_cf3afkufjn" := '{}'::"config"."__delta_olds_grant_cf3afkufjn"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_cf3afkufjn"), '{}'::"config"."__delta_olds_grant_cf3afkufjn"[]) INTO "__delta_olds_grant_cf3afkufjn"; END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_cf3afkufjn") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_noytpkhqx5"("__delta_olds_grant_cf3afkufjn"); END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_cf3afkufjn") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_wfx7yzezws"("__delta_olds_grant_cf3afkufjn"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_grant_i2ki6dp2hi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("__delta_news_granted_scope_66ky244fh2" "config"."__delta_news_granted_scope_66ky244fh2"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__granted_scope_pk_eldfa6rl2y) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c7" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_granted_scope_66ky244fh2") AS "r6"("c1", "c2") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r6"."c2" OFFSET 0) AS "r7"("c6"))) AS "r5"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_granted_scope_66ky244fh2") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."scope" FROM "desk"."granted_scope" AS "r4" WHERE "r4"."server" = "r2"."server" AND "r4"."scope" = "r2"."scope" LIMIT 1) AS "r3"("scope") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_p7b43klym5'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'granted_scope'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("config"."__delta_news_granted_scope_66ky244fh2"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_granted_scope_66ky244fh2" "config"."__delta_news_granted_scope_66ky244fh2"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_66ky244fh2"), '{}'::"config"."__delta_news_granted_scope_66ky244fh2"[]) INTO "__delta_news_granted_scope_66ky244fh2"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF (OLD."server", OLD."scope") <> (NEW."server", NEW."scope") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_66ky244fh2"), '{}'::"config"."__delta_news_granted_scope_66ky244fh2"[]) INTO "__delta_news_granted_scope_66ky244fh2"; ELSE "__delta_news_granted_scope_66ky244fh2" := '{}'::"config"."__delta_news_granted_scope_66ky244fh2"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_granted_scope_66ky244fh2" := '{}'::"config"."__delta_news_granted_scope_66ky244fh2"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_granted_scope_66ky244fh2") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("__delta_news_granted_scope_66ky244fh2"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_uc5nekmzaq"("__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r6@r5) NO_GATHER(r5@r3) INDEX_SCAN(r13@r12 account.__lot_pk_lbs6zl6woj) NO_GATHER(r13@r12) JOIN_ORDER(r11@r10 r12@r10) NESTED_LOOP_PLAIN(r12@r10) NO_GATHER(r12@r10) JOIN_ORDER(r9@r2 r10@r2) HASH_JOIN(r10@r2) NO_GATHER(r10@r2) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c62", "r1"."c63", "r1"."c64", "r1"."c65", "r1"."c66" FROM (SELECT DISTINCT "r2"."c55", "r2"."c56", "r2"."c60", "r2"."c59", "r2"."c61" FROM (WITH "r3"("c50", "c51", "c52", "c53", "c54") AS MATERIALIZED (SELECT "r5"."c24", "r5"."c25", "r5"."c26", "r5"."c27", "r5"."c28" FROM (SELECT DISTINCT "r6"."c19", "r6"."c20", "r6"."c21", "r6"."c22", "r6"."c23" FROM (SELECT "r7"."c6", "r7"."c4", "r7"."c3", "r7"."c1", "r7"."c2" FROM "pg_catalog"."unnest"("__delta_news_relief_cy3eovs6kk") AS "r7"("c1", "c2", "c3", "c4", "c5", "c6") OFFSET 0) AS "r6"("c19", "c20", "c21", "c22", "c23")) AS "r5"("c24", "c25", "c26", "c27", "c28")), "r4"("c1", "c2", "c3") AS MATERIALIZED (SELECT DISTINCT "r8"."c52", "r8"."c53", "r8"."c54" FROM "r3" AS "r8") SELECT "r9"."c50", "r9"."c51", "r9"."c54", "r10"."c48", "r10"."c49" FROM "r3" AS "r9" CROSS JOIN (SELECT DISTINCT "r12"."c46", "r12"."c47", "r11"."c1", "r11"."c2", "r11"."c3" FROM "r4" AS "r11" CROSS JOIN LATERAL (SELECT "r13"."id", "r13"."opened" FROM "account"."lot" AS "r13" WHERE "r13"."id" = "r11"."c1" AND "r13"."cik" = "r11"."c2" AND "r13"."opened" > "r11"."c3" OFFSET 0) AS "r12"("c46", "c47")) AS "r10"("c48", "c49", "c1", "c2", "c3") WHERE "r10"."c1" = "r9"."c52" AND "r10"."c2" = "r9"."c53" AND "r10"."c3" = "r9"."c54") AS "r2"("c55", "c56", "c59", "c60", "c61")) AS "r1"("c62", "c63", "c64", "c65", "c66")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'check_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_relieved_lot_check_sold_after_opening_a5jzyqmf53'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'relief'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_uc5nekmzaq"("config"."__delta_news_relief_cy3eovs6kk"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_in_event_kq5bcwyzja"("__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c7", "r2"."c5" FROM "pg_catalog"."unnest"("__delta_news_adopted_5bvhafe4ng") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c7" AND "r4"."seq" = "r2"."c5" AND "r4"."kind" = 0::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_adopted_in_event_txob3ggdes'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'adopted'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_in_event_kq5bcwyzja"("config"."__delta_news_adopted_5bvhafe4ng"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_in_event_mmdfc4uwnl"("__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c9", "r2"."c7" FROM "pg_catalog"."unnest"("__delta_news_bought_3ifvmj6ix6") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c9" AND "r4"."seq" = "r2"."c7" AND "r4"."kind" = 1::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_bought_in_event_x2o22a7hlw'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'bought'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_in_event_mmdfc4uwnl"("config"."__delta_news_bought_3ifvmj6ix6"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("__selection_news_claim_alahwzno7o" "config"."__delta_news_claim_qa223jhkvi"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1" FROM "pg_catalog"."unnest"("__selection_news_claim_alahwzno7o") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."purchase" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_purchase_gacj5guwts'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("config"."__delta_news_claim_qa223jhkvi"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_part_c4qnw4zxfu"("__selection_news_claim_37copdkfkn" "config"."__delta_news_claim_qa223jhkvi"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__part_pk_qvpanwjnvi) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25", "r1"."c26", "r1"."c27" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1", "r2"."c4" FROM "pg_catalog"."unnest"("__selection_news_claim_37copdkfkn") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."part" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" AND "r4"."part" = "r2"."c4" OFFSET 0) AS "r3"("c22"))) AS "r1"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_part_gycjsvcytc'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_part_c4qnw4zxfu"("config"."__delta_news_claim_qa223jhkvi"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("__selection_news_event_lp6ppdc3sn" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_lp6ppdc3sn") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."adopted" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_adopted_nmhzdr37ft'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_bought_sebfuz6y5i"("__selection_news_event_sx77liu67b" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__bought_pk_uuacwfwel2) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_sx77liu67b") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."bought" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_bought_dqqn7drfvx'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_bought_sebfuz6y5i"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_sold_mj7wn44kt5"("__selection_news_event_oa6v2walvr" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_oa6v2walvr") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_sold_eydcfbc6wb'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_sold_mj7wn44kt5"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_split_htdlgnno6c"("__selection_news_event_dnvwrpkfqu" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__split_pk_qxnzjg74xz) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_dnvwrpkfqu") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."split" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_split_vxzxpyfvpp'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_split_htdlgnno6c"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_in_event_snjhfx7i7l"("__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c9", "r2"."c8" FROM "pg_catalog"."unnest"("__delta_news_sold_e46itmljwx") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c9" AND "r4"."seq" = "r2"."c8" AND "r4"."kind" = 2::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_sold_in_event_zov5pm2oke'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'sold'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_in_event_snjhfx7i7l"("config"."__delta_news_sold_e46itmljwx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_in_event_nelnkcueju"("__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c6", "r2"."c4" FROM "pg_catalog"."unnest"("__delta_news_split_y5jsr7sbx5") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c6" AND "r4"."seq" = "r2"."c4" AND "r4"."kind" = 3::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_split_in_event_efsrdjsci5'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'split'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_in_event_nelnkcueju"("config"."__delta_news_split_y5jsr7sbx5"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_adopted_c44ruyornq"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_adopted_w7lydx5r25" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_adopted_5bvhafe4ng") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 0::smallint INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8")::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM (SELECT "r5"."acquired", "r5"."cik", "r5"."cost", "r5"."lot", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_adopted_5bvhafe4ng") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10") WHERE "r4"."c9" > 0::bigint AND "r4"."c10" = 1::bigint INTO "__delta_news_adopted_5bvhafe4ng"; END IF;
  RETURN QUERY SELECT "__delta_news_adopted_5bvhafe4ng" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_zmku4nyvrh"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
BEGIN
  IF 0::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_adopted_c5nndvwcaw"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_adopted_5bvhafe4ng"; ELSE "__delta_news_adopted_5bvhafe4ng" := '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN PERFORM "config"."__judge_adopted_in_event_kq5bcwyzja"("__delta_news_adopted_5bvhafe4ng"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_zmku4nyvrh"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_bought_mwudtzcno7"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_bought_4spletfkwn" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_bought_3ifvmj6ix6") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 1::smallint INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9", "r4"."c10")::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lot", "r5"."notional", "r5"."price", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_bought_3ifvmj6ix6") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r4"."c11" > 0::bigint AND "r4"."c12" = 1::bigint INTO "__delta_news_bought_3ifvmj6ix6"; END IF;
  RETURN QUERY SELECT "__delta_news_bought_3ifvmj6ix6" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_bdphhhssni"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
BEGIN
  IF 1::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_bought_7zjvwb4xm4"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_bought_3ifvmj6ix6"; ELSE "__delta_news_bought_3ifvmj6ix6" := '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN PERFORM "config"."__judge_bought_in_event_mmdfc4uwnl"("__delta_news_bought_3ifvmj6ix6"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_bdphhhssni"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_claim_uwwoqe7un7"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_claim_snl3lc46ok"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", "r3"."__count")::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_claim_evyaaz2iob" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_claim_qa223jhkvi") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 2::smallint INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6")::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM (SELECT "r5"."cik", "r5"."holder", "r5"."on", "r5"."part", "r5"."side", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_claim_qa223jhkvi") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE "r4"."c7" > 0::bigint AND "r4"."c8" = 1::bigint INTO "__delta_news_claim_qa223jhkvi"; END IF;
  RETURN QUERY SELECT "__delta_news_claim_qa223jhkvi" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_claim_uwwoqe7un7"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_77rcstegzj"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__selection_news_claim_alahwzno7o" "config"."__delta_news_claim_qa223jhkvi"[];
  "__selection_news_claim_37copdkfkn" "config"."__delta_news_claim_qa223jhkvi"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_claim_qa223jhkvi"[];
BEGIN
  IF 2::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_claim_uwwoqe7un7"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_claim_qa223jhkvi"; ELSE "__delta_news_claim_qa223jhkvi" := '{}'::"config"."__delta_news_claim_qa223jhkvi"[]; END IF;
  SELECT '{}'::"config"."__delta_news_claim_qa223jhkvi"[] AS "c1", '{}'::"config"."__delta_news_claim_qa223jhkvi"[] AS "c2" INTO "__selection_news_claim_alahwzno7o", "__selection_news_claim_37copdkfkn";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."side" AS "c1", "pg_catalog"."array_agg"(("r2"."cik", "r2"."holder", "r2"."on", "r2"."part", "r2"."side", "r2"."__count")::"config"."__delta_news_claim_qa223jhkvi") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_claim_qa223jhkvi") AS "r2" WHERE "r2"."side" IN (0::smallint, 1::smallint) GROUP BY "r2"."side" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_claim_alahwzno7o" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_claim_37copdkfkn" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_claim_37copdkfkn") > 0 THEN PERFORM "config"."__judge_claim_side_in_part_c4qnw4zxfu"("__selection_news_claim_37copdkfkn"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_claim_alahwzno7o") > 0 THEN PERFORM "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("__selection_news_claim_alahwzno7o"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_77rcstegzj"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_event_ajqlfs6ywq"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_event_rmyk7iz4uj"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_event_cps2nydbi6" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_event_esraf3tjss") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 3::smallint INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4")::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM (SELECT "r5"."kind", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_event_esraf3tjss") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6") WHERE "r4"."c5" > 0::bigint AND "r4"."c6" = 1::bigint INTO "__delta_news_event_esraf3tjss"; END IF;
  RETURN QUERY SELECT "__delta_news_event_esraf3tjss" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_event_ajqlfs6ywq"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_zpb4c6jn6g"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__selection_news_event_lp6ppdc3sn" "config"."__delta_news_event_esraf3tjss"[];
  "__selection_news_event_sx77liu67b" "config"."__delta_news_event_esraf3tjss"[];
  "__selection_news_event_oa6v2walvr" "config"."__delta_news_event_esraf3tjss"[];
  "__selection_news_event_dnvwrpkfqu" "config"."__delta_news_event_esraf3tjss"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_event_esraf3tjss"[];
BEGIN
  IF 3::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_event_ajqlfs6ywq"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_event_esraf3tjss"; ELSE "__delta_news_event_esraf3tjss" := '{}'::"config"."__delta_news_event_esraf3tjss"[]; END IF;
  SELECT '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c1", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c2", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c3", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c4" INTO "__selection_news_event_lp6ppdc3sn", "__selection_news_event_sx77liu67b", "__selection_news_event_oa6v2walvr", "__selection_news_event_dnvwrpkfqu";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."kind" AS "c1", "pg_catalog"."array_agg"(("r2"."kind", "r2"."seq", "r2"."tick", "r2"."__count")::"config"."__delta_news_event_esraf3tjss") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_event_esraf3tjss") AS "r2" WHERE "r2"."kind" IN (0::smallint, 1::smallint, 2::smallint, 3::smallint) GROUP BY "r2"."kind" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_event_lp6ppdc3sn" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_event_sx77liu67b" := "__group_rows_1"; WHEN 2::smallint THEN "__selection_news_event_oa6v2walvr" := "__group_rows_1"; WHEN 3::smallint THEN "__selection_news_event_dnvwrpkfqu" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_event_lp6ppdc3sn") > 0 THEN PERFORM "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("__selection_news_event_lp6ppdc3sn"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_sx77liu67b") > 0 THEN PERFORM "config"."__judge_event_kind_in_bought_sebfuz6y5i"("__selection_news_event_sx77liu67b"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_oa6v2walvr") > 0 THEN PERFORM "config"."__judge_event_kind_in_sold_mj7wn44kt5"("__selection_news_event_oa6v2walvr"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_dnvwrpkfqu") > 0 THEN PERFORM "config"."__judge_event_kind_in_split_htdlgnno6c"("__selection_news_event_dnvwrpkfqu"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_zpb4c6jn6g"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_relief_4vfkwpf7au"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_relief_f6cey42egy"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_relief_i3tr35ids4" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_relief_cy3eovs6kk") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 4::smallint INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7")::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."lot", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."lot", "r5"."cik", "r5"."day"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."lot", "r5"."cik", "r5"."day" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_relief_cy3eovs6kk") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r4"."c8" > 0::bigint AND "r4"."c9" = 1::bigint INTO "__delta_news_relief_cy3eovs6kk"; END IF;
  RETURN QUERY SELECT "__delta_news_relief_cy3eovs6kk" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_relief_4vfkwpf7au"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_relief_3r744r4z67"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
BEGIN
  IF 4::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_relief_4vfkwpf7au"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_relief_cy3eovs6kk"; ELSE "__delta_news_relief_cy3eovs6kk" := '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN PERFORM "config"."__judge_relieved_lot_check_sold_after_opening_uc5nekmzaq"("__delta_news_relief_cy3eovs6kk"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_relief_3r744r4z67"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_sold_dwpsyax2ck"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_sold_cm4opylq57"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_sold_b2f5okfy36" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_sold_e46itmljwx") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 5::smallint INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9", "r4"."c10")::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lots", "r5"."notional", "r5"."order", "r5"."price", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_sold_e46itmljwx") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r4"."c11" > 0::bigint AND "r4"."c12" = 1::bigint INTO "__delta_news_sold_e46itmljwx"; END IF;
  RETURN QUERY SELECT "__delta_news_sold_e46itmljwx" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_sold_dwpsyax2ck"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_3gryuduxnu"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
BEGIN
  IF 5::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_sold_dwpsyax2ck"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_sold_e46itmljwx"; ELSE "__delta_news_sold_e46itmljwx" := '{}'::"config"."__delta_news_sold_e46itmljwx"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN PERFORM "config"."__judge_sold_in_event_snjhfx7i7l"("__delta_news_sold_e46itmljwx"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_3gryuduxnu"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_split_oq7zc6mwl4"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_split_atch6pel7a"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", "r3"."__count")::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_split_dkwpya7jfy" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_split_y5jsr7sbx5") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 6::smallint INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7")::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."issued", "r5"."seq", "r5"."surrendered", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_split_y5jsr7sbx5") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r4"."c8" > 0::bigint AND "r4"."c9" = 1::bigint INTO "__delta_news_split_y5jsr7sbx5"; END IF;
  RETURN QUERY SELECT "__delta_news_split_y5jsr7sbx5" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_split_oq7zc6mwl4"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_p3uacaa7xf"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
BEGIN
  IF 6::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_split_oq7zc6mwl4"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_split_y5jsr7sbx5"; ELSE "__delta_news_split_y5jsr7sbx5" := '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN PERFORM "config"."__judge_split_in_event_nelnkcueju"("__delta_news_split_y5jsr7sbx5"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_p3uacaa7xf"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_adopted_w7lydx5r25" (
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_adopted_w7lydx5r25" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_adopted_3vb3hd3a4b"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_adopted_w7lydx5r25" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_adopted_3vb3hd3a4b"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_bought_4spletfkwn" (
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_bought_4spletfkwn" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_bought_rpffq3xnvp"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_bought_4spletfkwn" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_bought_rpffq3xnvp"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_claim_evyaaz2iob" (
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_claim_evyaaz2iob" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_claim_ssvl77vc2j"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_claim_evyaaz2iob" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_claim_ssvl77vc2j"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_event_cps2nydbi6" (
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_event_cps2nydbi6" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_event_vznyio3dv4"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_event_cps2nydbi6" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_event_vznyio3dv4"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_relief_i3tr35ids4" (
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_relief_i3tr35ids4" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_relief_zrwkl2l3es"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_relief_i3tr35ids4" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_relief_zrwkl2l3es"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_sold_b2f5okfy36" (
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_sold_b2f5okfy36" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_sold_527n4w6d7z"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_sold_b2f5okfy36" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_sold_527n4w6d7z"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_split_dkwpya7jfy" (
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_split_dkwpya7jfy" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_split_jm4lud56by"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_split_dkwpya7jfy" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_split_jm4lud56by"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r4@r3) JOIN_ORDER(r6@r5 r7@r5) NESTED_LOOP_PLAIN(r7@r5) TID_SCAN(r7@r5) JOIN_ORDER(r12 r13) NESTED_LOOP_PLAIN(r13) TID_SCAN(r13) NO_GATHER(r14)'
AS $$
DECLARE
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__seen" "pg_catalog"."tid";
  "__links" "pg_catalog"."tid"[];
  "__tids" "pg_catalog"."tid"[];
  "__tags" smallint[];
  "__walked_links" "pg_catalog"."tid"[];
  "__walked_tids" "pg_catalog"."tid"[];
  "__walked_tags" smallint[];
  "__tag" smallint;
  "__due" smallint[];
  "__part" smallint;
  "__lo" smallint;
  "__hi" smallint;
  "__again" boolean;
  "__netted_tids" "pg_catalog"."tid"[];
  "__netted_tags" smallint[];
  "__netted" "pg_catalog"."tid";
  "__cleared" "pg_catalog"."tid"[];
BEGIN
  "__due" := '{}'::smallint[];
  "__netted_tids" := '{}'::"pg_catalog"."tid"[];
  "__netted_tags" := '{}'::smallint[];
  INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r1" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO SELECT RETURNING "r1"."ctid", "r1"."__last" INTO "__slot", "__head";
  "__head" := COALESCE("__head", "__slot");
  WITH RECURSIVE "r2"("c1", "c2", "c3", "c4") AS ( SELECT "r3"."c1", "r3"."c2", "r3"."c3", "r3"."c4" FROM (SELECT "r4"."ctid", "r4"."__of", "r4"."__prev", "r4"."__at" FROM "config"."__judge_log_bia7qtxb75" AS "r4" WHERE "r4"."ctid" = "__head" AND "pg_catalog"."num_nonnulls"("__head") > 0 OFFSET 0) AS "r3"("c1", "c2", "c3", "c4") UNION ALL SELECT "r5"."c1", "r5"."c2", "r5"."c3", "r5"."c4" FROM (SELECT "r7"."ctid", "r7"."__of", "r7"."__prev", "r7"."__at" FROM "r2" AS "r6" CROSS JOIN "config"."__judge_log_bia7qtxb75" AS "r7" WHERE "r7"."ctid" = "r6"."c3" AND "pg_catalog"."num_nonnulls"("r6"."c3") > 0 OFFSET 0) AS "r5"("c1", "c2", "c3", "c4") ) SELECT COALESCE("pg_catalog"."array_agg"("r8"."c1"), '{}'::"pg_catalog"."tid"[]), COALESCE("pg_catalog"."array_agg"("r8"."c4"), '{}'::"pg_catalog"."tid"[]), COALESCE("pg_catalog"."array_agg"("r8"."c2"), '{}'::smallint[]) FROM "r2" AS "r8" INTO "__links", "__tids", "__tags";
  FOR "__tag" IN SELECT DISTINCT "r9"."c1" AS "c1" FROM "pg_catalog"."unnest"("__tags") AS "r9"("c1") LOOP IF "__tag" < 3::smallint THEN IF "__tag" < 1::smallint THEN "__due" := "__due" || '{0}'::smallint[]; ELSE IF "__tag" < 2::smallint THEN "__due" := "__due" || '{1}'::smallint[]; ELSE "__due" := "__due" || '{2}'::smallint[]; END IF; END IF; ELSE IF "__tag" < 5::smallint THEN IF "__tag" < 4::smallint THEN "__due" := "__due" || '{3}'::smallint[]; ELSE "__due" := "__due" || '{4}'::smallint[]; END IF; ELSE IF "__tag" < 6::smallint THEN "__due" := "__due" || '{5}'::smallint[]; ELSE "__due" := "__due" || '{6}'::smallint[]; END IF; END IF; END IF; END LOOP;
  "__seen" := "__head";
  FOR "__lo", "__hi", "__again" IN SELECT ('{0}'::smallint[])["r10"."c1"] AS "c2", ('{7}'::smallint[])["r10"."c1"] AS "c3", ('{false}'::boolean[])["r10"."c1"] AS "c4" FROM "pg_catalog"."unnest"('{1}'::integer[]) AS "r10"("c1") ORDER BY "r10"."c1" LOOP FOR "__part" IN SELECT DISTINCT "r11"."c1" AS "c1" FROM "pg_catalog"."unnest"("__due") AS "r11"("c1") WHERE "r11"."c1" >= "__lo" AND "r11"."c1" < "__hi" ORDER BY "r11"."c1" LOOP IF "__part" < 3::smallint THEN IF "__part" < 1::smallint THEN PERFORM "config"."__judge_adopted_zmku4nyvrh"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE IF "__part" < 2::smallint THEN PERFORM "config"."__judge_bought_bdphhhssni"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_claim_77rcstegzj"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; ELSE IF "__part" < 5::smallint THEN IF "__part" < 4::smallint THEN PERFORM "config"."__judge_event_zpb4c6jn6g"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_relief_3r744r4z67"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; ELSE IF "__part" < 6::smallint THEN PERFORM "config"."__judge_sold_3gryuduxnu"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_split_p3uacaa7xf"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; END IF; END LOOP; END LOOP;
  DELETE FROM "config"."__judge_log_bia7qtxb75" AS "r13" USING "pg_catalog"."unnest"("__links" || "__slot") AS "r12"("c1") WHERE "r13"."ctid" = "r12"."c1" ;
  FOR "__tag", "__cleared" IN SELECT "r14"."c2" AS "c1", "pg_catalog"."array_agg"("r14"."c1") AS "c2" FROM (SELECT "pg_catalog"."unnest"("__tids" || "__netted_tids") AS "c1", "pg_catalog"."unnest"("__tags" || "__netted_tags") AS "c2") AS "r14" GROUP BY "r14"."c2" LOOP IF "__tag" < 3::smallint THEN IF "__tag" < 1::smallint THEN PERFORM "config"."__judge_clear_adopted_3vb3hd3a4b"("__cleared"); ELSE IF "__tag" < 2::smallint THEN PERFORM "config"."__judge_clear_bought_rpffq3xnvp"("__cleared"); ELSE PERFORM "config"."__judge_clear_claim_ssvl77vc2j"("__cleared"); END IF; END IF; ELSE IF "__tag" < 5::smallint THEN IF "__tag" < 4::smallint THEN PERFORM "config"."__judge_clear_event_vznyio3dv4"("__cleared"); ELSE PERFORM "config"."__judge_clear_relief_zrwkl2l3es"("__cleared"); END IF; ELSE IF "__tag" < 6::smallint THEN PERFORM "config"."__judge_clear_sold_527n4w6d7z"("__cleared"); ELSE PERFORM "config"."__judge_clear_split_jm4lud56by"("__cleared"); END IF; END IF; END IF; END LOOP;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge"() FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_log_bia7qtxb75" (
  "__xact" pg_catalog.xid8,
  "__moved" boolean,
  "__last" pg_catalog.tid,
  "__prev" pg_catalog.tid,
  "__of" smallint,
  "__locks" pg_catalog.int8[],
  "__at" pg_catalog.tid,
  CONSTRAINT "__judge_slot_tlryh3p3cr" UNIQUE ("__xact", "__moved")
);

REVOKE ALL ON TABLE "config"."__judge_log_bia7qtxb75" FROM PUBLIC;

CREATE CONSTRAINT TRIGGER "__judge"
  AFTER INSERT ON "config"."__judge_log_bia7qtxb75"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW WHEN ("pg_catalog"."num_nonnulls"(NEW."__xact", NEW."__of") = 2)
  EXECUTE FUNCTION "config"."__judge"();

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "olds" AS "r1" INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_w7lydx5r25" AS "r2" ("__delta_news_adopted_5bvhafe4ng") VALUES ("__delta_news_adopted_5bvhafe4ng") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "news" AS "r1" INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_w7lydx5r25" AS "r2" ("__delta_news_adopted_5bvhafe4ng") VALUES ("__delta_news_adopted_5bvhafe4ng") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_adopted_5bvhafe4ng";
  SELECT "__delta_news_adopted_5bvhafe4ng" || COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_w7lydx5r25" AS "r5" ("__delta_news_adopted_5bvhafe4ng") VALUES ("__delta_news_adopted_5bvhafe4ng") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "olds" AS "r1" INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN INSERT INTO "config"."__judge_rows_bought_4spletfkwn" AS "r2" ("__delta_news_bought_3ifvmj6ix6") VALUES ("__delta_news_bought_3ifvmj6ix6") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "news" AS "r1" INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN INSERT INTO "config"."__judge_rows_bought_4spletfkwn" AS "r2" ("__delta_news_bought_3ifvmj6ix6") VALUES ("__delta_news_bought_3ifvmj6ix6") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_bought_3ifvmj6ix6";
  SELECT "__delta_news_bought_3ifvmj6ix6" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN INSERT INTO "config"."__judge_rows_bought_4spletfkwn" AS "r5" ("__delta_news_bought_3ifvmj6ix6") VALUES ("__delta_news_bought_3ifvmj6ix6") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", (-1)::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "olds" AS "r1" INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN INSERT INTO "config"."__judge_rows_claim_evyaaz2iob" AS "r2" ("__delta_news_claim_qa223jhkvi") VALUES ("__delta_news_claim_qa223jhkvi") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "news" AS "r1" INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN INSERT INTO "config"."__judge_rows_claim_evyaaz2iob" AS "r2" ("__delta_news_claim_qa223jhkvi") VALUES ("__delta_news_claim_qa223jhkvi") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."on" = "r1"."on" AND "r2"."cik" = "r1"."cik" AND "r2"."side" = "r1"."side" AND "r2"."part" = "r1"."part") INTO "__delta_news_claim_qa223jhkvi";
  SELECT "__delta_news_claim_qa223jhkvi" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", (-1)::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."on" = "r3"."on" AND "r4"."cik" = "r3"."cik" AND "r4"."side" = "r3"."side" AND "r4"."part" = "r3"."part") INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN INSERT INTO "config"."__judge_rows_claim_evyaaz2iob" AS "r5" ("__delta_news_claim_qa223jhkvi") VALUES ("__delta_news_claim_qa223jhkvi") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_delete_sbty7nzini"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "olds" AS "r1" INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN INSERT INTO "config"."__judge_rows_event_cps2nydbi6" AS "r2" ("__delta_news_event_esraf3tjss") VALUES ("__delta_news_event_esraf3tjss") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_delete_sbty7nzini"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_insert_2k6p464wye"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "news" AS "r1" INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN INSERT INTO "config"."__judge_rows_event_cps2nydbi6" AS "r2" ("__delta_news_event_esraf3tjss") VALUES ("__delta_news_event_esraf3tjss") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_insert_2k6p464wye"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_update_2jy3jeyite"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."kind" = "r1"."kind") INTO "__delta_news_event_esraf3tjss";
  SELECT "__delta_news_event_esraf3tjss" || COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."kind" = "r3"."kind") INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN INSERT INTO "config"."__judge_rows_event_cps2nydbi6" AS "r5" ("__delta_news_event_esraf3tjss") VALUES ("__delta_news_event_esraf3tjss") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_update_2jy3jeyite"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "olds" AS "r1" INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN INSERT INTO "config"."__judge_rows_relief_i3tr35ids4" AS "r2" ("__delta_news_relief_cy3eovs6kk") VALUES ("__delta_news_relief_cy3eovs6kk") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "news" AS "r1" INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN INSERT INTO "config"."__judge_rows_relief_i3tr35ids4" AS "r2" ("__delta_news_relief_cy3eovs6kk") VALUES ("__delta_news_relief_cy3eovs6kk") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."lot" = "r1"."lot" AND "r2"."cik" = "r1"."cik" AND "r2"."day" = "r1"."day") INTO "__delta_news_relief_cy3eovs6kk";
  SELECT "__delta_news_relief_cy3eovs6kk" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."lot" = "r3"."lot" AND "r4"."cik" = "r3"."cik" AND "r4"."day" = "r3"."day") INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN INSERT INTO "config"."__judge_rows_relief_i3tr35ids4" AS "r5" ("__delta_news_relief_cy3eovs6kk") VALUES ("__delta_news_relief_cy3eovs6kk") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "olds" AS "r1" INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN INSERT INTO "config"."__judge_rows_sold_b2f5okfy36" AS "r2" ("__delta_news_sold_e46itmljwx") VALUES ("__delta_news_sold_e46itmljwx") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "news" AS "r1" INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN INSERT INTO "config"."__judge_rows_sold_b2f5okfy36" AS "r2" ("__delta_news_sold_e46itmljwx") VALUES ("__delta_news_sold_e46itmljwx") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_update_myl2ac6btk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_sold_e46itmljwx";
  SELECT "__delta_news_sold_e46itmljwx" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN INSERT INTO "config"."__judge_rows_sold_b2f5okfy36" AS "r5" ("__delta_news_sold_e46itmljwx") VALUES ("__delta_news_sold_e46itmljwx") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_update_myl2ac6btk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", (-1)::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "olds" AS "r1" INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN INSERT INTO "config"."__judge_rows_split_dkwpya7jfy" AS "r2" ("__delta_news_split_y5jsr7sbx5") VALUES ("__delta_news_split_y5jsr7sbx5") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_insert_c2kuivpxru"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "news" AS "r1" INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN INSERT INTO "config"."__judge_rows_split_dkwpya7jfy" AS "r2" ("__delta_news_split_y5jsr7sbx5") VALUES ("__delta_news_split_y5jsr7sbx5") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_insert_c2kuivpxru"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_update_mxhqzaubi2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_split_y5jsr7sbx5";
  SELECT "__delta_news_split_y5jsr7sbx5" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", (-1)::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN INSERT INTO "config"."__judge_rows_split_dkwpya7jfy" AS "r5" ("__delta_news_split_y5jsr7sbx5") VALUES ("__delta_news_split_y5jsr7sbx5") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_bia7qtxb75" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_bia7qtxb75" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_update_mxhqzaubi2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__truncate_guard"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  RAISE EXCEPTION 'a TRUNCATE of a table removes its rows past every law and stored relation over them' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", CONSTRAINT = '__truncate'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'delete its rows: a DELETE is judged'::"pg_catalog"."text";
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__truncate_guard"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_adopted_ujsufzylea"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."acquired", OLD."cik", OLD."shares", OLD."cost"), (NEW."tick", NEW."seq", NEW."lot", NEW."acquired", NEW."cik", NEW."shares", NEW."cost")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_alerts_pifaird6kb"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."slippage_ceiling"), (NEW."edition", NEW."slippage_ceiling")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_alias_4c7wl4mnmb"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."of"), (NEW."edition", NEW."cik", NEW."of")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(AnnualIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."available", OLD."intensity"), (NEW."refresh", NEW."cik", NEW."end", NEW."available", NEW."intensity")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(AnnualIntensity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."approval", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."approval", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_bought_pm44wauodz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."day", OLD."cik", OLD."shares", OLD."price", OLD."notional", OLD."fees"), (NEW."tick", NEW."seq", NEW."lot", NEW."day", NEW."cik", NEW."shares", NEW."price", NEW."notional", NEW."fees")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_candidate_j55mauem77"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker"), (NEW."edition", NEW."cik", NEW."ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_carried_in_sqavwtizc3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_claim_x4m562venp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."holder"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."holder")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CoverCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."shares"), (NEW."refresh", NEW."cik", NEW."end", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CoverCount) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_decided_te6plvsq2m"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."at", OLD."edition", OLD."refresh", OLD."total", OLD."solve", OLD."verdict", OLD."standings", OLD."purchases", OLD."sales"), (NEW."day", NEW."at", NEW."edition", NEW."refresh", NEW."total", NEW."solve", NEW."verdict", NEW."standings", NEW."purchases", NEW."sales")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_decision_mawyt3oikj"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."gamma", OLD."kappa", OLD."covariance_window", OLD."cliff_from", OLD."basis_value", OLD."carry_discount", OLD."gain_flow"), (NEW."edition", NEW."gamma", NEW."kappa", NEW."covariance_window", NEW."cliff_from", NEW."basis_value", NEW."carry_discount", NEW."gain_flow")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_depositary_3bralf7f6r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."ordinary_per_receipt", OLD."reason"), (NEW."edition", NEW."ticker", NEW."ordinary_per_receipt", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_dividends_xsep4ww2hs"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_edition_xonsomhw6h"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."made", OLD."from", OLD."note"), (NEW."edition", NEW."made", NEW."from", NEW."note")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_event_f6h6j2b3ia"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."kind"), (NEW."tick", NEW."seq", NEW."kind")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_fetched_ylquhqbw6p"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik"), (NEW."refresh", NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_finished_6ectx42ybf"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."outcome"), (NEW."at", NEW."outcome")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."intensity", OLD."reason"), (NEW."edition", NEW."ticker", NEW."intensity", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."shares", OLD."as_of", OLD."reason"), (NEW."edition", NEW."ticker", NEW."shares", NEW."as_of", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_held_2shfztohb2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."gate", OLD."line"), (NEW."day", NEW."gate", NEW."line")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_identity_zfbl4chbaf"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."primary_ticker"), (NEW."edition", NEW."cik", NEW."primary_ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_index_rule_jibu4flb5r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."size", OLD."enter", OLD."stay", OLD."buffer", OLD."persist", OLD."rank_window"), (NEW."edition", NEW."size", NEW."enter", NEW."stay", NEW."buffer", NEW."persist", NEW."rank_window")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."made", OLD."ticker", OLD."dollars", OLD."ipo"), (NEW."cik", NEW."made", NEW."ticker", NEW."dollars", NEW."ipo")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_issuer_cixbkaioqy"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"(ROW(OLD."cik"), ROW(NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_law_i5pdmuy3so"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."year", OLD."long_term_after", OLD."ordinary_taxable", OLD."long_term_top", OLD."ordinary", OLD."niit", OLD."long_term_low", OLD."long_term_high", OLD."loss_offset", OLD."safe_harbor"), (NEW."edition", NEW."year", NEW."long_term_after", NEW."ordinary_taxable", NEW."long_term_top", NEW."ordinary", NEW."niit", NEW."long_term_low", NEW."long_term_high", NEW."loss_offset", NEW."safe_harbor")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_listing_d3ujigpacp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker", OLD."shares", OLD."price", OLD."intensity"), (NEW."edition", NEW."cik", NEW."ticker", NEW."shares", NEW."price", NEW."intensity")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_lot_mx4rl5jkjr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."id", OLD."cik", OLD."opened", OLD."opening"), (NEW."id", NEW."cik", NEW."opened", NEW."opening")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_mailed_btpilxes2h"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."mail", OLD."at"), (NEW."on", NEW."mail", NEW."at")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_names_dk64exu23b"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."shares"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_operations_ej3emeetea"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."max_sold_share", OLD."max_sale_share", OLD."quote_freshness_seconds", OLD."max_spread", OLD."max_membership_changes_per_week"), (NEW."edition", NEW."max_sold_share", NEW."max_sale_share", NEW."quote_freshness_seconds", NEW."max_spread", NEW."max_membership_changes_per_week")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_paired_gq36rhxuoa"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."broker_lot"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."broker_lot")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_part_e4eehy3nhv"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lots"), (NEW."day", NEW."cik", NEW."part", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_placed_5qbmtsb62t"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."order", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."order", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."dollars", OLD."mid"), (NEW."day", NEW."cik", NEW."dollars", NEW."mid")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_concept_gixecil22s"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."concept"), (NEW."edition", NEW."cik", NEW."concept")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."sentence", OLD."concepts"), (NEW."edition", NEW."cik", NEW."sentence", NEW."concepts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."to"), (NEW."edition", NEW."to")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_refresh_zrujtk6hx2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."fetched"), (NEW."refresh", NEW."fetched")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_refused_cdquado3hh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."refusal"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."refusal")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_relief_egup6jvodg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."cik", OLD."day", OLD."shares"), (NEW."tick", NEW."seq", NEW."lot", NEW."cik", NEW."day", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_roth_fr3hbyoh56"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."as_of", OLD."dollars"), (NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_run_u7mxkh2du2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."day"), (NEW."at", NEW."day")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_sale_6hzq3ms4xq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."reason", OLD."mid", OLD."parts"), (NEW."day", NEW."cik", NEW."reason", NEW."mid", NEW."parts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_sender_5o6wcazuem"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."from", OLD."recipients"), (NEW."edition", NEW."from", NEW."recipients")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_sold_6sewfvfxzi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."order", OLD."day", OLD."cik", OLD."price", OLD."notional", OLD."fees", OLD."lots"), (NEW."tick", NEW."seq", NEW."order", NEW."day", NEW."cik", NEW."price", NEW."notional", NEW."fees", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."start", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."start", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_split_nc7hom33ac"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."day", OLD."cik", OLD."issued", OLD."surrendered"), (NEW."tick", NEW."seq", NEW."day", NEW."cik", NEW."issued", NEW."surrendered")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_stated_i5lbih4m22"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_stood_zf27htekel"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."standing"), (NEW."day", NEW."cik", NEW."standing")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_target_5h7ij4qoe4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."weight"), (NEW."day", NEW."cik", NEW."weight")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_tick_lgzvhszyyg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."events"), (NEW."at", NEW."events")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_trading_jwwlcpvs72"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."live"), (NEW."edition", NEW."live")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(WeightedCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."shares"), (NEW."refresh", NEW."cik", NEW."end", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(WeightedCount) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE OR REPLACE FUNCTION "config"."__immutable_withheld_dmrpklwxic"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."adopted"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."bought"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."carried_in"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."dividends"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."event"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."ipo_request"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."issuer"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."last_year_tax"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."lot"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."realized_outside"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."relief"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."roth"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."sold"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."split"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."tick"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "account"."withheld"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."alerts"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."alias"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."candidate"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."decision"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."depositary"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."edition"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."hand_intensity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."hand_shares"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."identity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."index_rule"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."law"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."listing"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."operations"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."rd_concept"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."rd_override"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."recipient"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."sender"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."trading"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__day_unit_founding_yn2k6hokz4"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__edition_unit_founding_sc7vwlap6r"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__refresh_unit_founding_zsecixga7h"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_log_bia7qtxb75"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_adopted_w7lydx5r25"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_bought_4spletfkwn"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_claim_evyaaz2iob"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_event_cps2nydbi6"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_relief_i3tr35ids4"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_sold_b2f5okfy36"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_rows_split_dkwpya7jfy"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."awaiting"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."claim"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."client_secret"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."decided"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."finished"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."grant"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."granted_scope"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."held"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."mailed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."names"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."paired"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."part"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."placed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."purchase"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."refused"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."run"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."sale"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."stood"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "desk"."target"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."annual_intensity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."cover_count"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."fetched"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."refresh"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."spanned"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."stated"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "sec"."weighted_count"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("config"."__delta_news_client_secret_onjt6xsbsz"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write adds to ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_5hoayuqszk"() IS 'row probe of ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_wfx7yzezws"("config"."__delta_olds_grant_cf3afkufjn"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_noytpkhqx5"("config"."__delta_olds_grant_cf3afkufjn"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_grant_i2ki6dp2hi"() IS 'row probe of Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("config"."__delta_news_granted_scope_66ky244fh2"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write adds to GrantedScope';

COMMENT ON FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() IS 'row probe of GrantedScope';

COMMENT ON FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_uc5nekmzaq"("config"."__delta_news_relief_cy3eovs6kk"[]) IS 'the rule judge''s block of rule check SoldAfterOpening of RelievedLot over the rows a write adds to Relief';

COMMENT ON FUNCTION "config"."__judge_adopted_in_event_kq5bcwyzja"("config"."__delta_news_adopted_5bvhafe4ng"[]) IS 'the rule judge''s block of rule Adopted(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Adopted") over the rows a write adds to Adopted';

COMMENT ON FUNCTION "config"."__judge_bought_in_event_mmdfc4uwnl"("config"."__delta_news_bought_3ifvmj6ix6"[]) IS 'the rule judge''s block of rule Bought(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Bought") over the rows a write adds to Bought';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("config"."__delta_news_claim_qa223jhkvi"[]) IS 'the rule judge''s block of rule Claim(on, cik) where Logic.eq(side, "buy") in Purchase(day, cik) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_part_c4qnw4zxfu"("config"."__delta_news_claim_qa223jhkvi"[]) IS 'the rule judge''s block of rule Claim(on, cik, part) where Logic.eq(side, "sell") in Part(day, cik, part) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("config"."__delta_news_event_esraf3tjss"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Adopted") in Adopted(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_bought_sebfuz6y5i"("config"."__delta_news_event_esraf3tjss"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Bought") in Bought(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_sold_mj7wn44kt5"("config"."__delta_news_event_esraf3tjss"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Sold") in Sold(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_split_htdlgnno6c"("config"."__delta_news_event_esraf3tjss"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Split") in Split(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_sold_in_event_snjhfx7i7l"("config"."__delta_news_sold_e46itmljwx"[]) IS 'the rule judge''s block of rule Sold(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Sold") over the rows a write adds to Sold';

COMMENT ON FUNCTION "config"."__judge_split_in_event_nelnkcueju"("config"."__delta_news_split_y5jsr7sbx5"[]) IS 'the rule judge''s block of rule Split(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Split") over the rows a write adds to Split';

COMMENT ON FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Adopted the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_adopted_zmku4nyvrh"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Adopted and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Bought the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_bought_bdphhhssni"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Bought and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_claim_uwwoqe7un7"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Claim the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_claim_77rcstegzj"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Claim and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_event_ajqlfs6ywq"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Event the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_event_zpb4c6jn6g"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Event and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_relief_4vfkwpf7au"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Relief the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_relief_3r744r4z67"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Relief and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_sold_dwpsyax2ck"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Sold the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_sold_3gryuduxnu"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Sold and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_split_oq7zc6mwl4"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Split the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_split_p3uacaa7xf"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Split and the relations its rules join it to';

COMMENT ON TABLE "config"."__judge_rows_adopted_w7lydx5r25" IS 'the rule judge''s rows of Adopted';

COMMENT ON FUNCTION "config"."__judge_clear_adopted_3vb3hd3a4b"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Adopted';

COMMENT ON TABLE "config"."__judge_rows_bought_4spletfkwn" IS 'the rule judge''s rows of Bought';

COMMENT ON FUNCTION "config"."__judge_clear_bought_rpffq3xnvp"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Bought';

COMMENT ON TABLE "config"."__judge_rows_claim_evyaaz2iob" IS 'the rule judge''s rows of Claim';

COMMENT ON FUNCTION "config"."__judge_clear_claim_ssvl77vc2j"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Claim';

COMMENT ON TABLE "config"."__judge_rows_event_cps2nydbi6" IS 'the rule judge''s rows of Event';

COMMENT ON FUNCTION "config"."__judge_clear_event_vznyio3dv4"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Event';

COMMENT ON TABLE "config"."__judge_rows_relief_i3tr35ids4" IS 'the rule judge''s rows of Relief';

COMMENT ON FUNCTION "config"."__judge_clear_relief_zrwkl2l3es"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Relief';

COMMENT ON TABLE "config"."__judge_rows_sold_b2f5okfy36" IS 'the rule judge''s rows of Sold';

COMMENT ON FUNCTION "config"."__judge_clear_sold_527n4w6d7z"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Sold';

COMMENT ON TABLE "config"."__judge_rows_split_dkwpya7jfy" IS 'the rule judge''s rows of Split';

COMMENT ON FUNCTION "config"."__judge_clear_split_jm4lud56by"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Split';

COMMENT ON TABLE "config"."__judge_log_bia7qtxb75" IS 'the rule judge''s log of schema Config';

COMMENT ON CONSTRAINT "__judge_slot_tlryh3p3cr" ON "config"."__judge_log_bia7qtxb75" IS 'the slot of the rule judge''s log of schema Config';

COMMENT ON FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() IS 'rule capture of each delete of Adopted';

COMMENT ON FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() IS 'rule capture of each insert of Adopted';

COMMENT ON FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() IS 'rule capture of each update of Adopted';

COMMENT ON FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() IS 'rule capture of each delete of Bought';

COMMENT ON FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() IS 'rule capture of each insert of Bought';

COMMENT ON FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() IS 'rule capture of each update of Bought';

COMMENT ON FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() IS 'rule capture of each delete of Claim';

COMMENT ON FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() IS 'rule capture of each insert of Claim';

COMMENT ON FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() IS 'rule capture of each update of Claim';

COMMENT ON FUNCTION "config"."__capture_event_delete_sbty7nzini"() IS 'rule capture of each delete of Event';

COMMENT ON FUNCTION "config"."__capture_event_insert_2k6p464wye"() IS 'rule capture of each insert of Event';

COMMENT ON FUNCTION "config"."__capture_event_update_2jy3jeyite"() IS 'rule capture of each update of Event';

COMMENT ON FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() IS 'rule capture of each delete of Relief';

COMMENT ON FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() IS 'rule capture of each insert of Relief';

COMMENT ON FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() IS 'rule capture of each update of Relief';

COMMENT ON FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() IS 'rule capture of each delete of Sold';

COMMENT ON FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() IS 'rule capture of each insert of Sold';

COMMENT ON FUNCTION "config"."__capture_sold_update_myl2ac6btk"() IS 'rule capture of each update of Sold';

COMMENT ON FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() IS 'rule capture of each delete of Split';

COMMENT ON FUNCTION "config"."__capture_split_insert_c2kuivpxru"() IS 'rule capture of each insert of Split';

COMMENT ON FUNCTION "config"."__capture_split_update_mxhqzaubi2"() IS 'rule capture of each update of Split';

COMMENT ON FUNCTION "config"."__immutable_adopted_ujsufzylea"() IS 'immutability guard of Adopted';

COMMENT ON FUNCTION "config"."__immutable_alerts_pifaird6kb"() IS 'immutability guard of Alerts';

COMMENT ON FUNCTION "config"."__immutable_alias_4c7wl4mnmb"() IS 'immutability guard of Alias';

COMMENT ON FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"() IS 'immutability guard of AnnualIntensity';

COMMENT ON FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"() IS 'immutability guard of Awaiting';

COMMENT ON FUNCTION "config"."__immutable_bought_pm44wauodz"() IS 'immutability guard of Bought';

COMMENT ON FUNCTION "config"."__immutable_candidate_j55mauem77"() IS 'immutability guard of Candidate';

COMMENT ON FUNCTION "config"."__immutable_carried_in_sqavwtizc3"() IS 'immutability guard of CarriedIn';

COMMENT ON FUNCTION "config"."__immutable_claim_x4m562venp"() IS 'immutability guard of Claim';

COMMENT ON FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"() IS 'immutability guard of CoverCount';

COMMENT ON FUNCTION "config"."__immutable_decided_te6plvsq2m"() IS 'immutability guard of Decided';

COMMENT ON FUNCTION "config"."__immutable_decision_mawyt3oikj"() IS 'immutability guard of Decision';

COMMENT ON FUNCTION "config"."__immutable_depositary_3bralf7f6r"() IS 'immutability guard of Depositary';

COMMENT ON FUNCTION "config"."__immutable_dividends_xsep4ww2hs"() IS 'immutability guard of Dividends';

COMMENT ON FUNCTION "config"."__immutable_edition_xonsomhw6h"() IS 'immutability guard of Edition';

COMMENT ON FUNCTION "config"."__immutable_event_f6h6j2b3ia"() IS 'immutability guard of Event';

COMMENT ON FUNCTION "config"."__immutable_fetched_ylquhqbw6p"() IS 'immutability guard of Fetched';

COMMENT ON FUNCTION "config"."__immutable_finished_6ectx42ybf"() IS 'immutability guard of Finished';

COMMENT ON FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"() IS 'immutability guard of HandIntensity';

COMMENT ON FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"() IS 'immutability guard of HandShares';

COMMENT ON FUNCTION "config"."__immutable_held_2shfztohb2"() IS 'immutability guard of Held';

COMMENT ON FUNCTION "config"."__immutable_identity_zfbl4chbaf"() IS 'immutability guard of Identity';

COMMENT ON FUNCTION "config"."__immutable_index_rule_jibu4flb5r"() IS 'immutability guard of IndexRule';

COMMENT ON FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"() IS 'immutability guard of IpoRequest';

COMMENT ON FUNCTION "config"."__immutable_issuer_cixbkaioqy"() IS 'immutability guard of Issuer';

COMMENT ON FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"() IS 'immutability guard of LastYearTax';

COMMENT ON FUNCTION "config"."__immutable_law_i5pdmuy3so"() IS 'immutability guard of Law';

COMMENT ON FUNCTION "config"."__immutable_listing_d3ujigpacp"() IS 'immutability guard of Listing';

COMMENT ON FUNCTION "config"."__immutable_lot_mx4rl5jkjr"() IS 'immutability guard of Lot';

COMMENT ON FUNCTION "config"."__immutable_mailed_btpilxes2h"() IS 'immutability guard of Mailed';

COMMENT ON FUNCTION "config"."__immutable_names_dk64exu23b"() IS 'immutability guard of Names';

COMMENT ON FUNCTION "config"."__immutable_operations_ej3emeetea"() IS 'immutability guard of Operations';

COMMENT ON FUNCTION "config"."__immutable_paired_gq36rhxuoa"() IS 'immutability guard of Paired';

COMMENT ON FUNCTION "config"."__immutable_part_e4eehy3nhv"() IS 'immutability guard of Part';

COMMENT ON FUNCTION "config"."__immutable_placed_5qbmtsb62t"() IS 'immutability guard of Placed';

COMMENT ON FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"() IS 'immutability guard of Purchase';

COMMENT ON FUNCTION "config"."__immutable_rd_concept_gixecil22s"() IS 'immutability guard of RdConcept';

COMMENT ON FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"() IS 'immutability guard of RdOverride';

COMMENT ON FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"() IS 'immutability guard of RealizedOutside';

COMMENT ON FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"() IS 'immutability guard of Recipient';

COMMENT ON FUNCTION "config"."__immutable_refresh_zrujtk6hx2"() IS 'immutability guard of Refresh';

COMMENT ON FUNCTION "config"."__immutable_refused_cdquado3hh"() IS 'immutability guard of Refused';

COMMENT ON FUNCTION "config"."__immutable_relief_egup6jvodg"() IS 'immutability guard of Relief';

COMMENT ON FUNCTION "config"."__immutable_roth_fr3hbyoh56"() IS 'immutability guard of Roth';

COMMENT ON FUNCTION "config"."__immutable_run_u7mxkh2du2"() IS 'immutability guard of Run';

COMMENT ON FUNCTION "config"."__immutable_sale_6hzq3ms4xq"() IS 'immutability guard of Sale';

COMMENT ON FUNCTION "config"."__immutable_sender_5o6wcazuem"() IS 'immutability guard of Sender';

COMMENT ON FUNCTION "config"."__immutable_sold_6sewfvfxzi"() IS 'immutability guard of Sold';

COMMENT ON FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"() IS 'immutability guard of Spanned';

COMMENT ON FUNCTION "config"."__immutable_split_nc7hom33ac"() IS 'immutability guard of Split';

COMMENT ON FUNCTION "config"."__immutable_stated_i5lbih4m22"() IS 'immutability guard of Stated';

COMMENT ON FUNCTION "config"."__immutable_stood_zf27htekel"() IS 'immutability guard of Stood';

COMMENT ON FUNCTION "config"."__immutable_target_5h7ij4qoe4"() IS 'immutability guard of Target';

COMMENT ON FUNCTION "config"."__immutable_tick_lgzvhszyyg"() IS 'immutability guard of Tick';

COMMENT ON FUNCTION "config"."__immutable_trading_jwwlcpvs72"() IS 'immutability guard of Trading';

COMMENT ON FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"() IS 'immutability guard of WeightedCount';

COMMENT ON FUNCTION "config"."__immutable_withheld_dmrpklwxic"() IS 'immutability guard of Withheld';
