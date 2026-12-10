CREATE OR REPLACE FUNCTION "config"."__recheck"() RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) SEQ_SCAN(r2@r1) NO_GATHER(r2@r1) NO_GATHER(r1) INDEX_SCAN(r8@r7 account.__event_pk_naiipqznk3) NO_GATHER(r8@r7) SEQ_SCAN(r6@r5) NO_GATHER(r6@r5) NO_GATHER(r5) INDEX_ONLY_SCAN(r12@r11 account.__bought_pk_uuacwfwel2) NO_GATHER(r12@r11) SEQ_SCAN(r10@r9) NO_GATHER(r10@r9) NO_GATHER(r9) INDEX_SCAN(r16@r15 account.__event_pk_naiipqznk3) NO_GATHER(r16@r15) SEQ_SCAN(r14@r13) NO_GATHER(r14@r13) NO_GATHER(r13) INDEX_SCAN(r20@r19 account.__event_pk_naiipqznk3) NO_GATHER(r20@r19) SEQ_SCAN(r18@r17) NO_GATHER(r18@r17) NO_GATHER(r17) INDEX_ONLY_SCAN(r24@r23 account.__split_pk_qxnzjg74xz) NO_GATHER(r24@r23) SEQ_SCAN(r22@r21) NO_GATHER(r22@r21) NO_GATHER(r21) INDEX_ONLY_SCAN(r28@r27 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r28@r27) SEQ_SCAN(r26@r25) NO_GATHER(r26@r25) NO_GATHER(r25) INDEX_SCAN(r32@r31 account.__event_pk_naiipqznk3) NO_GATHER(r32@r31) SEQ_SCAN(r30@r29) NO_GATHER(r30@r29) NO_GATHER(r29) SEQ_SCAN(r39@r38) NO_GATHER(r39@r38) NO_GATHER(r38@r37) NO_GATHER(r37@r35) INDEX_SCAN(r45@r44 account.__lot_pk_lbs6zl6woj) NO_GATHER(r45@r44) JOIN_ORDER(r43@r42 r44@r42) NESTED_LOOP_PLAIN(r44@r42) NO_GATHER(r44@r42) JOIN_ORDER(r41@r34 r42@r34) HASH_JOIN(r42@r34) NO_GATHER(r42@r34) NO_GATHER(r34@r33) NO_GATHER(r33) INDEX_ONLY_SCAN(r49@r48 desk.__part_pk_qvpanwjnvi) NO_GATHER(r49@r48) SEQ_SCAN(r47@r46) NO_GATHER(r47@r46) NO_GATHER(r46) INDEX_ONLY_SCAN(r53@r52 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r53@r52) SEQ_SCAN(r51@r50) NO_GATHER(r51@r50) NO_GATHER(r50)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."tick", "r2"."seq" FROM "account"."event" AS "r2" WHERE "r2"."kind" = 2::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r2"."tick" AND "r4"."seq" = "r2"."seq" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_sold_wtar77doo6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_sold_wtar77doo6'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r5"."c22", "r5"."c23" FROM (SELECT DISTINCT "r6"."tick", "r6"."seq" FROM "account"."split" AS "r6" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."tick" FROM "account"."event" AS "r8" WHERE "r8"."tick" = "r6"."tick" AND "r8"."seq" = "r6"."seq" AND "r8"."kind" = 3::smallint OFFSET 0) AS "r7"("c20"))) AS "r5"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __split_in_event_ca222clvpx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__split_in_event_ca222clvpx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r9"."c18", "r9"."c19" FROM (SELECT DISTINCT "r10"."tick", "r10"."seq" FROM "account"."event" AS "r10" WHERE "r10"."kind" = 1::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r12"."tick" FROM "account"."bought" AS "r12" WHERE "r12"."tick" = "r10"."tick" AND "r12"."seq" = "r10"."seq" OFFSET 0) AS "r11"("c16"))) AS "r9"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_bought_jw3c5f72nx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_bought_jw3c5f72nx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r13"."c22", "r13"."c23" FROM (SELECT DISTINCT "r14"."tick", "r14"."seq" FROM "account"."adopted" AS "r14" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r16"."tick" FROM "account"."event" AS "r16" WHERE "r16"."tick" = "r14"."tick" AND "r16"."seq" = "r14"."seq" AND "r16"."kind" = 0::smallint OFFSET 0) AS "r15"("c20"))) AS "r13"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __adopted_in_event_23iqg4ictd is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__adopted_in_event_23iqg4ictd'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r17"."c22", "r17"."c23" FROM (SELECT DISTINCT "r18"."tick", "r18"."seq" FROM "account"."sold" AS "r18" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r20"."tick" FROM "account"."event" AS "r20" WHERE "r20"."tick" = "r18"."tick" AND "r20"."seq" = "r18"."seq" AND "r20"."kind" = 2::smallint OFFSET 0) AS "r19"("c20"))) AS "r17"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __sold_in_event_w57gzplxym is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__sold_in_event_w57gzplxym'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r21"."c18", "r21"."c19" FROM (SELECT DISTINCT "r22"."tick", "r22"."seq" FROM "account"."event" AS "r22" WHERE "r22"."kind" = 3::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r24"."tick" FROM "account"."split" AS "r24" WHERE "r24"."tick" = "r22"."tick" AND "r24"."seq" = "r22"."seq" OFFSET 0) AS "r23"("c16"))) AS "r21"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_split_bli7arvqex is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_split_bli7arvqex'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r25"."c18", "r25"."c19" FROM (SELECT DISTINCT "r26"."tick", "r26"."seq" FROM "account"."event" AS "r26" WHERE "r26"."kind" = 0::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r28"."tick" FROM "account"."adopted" AS "r28" WHERE "r28"."tick" = "r26"."tick" AND "r28"."seq" = "r26"."seq" OFFSET 0) AS "r27"("c16"))) AS "r25"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_adopted_zjgq7kfub5 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_adopted_zjgq7kfub5'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r29"."c22", "r29"."c23" FROM (SELECT DISTINCT "r30"."tick", "r30"."seq" FROM "account"."bought" AS "r30" WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r32"."tick" FROM "account"."event" AS "r32" WHERE "r32"."tick" = "r30"."tick" AND "r32"."seq" = "r30"."seq" AND "r32"."kind" = 1::smallint OFFSET 0) AS "r31"("c20"))) AS "r29"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __bought_in_event_k3aw6sfdx2 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__bought_in_event_k3aw6sfdx2'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r33"."c62", "r33"."c63", "r33"."c64", "r33"."c65", "r33"."c66" FROM (SELECT DISTINCT "r34"."c55", "r34"."c56", "r34"."c60", "r34"."c59", "r34"."c61" FROM (WITH "r35"("c50", "c51", "c52", "c53", "c54") AS MATERIALIZED (SELECT "r37"."c24", "r37"."c25", "r37"."c26", "r37"."c27", "r37"."c28" FROM (SELECT DISTINCT "r38"."c19", "r38"."c20", "r38"."c21", "r38"."c22", "r38"."c23" FROM (SELECT "r39"."tick", "r39"."seq", "r39"."lot", "r39"."cik", "r39"."day" FROM "account"."relief" AS "r39" OFFSET 0) AS "r38"("c19", "c20", "c21", "c22", "c23")) AS "r37"("c24", "c25", "c26", "c27", "c28")), "r36"("c1", "c2", "c3") AS MATERIALIZED (SELECT DISTINCT "r40"."c52", "r40"."c53", "r40"."c54" FROM "r35" AS "r40") SELECT "r41"."c50", "r41"."c51", "r41"."c54", "r42"."c48", "r42"."c49" FROM "r35" AS "r41" CROSS JOIN (SELECT DISTINCT "r44"."c46", "r44"."c47", "r43"."c1", "r43"."c2", "r43"."c3" FROM "r36" AS "r43" CROSS JOIN LATERAL (SELECT "r45"."id", "r45"."opened" FROM "account"."lot" AS "r45" WHERE "r45"."id" = "r43"."c1" AND "r45"."cik" = "r43"."c2" AND "r45"."opened" > "r43"."c3" OFFSET 0) AS "r44"("c46", "c47")) AS "r42"("c48", "c49", "c1", "c2", "c3") WHERE "r42"."c1" = "r41"."c52" AND "r42"."c2" = "r41"."c53" AND "r42"."c3" = "r41"."c54") AS "r34"("c55", "c56", "c59", "c60", "c61")) AS "r33"("c62", "c63", "c64", "c65", "c66")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __relieved_lot_check_sold_after_opening_g3krihtxy6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__relieved_lot_check_sold_after_opening_g3krihtxy6'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r46"."c25", "r46"."c26", "r46"."c27" FROM (SELECT DISTINCT "r47"."on", "r47"."cik", "r47"."part" FROM "desk"."claim" AS "r47" WHERE "r47"."side" = 1::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r49"."day" FROM "desk"."part" AS "r49" WHERE "r49"."day" = "r47"."on" AND "r49"."cik" = "r47"."cik" AND "r49"."part" = "r47"."part" OFFSET 0) AS "r48"("c22"))) AS "r46"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_part_tdaxyoigjw is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_part_tdaxyoigjw'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r50"."c18", "r50"."c19" FROM (SELECT DISTINCT "r51"."on", "r51"."cik" FROM "desk"."claim" AS "r51" WHERE "r51"."side" = 0::smallint AND NOT EXISTS (SELECT 1 FROM (SELECT "r53"."day" FROM "desk"."purchase" AS "r53" WHERE "r53"."day" = "r51"."on" AND "r53"."cik" = "r51"."cik" OFFSET 0) AS "r52"("c16"))) AS "r50"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_purchase_73whdn46sq is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_purchase_73whdn46sq'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__recheck"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_gghix62rda"("__delta_news_client_secret_png6r6qw6q" "config"."__delta_news_client_secret_png6r6qw6q"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__client_secret_pk_h2abpziyxv) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c7" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_client_secret_png6r6qw6q") AS "r6"("c1", "c2") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r6"."c2" OFFSET 0) AS "r7"("c6"))) AS "r5"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_client_secret_png6r6qw6q") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."server" FROM "desk"."client_secret" AS "r4" WHERE "r4"."server" = "r2"."server" LIMIT 1) AS "r3"("server") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_7jz4ejuc3b'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'client_secret'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_gghix62rda"("config"."__delta_news_client_secret_png6r6qw6q"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_5hoayuqszk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_client_secret_png6r6qw6q" "config"."__delta_news_client_secret_png6r6qw6q"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_png6r6qw6q"), '{}'::"config"."__delta_news_client_secret_png6r6qw6q"[]) INTO "__delta_news_client_secret_png6r6qw6q"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_png6r6qw6q"), '{}'::"config"."__delta_news_client_secret_png6r6qw6q"[]) INTO "__delta_news_client_secret_png6r6qw6q"; ELSE "__delta_news_client_secret_png6r6qw6q" := '{}'::"config"."__delta_news_client_secret_png6r6qw6q"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_client_secret_png6r6qw6q" := '{}'::"config"."__delta_news_client_secret_png6r6qw6q"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_client_secret_png6r6qw6q") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_gghix62rda"("__delta_news_client_secret_png6r6qw6q"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_5hoayuqszk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_qmofsirvnd"("__delta_olds_grant_d7vohfgnzx" "config"."__delta_olds_grant_d7vohfgnzx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r3@r2) INDEX_ONLY_SCAN(r7@r6 desk.__client_secret_pk_h2abpziyxv) NO_GATHER(r7@r6) NO_GATHER(r6@r5) JOIN_ORDER(r2@r1 r5@r1) NESTED_LOOP_PLAIN(r5@r1) NO_GATHER(r2@r1) NO_GATHER(r5@r1) INDEX_ONLY_SCAN(r9@r8 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r9@r8) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c13" FROM (SELECT "r2"."c5" FROM (SELECT DISTINCT "r3"."c4" FROM (SELECT "r4"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_d7vohfgnzx") AS "r4"("c1", "c2", "c3", "c4") OFFSET 0) AS "r3"("c4")) AS "r2"("c5") CROSS JOIN LATERAL (SELECT "r6"."c10" FROM LATERAL (SELECT true FROM "desk"."client_secret" AS "r7" WHERE "r7"."server" = "r2"."c5" LIMIT 1) AS "r6"("c10") OFFSET 0) AS "r5"("c10") OFFSET 0) AS "r1"("c13") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "desk"."grant" AS "r9" WHERE "r9"."server" = "r1"."c13" LIMIT 1) AS "r8"("c19"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_7jz4ejuc3b'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_qmofsirvnd"("config"."__delta_olds_grant_d7vohfgnzx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_gpohikgix5"("__delta_olds_grant_d7vohfgnzx" "config"."__delta_olds_grant_d7vohfgnzx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r4@r3) SEQ_SCAN(r8@r7) NO_GATHER(r8@r7) NO_GATHER(r7@r6) JOIN_ORDER(r3@r2 r6@r2) NESTED_LOOP_PLAIN(r6@r2) NO_GATHER(r3@r2) NO_GATHER(r6@r2) INDEX_ONLY_SCAN(r10@r9 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r10@r9) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25" FROM (SELECT DISTINCT "r2"."c14" FROM (SELECT "r3"."c5" FROM (SELECT DISTINCT "r4"."c4" FROM (SELECT "r5"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_d7vohfgnzx") AS "r5"("c1", "c2", "c3", "c4") OFFSET 0) AS "r4"("c4")) AS "r3"("c5") CROSS JOIN LATERAL (SELECT "r7"."c11" FROM LATERAL (SELECT true FROM "desk"."granted_scope" AS "r8" WHERE "r8"."server" = "r3"."c5" LIMIT 1) AS "r7"("c11") OFFSET 0) AS "r6"("c11") OFFSET 0) AS "r2"("c14") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "desk"."grant" AS "r10" WHERE "r10"."server" = "r2"."c14" LIMIT 1) AS "r9"("c20"))) AS "r1"("c25")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_p7b43klym5'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_gpohikgix5"("config"."__delta_olds_grant_d7vohfgnzx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_grant_i2ki6dp2hi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_olds_grant_d7vohfgnzx" "config"."__delta_olds_grant_d7vohfgnzx"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN "__delta_olds_grant_d7vohfgnzx" := '{}'::"config"."__delta_olds_grant_d7vohfgnzx"[]; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_d7vohfgnzx"), '{}'::"config"."__delta_olds_grant_d7vohfgnzx"[]) INTO "__delta_olds_grant_d7vohfgnzx"; ELSE "__delta_olds_grant_d7vohfgnzx" := '{}'::"config"."__delta_olds_grant_d7vohfgnzx"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_d7vohfgnzx"), '{}'::"config"."__delta_olds_grant_d7vohfgnzx"[]) INTO "__delta_olds_grant_d7vohfgnzx"; END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_d7vohfgnzx") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_gpohikgix5"("__delta_olds_grant_d7vohfgnzx"); END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_d7vohfgnzx") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_qmofsirvnd"("__delta_olds_grant_d7vohfgnzx"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_grant_i2ki6dp2hi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_3ik7tr4q3m"("__delta_news_granted_scope_esg2zsvppr" "config"."__delta_news_granted_scope_esg2zsvppr"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__granted_scope_pk_eldfa6rl2y) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c7" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_granted_scope_esg2zsvppr") AS "r6"("c1", "c2") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r6"."c2" OFFSET 0) AS "r7"("c6"))) AS "r5"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_granted_scope_esg2zsvppr") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."scope" FROM "desk"."granted_scope" AS "r4" WHERE "r4"."server" = "r2"."server" AND "r4"."scope" = "r2"."scope" LIMIT 1) AS "r3"("scope") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_p7b43klym5'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'granted_scope'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_3ik7tr4q3m"("config"."__delta_news_granted_scope_esg2zsvppr"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_granted_scope_esg2zsvppr" "config"."__delta_news_granted_scope_esg2zsvppr"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_esg2zsvppr"), '{}'::"config"."__delta_news_granted_scope_esg2zsvppr"[]) INTO "__delta_news_granted_scope_esg2zsvppr"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF (OLD."server", OLD."scope") <> (NEW."server", NEW."scope") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_esg2zsvppr"), '{}'::"config"."__delta_news_granted_scope_esg2zsvppr"[]) INTO "__delta_news_granted_scope_esg2zsvppr"; ELSE "__delta_news_granted_scope_esg2zsvppr" := '{}'::"config"."__delta_news_granted_scope_esg2zsvppr"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_granted_scope_esg2zsvppr" := '{}'::"config"."__delta_news_granted_scope_esg2zsvppr"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_granted_scope_esg2zsvppr") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_3ik7tr4q3m"("__delta_news_granted_scope_esg2zsvppr"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_closxl6awd"("__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r6@r5) NO_GATHER(r5@r3) INDEX_SCAN(r13@r12 account.__lot_pk_lbs6zl6woj) NO_GATHER(r13@r12) JOIN_ORDER(r11@r10 r12@r10) NESTED_LOOP_PLAIN(r12@r10) NO_GATHER(r12@r10) JOIN_ORDER(r9@r2 r10@r2) HASH_JOIN(r10@r2) NO_GATHER(r10@r2) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c62", "r1"."c63", "r1"."c64", "r1"."c65", "r1"."c66" FROM (SELECT DISTINCT "r2"."c55", "r2"."c56", "r2"."c60", "r2"."c59", "r2"."c61" FROM (WITH "r3"("c50", "c51", "c52", "c53", "c54") AS MATERIALIZED (SELECT "r5"."c24", "r5"."c25", "r5"."c26", "r5"."c27", "r5"."c28" FROM (SELECT DISTINCT "r6"."c19", "r6"."c20", "r6"."c21", "r6"."c22", "r6"."c23" FROM (SELECT "r7"."c6", "r7"."c4", "r7"."c3", "r7"."c1", "r7"."c2" FROM "pg_catalog"."unnest"("__delta_news_relief_g6bxweyg7v") AS "r7"("c1", "c2", "c3", "c4", "c5", "c6") OFFSET 0) AS "r6"("c19", "c20", "c21", "c22", "c23")) AS "r5"("c24", "c25", "c26", "c27", "c28")), "r4"("c1", "c2", "c3") AS MATERIALIZED (SELECT DISTINCT "r8"."c52", "r8"."c53", "r8"."c54" FROM "r3" AS "r8") SELECT "r9"."c50", "r9"."c51", "r9"."c54", "r10"."c48", "r10"."c49" FROM "r3" AS "r9" CROSS JOIN (SELECT DISTINCT "r12"."c46", "r12"."c47", "r11"."c1", "r11"."c2", "r11"."c3" FROM "r4" AS "r11" CROSS JOIN LATERAL (SELECT "r13"."id", "r13"."opened" FROM "account"."lot" AS "r13" WHERE "r13"."id" = "r11"."c1" AND "r13"."cik" = "r11"."c2" AND "r13"."opened" > "r11"."c3" OFFSET 0) AS "r12"("c46", "c47")) AS "r10"("c48", "c49", "c1", "c2", "c3") WHERE "r10"."c1" = "r9"."c52" AND "r10"."c2" = "r9"."c53" AND "r10"."c3" = "r9"."c54") AS "r2"("c55", "c56", "c59", "c60", "c61")) AS "r1"("c62", "c63", "c64", "c65", "c66")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'check_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_relieved_lot_check_sold_after_opening_a5jzyqmf53'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'relief'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_closxl6awd"("config"."__delta_news_relief_g6bxweyg7v"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_in_event_6s326n6nvn"("__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c7", "r2"."c5" FROM "pg_catalog"."unnest"("__delta_news_adopted_caz3vo44x3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c7" AND "r4"."seq" = "r2"."c5" AND "r4"."kind" = 0::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_adopted_in_event_txob3ggdes'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'adopted'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_in_event_6s326n6nvn"("config"."__delta_news_adopted_caz3vo44x3"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_in_event_gqlcruc3jf"("__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c9", "r2"."c7" FROM "pg_catalog"."unnest"("__delta_news_bought_ijofamehgv") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c9" AND "r4"."seq" = "r2"."c7" AND "r4"."kind" = 1::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_bought_in_event_x2o22a7hlw'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'bought'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_in_event_gqlcruc3jf"("config"."__delta_news_bought_ijofamehgv"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_purchase_vu6cn6cj4s"("__selection_news_claim_airyvh3kas" "config"."__delta_news_claim_czgvw3rer2"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1" FROM "pg_catalog"."unnest"("__selection_news_claim_airyvh3kas") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."purchase" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_purchase_gacj5guwts'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_purchase_vu6cn6cj4s"("config"."__delta_news_claim_czgvw3rer2"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_part_7ie326qsgo"("__selection_news_claim_pygzghfbjx" "config"."__delta_news_claim_czgvw3rer2"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__part_pk_qvpanwjnvi) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25", "r1"."c26", "r1"."c27" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1", "r2"."c4" FROM "pg_catalog"."unnest"("__selection_news_claim_pygzghfbjx") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."part" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" AND "r4"."part" = "r2"."c4" OFFSET 0) AS "r3"("c22"))) AS "r1"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_part_gycjsvcytc'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_part_7ie326qsgo"("config"."__delta_news_claim_czgvw3rer2"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_adopted_idsnepmvbw"("__selection_news_event_xvfdrmejtd" "config"."__delta_news_event_qq6gc4hi6t"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_xvfdrmejtd") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."adopted" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_adopted_nmhzdr37ft'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_adopted_idsnepmvbw"("config"."__delta_news_event_qq6gc4hi6t"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_bought_kpifut5oeg"("__selection_news_event_jz4kxmbtxs" "config"."__delta_news_event_qq6gc4hi6t"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__bought_pk_uuacwfwel2) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_jz4kxmbtxs") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."bought" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_bought_dqqn7drfvx'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_bought_kpifut5oeg"("config"."__delta_news_event_qq6gc4hi6t"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_sold_24ia7jkgbi"("__selection_news_event_uougdz4sqb" "config"."__delta_news_event_qq6gc4hi6t"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_uougdz4sqb") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_sold_eydcfbc6wb'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_sold_24ia7jkgbi"("config"."__delta_news_event_qq6gc4hi6t"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_split_4m6hlg56gn"("__selection_news_event_aymzce67qb" "config"."__delta_news_event_qq6gc4hi6t"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__split_pk_qxnzjg74xz) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_aymzce67qb") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."split" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_split_vxzxpyfvpp'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_split_4m6hlg56gn"("config"."__delta_news_event_qq6gc4hi6t"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_in_event_44inv6xpis"("__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c9", "r2"."c8" FROM "pg_catalog"."unnest"("__delta_news_sold_f6u3b6sbpr") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c9" AND "r4"."seq" = "r2"."c8" AND "r4"."kind" = 2::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_sold_in_event_zov5pm2oke'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'sold'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_in_event_44inv6xpis"("config"."__delta_news_sold_f6u3b6sbpr"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_in_event_6mqhaywlos"("__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c6", "r2"."c4" FROM "pg_catalog"."unnest"("__delta_news_split_mlenjahayh") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c6" AND "r4"."seq" = "r2"."c4" AND "r4"."kind" = 3::smallint OFFSET 0) AS "r3"("c20"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_split_in_event_efsrdjsci5'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'split'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_in_event_6mqhaywlos"("config"."__delta_news_split_mlenjahayh"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_adopted_2t6q2fkxxb"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_adopted_oyc2nk7wng"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_adopted_ffbov6ywak" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_adopted_caz3vo44x3") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 0::smallint INTO "__delta_news_adopted_caz3vo44x3";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_caz3vo44x3") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8")::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM (SELECT "r5"."acquired", "r5"."cik", "r5"."cost", "r5"."lot", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_adopted_caz3vo44x3") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10") WHERE "r4"."c9" > 0::bigint AND "r4"."c10" = 1::bigint INTO "__delta_news_adopted_caz3vo44x3"; END IF;
  RETURN QUERY SELECT "__delta_news_adopted_caz3vo44x3" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_adopted_2t6q2fkxxb"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_tne7sl3yhw"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[];
BEGIN
  IF 0::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_adopted_2t6q2fkxxb"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_adopted_caz3vo44x3"; ELSE "__delta_news_adopted_caz3vo44x3" := '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_adopted_caz3vo44x3") > 0 THEN PERFORM "config"."__judge_adopted_in_event_6s326n6nvn"("__delta_news_adopted_caz3vo44x3"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_tne7sl3yhw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_bought_oualha3trf"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_bought_fbczqiivmv"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_bought_huvasde3df" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_bought_ijofamehgv") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 1::smallint INTO "__delta_news_bought_ijofamehgv";
  IF "pg_catalog"."cardinality"("__delta_news_bought_ijofamehgv") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9", "r4"."c10")::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lot", "r5"."notional", "r5"."price", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_bought_ijofamehgv") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r4"."c11" > 0::bigint AND "r4"."c12" = 1::bigint INTO "__delta_news_bought_ijofamehgv"; END IF;
  RETURN QUERY SELECT "__delta_news_bought_ijofamehgv" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_bought_oualha3trf"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_3zuzy6xqll"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[];
BEGIN
  IF 1::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_bought_oualha3trf"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_bought_ijofamehgv"; ELSE "__delta_news_bought_ijofamehgv" := '{}'::"config"."__delta_news_bought_ijofamehgv"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_bought_ijofamehgv") > 0 THEN PERFORM "config"."__judge_bought_in_event_gqlcruc3jf"("__delta_news_bought_ijofamehgv"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_3zuzy6xqll"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_claim_itunvxdgvi"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_claim_53dhyoa45h"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", "r3"."__count")::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_claim_rrl32xk4mg" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_claim_czgvw3rer2") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 2::smallint INTO "__delta_news_claim_czgvw3rer2";
  IF "pg_catalog"."cardinality"("__delta_news_claim_czgvw3rer2") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6")::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM (SELECT "r5"."cik", "r5"."holder", "r5"."on", "r5"."part", "r5"."side", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_claim_czgvw3rer2") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE "r4"."c7" > 0::bigint AND "r4"."c8" = 1::bigint INTO "__delta_news_claim_czgvw3rer2"; END IF;
  RETURN QUERY SELECT "__delta_news_claim_czgvw3rer2" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_claim_itunvxdgvi"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_7ldrqfdcze"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[];
  "__selection_news_claim_airyvh3kas" "config"."__delta_news_claim_czgvw3rer2"[];
  "__selection_news_claim_pygzghfbjx" "config"."__delta_news_claim_czgvw3rer2"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_claim_czgvw3rer2"[];
BEGIN
  IF 2::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_claim_itunvxdgvi"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_claim_czgvw3rer2"; ELSE "__delta_news_claim_czgvw3rer2" := '{}'::"config"."__delta_news_claim_czgvw3rer2"[]; END IF;
  SELECT '{}'::"config"."__delta_news_claim_czgvw3rer2"[] AS "c1", '{}'::"config"."__delta_news_claim_czgvw3rer2"[] AS "c2" INTO "__selection_news_claim_airyvh3kas", "__selection_news_claim_pygzghfbjx";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."side" AS "c1", "pg_catalog"."array_agg"(("r2"."cik", "r2"."holder", "r2"."on", "r2"."part", "r2"."side", "r2"."__count")::"config"."__delta_news_claim_czgvw3rer2") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_claim_czgvw3rer2") AS "r2" WHERE "r2"."side" IN (0::smallint, 1::smallint) GROUP BY "r2"."side" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_claim_airyvh3kas" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_claim_pygzghfbjx" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_claim_pygzghfbjx") > 0 THEN PERFORM "config"."__judge_claim_side_in_part_7ie326qsgo"("__selection_news_claim_pygzghfbjx"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_claim_airyvh3kas") > 0 THEN PERFORM "config"."__judge_claim_side_in_purchase_vu6cn6cj4s"("__selection_news_claim_airyvh3kas"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_7ldrqfdcze"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_event_sevhaurxds"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_event_amgxndlj7a"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_event_atalguudv3" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_event_qq6gc4hi6t") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 3::smallint INTO "__delta_news_event_qq6gc4hi6t";
  IF "pg_catalog"."cardinality"("__delta_news_event_qq6gc4hi6t") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4")::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM (SELECT "r5"."kind", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_event_qq6gc4hi6t") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6") WHERE "r4"."c5" > 0::bigint AND "r4"."c6" = 1::bigint INTO "__delta_news_event_qq6gc4hi6t"; END IF;
  RETURN QUERY SELECT "__delta_news_event_qq6gc4hi6t" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_event_sevhaurxds"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_v36e2tkzpw"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__selection_news_event_xvfdrmejtd" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__selection_news_event_jz4kxmbtxs" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__selection_news_event_uougdz4sqb" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__selection_news_event_aymzce67qb" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_event_qq6gc4hi6t"[];
BEGIN
  IF 3::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_event_sevhaurxds"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_event_qq6gc4hi6t"; ELSE "__delta_news_event_qq6gc4hi6t" := '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]; END IF;
  SELECT '{}'::"config"."__delta_news_event_qq6gc4hi6t"[] AS "c1", '{}'::"config"."__delta_news_event_qq6gc4hi6t"[] AS "c2", '{}'::"config"."__delta_news_event_qq6gc4hi6t"[] AS "c3", '{}'::"config"."__delta_news_event_qq6gc4hi6t"[] AS "c4" INTO "__selection_news_event_xvfdrmejtd", "__selection_news_event_jz4kxmbtxs", "__selection_news_event_uougdz4sqb", "__selection_news_event_aymzce67qb";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."kind" AS "c1", "pg_catalog"."array_agg"(("r2"."kind", "r2"."seq", "r2"."tick", "r2"."__count")::"config"."__delta_news_event_qq6gc4hi6t") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_event_qq6gc4hi6t") AS "r2" WHERE "r2"."kind" IN (0::smallint, 1::smallint, 2::smallint, 3::smallint) GROUP BY "r2"."kind" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_event_xvfdrmejtd" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_event_jz4kxmbtxs" := "__group_rows_1"; WHEN 2::smallint THEN "__selection_news_event_uougdz4sqb" := "__group_rows_1"; WHEN 3::smallint THEN "__selection_news_event_aymzce67qb" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_event_xvfdrmejtd") > 0 THEN PERFORM "config"."__judge_event_kind_in_adopted_idsnepmvbw"("__selection_news_event_xvfdrmejtd"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_jz4kxmbtxs") > 0 THEN PERFORM "config"."__judge_event_kind_in_bought_kpifut5oeg"("__selection_news_event_jz4kxmbtxs"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_uougdz4sqb") > 0 THEN PERFORM "config"."__judge_event_kind_in_sold_24ia7jkgbi"("__selection_news_event_uougdz4sqb"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_aymzce67qb") > 0 THEN PERFORM "config"."__judge_event_kind_in_split_4m6hlg56gn"("__selection_news_event_aymzce67qb"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_v36e2tkzpw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_relief_saurylmxbu"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_relief_lewbi2ig6l"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_relief_wlqn7ocvsc" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_relief_g6bxweyg7v") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 4::smallint INTO "__delta_news_relief_g6bxweyg7v";
  IF "pg_catalog"."cardinality"("__delta_news_relief_g6bxweyg7v") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7")::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."lot", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."lot", "r5"."cik", "r5"."day"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."lot", "r5"."cik", "r5"."day" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_relief_g6bxweyg7v") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r4"."c8" > 0::bigint AND "r4"."c9" = 1::bigint INTO "__delta_news_relief_g6bxweyg7v"; END IF;
  RETURN QUERY SELECT "__delta_news_relief_g6bxweyg7v" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_relief_saurylmxbu"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_relief_qk473wcxpl"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[];
BEGIN
  IF 4::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_relief_saurylmxbu"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_relief_g6bxweyg7v"; ELSE "__delta_news_relief_g6bxweyg7v" := '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_relief_g6bxweyg7v") > 0 THEN PERFORM "config"."__judge_relieved_lot_check_sold_after_opening_closxl6awd"("__delta_news_relief_g6bxweyg7v"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_relief_qk473wcxpl"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_sold_o7dzld46y4"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_sold_mrnqv4sswt"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_sold_xeaxyvunqq" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_sold_f6u3b6sbpr") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 5::smallint INTO "__delta_news_sold_f6u3b6sbpr";
  IF "pg_catalog"."cardinality"("__delta_news_sold_f6u3b6sbpr") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9", "r4"."c10")::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lots", "r5"."notional", "r5"."order", "r5"."price", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_sold_f6u3b6sbpr") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r4"."c11" > 0::bigint AND "r4"."c12" = 1::bigint INTO "__delta_news_sold_f6u3b6sbpr"; END IF;
  RETURN QUERY SELECT "__delta_news_sold_f6u3b6sbpr" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_sold_o7dzld46y4"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_gpsttkwiaq"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[];
BEGIN
  IF 5::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_sold_o7dzld46y4"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_sold_f6u3b6sbpr"; ELSE "__delta_news_sold_f6u3b6sbpr" := '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_sold_f6u3b6sbpr") > 0 THEN PERFORM "config"."__judge_sold_in_event_44inv6xpis"("__delta_news_sold_f6u3b6sbpr"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_gpsttkwiaq"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_split_hqtgou26sv"("__tids" "pg_catalog"."tid"[], "__tags" smallint[]) RETURNS SETOF "config"."__judge_netted_split_xpn274wu66"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[];
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", "r3"."__count")::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_rows_split_zh5qfglzot" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_split_mlenjahayh") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 6::smallint INTO "__delta_news_split_mlenjahayh";
  IF "pg_catalog"."cardinality"("__delta_news_split_mlenjahayh") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7")::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."issued", "r5"."seq", "r5"."surrendered", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_split_mlenjahayh") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r4"."c8" > 0::bigint AND "r4"."c9" = 1::bigint INTO "__delta_news_split_mlenjahayh"; END IF;
  RETURN QUERY SELECT "__delta_news_split_mlenjahayh" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_split_hqtgou26sv"("pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_braseijqx4"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[];
BEGIN
  IF 6::smallint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_split_hqtgou26sv"("__tids", "__tags") AS "r1"("c1") INTO "__delta_news_split_mlenjahayh"; ELSE "__delta_news_split_mlenjahayh" := '{}'::"config"."__delta_news_split_mlenjahayh"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_split_mlenjahayh") > 0 THEN PERFORM "config"."__judge_split_in_event_6mqhaywlos"("__delta_news_split_mlenjahayh"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_braseijqx4"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_decided_wcbvibjwht"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_decided_wcbvibjwht"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_held_nuhn5bsf6t"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_held_nuhn5bsf6t"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_names_rqol4v52uo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_names_rqol4v52uo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_paired_7xbzpx775n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_paired_7xbzpx775n"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_part_ncsfdigvfh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_part_ncsfdigvfh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_purchase_uorar33xdt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_purchase_uorar33xdt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_sale_w3s3n3fau4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_sale_w3s3n3fau4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_stood_pxvm6bzmjw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_stood_pxvm6bzmjw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_target_jhssnc3qr4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_target_jhssnc3qr4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_alias_cilrpmpm46"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_alias_cilrpmpm46"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_decision_gc7trycjdq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_decision_gc7trycjdq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_depositary_giwvvhihcg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_depositary_giwvvhihcg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_edition_pvn7gtvnhi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_edition_pvn7gtvnhi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_identity_st6vv6mze4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_identity_st6vv6mze4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_index_rule_qukx2edxd6"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_index_rule_qukx2edxd6"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_law_dmnneetztq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_law_dmnneetztq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_listing_pc3p2p7akc"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_listing_pc3p2p7akc"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_operations_th3yokoqq4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_operations_th3yokoqq4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_recipient_c4zrbulgao"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_recipient_c4zrbulgao"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_sender_eunkbupoao"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_sender_eunkbupoao"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_trading_rjdvs5ddd6"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_trading_rjdvs5ddd6"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_annual_intensity_kmvmhukcs7"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_annual_intensity_kmvmhukcs7"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_cover_count_dt3bk6gq4k"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_cover_count_dt3bk6gq4k"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_weighted_count_35necetq6n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_weighted_count_35necetq6n"() FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_adopted_ffbov6ywak" (
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_adopted_ffbov6ywak" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_adopted_q6bencbdve"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_adopted_ffbov6ywak" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_adopted_q6bencbdve"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_bought_huvasde3df" (
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_bought_huvasde3df" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_bought_5z2qyxhsl7"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_bought_huvasde3df" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_bought_5z2qyxhsl7"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_claim_rrl32xk4mg" (
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_claim_rrl32xk4mg" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_claim_ctz23asr4b"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_claim_rrl32xk4mg" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_claim_ctz23asr4b"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_event_atalguudv3" (
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_event_atalguudv3" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_event_23pqajhmlo"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_event_atalguudv3" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_event_23pqajhmlo"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_relief_wlqn7ocvsc" (
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_relief_wlqn7ocvsc" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_relief_j5pb5xg6gc"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_relief_wlqn7ocvsc" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_relief_j5pb5xg6gc"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_sold_xeaxyvunqq" (
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_sold_xeaxyvunqq" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_sold_xmyl7lcx2b"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_sold_xeaxyvunqq" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_sold_xmyl7lcx2b"("pg_catalog"."tid"[]) FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_rows_split_zh5qfglzot" (
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[]
);

REVOKE ALL ON TABLE "config"."__judge_rows_split_zh5qfglzot" FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_clear_split_acz6essfmc"("__cleared" "pg_catalog"."tid"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) NESTED_LOOP_PLAIN(r2) TID_SCAN(r2)'
AS $$
BEGIN
  DELETE FROM "config"."__judge_rows_split_zh5qfglzot" AS "r2" USING "pg_catalog"."unnest"("__cleared") AS "r1"("c1") WHERE "r2"."ctid" = "r1"."c1" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_clear_split_acz6essfmc"("pg_catalog"."tid"[]) FROM PUBLIC;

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
  INSERT INTO "config"."__judge_log_uro3o65kty" AS "r1" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO SELECT RETURNING "r1"."ctid", "r1"."__last" INTO "__slot", "__head";
  "__head" := COALESCE("__head", "__slot");
  WITH RECURSIVE "r2"("c1", "c2", "c3", "c4") AS ( SELECT "r3"."c1", "r3"."c2", "r3"."c3", "r3"."c4" FROM (SELECT "r4"."ctid", "r4"."__of", "r4"."__prev", "r4"."__at" FROM "config"."__judge_log_uro3o65kty" AS "r4" WHERE "r4"."ctid" = "__head" AND "pg_catalog"."num_nonnulls"("__head") > 0 OFFSET 0) AS "r3"("c1", "c2", "c3", "c4") UNION ALL SELECT "r5"."c1", "r5"."c2", "r5"."c3", "r5"."c4" FROM (SELECT "r7"."ctid", "r7"."__of", "r7"."__prev", "r7"."__at" FROM "r2" AS "r6" CROSS JOIN "config"."__judge_log_uro3o65kty" AS "r7" WHERE "r7"."ctid" = "r6"."c3" AND "pg_catalog"."num_nonnulls"("r6"."c3") > 0 OFFSET 0) AS "r5"("c1", "c2", "c3", "c4") ) SELECT COALESCE("pg_catalog"."array_agg"("r8"."c1"), '{}'::"pg_catalog"."tid"[]), COALESCE("pg_catalog"."array_agg"("r8"."c4"), '{}'::"pg_catalog"."tid"[]), COALESCE("pg_catalog"."array_agg"("r8"."c2"), '{}'::smallint[]) FROM "r2" AS "r8" INTO "__links", "__tids", "__tags";
  FOR "__tag" IN SELECT DISTINCT "r9"."c1" AS "c1" FROM "pg_catalog"."unnest"("__tags") AS "r9"("c1") LOOP IF "__tag" < 3::smallint THEN IF "__tag" < 1::smallint THEN "__due" := "__due" || '{0}'::smallint[]; ELSE IF "__tag" < 2::smallint THEN "__due" := "__due" || '{1}'::smallint[]; ELSE "__due" := "__due" || '{2}'::smallint[]; END IF; END IF; ELSE IF "__tag" < 5::smallint THEN IF "__tag" < 4::smallint THEN "__due" := "__due" || '{3}'::smallint[]; ELSE "__due" := "__due" || '{4}'::smallint[]; END IF; ELSE IF "__tag" < 6::smallint THEN "__due" := "__due" || '{5}'::smallint[]; ELSE "__due" := "__due" || '{6}'::smallint[]; END IF; END IF; END IF; END LOOP;
  "__seen" := "__head";
  FOR "__lo", "__hi", "__again" IN SELECT ('{0}'::smallint[])["r10"."c1"] AS "c2", ('{7}'::smallint[])["r10"."c1"] AS "c3", ('{false}'::boolean[])["r10"."c1"] AS "c4" FROM "pg_catalog"."unnest"('{1}'::integer[]) AS "r10"("c1") ORDER BY "r10"."c1" LOOP FOR "__part" IN SELECT DISTINCT "r11"."c1" AS "c1" FROM "pg_catalog"."unnest"("__due") AS "r11"("c1") WHERE "r11"."c1" >= "__lo" AND "r11"."c1" < "__hi" ORDER BY "r11"."c1" LOOP IF "__part" < 3::smallint THEN IF "__part" < 1::smallint THEN PERFORM "config"."__judge_adopted_tne7sl3yhw"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE IF "__part" < 2::smallint THEN PERFORM "config"."__judge_bought_3zuzy6xqll"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_claim_7ldrqfdcze"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; ELSE IF "__part" < 5::smallint THEN IF "__part" < 4::smallint THEN PERFORM "config"."__judge_event_v36e2tkzpw"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_relief_qk473wcxpl"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; ELSE IF "__part" < 6::smallint THEN PERFORM "config"."__judge_sold_gpsttkwiaq"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_split_braseijqx4"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; END IF; END LOOP; END LOOP;
  DELETE FROM "config"."__judge_log_uro3o65kty" AS "r13" USING "pg_catalog"."unnest"("__links" || "__slot") AS "r12"("c1") WHERE "r13"."ctid" = "r12"."c1" ;
  FOR "__tag", "__cleared" IN SELECT "r14"."c2" AS "c1", "pg_catalog"."array_agg"("r14"."c1") AS "c2" FROM (SELECT "pg_catalog"."unnest"("__tids" || "__netted_tids") AS "c1", "pg_catalog"."unnest"("__tags" || "__netted_tags") AS "c2") AS "r14" GROUP BY "r14"."c2" LOOP IF "__tag" < 3::smallint THEN IF "__tag" < 1::smallint THEN PERFORM "config"."__judge_clear_adopted_q6bencbdve"("__cleared"); ELSE IF "__tag" < 2::smallint THEN PERFORM "config"."__judge_clear_bought_5z2qyxhsl7"("__cleared"); ELSE PERFORM "config"."__judge_clear_claim_ctz23asr4b"("__cleared"); END IF; END IF; ELSE IF "__tag" < 5::smallint THEN IF "__tag" < 4::smallint THEN PERFORM "config"."__judge_clear_event_23pqajhmlo"("__cleared"); ELSE PERFORM "config"."__judge_clear_relief_j5pb5xg6gc"("__cleared"); END IF; ELSE IF "__tag" < 6::smallint THEN PERFORM "config"."__judge_clear_sold_xmyl7lcx2b"("__cleared"); ELSE PERFORM "config"."__judge_clear_split_acz6essfmc"("__cleared"); END IF; END IF; END IF; END LOOP;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge"() FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_log_uro3o65kty" (
  "__xact" pg_catalog.xid8,
  "__moved" boolean,
  "__last" pg_catalog.tid,
  "__prev" pg_catalog.tid,
  "__of" smallint,
  "__locks" pg_catalog.int8[],
  "__at" pg_catalog.tid,
  CONSTRAINT "__judge_slot_cf2h5bqdzc" UNIQUE ("__xact", "__moved")
);

REVOKE ALL ON TABLE "config"."__judge_log_uro3o65kty" FROM PUBLIC;

CREATE CONSTRAINT TRIGGER "__judge"
  AFTER INSERT ON "config"."__judge_log_uro3o65kty"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW WHEN ("pg_catalog"."num_nonnulls"(NEW."__xact", NEW."__of") = 2)
  EXECUTE FUNCTION "config"."__judge"();

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM "olds" AS "r1" INTO "__delta_news_adopted_caz3vo44x3";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_caz3vo44x3") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_ffbov6ywak" AS "r2" ("__delta_news_adopted_caz3vo44x3") VALUES ("__delta_news_adopted_caz3vo44x3") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM "news" AS "r1" INTO "__delta_news_adopted_caz3vo44x3";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_caz3vo44x3") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_ffbov6ywak" AS "r2" ("__delta_news_adopted_caz3vo44x3") VALUES ("__delta_news_adopted_caz3vo44x3") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_adopted_caz3vo44x3";
  SELECT "__delta_news_adopted_caz3vo44x3" || COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_adopted_caz3vo44x3"), '{}'::"config"."__delta_news_adopted_caz3vo44x3"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_adopted_caz3vo44x3";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_caz3vo44x3") > 0 THEN INSERT INTO "config"."__judge_rows_adopted_ffbov6ywak" AS "r5" ("__delta_news_adopted_caz3vo44x3") VALUES ("__delta_news_adopted_caz3vo44x3") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 0::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM "olds" AS "r1" INTO "__delta_news_bought_ijofamehgv";
  IF "pg_catalog"."cardinality"("__delta_news_bought_ijofamehgv") > 0 THEN INSERT INTO "config"."__judge_rows_bought_huvasde3df" AS "r2" ("__delta_news_bought_ijofamehgv") VALUES ("__delta_news_bought_ijofamehgv") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM "news" AS "r1" INTO "__delta_news_bought_ijofamehgv";
  IF "pg_catalog"."cardinality"("__delta_news_bought_ijofamehgv") > 0 THEN INSERT INTO "config"."__judge_rows_bought_huvasde3df" AS "r2" ("__delta_news_bought_ijofamehgv") VALUES ("__delta_news_bought_ijofamehgv") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_bought_ijofamehgv";
  SELECT "__delta_news_bought_ijofamehgv" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_bought_ijofamehgv"), '{}'::"config"."__delta_news_bought_ijofamehgv"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_bought_ijofamehgv";
  IF "pg_catalog"."cardinality"("__delta_news_bought_ijofamehgv") > 0 THEN INSERT INTO "config"."__judge_rows_bought_huvasde3df" AS "r5" ("__delta_news_bought_ijofamehgv") VALUES ("__delta_news_bought_ijofamehgv") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 1::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", (-1)::smallint)::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM "olds" AS "r1" INTO "__delta_news_claim_czgvw3rer2";
  IF "pg_catalog"."cardinality"("__delta_news_claim_czgvw3rer2") > 0 THEN INSERT INTO "config"."__judge_rows_claim_rrl32xk4mg" AS "r2" ("__delta_news_claim_czgvw3rer2") VALUES ("__delta_news_claim_czgvw3rer2") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM "news" AS "r1" INTO "__delta_news_claim_czgvw3rer2";
  IF "pg_catalog"."cardinality"("__delta_news_claim_czgvw3rer2") > 0 THEN INSERT INTO "config"."__judge_rows_claim_rrl32xk4mg" AS "r2" ("__delta_news_claim_czgvw3rer2") VALUES ("__delta_news_claim_czgvw3rer2") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."on" = "r1"."on" AND "r2"."cik" = "r1"."cik" AND "r2"."side" = "r1"."side" AND "r2"."part" = "r1"."part") INTO "__delta_news_claim_czgvw3rer2";
  SELECT "__delta_news_claim_czgvw3rer2" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", (-1)::smallint)::"config"."__delta_news_claim_czgvw3rer2"), '{}'::"config"."__delta_news_claim_czgvw3rer2"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."on" = "r3"."on" AND "r4"."cik" = "r3"."cik" AND "r4"."side" = "r3"."side" AND "r4"."part" = "r3"."part") INTO "__delta_news_claim_czgvw3rer2";
  IF "pg_catalog"."cardinality"("__delta_news_claim_czgvw3rer2") > 0 THEN INSERT INTO "config"."__judge_rows_claim_rrl32xk4mg" AS "r5" ("__delta_news_claim_czgvw3rer2") VALUES ("__delta_news_claim_czgvw3rer2") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 2::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_delete_sbty7nzini"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM "olds" AS "r1" INTO "__delta_news_event_qq6gc4hi6t";
  IF "pg_catalog"."cardinality"("__delta_news_event_qq6gc4hi6t") > 0 THEN INSERT INTO "config"."__judge_rows_event_atalguudv3" AS "r2" ("__delta_news_event_qq6gc4hi6t") VALUES ("__delta_news_event_qq6gc4hi6t") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_delete_sbty7nzini"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_insert_2k6p464wye"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM "news" AS "r1" INTO "__delta_news_event_qq6gc4hi6t";
  IF "pg_catalog"."cardinality"("__delta_news_event_qq6gc4hi6t") > 0 THEN INSERT INTO "config"."__judge_rows_event_atalguudv3" AS "r2" ("__delta_news_event_qq6gc4hi6t") VALUES ("__delta_news_event_qq6gc4hi6t") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_insert_2k6p464wye"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_update_2jy3jeyite"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."kind" = "r1"."kind") INTO "__delta_news_event_qq6gc4hi6t";
  SELECT "__delta_news_event_qq6gc4hi6t" || COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_event_qq6gc4hi6t"), '{}'::"config"."__delta_news_event_qq6gc4hi6t"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."kind" = "r3"."kind") INTO "__delta_news_event_qq6gc4hi6t";
  IF "pg_catalog"."cardinality"("__delta_news_event_qq6gc4hi6t") > 0 THEN INSERT INTO "config"."__judge_rows_event_atalguudv3" AS "r5" ("__delta_news_event_qq6gc4hi6t") VALUES ("__delta_news_event_qq6gc4hi6t") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 3::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_update_2jy3jeyite"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM "olds" AS "r1" INTO "__delta_news_relief_g6bxweyg7v";
  IF "pg_catalog"."cardinality"("__delta_news_relief_g6bxweyg7v") > 0 THEN INSERT INTO "config"."__judge_rows_relief_wlqn7ocvsc" AS "r2" ("__delta_news_relief_g6bxweyg7v") VALUES ("__delta_news_relief_g6bxweyg7v") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM "news" AS "r1" INTO "__delta_news_relief_g6bxweyg7v";
  IF "pg_catalog"."cardinality"("__delta_news_relief_g6bxweyg7v") > 0 THEN INSERT INTO "config"."__judge_rows_relief_wlqn7ocvsc" AS "r2" ("__delta_news_relief_g6bxweyg7v") VALUES ("__delta_news_relief_g6bxweyg7v") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."lot" = "r1"."lot" AND "r2"."cik" = "r1"."cik" AND "r2"."day" = "r1"."day") INTO "__delta_news_relief_g6bxweyg7v";
  SELECT "__delta_news_relief_g6bxweyg7v" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_relief_g6bxweyg7v"), '{}'::"config"."__delta_news_relief_g6bxweyg7v"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."lot" = "r3"."lot" AND "r4"."cik" = "r3"."cik" AND "r4"."day" = "r3"."day") INTO "__delta_news_relief_g6bxweyg7v";
  IF "pg_catalog"."cardinality"("__delta_news_relief_g6bxweyg7v") > 0 THEN INSERT INTO "config"."__judge_rows_relief_wlqn7ocvsc" AS "r5" ("__delta_news_relief_g6bxweyg7v") VALUES ("__delta_news_relief_g6bxweyg7v") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 4::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM "olds" AS "r1" INTO "__delta_news_sold_f6u3b6sbpr";
  IF "pg_catalog"."cardinality"("__delta_news_sold_f6u3b6sbpr") > 0 THEN INSERT INTO "config"."__judge_rows_sold_xeaxyvunqq" AS "r2" ("__delta_news_sold_f6u3b6sbpr") VALUES ("__delta_news_sold_f6u3b6sbpr") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM "news" AS "r1" INTO "__delta_news_sold_f6u3b6sbpr";
  IF "pg_catalog"."cardinality"("__delta_news_sold_f6u3b6sbpr") > 0 THEN INSERT INTO "config"."__judge_rows_sold_xeaxyvunqq" AS "r2" ("__delta_news_sold_f6u3b6sbpr") VALUES ("__delta_news_sold_f6u3b6sbpr") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_update_myl2ac6btk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_sold_f6u3b6sbpr";
  SELECT "__delta_news_sold_f6u3b6sbpr" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_sold_f6u3b6sbpr"), '{}'::"config"."__delta_news_sold_f6u3b6sbpr"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_sold_f6u3b6sbpr";
  IF "pg_catalog"."cardinality"("__delta_news_sold_f6u3b6sbpr") > 0 THEN INSERT INTO "config"."__judge_rows_sold_xeaxyvunqq" AS "r5" ("__delta_news_sold_f6u3b6sbpr") VALUES ("__delta_news_sold_f6u3b6sbpr") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 5::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_update_myl2ac6btk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", (-1)::smallint)::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM "olds" AS "r1" INTO "__delta_news_split_mlenjahayh";
  IF "pg_catalog"."cardinality"("__delta_news_split_mlenjahayh") > 0 THEN INSERT INTO "config"."__judge_rows_split_zh5qfglzot" AS "r2" ("__delta_news_split_mlenjahayh") VALUES ("__delta_news_split_mlenjahayh") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_insert_c2kuivpxru"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r5)'
AS $$
DECLARE
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM "news" AS "r1" INTO "__delta_news_split_mlenjahayh";
  IF "pg_catalog"."cardinality"("__delta_news_split_mlenjahayh") > 0 THEN INSERT INTO "config"."__judge_rows_split_zh5qfglzot" AS "r2" ("__delta_news_split_mlenjahayh") VALUES ("__delta_news_split_mlenjahayh") RETURNING "r2"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r3" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r3"."__last") > 0 RETURNING "r3"."ctid", "r3"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r4" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r4"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r5" SET "__last" = "__row" WHERE "r5"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r6"."__last") = 0 RETURNING "r6"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r8" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_insert_c2kuivpxru"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_update_mxhqzaubi2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r8)'
AS $$
DECLARE
  "__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
  "__rows" "pg_catalog"."tid";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_split_mlenjahayh";
  SELECT "__delta_news_split_mlenjahayh" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", (-1)::smallint)::"config"."__delta_news_split_mlenjahayh"), '{}'::"config"."__delta_news_split_mlenjahayh"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_split_mlenjahayh";
  IF "pg_catalog"."cardinality"("__delta_news_split_mlenjahayh") > 0 THEN INSERT INTO "config"."__judge_rows_split_zh5qfglzot" AS "r5" ("__delta_news_split_mlenjahayh") VALUES ("__delta_news_split_mlenjahayh") RETURNING "r5"."ctid" INTO "__rows"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r6" ("__xact", "__moved", "__of", "__at") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 6::smallint, "__rows") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r6"."__last") > 0 RETURNING "r6"."ctid", "r6"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r7" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r7"."ctid" INTO "__row"; UPDATE "config"."__judge_log_uro3o65kty" AS "r8" SET "__last" = "__row" WHERE "r8"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_uro3o65kty" AS "r9" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r9"."__last") = 0 RETURNING "r9"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r10" ("__prev", "__of", "__at") VALUES ("__head", 6::smallint, "__rows") RETURNING "r10"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_uro3o65kty" AS "r11" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_update_mxhqzaubi2"() FROM PUBLIC;

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."adopted"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."adopted"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."adopted"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_update_qaehsu37ja"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."bought"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_delete_h267o7pa6n"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."bought"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_insert_dl5evcmixm"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."bought"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_update_nsrxlnke2z"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."event"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_delete_sbty7nzini"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."event"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_insert_2k6p464wye"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."event"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_update_2jy3jeyite"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."relief"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_relief_delete_cwgcyx66az"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."relief"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_relief_insert_diyoeiunz4"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."relief"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_relief_update_u7pjqkcxub"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."sold"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_delete_ft22rw6prr"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."sold"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_insert_yda6qvplu2"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."sold"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_update_myl2ac6btk"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."split"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_delete_xfi6c7iudw"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."split"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_insert_c2kuivpxru"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."split"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_update_mxhqzaubi2"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."alerts"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."alias"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_alias_cilrpmpm46"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."candidate"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."decision"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_decision_gc7trycjdq"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."depositary"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_depositary_giwvvhihcg"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."edition"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_edition_pvn7gtvnhi"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."hand_intensity"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."hand_shares"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."identity"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_identity_st6vv6mze4"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."index_rule"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_index_rule_qukx2edxd6"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."law"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_law_dmnneetztq"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."listing"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_listing_pc3p2p7akc"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."operations"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_operations_th3yokoqq4"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."rd_concept"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."rd_override"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."recipient"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_recipient_c4zrbulgao"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."sender"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_sender_eunkbupoao"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "config"."trading"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_trading_rjdvs5ddd6"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "desk"."claim"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "desk"."claim"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "desk"."claim"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_update_3s3nm37kkh"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER INSERT OR UPDATE OF "server" ON "desk"."client_secret"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_client_secret_5hoayuqszk"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."decided"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_decided_wcbvibjwht"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER UPDATE OF "server" OR DELETE ON "desk"."grant"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_grant_i2ki6dp2hi"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER INSERT OR UPDATE OF "scope", "server" ON "desk"."granted_scope"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."held"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_held_nuhn5bsf6t"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."names"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_names_rqol4v52uo"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."paired"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_paired_7xbzpx775n"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."part"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_part_ncsfdigvfh"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."purchase"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_purchase_uorar33xdt"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."sale"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_sale_w3s3n3fau4"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."stood"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_stood_pxvm6bzmjw"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."target"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_target_jhssnc3qr4"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."annual_intensity"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_annual_intensity_kmvmhukcs7"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."cover_count"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_cover_count_dt3bk6gq4k"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."fetched"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."refresh"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."weighted_count"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_weighted_count_35necetq6n"();

CREATE OR REPLACE FUNCTION "config"."__immutable_adopted_ujsufzylea"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."acquired", OLD."cik", OLD."shares", OLD."cost"), (NEW."tick", NEW."seq", NEW."lot", NEW."acquired", NEW."cik", NEW."shares", NEW."cost")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_adopted_ujsufzylea"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_alerts_pifaird6kb"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."slippage_ceiling"), (NEW."edition", NEW."slippage_ceiling")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_alerts_pifaird6kb"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_alias_4c7wl4mnmb"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."of"), (NEW."edition", NEW."cik", NEW."of")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_alias_4c7wl4mnmb"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(AnnualIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(AnnualIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."available", OLD."intensity"), (NEW."refresh", NEW."cik", NEW."end", NEW."available", NEW."intensity")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(AnnualIntensity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."approval", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."approval", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_bought_pm44wauodz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."day", OLD."cik", OLD."shares", OLD."price", OLD."notional", OLD."fees"), (NEW."tick", NEW."seq", NEW."lot", NEW."day", NEW."cik", NEW."shares", NEW."price", NEW."notional", NEW."fees")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_bought_pm44wauodz"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_candidate_j55mauem77"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker"), (NEW."edition", NEW."cik", NEW."ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_candidate_j55mauem77"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_carried_in_sqavwtizc3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_carried_in_sqavwtizc3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_claim_x4m562venp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."holder"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."holder")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_claim_x4m562venp"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CoverCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CoverCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."shares"), (NEW."refresh", NEW."cik", NEW."end", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CoverCount) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_decided_te6plvsq2m"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."at", OLD."edition", OLD."refresh", OLD."total", OLD."solve", OLD."verdict", OLD."standings", OLD."purchases", OLD."sales"), (NEW."day", NEW."at", NEW."edition", NEW."refresh", NEW."total", NEW."solve", NEW."verdict", NEW."standings", NEW."purchases", NEW."sales")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_decided_te6plvsq2m"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_decision_mawyt3oikj"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."gamma", OLD."kappa", OLD."covariance_window", OLD."cliff_from", OLD."basis_value", OLD."carry_discount", OLD."gain_flow"), (NEW."edition", NEW."gamma", NEW."kappa", NEW."covariance_window", NEW."cliff_from", NEW."basis_value", NEW."carry_discount", NEW."gain_flow")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_decision_mawyt3oikj"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_depositary_3bralf7f6r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."ordinary_per_receipt", OLD."reason"), (NEW."edition", NEW."ticker", NEW."ordinary_per_receipt", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_depositary_3bralf7f6r"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_dividends_xsep4ww2hs"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_dividends_xsep4ww2hs"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_edition_xonsomhw6h"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."made", OLD."from", OLD."note"), (NEW."edition", NEW."made", NEW."from", NEW."note")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_edition_xonsomhw6h"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_event_f6h6j2b3ia"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."kind"), (NEW."tick", NEW."seq", NEW."kind")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_event_f6h6j2b3ia"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_fetched_ylquhqbw6p"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik"), (NEW."refresh", NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_fetched_ylquhqbw6p"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_finished_6ectx42ybf"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."outcome"), (NEW."at", NEW."outcome")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_finished_6ectx42ybf"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."intensity", OLD."reason"), (NEW."edition", NEW."ticker", NEW."intensity", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."shares", OLD."as_of", OLD."reason"), (NEW."edition", NEW."ticker", NEW."shares", NEW."as_of", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_held_2shfztohb2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."gate", OLD."line"), (NEW."day", NEW."gate", NEW."line")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_held_2shfztohb2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_identity_zfbl4chbaf"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."primary_ticker"), (NEW."edition", NEW."cik", NEW."primary_ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_identity_zfbl4chbaf"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_index_rule_jibu4flb5r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."size", OLD."enter", OLD."stay", OLD."buffer", OLD."persist", OLD."rank_window"), (NEW."edition", NEW."size", NEW."enter", NEW."stay", NEW."buffer", NEW."persist", NEW."rank_window")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_index_rule_jibu4flb5r"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."made", OLD."ticker", OLD."dollars", OLD."ipo"), (NEW."cik", NEW."made", NEW."ticker", NEW."dollars", NEW."ipo")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_issuer_cixbkaioqy"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"(ROW(OLD."cik"), ROW(NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_issuer_cixbkaioqy"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_law_i5pdmuy3so"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."year", OLD."long_term_after", OLD."ordinary_taxable", OLD."long_term_top", OLD."ordinary", OLD."niit", OLD."long_term_low", OLD."long_term_high", OLD."loss_offset", OLD."safe_harbor"), (NEW."edition", NEW."year", NEW."long_term_after", NEW."ordinary_taxable", NEW."long_term_top", NEW."ordinary", NEW."niit", NEW."long_term_low", NEW."long_term_high", NEW."loss_offset", NEW."safe_harbor")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_law_i5pdmuy3so"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_listing_d3ujigpacp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker", OLD."shares", OLD."price", OLD."intensity"), (NEW."edition", NEW."cik", NEW."ticker", NEW."shares", NEW."price", NEW."intensity")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_listing_d3ujigpacp"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_lot_mx4rl5jkjr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."id", OLD."cik", OLD."opened", OLD."opening"), (NEW."id", NEW."cik", NEW."opened", NEW."opening")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_lot_mx4rl5jkjr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_mailed_btpilxes2h"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."mail", OLD."at"), (NEW."on", NEW."mail", NEW."at")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_mailed_btpilxes2h"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_names_dk64exu23b"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."shares"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_names_dk64exu23b"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_operations_ej3emeetea"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."max_sold_share", OLD."max_sale_share", OLD."quote_freshness_seconds", OLD."max_spread", OLD."max_membership_changes_per_week"), (NEW."edition", NEW."max_sold_share", NEW."max_sale_share", NEW."quote_freshness_seconds", NEW."max_spread", NEW."max_membership_changes_per_week")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_operations_ej3emeetea"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_paired_gq36rhxuoa"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."broker_lot"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."broker_lot")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_paired_gq36rhxuoa"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_part_e4eehy3nhv"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lots"), (NEW."day", NEW."cik", NEW."part", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_part_e4eehy3nhv"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_placed_5qbmtsb62t"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."order", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."order", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_placed_5qbmtsb62t"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."dollars", OLD."mid"), (NEW."day", NEW."cik", NEW."dollars", NEW."mid")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_concept_gixecil22s"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."concept"), (NEW."edition", NEW."cik", NEW."concept")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_rd_concept_gixecil22s"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."sentence", OLD."concepts"), (NEW."edition", NEW."cik", NEW."sentence", NEW."concepts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."to"), (NEW."edition", NEW."to")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_refresh_zrujtk6hx2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."fetched"), (NEW."refresh", NEW."fetched")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_refresh_zrujtk6hx2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_refused_cdquado3hh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."refusal"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."refusal")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_refused_cdquado3hh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_relief_egup6jvodg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."cik", OLD."day", OLD."shares"), (NEW."tick", NEW."seq", NEW."lot", NEW."cik", NEW."day", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_relief_egup6jvodg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_roth_fr3hbyoh56"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."as_of", OLD."dollars"), (NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_roth_fr3hbyoh56"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_run_u7mxkh2du2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."day"), (NEW."at", NEW."day")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_run_u7mxkh2du2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sale_6hzq3ms4xq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."reason", OLD."mid", OLD."parts"), (NEW."day", NEW."cik", NEW."reason", NEW."mid", NEW."parts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sale_6hzq3ms4xq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sender_5o6wcazuem"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."from", OLD."recipients"), (NEW."edition", NEW."from", NEW."recipients")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sender_5o6wcazuem"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sold_6sewfvfxzi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."order", OLD."day", OLD."cik", OLD."price", OLD."notional", OLD."fees", OLD."lots"), (NEW."tick", NEW."seq", NEW."order", NEW."day", NEW."cik", NEW."price", NEW."notional", NEW."fees", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sold_6sewfvfxzi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."start", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."start", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_split_nc7hom33ac"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."day", OLD."cik", OLD."issued", OLD."surrendered"), (NEW."tick", NEW."seq", NEW."day", NEW."cik", NEW."issued", NEW."surrendered")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_split_nc7hom33ac"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_stated_i5lbih4m22"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_stated_i5lbih4m22"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_stood_zf27htekel"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."standing"), (NEW."day", NEW."cik", NEW."standing")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_stood_zf27htekel"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_target_5h7ij4qoe4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."weight"), (NEW."day", NEW."cik", NEW."weight")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_target_5h7ij4qoe4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_tick_lgzvhszyyg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."events"), (NEW."at", NEW."events")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_tick_lgzvhszyyg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_trading_jwwlcpvs72"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."live"), (NEW."edition", NEW."live")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_trading_jwwlcpvs72"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(WeightedCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(WeightedCount) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."end", OLD."shares"), (NEW."refresh", NEW."cik", NEW."end", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(WeightedCount) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_withheld_dmrpklwxic"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_withheld_dmrpklwxic"() FROM PUBLIC;

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."adopted"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_adopted_ujsufzylea"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."adopted"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_adopted_ujsufzylea"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."bought"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_bought_pm44wauodz"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."bought"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_bought_pm44wauodz"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."carried_in"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_carried_in_sqavwtizc3"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."carried_in"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_carried_in_sqavwtizc3"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."dividends"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_dividends_xsep4ww2hs"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."dividends"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_dividends_xsep4ww2hs"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."event"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_event_f6h6j2b3ia"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."event"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_event_f6h6j2b3ia"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."ipo_request"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."ipo_request"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_ipo_request_4dvh43qnt7"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."issuer"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_issuer_cixbkaioqy"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."issuer"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_issuer_cixbkaioqy"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."last_year_tax"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."last_year_tax"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_last_year_tax_sejheyqyia"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."lot"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_lot_mx4rl5jkjr"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."lot"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_lot_mx4rl5jkjr"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."realized_outside"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."realized_outside"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_realized_outside_fbuzgb2zoo"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."relief"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_relief_egup6jvodg"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."relief"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_relief_egup6jvodg"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."roth"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_roth_fr3hbyoh56"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."roth"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_roth_fr3hbyoh56"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."sold"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sold_6sewfvfxzi"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."sold"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sold_6sewfvfxzi"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."split"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_split_nc7hom33ac"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."split"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_split_nc7hom33ac"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."tick"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_tick_lgzvhszyyg"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."tick"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_tick_lgzvhszyyg"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."withheld"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_withheld_dmrpklwxic"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."withheld"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_withheld_dmrpklwxic"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."alerts"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_alerts_pifaird6kb"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."alerts"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_alerts_pifaird6kb"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."alias"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_alias_4c7wl4mnmb"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."alias"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_alias_4c7wl4mnmb"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."candidate"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_candidate_j55mauem77"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."candidate"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_candidate_j55mauem77"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."decision"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_decision_mawyt3oikj"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."decision"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_decision_mawyt3oikj"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."depositary"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_depositary_3bralf7f6r"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."depositary"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_depositary_3bralf7f6r"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."edition"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_edition_xonsomhw6h"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."edition"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_edition_xonsomhw6h"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."hand_intensity"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."hand_intensity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_hand_intensity_hbyauqj3bi"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."hand_shares"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."hand_shares"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_hand_shares_xw54lfpk5r"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."identity"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_identity_zfbl4chbaf"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."identity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_identity_zfbl4chbaf"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."index_rule"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_index_rule_jibu4flb5r"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."index_rule"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_index_rule_jibu4flb5r"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."law"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_law_i5pdmuy3so"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."law"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_law_i5pdmuy3so"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."listing"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_listing_d3ujigpacp"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."listing"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_listing_d3ujigpacp"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."operations"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_operations_ej3emeetea"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."operations"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_operations_ej3emeetea"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."rd_concept"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_rd_concept_gixecil22s"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."rd_concept"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_rd_concept_gixecil22s"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."rd_override"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."rd_override"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_rd_override_2gwksu3qgl"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."recipient"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."recipient"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_recipient_pv5fjfo5ee"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."sender"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sender_5o6wcazuem"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."sender"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sender_5o6wcazuem"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."trading"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_trading_jwwlcpvs72"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."trading"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_trading_jwwlcpvs72"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."awaiting"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."awaiting"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_awaiting_tpddyg4h5b"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."claim"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_claim_x4m562venp"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."claim"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_claim_x4m562venp"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."decided"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_decided_te6plvsq2m"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."decided"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_decided_te6plvsq2m"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."finished"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_finished_6ectx42ybf"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."finished"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_finished_6ectx42ybf"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."held"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_held_2shfztohb2"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."held"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_held_2shfztohb2"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."mailed"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_mailed_btpilxes2h"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."mailed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_mailed_btpilxes2h"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."names"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_names_dk64exu23b"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."names"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_names_dk64exu23b"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."paired"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_paired_gq36rhxuoa"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."paired"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_paired_gq36rhxuoa"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."part"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_part_e4eehy3nhv"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."part"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_part_e4eehy3nhv"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."placed"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_placed_5qbmtsb62t"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."placed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_placed_5qbmtsb62t"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."purchase"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."purchase"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_purchase_fhr6z2qpdz"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."refused"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_refused_cdquado3hh"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."refused"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_refused_cdquado3hh"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."run"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_run_u7mxkh2du2"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."run"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_run_u7mxkh2du2"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."sale"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sale_6hzq3ms4xq"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."sale"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sale_6hzq3ms4xq"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."stood"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_stood_zf27htekel"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."stood"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_stood_zf27htekel"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."target"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_target_5h7ij4qoe4"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."target"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_target_5h7ij4qoe4"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."annual_intensity"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."annual_intensity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_annual_intensity_g2kbaqg57y"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."cover_count"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."cover_count"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_cover_count_roqgbfcpiz"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."fetched"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_fetched_ylquhqbw6p"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."fetched"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_fetched_ylquhqbw6p"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."refresh"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_refresh_zrujtk6hx2"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."refresh"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_refresh_zrujtk6hx2"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."spanned"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."spanned"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_spanned_ybd6tjj3u4"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."stated"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_stated_i5lbih4m22"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."stated"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_stated_i5lbih4m22"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."weighted_count"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."weighted_count"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_weighted_count_bvnyfwoavg"();

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_gghix62rda"("config"."__delta_news_client_secret_png6r6qw6q"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write adds to ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_5hoayuqszk"() IS 'row probe of ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_qmofsirvnd"("config"."__delta_olds_grant_d7vohfgnzx"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_gpohikgix5"("config"."__delta_olds_grant_d7vohfgnzx"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_grant_i2ki6dp2hi"() IS 'row probe of Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_3ik7tr4q3m"("config"."__delta_news_granted_scope_esg2zsvppr"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write adds to GrantedScope';

COMMENT ON FUNCTION "config"."__probe_granted_scope_jtdznxyzpg"() IS 'row probe of GrantedScope';

COMMENT ON FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_closxl6awd"("config"."__delta_news_relief_g6bxweyg7v"[]) IS 'the rule judge''s block of rule check SoldAfterOpening of RelievedLot over the rows a write adds to Relief';

COMMENT ON FUNCTION "config"."__judge_adopted_in_event_6s326n6nvn"("config"."__delta_news_adopted_caz3vo44x3"[]) IS 'the rule judge''s block of rule Adopted(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Adopted") over the rows a write adds to Adopted';

COMMENT ON FUNCTION "config"."__judge_bought_in_event_gqlcruc3jf"("config"."__delta_news_bought_ijofamehgv"[]) IS 'the rule judge''s block of rule Bought(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Bought") over the rows a write adds to Bought';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_purchase_vu6cn6cj4s"("config"."__delta_news_claim_czgvw3rer2"[]) IS 'the rule judge''s block of rule Claim(on, cik) where Logic.eq(side, "buy") in Purchase(day, cik) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_part_7ie326qsgo"("config"."__delta_news_claim_czgvw3rer2"[]) IS 'the rule judge''s block of rule Claim(on, cik, part) where Logic.eq(side, "sell") in Part(day, cik, part) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_adopted_idsnepmvbw"("config"."__delta_news_event_qq6gc4hi6t"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Adopted") in Adopted(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_bought_kpifut5oeg"("config"."__delta_news_event_qq6gc4hi6t"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Bought") in Bought(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_sold_24ia7jkgbi"("config"."__delta_news_event_qq6gc4hi6t"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Sold") in Sold(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_split_4m6hlg56gn"("config"."__delta_news_event_qq6gc4hi6t"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Split") in Split(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_sold_in_event_44inv6xpis"("config"."__delta_news_sold_f6u3b6sbpr"[]) IS 'the rule judge''s block of rule Sold(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Sold") over the rows a write adds to Sold';

COMMENT ON FUNCTION "config"."__judge_split_in_event_6mqhaywlos"("config"."__delta_news_split_mlenjahayh"[]) IS 'the rule judge''s block of rule Split(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Split") over the rows a write adds to Split';

COMMENT ON FUNCTION "config"."__judge_net_adopted_2t6q2fkxxb"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Adopted the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_adopted_tne7sl3yhw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Adopted and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_bought_oualha3trf"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Bought the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_bought_3zuzy6xqll"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Bought and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_claim_itunvxdgvi"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Claim the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_claim_7ldrqfdcze"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Claim and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_event_sevhaurxds"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Event the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_event_v36e2tkzpw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Event and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_relief_saurylmxbu"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Relief the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_relief_qk473wcxpl"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Relief and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_sold_o7dzld46y4"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Sold the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_sold_gpsttkwiaq"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Sold and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_split_hqtgou26sv"("pg_catalog"."tid"[], smallint[]) IS 'the netting of the deltas of Split the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_split_braseijqx4"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Split and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__sealed_decided_wcbvibjwht"() IS 'seal guard of Decided under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_held_nuhn5bsf6t"() IS 'seal guard of Held under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_names_rqol4v52uo"() IS 'seal guard of Names under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_paired_7xbzpx775n"() IS 'seal guard of Paired under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_part_ncsfdigvfh"() IS 'seal guard of Part under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_purchase_uorar33xdt"() IS 'seal guard of Purchase under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_sale_w3s3n3fau4"() IS 'seal guard of Sale under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_stood_pxvm6bzmjw"() IS 'seal guard of Stood under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_target_jhssnc3qr4"() IS 'seal guard of Target under unit DayUnit';

COMMENT ON FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"() IS 'seal guard of Alerts under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_alias_cilrpmpm46"() IS 'seal guard of Alias under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"() IS 'seal guard of Candidate under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_decision_gc7trycjdq"() IS 'seal guard of Decision under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_depositary_giwvvhihcg"() IS 'seal guard of Depositary under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_edition_pvn7gtvnhi"() IS 'seal guard of Edition under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"() IS 'seal guard of HandIntensity under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"() IS 'seal guard of HandShares under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_identity_st6vv6mze4"() IS 'seal guard of Identity under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_index_rule_qukx2edxd6"() IS 'seal guard of IndexRule under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_law_dmnneetztq"() IS 'seal guard of Law under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_listing_pc3p2p7akc"() IS 'seal guard of Listing under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_operations_th3yokoqq4"() IS 'seal guard of Operations under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"() IS 'seal guard of RdConcept under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"() IS 'seal guard of RdOverride under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_recipient_c4zrbulgao"() IS 'seal guard of Recipient under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_sender_eunkbupoao"() IS 'seal guard of Sender under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_trading_rjdvs5ddd6"() IS 'seal guard of Trading under unit EditionUnit';

COMMENT ON FUNCTION "config"."__sealed_annual_intensity_kmvmhukcs7"() IS 'seal guard of AnnualIntensity under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_cover_count_dt3bk6gq4k"() IS 'seal guard of CoverCount under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() IS 'seal guard of Fetched under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() IS 'seal guard of Refresh under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_weighted_count_35necetq6n"() IS 'seal guard of WeightedCount under unit RefreshUnit';

COMMENT ON TABLE "config"."__judge_rows_adopted_ffbov6ywak" IS 'the rule judge''s rows of Adopted';

COMMENT ON FUNCTION "config"."__judge_clear_adopted_q6bencbdve"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Adopted';

COMMENT ON TABLE "config"."__judge_rows_bought_huvasde3df" IS 'the rule judge''s rows of Bought';

COMMENT ON FUNCTION "config"."__judge_clear_bought_5z2qyxhsl7"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Bought';

COMMENT ON TABLE "config"."__judge_rows_claim_rrl32xk4mg" IS 'the rule judge''s rows of Claim';

COMMENT ON FUNCTION "config"."__judge_clear_claim_ctz23asr4b"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Claim';

COMMENT ON TABLE "config"."__judge_rows_event_atalguudv3" IS 'the rule judge''s rows of Event';

COMMENT ON FUNCTION "config"."__judge_clear_event_23pqajhmlo"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Event';

COMMENT ON TABLE "config"."__judge_rows_relief_wlqn7ocvsc" IS 'the rule judge''s rows of Relief';

COMMENT ON FUNCTION "config"."__judge_clear_relief_j5pb5xg6gc"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Relief';

COMMENT ON TABLE "config"."__judge_rows_sold_xeaxyvunqq" IS 'the rule judge''s rows of Sold';

COMMENT ON FUNCTION "config"."__judge_clear_sold_xmyl7lcx2b"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Sold';

COMMENT ON TABLE "config"."__judge_rows_split_zh5qfglzot" IS 'the rule judge''s rows of Split';

COMMENT ON FUNCTION "config"."__judge_clear_split_acz6essfmc"("pg_catalog"."tid"[]) IS 'the clearing of the rule judge''s rows of Split';

COMMENT ON TABLE "config"."__judge_log_uro3o65kty" IS 'the rule judge''s log of schema Config';

COMMENT ON CONSTRAINT "__judge_slot_cf2h5bqdzc" ON "config"."__judge_log_uro3o65kty" IS 'the slot of the rule judge''s log of schema Config';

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
