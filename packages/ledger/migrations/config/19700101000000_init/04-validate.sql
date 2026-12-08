CREATE OR REPLACE FUNCTION "config"."__recheck"() RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'SEQ_SCAN(r5@r4) NO_GATHER(r5@r4) NO_GATHER(r4@r3) NO_GATHER(r3@r2) INDEX_ONLY_SCAN(r9@r8 account.__sold_pk_hybp3qhulv) NO_GATHER(r9@r8) NO_GATHER(r8@r7) NO_GATHER(r7@r6) NO_GATHER(r2@r1) NO_GATHER(r1) SEQ_SCAN(r12@r11) NO_GATHER(r12@r11) INDEX_SCAN(r19@r18 account.__event_pk_naiipqznk3) NO_GATHER(r19@r18) NO_GATHER(r18@r17) NO_GATHER(r17@r16) NO_GATHER(r16@r15) NO_GATHER(r15@r14) NO_GATHER(r14@r13) NO_GATHER(r11@r10) NO_GATHER(r10) SEQ_SCAN(r24@r23) NO_GATHER(r24@r23) NO_GATHER(r23@r22) NO_GATHER(r22@r21) INDEX_ONLY_SCAN(r28@r27 account.__bought_pk_uuacwfwel2) NO_GATHER(r28@r27) NO_GATHER(r27@r26) NO_GATHER(r26@r25) NO_GATHER(r21@r20) NO_GATHER(r20) SEQ_SCAN(r31@r30) NO_GATHER(r31@r30) INDEX_SCAN(r38@r37 account.__event_pk_naiipqznk3) NO_GATHER(r38@r37) NO_GATHER(r37@r36) NO_GATHER(r36@r35) NO_GATHER(r35@r34) NO_GATHER(r34@r33) NO_GATHER(r33@r32) NO_GATHER(r30@r29) NO_GATHER(r29) SEQ_SCAN(r41@r40) NO_GATHER(r41@r40) INDEX_SCAN(r48@r47 account.__event_pk_naiipqznk3) NO_GATHER(r48@r47) NO_GATHER(r47@r46) NO_GATHER(r46@r45) NO_GATHER(r45@r44) NO_GATHER(r44@r43) NO_GATHER(r43@r42) NO_GATHER(r40@r39) NO_GATHER(r39) SEQ_SCAN(r53@r52) NO_GATHER(r53@r52) NO_GATHER(r52@r51) NO_GATHER(r51@r50) INDEX_ONLY_SCAN(r57@r56 account.__split_pk_qxnzjg74xz) NO_GATHER(r57@r56) NO_GATHER(r56@r55) NO_GATHER(r55@r54) NO_GATHER(r50@r49) NO_GATHER(r49) SEQ_SCAN(r62@r61) NO_GATHER(r62@r61) NO_GATHER(r61@r60) NO_GATHER(r60@r59) INDEX_ONLY_SCAN(r66@r65 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r66@r65) NO_GATHER(r65@r64) NO_GATHER(r64@r63) NO_GATHER(r59@r58) NO_GATHER(r58) SEQ_SCAN(r69@r68) NO_GATHER(r69@r68) INDEX_SCAN(r76@r75 account.__event_pk_naiipqznk3) NO_GATHER(r76@r75) NO_GATHER(r75@r74) NO_GATHER(r74@r73) NO_GATHER(r73@r72) NO_GATHER(r72@r71) NO_GATHER(r71@r70) NO_GATHER(r68@r67) NO_GATHER(r67) SEQ_SCAN(r81@r80) NO_GATHER(r81@r80) NO_GATHER(r80@r79) NO_GATHER(r79@r78) INDEX_ONLY_SCAN(r85@r84 desk.__part_pk_qvpanwjnvi) NO_GATHER(r85@r84) NO_GATHER(r84@r83) NO_GATHER(r83@r82) NO_GATHER(r78@r77) NO_GATHER(r77) SEQ_SCAN(r90@r89) NO_GATHER(r90@r89) NO_GATHER(r89@r88) NO_GATHER(r88@r87) INDEX_ONLY_SCAN(r94@r93 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r94@r93) NO_GATHER(r93@r92) NO_GATHER(r92@r91) NO_GATHER(r87@r86) NO_GATHER(r86)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c10", "r2"."c11" FROM (SELECT "r3"."c6", "r3"."c5" FROM (SELECT "r4"."c1", "r4"."c2", "r4"."c3" FROM (SELECT "r5"."kind", "r5"."seq", "r5"."tick" FROM "account"."event" AS "r5" WHERE "r5"."kind" = 2::smallint OFFSET 0::bigint) AS "r4"("c1", "c2", "c3") OFFSET 0::bigint) AS "r3"("c4", "c5", "c6") OFFSET 0::bigint) AS "r2"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r7"."c14", "r7"."c15" FROM (SELECT "r8"."c13", "r8"."c12" FROM (SELECT "r9"."seq", "r9"."tick" FROM "account"."sold" AS "r9" WHERE "r9"."tick" = "r2"."c10" AND "r9"."seq" = "r2"."c11" OFFSET 0::bigint) AS "r8"("c12", "c13") OFFSET 0::bigint) AS "r7"("c14", "c15") WHERE "r2"."c10" = "r2"."c10" AND "r2"."c11" = "r2"."c11" OFFSET 0) AS "r6"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_sold_wtar77doo6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_sold_wtar77doo6'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r10"."c22", "r10"."c23" FROM (SELECT DISTINCT "r11"."c5", "r11"."c6" FROM (SELECT "r12"."tick", "r12"."seq" FROM "account"."split" AS "r12" OFFSET 0::bigint) AS "r11"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r14"."c18", "r14"."c19" FROM (SELECT "r15"."c16", "r15"."c17" FROM (SELECT "r16"."c15", "r16"."c14" FROM (SELECT "r17"."c10", "r17"."c11", "r17"."c12" FROM (SELECT "r18"."c7", "r18"."c8", "r18"."c9" FROM (SELECT "r19"."kind", "r19"."seq", "r19"."tick" FROM "account"."event" AS "r19" WHERE "r19"."tick" = "r11"."c5" AND "r19"."seq" = "r11"."c6" AND "r19"."kind" = 3::smallint OFFSET 0::bigint) AS "r18"("c7", "c8", "c9") OFFSET 0::bigint) AS "r17"("c10", "c11", "c12") WHERE "r11"."c5" = "r11"."c5" AND "r11"."c6" = "r11"."c6" OFFSET 0::bigint) AS "r16"("c13", "c14", "c15") OFFSET 0::bigint) AS "r15"("c16", "c17") OFFSET 0::bigint) AS "r14"("c18", "c19") WHERE "r11"."c5" = "r11"."c5" AND "r11"."c6" = "r11"."c6" OFFSET 0) AS "r13"("c20", "c21"))) AS "r10"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __split_in_event_ca222clvpx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__split_in_event_ca222clvpx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r20"."c18", "r20"."c19" FROM (SELECT DISTINCT "r21"."c10", "r21"."c11" FROM (SELECT "r22"."c6", "r22"."c5" FROM (SELECT "r23"."c1", "r23"."c2", "r23"."c3" FROM (SELECT "r24"."kind", "r24"."seq", "r24"."tick" FROM "account"."event" AS "r24" WHERE "r24"."kind" = 1::smallint OFFSET 0::bigint) AS "r23"("c1", "c2", "c3") OFFSET 0::bigint) AS "r22"("c4", "c5", "c6") OFFSET 0::bigint) AS "r21"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r26"."c14", "r26"."c15" FROM (SELECT "r27"."c13", "r27"."c12" FROM (SELECT "r28"."seq", "r28"."tick" FROM "account"."bought" AS "r28" WHERE "r28"."tick" = "r21"."c10" AND "r28"."seq" = "r21"."c11" OFFSET 0::bigint) AS "r27"("c12", "c13") OFFSET 0::bigint) AS "r26"("c14", "c15") WHERE "r21"."c10" = "r21"."c10" AND "r21"."c11" = "r21"."c11" OFFSET 0) AS "r25"("c16", "c17"))) AS "r20"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_bought_jw3c5f72nx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_bought_jw3c5f72nx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r29"."c22", "r29"."c23" FROM (SELECT DISTINCT "r30"."c5", "r30"."c6" FROM (SELECT "r31"."tick", "r31"."seq" FROM "account"."adopted" AS "r31" OFFSET 0::bigint) AS "r30"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r33"."c18", "r33"."c19" FROM (SELECT "r34"."c16", "r34"."c17" FROM (SELECT "r35"."c15", "r35"."c14" FROM (SELECT "r36"."c10", "r36"."c11", "r36"."c12" FROM (SELECT "r37"."c7", "r37"."c8", "r37"."c9" FROM (SELECT "r38"."kind", "r38"."seq", "r38"."tick" FROM "account"."event" AS "r38" WHERE "r38"."tick" = "r30"."c5" AND "r38"."seq" = "r30"."c6" AND "r38"."kind" = 0::smallint OFFSET 0::bigint) AS "r37"("c7", "c8", "c9") OFFSET 0::bigint) AS "r36"("c10", "c11", "c12") WHERE "r30"."c5" = "r30"."c5" AND "r30"."c6" = "r30"."c6" OFFSET 0::bigint) AS "r35"("c13", "c14", "c15") OFFSET 0::bigint) AS "r34"("c16", "c17") OFFSET 0::bigint) AS "r33"("c18", "c19") WHERE "r30"."c5" = "r30"."c5" AND "r30"."c6" = "r30"."c6" OFFSET 0) AS "r32"("c20", "c21"))) AS "r29"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __adopted_in_event_23iqg4ictd is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__adopted_in_event_23iqg4ictd'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r39"."c22", "r39"."c23" FROM (SELECT DISTINCT "r40"."c5", "r40"."c6" FROM (SELECT "r41"."tick", "r41"."seq" FROM "account"."sold" AS "r41" OFFSET 0::bigint) AS "r40"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r43"."c18", "r43"."c19" FROM (SELECT "r44"."c16", "r44"."c17" FROM (SELECT "r45"."c15", "r45"."c14" FROM (SELECT "r46"."c10", "r46"."c11", "r46"."c12" FROM (SELECT "r47"."c7", "r47"."c8", "r47"."c9" FROM (SELECT "r48"."kind", "r48"."seq", "r48"."tick" FROM "account"."event" AS "r48" WHERE "r48"."tick" = "r40"."c5" AND "r48"."seq" = "r40"."c6" AND "r48"."kind" = 2::smallint OFFSET 0::bigint) AS "r47"("c7", "c8", "c9") OFFSET 0::bigint) AS "r46"("c10", "c11", "c12") WHERE "r40"."c5" = "r40"."c5" AND "r40"."c6" = "r40"."c6" OFFSET 0::bigint) AS "r45"("c13", "c14", "c15") OFFSET 0::bigint) AS "r44"("c16", "c17") OFFSET 0::bigint) AS "r43"("c18", "c19") WHERE "r40"."c5" = "r40"."c5" AND "r40"."c6" = "r40"."c6" OFFSET 0) AS "r42"("c20", "c21"))) AS "r39"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __sold_in_event_w57gzplxym is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__sold_in_event_w57gzplxym'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r49"."c18", "r49"."c19" FROM (SELECT DISTINCT "r50"."c10", "r50"."c11" FROM (SELECT "r51"."c6", "r51"."c5" FROM (SELECT "r52"."c1", "r52"."c2", "r52"."c3" FROM (SELECT "r53"."kind", "r53"."seq", "r53"."tick" FROM "account"."event" AS "r53" WHERE "r53"."kind" = 3::smallint OFFSET 0::bigint) AS "r52"("c1", "c2", "c3") OFFSET 0::bigint) AS "r51"("c4", "c5", "c6") OFFSET 0::bigint) AS "r50"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r55"."c14", "r55"."c15" FROM (SELECT "r56"."c13", "r56"."c12" FROM (SELECT "r57"."seq", "r57"."tick" FROM "account"."split" AS "r57" WHERE "r57"."tick" = "r50"."c10" AND "r57"."seq" = "r50"."c11" OFFSET 0::bigint) AS "r56"("c12", "c13") OFFSET 0::bigint) AS "r55"("c14", "c15") WHERE "r50"."c10" = "r50"."c10" AND "r50"."c11" = "r50"."c11" OFFSET 0) AS "r54"("c16", "c17"))) AS "r49"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_split_bli7arvqex is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_split_bli7arvqex'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r58"."c18", "r58"."c19" FROM (SELECT DISTINCT "r59"."c10", "r59"."c11" FROM (SELECT "r60"."c6", "r60"."c5" FROM (SELECT "r61"."c1", "r61"."c2", "r61"."c3" FROM (SELECT "r62"."kind", "r62"."seq", "r62"."tick" FROM "account"."event" AS "r62" WHERE "r62"."kind" = 0::smallint OFFSET 0::bigint) AS "r61"("c1", "c2", "c3") OFFSET 0::bigint) AS "r60"("c4", "c5", "c6") OFFSET 0::bigint) AS "r59"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r64"."c14", "r64"."c15" FROM (SELECT "r65"."c13", "r65"."c12" FROM (SELECT "r66"."seq", "r66"."tick" FROM "account"."adopted" AS "r66" WHERE "r66"."tick" = "r59"."c10" AND "r66"."seq" = "r59"."c11" OFFSET 0::bigint) AS "r65"("c12", "c13") OFFSET 0::bigint) AS "r64"("c14", "c15") WHERE "r59"."c10" = "r59"."c10" AND "r59"."c11" = "r59"."c11" OFFSET 0) AS "r63"("c16", "c17"))) AS "r58"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_adopted_zjgq7kfub5 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_adopted_zjgq7kfub5'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r67"."c22", "r67"."c23" FROM (SELECT DISTINCT "r68"."c5", "r68"."c6" FROM (SELECT "r69"."tick", "r69"."seq" FROM "account"."bought" AS "r69" OFFSET 0::bigint) AS "r68"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r71"."c18", "r71"."c19" FROM (SELECT "r72"."c16", "r72"."c17" FROM (SELECT "r73"."c15", "r73"."c14" FROM (SELECT "r74"."c10", "r74"."c11", "r74"."c12" FROM (SELECT "r75"."c7", "r75"."c8", "r75"."c9" FROM (SELECT "r76"."kind", "r76"."seq", "r76"."tick" FROM "account"."event" AS "r76" WHERE "r76"."tick" = "r68"."c5" AND "r76"."seq" = "r68"."c6" AND "r76"."kind" = 1::smallint OFFSET 0::bigint) AS "r75"("c7", "c8", "c9") OFFSET 0::bigint) AS "r74"("c10", "c11", "c12") WHERE "r68"."c5" = "r68"."c5" AND "r68"."c6" = "r68"."c6" OFFSET 0::bigint) AS "r73"("c13", "c14", "c15") OFFSET 0::bigint) AS "r72"("c16", "c17") OFFSET 0::bigint) AS "r71"("c18", "c19") WHERE "r68"."c5" = "r68"."c5" AND "r68"."c6" = "r68"."c6" OFFSET 0) AS "r70"("c20", "c21"))) AS "r67"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __bought_in_event_k3aw6sfdx2 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__bought_in_event_k3aw6sfdx2'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r77"."c25", "r77"."c26", "r77"."c27" FROM (SELECT DISTINCT "r78"."c13", "r78"."c14", "r78"."c15" FROM (SELECT "r79"."c6", "r79"."c5", "r79"."c7" FROM (SELECT "r80"."c1", "r80"."c2", "r80"."c3", "r80"."c4" FROM (SELECT "r81"."cik", "r81"."on", "r81"."part", "r81"."side" FROM "desk"."claim" AS "r81" WHERE "r81"."side" = 1::smallint OFFSET 0::bigint) AS "r80"("c1", "c2", "c3", "c4") OFFSET 0::bigint) AS "r79"("c5", "c6", "c7", "c8") OFFSET 0::bigint) AS "r78"("c13", "c14", "c15") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r83"."c19", "r83"."c20", "r83"."c21" FROM (SELECT "r84"."c17", "r84"."c16", "r84"."c18" FROM (SELECT "r85"."cik", "r85"."day", "r85"."part" FROM "desk"."part" AS "r85" WHERE "r85"."day" = "r78"."c13" AND "r85"."cik" = "r78"."c14" AND "r85"."part" = "r78"."c15" OFFSET 0::bigint) AS "r84"("c16", "c17", "c18") OFFSET 0::bigint) AS "r83"("c19", "c20", "c21") WHERE "r78"."c13" = "r78"."c13" AND "r78"."c14" = "r78"."c14" AND "r78"."c15" = "r78"."c15" OFFSET 0) AS "r82"("c22", "c23", "c24"))) AS "r77"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_part_tdaxyoigjw is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_part_tdaxyoigjw'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r86"."c18", "r86"."c19" FROM (SELECT DISTINCT "r87"."c10", "r87"."c11" FROM (SELECT "r88"."c5", "r88"."c4" FROM (SELECT "r89"."c1", "r89"."c2", "r89"."c3" FROM (SELECT "r90"."cik", "r90"."on", "r90"."side" FROM "desk"."claim" AS "r90" WHERE "r90"."side" = 0::smallint OFFSET 0::bigint) AS "r89"("c1", "c2", "c3") OFFSET 0::bigint) AS "r88"("c4", "c5", "c6") OFFSET 0::bigint) AS "r87"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r92"."c14", "r92"."c15" FROM (SELECT "r93"."c13", "r93"."c12" FROM (SELECT "r94"."cik", "r94"."day" FROM "desk"."purchase" AS "r94" WHERE "r94"."day" = "r87"."c10" AND "r94"."cik" = "r87"."c11" OFFSET 0::bigint) AS "r93"("c12", "c13") OFFSET 0::bigint) AS "r92"("c14", "c15") WHERE "r87"."c10" = "r87"."c10" AND "r87"."c11" = "r87"."c11" OFFSET 0) AS "r91"("c16", "c17"))) AS "r86"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_purchase_73whdn46sq is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_purchase_73whdn46sq'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__recheck"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_wuq3vbgism"("__delta_news_client_secret_fb5o3cbsvh" "config"."__delta_news_client_secret_fb5o3cbsvh"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r3@r2) SEQ_SCAN(r5@r4) NO_GATHER(r5@r4) NO_GATHER(r2@r1) NO_GATHER(r1) INDEX_ONLY_SCAN(r9@r8 account.__client_secret_pk_h2abpziyxv) NO_GATHER(r9@r8) JOIN_ORDER(r7@r6 r8@r6) NESTED_LOOP_PLAIN(r8@r6) NO_GATHER(r7@r6) NO_GATHER(r8@r6)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c7" FROM (SELECT DISTINCT "r2"."c1" FROM (SELECT "r3"."c2" FROM "pg_catalog"."unnest"("__delta_news_client_secret_fb5o3cbsvh") AS "r3"("c1", "c2") OFFSET 0::bigint) AS "r2"("c1") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r5"."server" FROM "account"."grant" AS "r5" WHERE "r5"."server" = "r2"."c1" OFFSET 0) AS "r4"("c6"))) AS "r1"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_client_secret_fb5o3cbsvh") AS "r7" CROSS JOIN LATERAL (SELECT "r9"."server" FROM "account"."client_secret" AS "r9" WHERE "r9"."server" = "r7"."server" LIMIT 1) AS "r8"("server") OFFSET 0::bigint) AS "r6") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_c3bb3ohbm5'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'client_secret'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_wuq3vbgism"("config"."__delta_news_client_secret_fb5o3cbsvh"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_q666v54xhv"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_client_secret_fb5o3cbsvh" "config"."__delta_news_client_secret_fb5o3cbsvh"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_fb5o3cbsvh"), '{}'::"config"."__delta_news_client_secret_fb5o3cbsvh"[]) INTO "__delta_news_client_secret_fb5o3cbsvh"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."secret", NEW."server", 1::smallint)::"config"."__delta_news_client_secret_fb5o3cbsvh"), '{}'::"config"."__delta_news_client_secret_fb5o3cbsvh"[]) INTO "__delta_news_client_secret_fb5o3cbsvh"; ELSE "__delta_news_client_secret_fb5o3cbsvh" := '{}'::"config"."__delta_news_client_secret_fb5o3cbsvh"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_client_secret_fb5o3cbsvh" := '{}'::"config"."__delta_news_client_secret_fb5o3cbsvh"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_client_secret_fb5o3cbsvh") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_wuq3vbgism"("__delta_news_client_secret_fb5o3cbsvh"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_q666v54xhv"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_mtlwtgjefq"("__delta_olds_grant_bqs234dojf" "config"."__delta_olds_grant_bqs234dojf"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r4@r3) NO_GATHER(r3@r2) SEQ_SCAN(r7@r6) NO_GATHER(r7@r6) NO_GATHER(r6@r5) JOIN_ORDER(r2@r1 r5@r1) NESTED_LOOP_PLAIN(r5@r1) NO_GATHER(r2@r1) NO_GATHER(r5@r1) SEQ_SCAN(r9@r8) NO_GATHER(r9@r8) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c13" FROM (SELECT "r2"."c5" FROM (SELECT DISTINCT "r3"."c4" FROM (SELECT "r4"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_bqs234dojf") AS "r4"("c1", "c2", "c3", "c4") OFFSET 0) AS "r3"("c4")) AS "r2"("c5") CROSS JOIN LATERAL (SELECT "r6"."c10" FROM LATERAL (SELECT true FROM "account"."client_secret" AS "r7" WHERE "r7"."server" = "r2"."c5" LIMIT 1) AS "r6"("c10") OFFSET 0) AS "r5"("c10") OFFSET 0) AS "r1"("c13") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "account"."grant" AS "r9" WHERE "r9"."server" = "r1"."c13" LIMIT 1) AS "r8"("c19"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_c3bb3ohbm5'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_mtlwtgjefq"("config"."__delta_olds_grant_bqs234dojf"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_w5nhbxjdha"("__delta_olds_grant_bqs234dojf" "config"."__delta_olds_grant_bqs234dojf"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r5@r4) NO_GATHER(r4@r3) SEQ_SCAN(r8@r7) NO_GATHER(r8@r7) NO_GATHER(r7@r6) JOIN_ORDER(r3@r2 r6@r2) NESTED_LOOP_PLAIN(r6@r2) NO_GATHER(r3@r2) NO_GATHER(r6@r2) SEQ_SCAN(r10@r9) NO_GATHER(r10@r9) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25" FROM (SELECT DISTINCT "r2"."c14" FROM (SELECT "r3"."c5" FROM (SELECT DISTINCT "r4"."c4" FROM (SELECT "r5"."c4" FROM "pg_catalog"."unnest"("__delta_olds_grant_bqs234dojf") AS "r5"("c1", "c2", "c3", "c4") OFFSET 0) AS "r4"("c4")) AS "r3"("c5") CROSS JOIN LATERAL (SELECT "r7"."c11" FROM LATERAL (SELECT true FROM "account"."granted_scope" AS "r8" WHERE "r8"."server" = "r3"."c5" LIMIT 1) AS "r7"("c11") OFFSET 0) AS "r6"("c11") OFFSET 0) AS "r2"("c14") WHERE NOT EXISTS (SELECT 1 FROM (SELECT true FROM "account"."grant" AS "r10" WHERE "r10"."server" = "r2"."c14" LIMIT 1) AS "r9"("c20"))) AS "r1"("c25")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_qs5ym4wjfa'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'grant'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_w5nhbxjdha"("config"."__delta_olds_grant_bqs234dojf"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_grant_n7snccvibt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_olds_grant_bqs234dojf" "config"."__delta_olds_grant_bqs234dojf"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN "__delta_olds_grant_bqs234dojf" := '{}'::"config"."__delta_olds_grant_bqs234dojf"[]; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF ROW(OLD."server") <> ROW(NEW."server") THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_bqs234dojf"), '{}'::"config"."__delta_olds_grant_bqs234dojf"[]) INTO "__delta_olds_grant_bqs234dojf"; ELSE "__delta_olds_grant_bqs234dojf" := '{}'::"config"."__delta_olds_grant_bqs234dojf"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((OLD."client", OLD."issuer", OLD."refresh", OLD."server")::"config"."__delta_olds_grant_bqs234dojf"), '{}'::"config"."__delta_olds_grant_bqs234dojf"[]) INTO "__delta_olds_grant_bqs234dojf"; END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_bqs234dojf") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_w5nhbxjdha"("__delta_olds_grant_bqs234dojf"); END IF;
  IF "pg_catalog"."cardinality"("__delta_olds_grant_bqs234dojf") > 0 THEN PERFORM "config"."__probe_client_secret_in_grant_mtlwtgjefq"("__delta_olds_grant_bqs234dojf"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_grant_n7snccvibt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_fmwe4p2lyo"("__delta_news_granted_scope_u5oxykqtnt" "config"."__delta_news_granted_scope_u5oxykqtnt"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r3@r2) SEQ_SCAN(r5@r4) NO_GATHER(r5@r4) NO_GATHER(r2@r1) NO_GATHER(r1) INDEX_ONLY_SCAN(r9@r8 account.__granted_scope_pk_eldfa6rl2y) NO_GATHER(r9@r8) JOIN_ORDER(r7@r6 r8@r6) NESTED_LOOP_PLAIN(r8@r6) NO_GATHER(r7@r6) NO_GATHER(r8@r6)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c7" FROM (SELECT DISTINCT "r2"."c1" FROM (SELECT "r3"."c2" FROM "pg_catalog"."unnest"("__delta_news_granted_scope_u5oxykqtnt") AS "r3"("c1", "c2") OFFSET 0::bigint) AS "r2"("c1") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r5"."server" FROM "account"."grant" AS "r5" WHERE "r5"."server" = "r2"."c1" OFFSET 0) AS "r4"("c6"))) AS "r1"("c7")) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_granted_scope_u5oxykqtnt") AS "r7" CROSS JOIN LATERAL (SELECT "r9"."scope", "r9"."server" FROM "account"."granted_scope" AS "r9" WHERE "r9"."server" = "r7"."server" AND "r9"."scope" = "r7"."scope" LIMIT 1) AS "r8"("scope", "server") OFFSET 0::bigint) AS "r6") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_qs5ym4wjfa'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'granted_scope'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_fmwe4p2lyo"("config"."__delta_news_granted_scope_u5oxykqtnt"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_vxtt5dycxm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_granted_scope_u5oxykqtnt" "config"."__delta_news_granted_scope_u5oxykqtnt"[];
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_u5oxykqtnt"), '{}'::"config"."__delta_news_granted_scope_u5oxykqtnt"[]) INTO "__delta_news_granted_scope_u5oxykqtnt"; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN IF (OLD."server", OLD."scope") <> (NEW."server", NEW."scope") THEN SELECT COALESCE("pg_catalog"."array_agg"((NEW."scope", NEW."server", 1::smallint)::"config"."__delta_news_granted_scope_u5oxykqtnt"), '{}'::"config"."__delta_news_granted_scope_u5oxykqtnt"[]) INTO "__delta_news_granted_scope_u5oxykqtnt"; ELSE "__delta_news_granted_scope_u5oxykqtnt" := '{}'::"config"."__delta_news_granted_scope_u5oxykqtnt"[]; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN "__delta_news_granted_scope_u5oxykqtnt" := '{}'::"config"."__delta_news_granted_scope_u5oxykqtnt"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_granted_scope_u5oxykqtnt") > 0 THEN PERFORM "config"."__probe_granted_scope_in_grant_fmwe4p2lyo"("__delta_news_granted_scope_u5oxykqtnt"); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_vxtt5dycxm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_in_event_uekmezmdcn"("__delta_news_adopted_giddh4vzmv" "config"."__delta_news_adopted_giddh4vzmv"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c7", "r2"."c5" FROM "pg_catalog"."unnest"("__delta_news_adopted_giddh4vzmv") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c7" AND "r4"."seq" = "r2"."c5" AND "r4"."kind" = 0::smallint OFFSET 0) AS "r3"("c20", "c21"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_adopted_in_event_m7yh2qork7'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'adopted'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_in_event_uekmezmdcn"("config"."__delta_news_adopted_giddh4vzmv"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_in_event_qkocuamjj4"("__delta_news_bought_7vlsgbvn7i" "config"."__delta_news_bought_7vlsgbvn7i"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c8", "r2"."c6" FROM "pg_catalog"."unnest"("__delta_news_bought_7vlsgbvn7i") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c8" AND "r4"."seq" = "r2"."c6" AND "r4"."kind" = 1::smallint OFFSET 0) AS "r3"("c20", "c21"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_bought_in_event_5a5spsbcgl'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'bought'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_in_event_qkocuamjj4"("config"."__delta_news_bought_7vlsgbvn7i"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_purchase_vbibvrqprz"("__selection_news_claim_4bkexqenq4" "config"."__delta_news_claim_lw6327gkbx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1" FROM "pg_catalog"."unnest"("__selection_news_claim_4bkexqenq4") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day", "r4"."cik" FROM "desk"."purchase" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_purchase_pjacc7zl57'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_purchase_vbibvrqprz"("config"."__delta_news_claim_lw6327gkbx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_part_wtry2m3afz"("__selection_news_claim_gdr2foxcco" "config"."__delta_news_claim_lw6327gkbx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__part_pk_qvpanwjnvi) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c25", "r1"."c26", "r1"."c27" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1", "r2"."c4" FROM "pg_catalog"."unnest"("__selection_news_claim_gdr2foxcco") AS "r2"("c1", "c2", "c3", "c4", "c5") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day", "r4"."cik", "r4"."part" FROM "desk"."part" AS "r4" WHERE "r4"."day" = "r2"."c3" AND "r4"."cik" = "r2"."c1" AND "r4"."part" = "r2"."c4" OFFSET 0) AS "r3"("c22", "c23", "c24"))) AS "r1"("c25", "c26", "c27")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_part_tukkryugfk'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_part_wtry2m3afz"("config"."__delta_news_claim_lw6327gkbx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_adopted_vupxw3jjk5"("__selection_news_event_zvy6pzqs4j" "config"."__delta_news_event_fcab3zrn6c"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_zvy6pzqs4j") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."adopted" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_adopted_ao2emgimws'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_adopted_vupxw3jjk5"("config"."__delta_news_event_fcab3zrn6c"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_bought_nn5vot2pvh"("__selection_news_event_7moj6kbmqz" "config"."__delta_news_event_fcab3zrn6c"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__bought_pk_uuacwfwel2) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_7moj6kbmqz") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."bought" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_bought_nfifsiqp7t'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_bought_nn5vot2pvh"("config"."__delta_news_event_fcab3zrn6c"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_sold_ah3jb6tx3n"("__selection_news_event_lm7y57aq34" "config"."__delta_news_event_fcab3zrn6c"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_lm7y57aq34") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_sold_rjyylpz26w'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_sold_ah3jb6tx3n"("config"."__delta_news_event_fcab3zrn6c"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_split_e77xztr37u"("__selection_news_event_lsx4c4mbbl" "config"."__delta_news_event_fcab3zrn6c"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__split_pk_qxnzjg74xz) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c18", "r1"."c19" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_lsx4c4mbbl") AS "r2"("c1", "c2", "c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."split" AS "r4" WHERE "r4"."tick" = "r2"."c3" AND "r4"."seq" = "r2"."c2" OFFSET 0) AS "r3"("c16", "c17"))) AS "r1"("c18", "c19")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_split_pfgazg7tfv'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_split_e77xztr37u"("config"."__delta_news_event_fcab3zrn6c"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_in_event_asznvgip2v"("__delta_news_sold_yoilwzggbc" "config"."__delta_news_sold_yoilwzggbc"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c8", "r2"."c7" FROM "pg_catalog"."unnest"("__delta_news_sold_yoilwzggbc") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c8" AND "r4"."seq" = "r2"."c7" AND "r4"."kind" = 2::smallint OFFSET 0) AS "r3"("c20", "c21"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_sold_in_event_6wdeuj27nt'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'sold'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_in_event_asznvgip2v"("config"."__delta_news_sold_yoilwzggbc"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_in_event_zkr5uq7mge"("__delta_news_split_f4cd2icnde" "config"."__delta_news_split_f4cd2icnde"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r2@r1) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c22", "r1"."c23" FROM (SELECT DISTINCT "r2"."c6", "r2"."c4" FROM "pg_catalog"."unnest"("__delta_news_split_f4cd2icnde") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick", "r4"."seq" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r2"."c6" AND "r4"."seq" = "r2"."c4" AND "r4"."kind" = 3::smallint OFFSET 0) AS "r3"("c20", "c21"))) AS "r1"("c22", "c23")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_split_in_event_6x52bh6vej'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'split'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_in_event_zkr5uq7mge"("config"."__delta_news_split_f4cd2icnde"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_tnfxnnisjx"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_adopted_giddh4vzmv" "config"."__delta_news_adopted_giddh4vzmv"[];
BEGIN
  IF 0::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_adopted_giddh4vzmv") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 0::smallint INTO "__delta_news_adopted_giddh4vzmv"; IF "pg_catalog"."cardinality"("__delta_news_adopted_giddh4vzmv") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8")::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM (SELECT "r5"."acquired", "r5"."cik", "r5"."cost", "r5"."lot", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_adopted_giddh4vzmv") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10") WHERE "r4"."c9" > 0::bigint AND "r4"."c10" = 1::bigint INTO "__delta_news_adopted_giddh4vzmv"; END IF; ELSE "__delta_news_adopted_giddh4vzmv" := '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_adopted_giddh4vzmv") > 0 THEN PERFORM "config"."__judge_adopted_in_event_uekmezmdcn"("__delta_news_adopted_giddh4vzmv"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_tnfxnnisjx"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_nk25sotiea"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_bought_7vlsgbvn7i" "config"."__delta_news_bought_7vlsgbvn7i"[];
BEGIN
  IF 1::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count")::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_bought_7vlsgbvn7i") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 1::smallint INTO "__delta_news_bought_7vlsgbvn7i"; IF "pg_catalog"."cardinality"("__delta_news_bought_7vlsgbvn7i") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9")::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lot", "r5"."price", "r5"."seq", "r5"."shares", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_bought_7vlsgbvn7i") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11") WHERE "r4"."c10" > 0::bigint AND "r4"."c11" = 1::bigint INTO "__delta_news_bought_7vlsgbvn7i"; END IF; ELSE "__delta_news_bought_7vlsgbvn7i" := '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_bought_7vlsgbvn7i") > 0 THEN PERFORM "config"."__judge_bought_in_event_qkocuamjj4"("__delta_news_bought_7vlsgbvn7i"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_nk25sotiea"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_5bhsp3r6uf"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4) NO_GATHER(r6)'
AS $$
DECLARE
  "__delta_news_claim_lw6327gkbx" "config"."__delta_news_claim_lw6327gkbx"[];
  "__selection_news_claim_4bkexqenq4" "config"."__delta_news_claim_lw6327gkbx"[];
  "__selection_news_claim_gdr2foxcco" "config"."__delta_news_claim_lw6327gkbx"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_claim_lw6327gkbx"[];
BEGIN
  IF 2::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", "r3"."__count")::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_claim_lw6327gkbx") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 2::smallint INTO "__delta_news_claim_lw6327gkbx"; IF "pg_catalog"."cardinality"("__delta_news_claim_lw6327gkbx") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6")::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM (SELECT "r5"."cik", "r5"."holder", "r5"."on", "r5"."part", "r5"."side", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."on", "r5"."cik", "r5"."side", "r5"."part" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_claim_lw6327gkbx") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE "r4"."c7" > 0::bigint AND "r4"."c8" = 1::bigint INTO "__delta_news_claim_lw6327gkbx"; END IF; ELSE "__delta_news_claim_lw6327gkbx" := '{}'::"config"."__delta_news_claim_lw6327gkbx"[]; END IF;
  "__selection_news_claim_4bkexqenq4" := '{}'::"config"."__delta_news_claim_lw6327gkbx"[];
  "__selection_news_claim_gdr2foxcco" := '{}'::"config"."__delta_news_claim_lw6327gkbx"[];
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r6"."side" AS "c1", "pg_catalog"."array_agg"(("r6"."cik", "r6"."holder", "r6"."on", "r6"."part", "r6"."side", "r6"."__count")::"config"."__delta_news_claim_lw6327gkbx") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_claim_lw6327gkbx") AS "r6" WHERE "r6"."side" IN (0::smallint, 1::smallint) GROUP BY "r6"."side" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_claim_4bkexqenq4" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_claim_gdr2foxcco" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_claim_gdr2foxcco") > 0 THEN PERFORM "config"."__judge_claim_side_in_part_wtry2m3afz"("__selection_news_claim_gdr2foxcco"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_claim_4bkexqenq4") > 0 THEN PERFORM "config"."__judge_claim_side_in_purchase_vbibvrqprz"("__selection_news_claim_4bkexqenq4"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_5bhsp3r6uf"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_pddk2o43wa"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4) NO_GATHER(r6)'
AS $$
DECLARE
  "__delta_news_event_fcab3zrn6c" "config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_zvy6pzqs4j" "config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_7moj6kbmqz" "config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_lm7y57aq34" "config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_lsx4c4mbbl" "config"."__delta_news_event_fcab3zrn6c"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_event_fcab3zrn6c"[];
BEGIN
  IF 3::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_event_fcab3zrn6c") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 3::smallint INTO "__delta_news_event_fcab3zrn6c"; IF "pg_catalog"."cardinality"("__delta_news_event_fcab3zrn6c") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4")::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM (SELECT "r5"."kind", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq", "r5"."kind" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_event_fcab3zrn6c") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6") WHERE "r4"."c5" > 0::bigint AND "r4"."c6" = 1::bigint INTO "__delta_news_event_fcab3zrn6c"; END IF; ELSE "__delta_news_event_fcab3zrn6c" := '{}'::"config"."__delta_news_event_fcab3zrn6c"[]; END IF;
  "__selection_news_event_zvy6pzqs4j" := '{}'::"config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_7moj6kbmqz" := '{}'::"config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_lm7y57aq34" := '{}'::"config"."__delta_news_event_fcab3zrn6c"[];
  "__selection_news_event_lsx4c4mbbl" := '{}'::"config"."__delta_news_event_fcab3zrn6c"[];
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r6"."kind" AS "c1", "pg_catalog"."array_agg"(("r6"."kind", "r6"."seq", "r6"."tick", "r6"."__count")::"config"."__delta_news_event_fcab3zrn6c") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_event_fcab3zrn6c") AS "r6" WHERE "r6"."kind" IN (0::smallint, 1::smallint, 2::smallint, 3::smallint) GROUP BY "r6"."kind" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_event_zvy6pzqs4j" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_event_7moj6kbmqz" := "__group_rows_1"; WHEN 2::smallint THEN "__selection_news_event_lm7y57aq34" := "__group_rows_1"; WHEN 3::smallint THEN "__selection_news_event_lsx4c4mbbl" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_event_zvy6pzqs4j") > 0 THEN PERFORM "config"."__judge_event_kind_in_adopted_vupxw3jjk5"("__selection_news_event_zvy6pzqs4j"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_7moj6kbmqz") > 0 THEN PERFORM "config"."__judge_event_kind_in_bought_nn5vot2pvh"("__selection_news_event_7moj6kbmqz"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_lm7y57aq34") > 0 THEN PERFORM "config"."__judge_event_kind_in_sold_ah3jb6tx3n"("__selection_news_event_lm7y57aq34"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_lsx4c4mbbl") > 0 THEN PERFORM "config"."__judge_event_kind_in_split_e77xztr37u"("__selection_news_event_lsx4c4mbbl"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_pddk2o43wa"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_xfytl4oca7"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_sold_yoilwzggbc" "config"."__delta_news_sold_yoilwzggbc"[];
BEGIN
  IF 4::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", "r3"."__count")::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_sold_yoilwzggbc") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 4::smallint INTO "__delta_news_sold_yoilwzggbc"; IF "pg_catalog"."cardinality"("__delta_news_sold_yoilwzggbc") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7", "r4"."c8", "r4"."c9")::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."fees", "r5"."lots", "r5"."order", "r5"."price", "r5"."seq", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_sold_yoilwzggbc") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11") WHERE "r4"."c10" > 0::bigint AND "r4"."c11" = 1::bigint INTO "__delta_news_sold_yoilwzggbc"; END IF; ELSE "__delta_news_sold_yoilwzggbc" := '{}'::"config"."__delta_news_sold_yoilwzggbc"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_sold_yoilwzggbc") > 0 THEN PERFORM "config"."__judge_sold_in_event_asznvgip2v"("__delta_news_sold_yoilwzggbc"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_xfytl4oca7"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_owzmmunm53"("__tids" "pg_catalog"."tid"[], "__tags" smallint[], "__netted_tids" "pg_catalog"."tid"[], "__netted_tags" smallint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2 r3) NESTED_LOOP_PLAIN(r2) NESTED_LOOP_PLAIN(r3) TID_SCAN(r2) NO_GATHER(r1) NO_GATHER(r2) NO_GATHER(r3) NO_GATHER(r5@r4) NO_GATHER(r4)'
AS $$
DECLARE
  "__delta_news_split_f4cd2icnde" "config"."__delta_news_split_f4cd2icnde"[];
BEGIN
  IF 5::smallint = ANY ("__tags") THEN SELECT COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", "r3"."__count")::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM (SELECT "pg_catalog"."unnest"("__tids") AS "c1", "pg_catalog"."unnest"("__tags") AS "c2") AS "r1" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r2" CROSS JOIN LATERAL "pg_catalog"."unnest"("r2"."__delta_news_split_f4cd2icnde") AS "r3" WHERE "r2"."ctid" = "r1"."c1" AND "r1"."c2" = 5::smallint INTO "__delta_news_split_f4cd2icnde"; IF "pg_catalog"."cardinality"("__delta_news_split_f4cd2icnde") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r4"."c1", "r4"."c2", "r4"."c3", "r4"."c4", "r4"."c5", "r4"."c6", "r4"."c7")::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM (SELECT "r5"."cik", "r5"."day", "r5"."issued", "r5"."seq", "r5"."surrendered", "r5"."tick", "r5"."__count", "pg_catalog"."sum"("r5"."__count") OVER (PARTITION BY "r5"."tick", "r5"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r5"."tick", "r5"."seq" ORDER BY "r5"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_split_f4cd2icnde") AS "r5") AS "r4"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r4"."c8" > 0::bigint AND "r4"."c9" = 1::bigint INTO "__delta_news_split_f4cd2icnde"; END IF; ELSE "__delta_news_split_f4cd2icnde" := '{}'::"config"."__delta_news_split_f4cd2icnde"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_split_f4cd2icnde") > 0 THEN PERFORM "config"."__judge_split_in_event_zkr5uq7mge"("__delta_news_split_f4cd2icnde"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_owzmmunm53"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r4@r3) NO_GATHER(r4@r3) JOIN_ORDER(r6@r5 r7@r5) NESTED_LOOP_PLAIN(r7@r5) TID_SCAN(r7@r5) NO_GATHER(r6@r5) NO_GATHER(r7@r5) NO_GATHER(r8) NO_GATHER(r9) NO_GATHER(r10) JOIN_ORDER(r11 r12) NESTED_LOOP_PLAIN(r12) TID_SCAN(r12) NO_GATHER(r11) NO_GATHER(r12)'
AS $$
DECLARE
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__seen" "pg_catalog"."tid";
  "__tids" "pg_catalog"."tid"[];
  "__tags" smallint[];
  "__walked_tids" "pg_catalog"."tid"[];
  "__walked_tags" smallint[];
  "__tag" smallint;
  "__due" smallint[];
  "__part" smallint;
  "__netted_tids" "pg_catalog"."tid"[];
  "__netted_tags" smallint[];
  "__netted" "pg_catalog"."tid";
BEGIN
  "__due" := '{}'::smallint[];
  "__netted_tids" := '{}'::"pg_catalog"."tid"[];
  "__netted_tags" := '{}'::smallint[];
  INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r1" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO SELECT RETURNING "r1"."ctid", "r1"."__last" INTO "__slot", "__head";
  "__head" := COALESCE("__head", "__slot");
  WITH RECURSIVE "r2"("c1", "c2", "c3") AS ( SELECT "r3"."c1" AS "c1", "r3"."c2" AS "c2", "r3"."c3" AS "c3" FROM (SELECT "r4"."ctid", "r4"."__of", "r4"."__prev" FROM "config"."__judge_log_rt4zsinadm" AS "r4" WHERE "r4"."ctid" = "__head" AND "pg_catalog"."num_nonnulls"("__head") > 0 OFFSET 0::bigint) AS "r3"("c1", "c2", "c3") UNION ALL SELECT "r5"."c1" AS "c1", "r5"."c2" AS "c2", "r5"."c3" AS "c3" FROM (SELECT "r7"."ctid", "r7"."__of", "r7"."__prev" FROM "r2" AS "r6" CROSS JOIN "config"."__judge_log_rt4zsinadm" AS "r7" WHERE "r7"."ctid" = "r6"."c3" AND "pg_catalog"."num_nonnulls"("r6"."c3") > 0 OFFSET 0::bigint) AS "r5"("c1", "c2", "c3") ) SELECT COALESCE("pg_catalog"."array_agg"("r8"."c1"), '{}'::"pg_catalog"."tid"[]), COALESCE("pg_catalog"."array_agg"("r8"."c2"), '{}'::smallint[]) FROM "r2" AS "r8" INTO "__tids", "__tags";
  FOR "__tag" IN SELECT DISTINCT "r9"."c1" AS "c1" FROM "pg_catalog"."unnest"("__tags") AS "r9"("c1") LOOP IF "__tag" < 3::smallint THEN IF "__tag" < 1::smallint THEN "__due" := "__due" || '{0}'::smallint[]; ELSE IF "__tag" < 2::smallint THEN "__due" := "__due" || '{1}'::smallint[]; ELSE "__due" := "__due" || '{2}'::smallint[]; END IF; END IF; ELSE IF "__tag" < 4::smallint THEN "__due" := "__due" || '{3}'::smallint[]; ELSE IF "__tag" < 5::smallint THEN "__due" := "__due" || '{4}'::smallint[]; ELSE "__due" := "__due" || '{5}'::smallint[]; END IF; END IF; END IF; END LOOP;
  "__seen" := "__head";
  FOR "__part" IN SELECT DISTINCT "r10"."c1" AS "c1" FROM "pg_catalog"."unnest"("__due") AS "r10"("c1") WHERE "r10"."c1" >= 0::smallint AND "r10"."c1" < 6::smallint ORDER BY "r10"."c1" LOOP IF "__part" < 3::smallint THEN IF "__part" < 1::smallint THEN PERFORM "config"."__judge_adopted_tnfxnnisjx"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE IF "__part" < 2::smallint THEN PERFORM "config"."__judge_bought_nk25sotiea"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_claim_5bhsp3r6uf"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; ELSE IF "__part" < 4::smallint THEN PERFORM "config"."__judge_event_pddk2o43wa"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE IF "__part" < 5::smallint THEN PERFORM "config"."__judge_sold_xfytl4oca7"("__tids", "__tags", "__netted_tids", "__netted_tags"); ELSE PERFORM "config"."__judge_split_owzmmunm53"("__tids", "__tags", "__netted_tids", "__netted_tags"); END IF; END IF; END IF; END LOOP;
  DELETE FROM "config"."__judge_log_rt4zsinadm" AS "r12" USING "pg_catalog"."unnest"("__tids" || "__netted_tids" || "__slot") AS "r11"("c1") WHERE "r12"."ctid" = "r11"."c1" ;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_decided_wcbvibjwht"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_decided_wcbvibjwht"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_held_nuhn5bsf6t"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_held_nuhn5bsf6t"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_names_rqol4v52uo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_names_rqol4v52uo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_paired_7xbzpx775n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_paired_7xbzpx775n"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_part_ncsfdigvfh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_part_ncsfdigvfh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_purchase_uorar33xdt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_purchase_uorar33xdt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_sale_w3s3n3fau4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_sale_w3s3n3fau4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_stood_pxvm6bzmjw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_stood_pxvm6bzmjw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_target_jhssnc3qr4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" ("day", "__founder") SELECT DISTINCT "r1"."day", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("day") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__day_unit_founding_yn2k6hokz4" AS "r4" WHERE "r4"."day" = "r3"."day" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit DayUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit DayUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_target_jhssnc3qr4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_alerts_pm2m6rwi5j"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_alias_cilrpmpm46"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_alias_cilrpmpm46"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_candidate_6kcrlzhnhp"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_decision_gc7trycjdq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_decision_gc7trycjdq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_depositary_giwvvhihcg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_depositary_giwvvhihcg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_edition_pvn7gtvnhi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_edition_pvn7gtvnhi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_hand_intensity_3rkxs5eynx"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_hand_shares_5h6y7lapc3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_identity_st6vv6mze4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_identity_st6vv6mze4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_index_rule_qukx2edxd6"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_index_rule_qukx2edxd6"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_law_dmnneetztq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_law_dmnneetztq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_listing_pc3p2p7akc"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_listing_pc3p2p7akc"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_operations_th3yokoqq4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_operations_th3yokoqq4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_rd_concept_b5xwyntbxj"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_rd_override_jxcscqdpl3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_recipient_c4zrbulgao"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_recipient_c4zrbulgao"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_sender_eunkbupoao"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_sender_eunkbupoao"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_trading_rjdvs5ddd6"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" ("edition", "__founder") SELECT DISTINCT "r1"."edition", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("edition") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" WHERE "r4"."edition" = "r3"."edition" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit EditionUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit EditionUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_trading_rjdvs5ddd6"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" ("refresh", "__founder") SELECT DISTINCT "r1"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("refresh") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__refresh_unit_founding_zsecixga7h" AS "r4" WHERE "r4"."refresh" = "r3"."refresh" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" ("refresh", "__founder") SELECT DISTINCT "r1"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("refresh") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__refresh_unit_founding_zsecixga7h" AS "r4" WHERE "r4"."refresh" = "r3"."refresh" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_spanned_q3p7nkmtrr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" ("refresh", "__founder") SELECT DISTINCT "r1"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("refresh") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__refresh_unit_founding_zsecixga7h" AS "r4" WHERE "r4"."refresh" = "r3"."refresh" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_spanned_q3p7nkmtrr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_stated_d574xr6zto"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) JOIN_ORDER(r3@r2 r4@r2) HASH_JOIN(r4@r2) NO_GATHER(r3@r2) NO_GATHER(r4@r2)'
AS $$
BEGIN
  INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" ("refresh", "__founder") SELECT DISTINCT "r1"."refresh", "pg_catalog"."pg_current_xact_id"() FROM "news" AS "r1" ON CONFLICT ("refresh") DO NOTHING ;
  IF EXISTS (SELECT FROM (SELECT FROM "news" AS "r3" CROSS JOIN "config"."__refresh_unit_founding_zsecixga7h" AS "r4" WHERE "r4"."refresh" = "r3"."refresh" AND "r4"."__founder" <> "pg_catalog"."pg_current_xact_id"() OFFSET 0::bigint) AS "r2") THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_stated_d574xr6zto"() FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_log_rt4zsinadm" (
  "__xact" pg_catalog.xid8,
  "__moved" boolean,
  "__last" pg_catalog.tid,
  "__prev" pg_catalog.tid,
  "__of" smallint,
  "__locks" pg_catalog.int8[],
  "__delta_news_adopted_giddh4vzmv" "config"."__delta_news_adopted_giddh4vzmv"[],
  "__delta_news_bought_7vlsgbvn7i" "config"."__delta_news_bought_7vlsgbvn7i"[],
  "__delta_news_claim_lw6327gkbx" "config"."__delta_news_claim_lw6327gkbx"[],
  "__delta_news_event_fcab3zrn6c" "config"."__delta_news_event_fcab3zrn6c"[],
  "__delta_news_sold_yoilwzggbc" "config"."__delta_news_sold_yoilwzggbc"[],
  "__delta_news_split_f4cd2icnde" "config"."__delta_news_split_f4cd2icnde"[],
  CONSTRAINT "__judge_slot_njthq6bg7y" UNIQUE ("__xact", "__moved")
);

REVOKE ALL ON TABLE "config"."__judge_log_rt4zsinadm" FROM PUBLIC;

CREATE CONSTRAINT TRIGGER "__judge"
  AFTER INSERT ON "config"."__judge_log_rt4zsinadm"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW WHEN ("pg_catalog"."num_nonnulls"(NEW."__xact", NEW."__of") = 2)
  EXECUTE FUNCTION "config"."__judge"();

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_ehbdct5ml2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_adopted_giddh4vzmv" "config"."__delta_news_adopted_giddh4vzmv"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM "news" AS "r1" INTO "__delta_news_adopted_giddh4vzmv"; IF "pg_catalog"."cardinality"("__delta_news_adopted_giddh4vzmv") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__delta_news_adopted_giddh4vzmv") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."acquired", "r8"."cik", "r8"."cost", "r8"."lot", "r8"."seq", "r8"."shares", "r8"."tick", 1::smallint)::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."tick" = "r8"."tick" AND "r9"."seq" = "r8"."seq") INTO "__delta_news_adopted_giddh4vzmv"; SELECT "__delta_news_adopted_giddh4vzmv" || COALESCE("pg_catalog"."array_agg"(("r10"."acquired", "r10"."cik", "r10"."cost", "r10"."lot", "r10"."seq", "r10"."shares", "r10"."tick", (-1)::smallint)::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."tick" = "r10"."tick" AND "r11"."seq" = "r10"."seq") INTO "__delta_news_adopted_giddh4vzmv"; IF "pg_catalog"."cardinality"("__delta_news_adopted_giddh4vzmv") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__delta_news_adopted_giddh4vzmv") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."acquired", "r18"."cik", "r18"."cost", "r18"."lot", "r18"."seq", "r18"."shares", "r18"."tick", (-1)::smallint)::"config"."__delta_news_adopted_giddh4vzmv"), '{}'::"config"."__delta_news_adopted_giddh4vzmv"[]) FROM "olds" AS "r18" INTO "__delta_news_adopted_giddh4vzmv"; IF "pg_catalog"."cardinality"("__delta_news_adopted_giddh4vzmv") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 0::smallint, "__delta_news_adopted_giddh4vzmv") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_adopted_giddh4vzmv") VALUES ("__head", 0::smallint, "__delta_news_adopted_giddh4vzmv") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_ehbdct5ml2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_r3yhkjonhs"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_bought_7vlsgbvn7i" "config"."__delta_news_bought_7vlsgbvn7i"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM "news" AS "r1" INTO "__delta_news_bought_7vlsgbvn7i"; IF "pg_catalog"."cardinality"("__delta_news_bought_7vlsgbvn7i") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__delta_news_bought_7vlsgbvn7i") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."cik", "r8"."day", "r8"."fees", "r8"."lot", "r8"."price", "r8"."seq", "r8"."shares", "r8"."tick", 1::smallint)::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."tick" = "r8"."tick" AND "r9"."seq" = "r8"."seq") INTO "__delta_news_bought_7vlsgbvn7i"; SELECT "__delta_news_bought_7vlsgbvn7i" || COALESCE("pg_catalog"."array_agg"(("r10"."cik", "r10"."day", "r10"."fees", "r10"."lot", "r10"."price", "r10"."seq", "r10"."shares", "r10"."tick", (-1)::smallint)::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."tick" = "r10"."tick" AND "r11"."seq" = "r10"."seq") INTO "__delta_news_bought_7vlsgbvn7i"; IF "pg_catalog"."cardinality"("__delta_news_bought_7vlsgbvn7i") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__delta_news_bought_7vlsgbvn7i") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."cik", "r18"."day", "r18"."fees", "r18"."lot", "r18"."price", "r18"."seq", "r18"."shares", "r18"."tick", (-1)::smallint)::"config"."__delta_news_bought_7vlsgbvn7i"), '{}'::"config"."__delta_news_bought_7vlsgbvn7i"[]) FROM "olds" AS "r18" INTO "__delta_news_bought_7vlsgbvn7i"; IF "pg_catalog"."cardinality"("__delta_news_bought_7vlsgbvn7i") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 1::smallint, "__delta_news_bought_7vlsgbvn7i") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_bought_7vlsgbvn7i") VALUES ("__head", 1::smallint, "__delta_news_bought_7vlsgbvn7i") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_r3yhkjonhs"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_xqnatnbvsr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_claim_lw6327gkbx" "config"."__delta_news_claim_lw6327gkbx"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM "news" AS "r1" INTO "__delta_news_claim_lw6327gkbx"; IF "pg_catalog"."cardinality"("__delta_news_claim_lw6327gkbx") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__delta_news_claim_lw6327gkbx") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."cik", "r8"."holder", "r8"."on", "r8"."part", "r8"."side", 1::smallint)::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."on" = "r8"."on" AND "r9"."cik" = "r8"."cik" AND "r9"."side" = "r8"."side" AND "r9"."part" = "r8"."part") INTO "__delta_news_claim_lw6327gkbx"; SELECT "__delta_news_claim_lw6327gkbx" || COALESCE("pg_catalog"."array_agg"(("r10"."cik", "r10"."holder", "r10"."on", "r10"."part", "r10"."side", (-1)::smallint)::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."on" = "r10"."on" AND "r11"."cik" = "r10"."cik" AND "r11"."side" = "r10"."side" AND "r11"."part" = "r10"."part") INTO "__delta_news_claim_lw6327gkbx"; IF "pg_catalog"."cardinality"("__delta_news_claim_lw6327gkbx") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__delta_news_claim_lw6327gkbx") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."cik", "r18"."holder", "r18"."on", "r18"."part", "r18"."side", (-1)::smallint)::"config"."__delta_news_claim_lw6327gkbx"), '{}'::"config"."__delta_news_claim_lw6327gkbx"[]) FROM "olds" AS "r18" INTO "__delta_news_claim_lw6327gkbx"; IF "pg_catalog"."cardinality"("__delta_news_claim_lw6327gkbx") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 2::smallint, "__delta_news_claim_lw6327gkbx") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_claim_lw6327gkbx") VALUES ("__head", 2::smallint, "__delta_news_claim_lw6327gkbx") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_xqnatnbvsr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_pa6c2tznkw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_event_fcab3zrn6c" "config"."__delta_news_event_fcab3zrn6c"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM "news" AS "r1" INTO "__delta_news_event_fcab3zrn6c"; IF "pg_catalog"."cardinality"("__delta_news_event_fcab3zrn6c") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__delta_news_event_fcab3zrn6c") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."kind", "r8"."seq", "r8"."tick", 1::smallint)::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."tick" = "r8"."tick" AND "r9"."seq" = "r8"."seq" AND "r9"."kind" = "r8"."kind") INTO "__delta_news_event_fcab3zrn6c"; SELECT "__delta_news_event_fcab3zrn6c" || COALESCE("pg_catalog"."array_agg"(("r10"."kind", "r10"."seq", "r10"."tick", (-1)::smallint)::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."tick" = "r10"."tick" AND "r11"."seq" = "r10"."seq" AND "r11"."kind" = "r10"."kind") INTO "__delta_news_event_fcab3zrn6c"; IF "pg_catalog"."cardinality"("__delta_news_event_fcab3zrn6c") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__delta_news_event_fcab3zrn6c") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."kind", "r18"."seq", "r18"."tick", (-1)::smallint)::"config"."__delta_news_event_fcab3zrn6c"), '{}'::"config"."__delta_news_event_fcab3zrn6c"[]) FROM "olds" AS "r18" INTO "__delta_news_event_fcab3zrn6c"; IF "pg_catalog"."cardinality"("__delta_news_event_fcab3zrn6c") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 3::smallint, "__delta_news_event_fcab3zrn6c") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_event_fcab3zrn6c") VALUES ("__head", 3::smallint, "__delta_news_event_fcab3zrn6c") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_pa6c2tznkw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_pinplujmv5"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_sold_yoilwzggbc" "config"."__delta_news_sold_yoilwzggbc"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM "news" AS "r1" INTO "__delta_news_sold_yoilwzggbc"; IF "pg_catalog"."cardinality"("__delta_news_sold_yoilwzggbc") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__delta_news_sold_yoilwzggbc") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."cik", "r8"."day", "r8"."fees", "r8"."lots", "r8"."order", "r8"."price", "r8"."seq", "r8"."tick", 1::smallint)::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."tick" = "r8"."tick" AND "r9"."seq" = "r8"."seq") INTO "__delta_news_sold_yoilwzggbc"; SELECT "__delta_news_sold_yoilwzggbc" || COALESCE("pg_catalog"."array_agg"(("r10"."cik", "r10"."day", "r10"."fees", "r10"."lots", "r10"."order", "r10"."price", "r10"."seq", "r10"."tick", (-1)::smallint)::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."tick" = "r10"."tick" AND "r11"."seq" = "r10"."seq") INTO "__delta_news_sold_yoilwzggbc"; IF "pg_catalog"."cardinality"("__delta_news_sold_yoilwzggbc") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__delta_news_sold_yoilwzggbc") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."cik", "r18"."day", "r18"."fees", "r18"."lots", "r18"."order", "r18"."price", "r18"."seq", "r18"."tick", (-1)::smallint)::"config"."__delta_news_sold_yoilwzggbc"), '{}'::"config"."__delta_news_sold_yoilwzggbc"[]) FROM "olds" AS "r18" INTO "__delta_news_sold_yoilwzggbc"; IF "pg_catalog"."cardinality"("__delta_news_sold_yoilwzggbc") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 4::smallint, "__delta_news_sold_yoilwzggbc") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_sold_yoilwzggbc") VALUES ("__head", 4::smallint, "__delta_news_sold_yoilwzggbc") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_pinplujmv5"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_xi5v7i3erm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1) TID_SCAN(r4) NO_GATHER(r4) JOIN_ORDER(r8 r9) HASH_JOIN(r9) NO_GATHER(r8) NO_GATHER(r9) JOIN_ORDER(r10 r11) HASH_JOIN(r11) NO_GATHER(r10) NO_GATHER(r11) TID_SCAN(r14) NO_GATHER(r14) NO_GATHER(r18) TID_SCAN(r21) NO_GATHER(r21)'
AS $$
DECLARE
  "__delta_news_split_f4cd2icnde" "config"."__delta_news_split_f4cd2icnde"[];
  "__slot" "pg_catalog"."tid";
  "__head" "pg_catalog"."tid";
  "__row" "pg_catalog"."tid";
BEGIN
  IF TG_OP = 'INSERT'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM "news" AS "r1" INTO "__delta_news_split_f4cd2icnde"; IF "pg_catalog"."cardinality"("__delta_news_split_f4cd2icnde") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r2" ("__xact", "__moved", "__of", "__delta_news_split_f4cd2icnde") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__delta_news_split_f4cd2icnde") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r2"."__last") > 0 RETURNING "r2"."ctid", "r2"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r3" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r3"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r4" SET "__last" = "__row" WHERE "r4"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r5" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r5"."__last") = 0 RETURNING "r5"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r6" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r6"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r7" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'UPDATE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r8"."cik", "r8"."day", "r8"."issued", "r8"."seq", "r8"."surrendered", "r8"."tick", 1::smallint)::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM "news" AS "r8" WHERE NOT EXISTS (SELECT FROM "olds" AS "r9" WHERE "r9"."tick" = "r8"."tick" AND "r9"."seq" = "r8"."seq") INTO "__delta_news_split_f4cd2icnde"; SELECT "__delta_news_split_f4cd2icnde" || COALESCE("pg_catalog"."array_agg"(("r10"."cik", "r10"."day", "r10"."issued", "r10"."seq", "r10"."surrendered", "r10"."tick", (-1)::smallint)::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM "olds" AS "r10" WHERE NOT EXISTS (SELECT FROM "news" AS "r11" WHERE "r11"."tick" = "r10"."tick" AND "r11"."seq" = "r10"."seq") INTO "__delta_news_split_f4cd2icnde"; IF "pg_catalog"."cardinality"("__delta_news_split_f4cd2icnde") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r12" ("__xact", "__moved", "__of", "__delta_news_split_f4cd2icnde") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__delta_news_split_f4cd2icnde") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r12"."__last") > 0 RETURNING "r12"."ctid", "r12"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r13" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r13"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r14" SET "__last" = "__row" WHERE "r14"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r15" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r15"."__last") = 0 RETURNING "r15"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r16" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r16"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r17" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN SELECT COALESCE("pg_catalog"."array_agg"(("r18"."cik", "r18"."day", "r18"."issued", "r18"."seq", "r18"."surrendered", "r18"."tick", (-1)::smallint)::"config"."__delta_news_split_f4cd2icnde"), '{}'::"config"."__delta_news_split_f4cd2icnde"[]) FROM "olds" AS "r18" INTO "__delta_news_split_f4cd2icnde"; IF "pg_catalog"."cardinality"("__delta_news_split_f4cd2icnde") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r19" ("__xact", "__moved", "__of", "__delta_news_split_f4cd2icnde") VALUES ("pg_catalog"."pg_current_xact_id"(), false, 5::smallint, "__delta_news_split_f4cd2icnde") ON CONFLICT ("__xact", "__moved") DO SELECT WHERE "pg_catalog"."num_nonnulls"("r19"."__last") > 0 RETURNING "r19"."ctid", "r19"."__last" INTO "__slot", "__head"; IF "pg_catalog"."num_nonnulls"("__head") > 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r20" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r20"."ctid" INTO "__row"; UPDATE "config"."__judge_log_rt4zsinadm" AS "r21" SET "__last" = "__row" WHERE "r21"."ctid" = "__slot" ; ELSIF "pg_catalog"."num_nonnulls"("__slot") = 0 THEN INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r22" ("__xact", "__moved") VALUES ("pg_catalog"."pg_current_xact_id"(), false) ON CONFLICT ("__xact", "__moved") DO UPDATE SET "__moved" = true WHERE "pg_catalog"."num_nonnulls"("r22"."__last") = 0 RETURNING "r22"."ctid" INTO "__head"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r23" ("__prev", "__of", "__delta_news_split_f4cd2icnde") VALUES ("__head", 5::smallint, "__delta_news_split_f4cd2icnde") RETURNING "r23"."ctid" INTO "__row"; INSERT INTO "config"."__judge_log_rt4zsinadm" AS "r24" ("__xact", "__moved", "__last") VALUES ("pg_catalog"."pg_current_xact_id"(), false, "__row") ; END IF; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_xi5v7i3erm"() FROM PUBLIC;

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."adopted"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_ehbdct5ml2"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."adopted"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_ehbdct5ml2"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."adopted"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_adopted_ehbdct5ml2"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."bought"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_r3yhkjonhs"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."bought"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_r3yhkjonhs"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."bought"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_bought_r3yhkjonhs"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER INSERT OR UPDATE OF "server" ON "account"."client_secret"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_client_secret_q666v54xhv"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."event"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_pa6c2tznkw"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."event"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_pa6c2tznkw"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."event"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_event_pa6c2tznkw"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER UPDATE OF "server" OR DELETE ON "account"."grant"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_grant_n7snccvibt"();

CREATE CONSTRAINT TRIGGER "__row_probe"
  AFTER INSERT OR UPDATE OF "scope", "server" ON "account"."granted_scope"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__probe_granted_scope_vxtt5dycxm"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."sold"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_pinplujmv5"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."sold"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_pinplujmv5"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."sold"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_sold_pinplujmv5"();

CREATE TRIGGER "__capture_delete"
  AFTER DELETE ON "account"."split"
  REFERENCING OLD TABLE AS "olds"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_xi5v7i3erm"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "account"."split"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_xi5v7i3erm"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "account"."split"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_split_xi5v7i3erm"();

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
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_xqnatnbvsr"();

CREATE TRIGGER "__capture_insert"
  AFTER INSERT ON "desk"."claim"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_xqnatnbvsr"();

CREATE TRIGGER "__capture_update"
  AFTER UPDATE ON "desk"."claim"
  REFERENCING OLD TABLE AS "olds" NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__capture_claim_xqnatnbvsr"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "desk"."decided"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_decided_wcbvibjwht"();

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
  AFTER INSERT ON "sec"."fetched"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."refresh"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."spanned"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_spanned_q3p7nkmtrr"();

CREATE TRIGGER "__sealed"
  AFTER INSERT ON "sec"."stated"
  REFERENCING NEW TABLE AS "news"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__sealed_stated_d574xr6zto"();

CREATE OR REPLACE FUNCTION "config"."__immutable_adopted_wpziip4hol"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."acquired", OLD."cik", OLD."shares", OLD."cost"), (NEW."tick", NEW."seq", NEW."lot", NEW."acquired", NEW."cik", NEW."shares", NEW."cost")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Adopted) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_adopted_wpziip4hol"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_alerts_tzxysokskc"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."mercury_floor", OLD."slippage_ceiling"), (NEW."edition", NEW."mercury_floor", NEW."slippage_ceiling")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alerts) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_alerts_tzxysokskc"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_alias_cdt27hrjmy"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."of"), (NEW."edition", NEW."cik", NEW."of")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Alias) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_alias_cdt27hrjmy"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_awaiting_kvugpnaika"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."approval", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."approval", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Awaiting) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_awaiting_kvugpnaika"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_bought_qnl77t4alo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."day", OLD."cik", OLD."shares", OLD."price", OLD."fees"), (NEW."tick", NEW."seq", NEW."lot", NEW."day", NEW."cik", NEW."shares", NEW."price", NEW."fees")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Bought) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_bought_qnl77t4alo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_candidate_tgs7zmdts4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker"), (NEW."edition", NEW."cik", NEW."ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Candidate) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_candidate_tgs7zmdts4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_carried_in_2ybqrbcoih"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(CarriedIn) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_carried_in_2ybqrbcoih"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_claim_dvo5rzvo52"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."holder"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."holder")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Claim) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_claim_dvo5rzvo52"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_decided_gpk526ipfb"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."at", OLD."edition", OLD."refresh", OLD."total", OLD."solve", OLD."verdict", OLD."standings", OLD."purchases", OLD."sales"), (NEW."day", NEW."at", NEW."edition", NEW."refresh", NEW."total", NEW."solve", NEW."verdict", NEW."standings", NEW."purchases", NEW."sales")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decided) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_decided_gpk526ipfb"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_decision_ds7aok2w2j"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."gamma", OLD."kappa", OLD."covariance_window", OLD."cliff_from", OLD."basis_value", OLD."carry_discount", OLD."gain_flow"), (NEW."edition", NEW."gamma", NEW."kappa", NEW."covariance_window", NEW."cliff_from", NEW."basis_value", NEW."carry_discount", NEW."gain_flow")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Decision) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_decision_ds7aok2w2j"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_depositary_dejenso2u5"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."ordinary_per_receipt", OLD."reason"), (NEW."edition", NEW."ticker", NEW."ordinary_per_receipt", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Depositary) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_depositary_dejenso2u5"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_dividends_xirkfw3azo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Dividends) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_dividends_xirkfw3azo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_edition_zc35pit6by"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."made", OLD."from", OLD."note"), (NEW."edition", NEW."made", NEW."from", NEW."note")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Edition) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_edition_zc35pit6by"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_event_llen2bckdh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."kind"), (NEW."tick", NEW."seq", NEW."kind")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Event) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_event_llen2bckdh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_fetched_w4ieitdf5h"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik"), (NEW."refresh", NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Fetched) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_fetched_w4ieitdf5h"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_finished_pzlczquedn"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."outcome"), (NEW."at", NEW."outcome")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Finished) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_finished_pzlczquedn"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_intensity_22ucq75mns"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."intensity", OLD."reason"), (NEW."edition", NEW."ticker", NEW."intensity", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandIntensity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_hand_intensity_22ucq75mns"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_hand_shares_ao427iy3r4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."ticker", OLD."shares", OLD."as_of", OLD."reason"), (NEW."edition", NEW."ticker", NEW."shares", NEW."as_of", NEW."reason")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(HandShares) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_hand_shares_ao427iy3r4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_held_tudk727g3d"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."gate", OLD."line"), (NEW."day", NEW."gate", NEW."line")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Held) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_held_tudk727g3d"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_identity_pj4slyfx4z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."primary_ticker"), (NEW."edition", NEW."cik", NEW."primary_ticker")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Identity) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_identity_pj4slyfx4z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_index_rule_27pllsvrhd"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."size", OLD."enter", OLD."stay", OLD."buffer", OLD."persist", OLD."rank_window"), (NEW."edition", NEW."size", NEW."enter", NEW."stay", NEW."buffer", NEW."persist", NEW."rank_window")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IndexRule) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_index_rule_27pllsvrhd"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_ipo_request_laakbsdrsu"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."cik", OLD."made", OLD."ticker", OLD."dollars", OLD."ipo"), (NEW."cik", NEW."made", NEW."ticker", NEW."dollars", NEW."ipo")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(IpoRequest) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_ipo_request_laakbsdrsu"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_issuer_pxzpusmqlm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"(ROW(OLD."cik"), ROW(NEW."cik")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Issuer) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_issuer_pxzpusmqlm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_last_year_tax_osywwrwn3r"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(LastYearTax) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_last_year_tax_osywwrwn3r"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_law_x6i2qt67bq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."year", OLD."long_term_after", OLD."ordinary_taxable", OLD."long_term_top", OLD."ordinary", OLD."niit", OLD."long_term_low", OLD."long_term_high", OLD."loss_offset", OLD."safe_harbor"), (NEW."edition", NEW."year", NEW."long_term_after", NEW."ordinary_taxable", NEW."long_term_top", NEW."ordinary", NEW."niit", NEW."long_term_low", NEW."long_term_high", NEW."loss_offset", NEW."safe_harbor")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Law) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_law_x6i2qt67bq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_listing_6424uhsjo2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."ticker", OLD."shares", OLD."price", OLD."intensity"), (NEW."edition", NEW."cik", NEW."ticker", NEW."shares", NEW."price", NEW."intensity")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Listing) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_listing_6424uhsjo2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_lot_mctnjy7cdk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."id", OLD."cik", OLD."opening"), (NEW."id", NEW."cik", NEW."opening")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Lot) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_lot_mctnjy7cdk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_mailed_7demv5e2x3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."mail", OLD."at"), (NEW."on", NEW."mail", NEW."at")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Mailed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_mailed_7demv5e2x3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_names_yjwwhasgts"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."shares"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Names) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_names_yjwwhasgts"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_operations_gnwt5wrlsu"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."max_sold_share", OLD."max_sale_share", OLD."quote_freshness_seconds", OLD."max_spread", OLD."max_membership_changes_per_week"), (NEW."edition", NEW."max_sold_share", NEW."max_sale_share", NEW."quote_freshness_seconds", NEW."max_spread", NEW."max_membership_changes_per_week")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Operations) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_operations_gnwt5wrlsu"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_paired_lwkspwknyg"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lot", OLD."broker_lot"), (NEW."day", NEW."cik", NEW."part", NEW."lot", NEW."broker_lot")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Paired) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_paired_lwkspwknyg"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_part_t57ngk7546"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."part", OLD."lots"), (NEW."day", NEW."cik", NEW."part", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Part) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_part_t57ngk7546"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_placed_antjlff5w5"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."order", OLD."on", OLD."cik", OLD."side", OLD."part"), (NEW."order", NEW."on", NEW."cik", NEW."side", NEW."part")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Placed) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_placed_antjlff5w5"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_purchase_nhvncvmlcx"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."dollars", OLD."mid"), (NEW."day", NEW."cik", NEW."dollars", NEW."mid")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Purchase) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_purchase_nhvncvmlcx"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_concept_uc5ratljl3"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."concept"), (NEW."edition", NEW."cik", NEW."concept")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdConcept) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_rd_concept_uc5ratljl3"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_rd_override_r2fqp6uwha"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."cik", OLD."sentence", OLD."concepts"), (NEW."edition", NEW."cik", NEW."sentence", NEW."concepts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RdOverride) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_rd_override_r2fqp6uwha"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_realized_outside_25yttoeauc"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."character", OLD."as_of", OLD."dollars"), (NEW."year", NEW."character", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(RealizedOutside) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_realized_outside_25yttoeauc"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_recipient_enkpycwq6f"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."to"), (NEW."edition", NEW."to")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Recipient) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_recipient_enkpycwq6f"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_refresh_izspoxniuq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."fetched"), (NEW."refresh", NEW."fetched")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refresh) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_refresh_izspoxniuq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_refused_dxn6omdu5y"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."on", OLD."cik", OLD."side", OLD."part", OLD."refusal"), (NEW."on", NEW."cik", NEW."side", NEW."part", NEW."refusal")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Refused) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_refused_dxn6omdu5y"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_relief_unw5xecrlu"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."lot", OLD."cik", OLD."shares"), (NEW."tick", NEW."seq", NEW."lot", NEW."cik", NEW."shares")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Relief) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_relief_unw5xecrlu"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_roth_lu7fuqvekf"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."as_of", OLD."dollars"), (NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Roth) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_roth_lu7fuqvekf"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_run_xty4m42fka"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."day"), (NEW."at", NEW."day")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Run) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_run_xty4m42fka"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sale_3v7mxzae2f"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."reason", OLD."mid", OLD."parts"), (NEW."day", NEW."cik", NEW."reason", NEW."mid", NEW."parts")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sale) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sale_3v7mxzae2f"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sender_itwhdc6ioo"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."from", OLD."recipients"), (NEW."edition", NEW."from", NEW."recipients")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sender) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sender_itwhdc6ioo"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_sold_e3yxhhf3hy"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."order", OLD."day", OLD."cik", OLD."price", OLD."fees", OLD."lots"), (NEW."tick", NEW."seq", NEW."order", NEW."day", NEW."cik", NEW."price", NEW."fees", NEW."lots")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Sold) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_sold_e3yxhhf3hy"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_spanned_n35u2ipr4d"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."start", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."refresh", NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."start", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Spanned) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_spanned_n35u2ipr4d"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_split_r6qjlpewr2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."tick", OLD."seq", OLD."day", OLD."cik", OLD."issued", OLD."surrendered"), (NEW."tick", NEW."seq", NEW."day", NEW."cik", NEW."issued", NEW."surrendered")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Split) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_split_r6qjlpewr2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_stated_wsnw2rv2hd"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."refresh", OLD."cik", OLD."taxonomy", OLD."concept", OLD."unit", OLD."accession", OLD."end", OLD."value", OLD."form", OLD."filed"), (NEW."refresh", NEW."cik", NEW."taxonomy", NEW."concept", NEW."unit", NEW."accession", NEW."end", NEW."value", NEW."form", NEW."filed")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stated) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_stated_wsnw2rv2hd"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_stood_e5zcrqvm6m"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."standing"), (NEW."day", NEW."cik", NEW."standing")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Stood) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_stood_e5zcrqvm6m"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_target_4pjek5roqa"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."day", OLD."cik", OLD."weight"), (NEW."day", NEW."cik", NEW."weight")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Target) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_target_4pjek5roqa"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_tick_gtewgo2jzk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."at", OLD."events"), (NEW."at", NEW."events")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Tick) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_tick_gtewgo2jzk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_trading_bnlkmzk4a7"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."edition", OLD."live"), (NEW."edition", NEW."live")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Trading) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_trading_bnlkmzk4a7"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__immutable_withheld_ietqh7l2cq"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  IF TG_OP = 'TRUNCATE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a TRUNCATE of an immutable relation removes its rows' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; ELSIF TG_OP = 'DELETE'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a DELETE of an immutable relation removes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules: a closed relation''s facts are never removed'::"pg_catalog"."text"; END IF;
  IF "pg_catalog"."record_image_ne"((OLD."year", OLD."as_of", OLD."dollars"), (NEW."year", NEW."as_of", NEW."dollars")) THEN RAISE EXCEPTION 'an UPDATE of an immutable relation changes its row' USING ERRCODE = 'insufficient_privilege'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'declare mutable(Withheld) among the schema''s rules, or insert a fact that supersedes it'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__immutable_withheld_ietqh7l2cq"() FROM PUBLIC;

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."adopted"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_adopted_wpziip4hol"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."adopted"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_adopted_wpziip4hol"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."bought"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_bought_qnl77t4alo"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."bought"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_bought_qnl77t4alo"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."carried_in"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_carried_in_2ybqrbcoih"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."carried_in"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_carried_in_2ybqrbcoih"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."dividends"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_dividends_xirkfw3azo"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."dividends"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_dividends_xirkfw3azo"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."event"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_event_llen2bckdh"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."event"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_event_llen2bckdh"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."ipo_request"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_ipo_request_laakbsdrsu"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."ipo_request"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_ipo_request_laakbsdrsu"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."issuer"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_issuer_pxzpusmqlm"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."issuer"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_issuer_pxzpusmqlm"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."last_year_tax"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_last_year_tax_osywwrwn3r"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."last_year_tax"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_last_year_tax_osywwrwn3r"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."lot"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_lot_mctnjy7cdk"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."lot"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_lot_mctnjy7cdk"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."realized_outside"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_realized_outside_25yttoeauc"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."realized_outside"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_realized_outside_25yttoeauc"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."relief"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_relief_unw5xecrlu"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."relief"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_relief_unw5xecrlu"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."roth"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_roth_lu7fuqvekf"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."roth"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_roth_lu7fuqvekf"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."sold"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sold_e3yxhhf3hy"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."sold"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sold_e3yxhhf3hy"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."split"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_split_r6qjlpewr2"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."split"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_split_r6qjlpewr2"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."tick"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_tick_gtewgo2jzk"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."tick"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_tick_gtewgo2jzk"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "account"."withheld"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_withheld_ietqh7l2cq"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "account"."withheld"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_withheld_ietqh7l2cq"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."alerts"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_alerts_tzxysokskc"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."alerts"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_alerts_tzxysokskc"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."alias"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_alias_cdt27hrjmy"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."alias"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_alias_cdt27hrjmy"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."candidate"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_candidate_tgs7zmdts4"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."candidate"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_candidate_tgs7zmdts4"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."decision"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_decision_ds7aok2w2j"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."decision"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_decision_ds7aok2w2j"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."depositary"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_depositary_dejenso2u5"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."depositary"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_depositary_dejenso2u5"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."edition"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_edition_zc35pit6by"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."edition"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_edition_zc35pit6by"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."hand_intensity"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_hand_intensity_22ucq75mns"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."hand_intensity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_hand_intensity_22ucq75mns"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."hand_shares"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_hand_shares_ao427iy3r4"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."hand_shares"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_hand_shares_ao427iy3r4"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."identity"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_identity_pj4slyfx4z"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."identity"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_identity_pj4slyfx4z"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."index_rule"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_index_rule_27pllsvrhd"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."index_rule"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_index_rule_27pllsvrhd"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."law"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_law_x6i2qt67bq"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."law"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_law_x6i2qt67bq"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."listing"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_listing_6424uhsjo2"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."listing"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_listing_6424uhsjo2"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."operations"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_operations_gnwt5wrlsu"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."operations"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_operations_gnwt5wrlsu"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."rd_concept"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_rd_concept_uc5ratljl3"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."rd_concept"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_rd_concept_uc5ratljl3"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."rd_override"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_rd_override_r2fqp6uwha"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."rd_override"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_rd_override_r2fqp6uwha"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."recipient"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_recipient_enkpycwq6f"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."recipient"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_recipient_enkpycwq6f"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."sender"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sender_itwhdc6ioo"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."sender"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sender_itwhdc6ioo"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "config"."trading"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_trading_bnlkmzk4a7"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "config"."trading"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_trading_bnlkmzk4a7"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."awaiting"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_awaiting_kvugpnaika"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."awaiting"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_awaiting_kvugpnaika"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."claim"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_claim_dvo5rzvo52"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."claim"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_claim_dvo5rzvo52"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."decided"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_decided_gpk526ipfb"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."decided"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_decided_gpk526ipfb"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."finished"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_finished_pzlczquedn"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."finished"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_finished_pzlczquedn"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."held"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_held_tudk727g3d"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."held"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_held_tudk727g3d"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."mailed"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_mailed_7demv5e2x3"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."mailed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_mailed_7demv5e2x3"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."names"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_names_yjwwhasgts"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."names"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_names_yjwwhasgts"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."paired"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_paired_lwkspwknyg"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."paired"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_paired_lwkspwknyg"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."part"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_part_t57ngk7546"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."part"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_part_t57ngk7546"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."placed"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_placed_antjlff5w5"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."placed"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_placed_antjlff5w5"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."purchase"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_purchase_nhvncvmlcx"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."purchase"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_purchase_nhvncvmlcx"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."refused"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_refused_dxn6omdu5y"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."refused"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_refused_dxn6omdu5y"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."run"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_run_xty4m42fka"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."run"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_run_xty4m42fka"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."sale"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_sale_3v7mxzae2f"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."sale"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_sale_3v7mxzae2f"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."stood"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_stood_e5zcrqvm6m"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."stood"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_stood_e5zcrqvm6m"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "desk"."target"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_target_4pjek5roqa"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "desk"."target"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_target_4pjek5roqa"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."fetched"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_fetched_w4ieitdf5h"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."fetched"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_fetched_w4ieitdf5h"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."refresh"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_refresh_izspoxniuq"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."refresh"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_refresh_izspoxniuq"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."spanned"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_spanned_n35u2ipr4d"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."spanned"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_spanned_n35u2ipr4d"();

CREATE TRIGGER "__immutable"
  BEFORE UPDATE OR DELETE ON "sec"."stated"
  FOR EACH ROW EXECUTE FUNCTION "config"."__immutable_stated_wsnw2rv2hd"();

CREATE TRIGGER "__immutable_truncate"
  BEFORE TRUNCATE ON "sec"."stated"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__immutable_stated_wsnw2rv2hd"();

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_wuq3vbgism"("config"."__delta_news_client_secret_fb5o3cbsvh"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write adds to ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_q666v54xhv"() IS 'row probe of ClientSecret';

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_mtlwtgjefq"("config"."__delta_olds_grant_bqs234dojf"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_w5nhbxjdha"("config"."__delta_olds_grant_bqs234dojf"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write removes from Grant';

COMMENT ON FUNCTION "config"."__probe_grant_n7snccvibt"() IS 'row probe of Grant';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_fmwe4p2lyo"("config"."__delta_news_granted_scope_u5oxykqtnt"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write adds to GrantedScope';

COMMENT ON FUNCTION "config"."__probe_granted_scope_vxtt5dycxm"() IS 'row probe of GrantedScope';

COMMENT ON FUNCTION "config"."__judge_adopted_in_event_uekmezmdcn"("config"."__delta_news_adopted_giddh4vzmv"[]) IS 'the rule judge''s block of rule Adopted(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Adopted") over the rows a write adds to Adopted';

COMMENT ON FUNCTION "config"."__judge_bought_in_event_qkocuamjj4"("config"."__delta_news_bought_7vlsgbvn7i"[]) IS 'the rule judge''s block of rule Bought(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Bought") over the rows a write adds to Bought';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_purchase_vbibvrqprz"("config"."__delta_news_claim_lw6327gkbx"[]) IS 'the rule judge''s block of rule Claim(on, cik) where Logic.eq(side, "buy") in Purchase(day, cik) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_claim_side_in_part_wtry2m3afz"("config"."__delta_news_claim_lw6327gkbx"[]) IS 'the rule judge''s block of rule Claim(on, cik, part) where Logic.eq(side, "sell") in Part(day, cik, part) over the rows a write adds to Claim';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_adopted_vupxw3jjk5"("config"."__delta_news_event_fcab3zrn6c"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Adopted") in Adopted(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_bought_nn5vot2pvh"("config"."__delta_news_event_fcab3zrn6c"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Bought") in Bought(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_sold_ah3jb6tx3n"("config"."__delta_news_event_fcab3zrn6c"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Sold") in Sold(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_event_kind_in_split_e77xztr37u"("config"."__delta_news_event_fcab3zrn6c"[]) IS 'the rule judge''s block of rule Event(tick, seq) where Logic.eq(kind, "Split") in Split(tick, seq) over the rows a write adds to Event';

COMMENT ON FUNCTION "config"."__judge_sold_in_event_asznvgip2v"("config"."__delta_news_sold_yoilwzggbc"[]) IS 'the rule judge''s block of rule Sold(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Sold") over the rows a write adds to Sold';

COMMENT ON FUNCTION "config"."__judge_split_in_event_zkr5uq7mge"("config"."__delta_news_split_f4cd2icnde"[]) IS 'the rule judge''s block of rule Split(tick, seq) in Event(tick, seq) where Logic.eq(kind, "Split") over the rows a write adds to Split';

COMMENT ON FUNCTION "config"."__judge_adopted_tnfxnnisjx"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Adopted and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_bought_nk25sotiea"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Bought and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_claim_5bhsp3r6uf"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Claim and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_event_pddk2o43wa"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Event and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_sold_xfytl4oca7"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Sold and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_split_owzmmunm53"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) IS 'the rule judge of the deltas of Split and the relations its rules join it to';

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

COMMENT ON FUNCTION "config"."__sealed_fetched_rxg4ukrwgi"() IS 'seal guard of Fetched under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_refresh_mxxlsp7ubq"() IS 'seal guard of Refresh under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_spanned_q3p7nkmtrr"() IS 'seal guard of Spanned under unit RefreshUnit';

COMMENT ON FUNCTION "config"."__sealed_stated_d574xr6zto"() IS 'seal guard of Stated under unit RefreshUnit';

COMMENT ON TABLE "config"."__judge_log_rt4zsinadm" IS 'the rule judge''s log of schema Config';

COMMENT ON CONSTRAINT "__judge_slot_njthq6bg7y" ON "config"."__judge_log_rt4zsinadm" IS 'the slot of the rule judge''s log of schema Config';

COMMENT ON FUNCTION "config"."__capture_adopted_ehbdct5ml2"() IS 'rule capture of Adopted';

COMMENT ON FUNCTION "config"."__capture_bought_r3yhkjonhs"() IS 'rule capture of Bought';

COMMENT ON FUNCTION "config"."__capture_claim_xqnatnbvsr"() IS 'rule capture of Claim';

COMMENT ON FUNCTION "config"."__capture_event_pa6c2tznkw"() IS 'rule capture of Event';

COMMENT ON FUNCTION "config"."__capture_sold_pinplujmv5"() IS 'rule capture of Sold';

COMMENT ON FUNCTION "config"."__capture_split_xi5v7i3erm"() IS 'rule capture of Split';

COMMENT ON FUNCTION "config"."__immutable_adopted_wpziip4hol"() IS 'immutability guard of Adopted';

COMMENT ON FUNCTION "config"."__immutable_alerts_tzxysokskc"() IS 'immutability guard of Alerts';

COMMENT ON FUNCTION "config"."__immutable_alias_cdt27hrjmy"() IS 'immutability guard of Alias';

COMMENT ON FUNCTION "config"."__immutable_awaiting_kvugpnaika"() IS 'immutability guard of Awaiting';

COMMENT ON FUNCTION "config"."__immutable_bought_qnl77t4alo"() IS 'immutability guard of Bought';

COMMENT ON FUNCTION "config"."__immutable_candidate_tgs7zmdts4"() IS 'immutability guard of Candidate';

COMMENT ON FUNCTION "config"."__immutable_carried_in_2ybqrbcoih"() IS 'immutability guard of CarriedIn';

COMMENT ON FUNCTION "config"."__immutable_claim_dvo5rzvo52"() IS 'immutability guard of Claim';

COMMENT ON FUNCTION "config"."__immutable_decided_gpk526ipfb"() IS 'immutability guard of Decided';

COMMENT ON FUNCTION "config"."__immutable_decision_ds7aok2w2j"() IS 'immutability guard of Decision';

COMMENT ON FUNCTION "config"."__immutable_depositary_dejenso2u5"() IS 'immutability guard of Depositary';

COMMENT ON FUNCTION "config"."__immutable_dividends_xirkfw3azo"() IS 'immutability guard of Dividends';

COMMENT ON FUNCTION "config"."__immutable_edition_zc35pit6by"() IS 'immutability guard of Edition';

COMMENT ON FUNCTION "config"."__immutable_event_llen2bckdh"() IS 'immutability guard of Event';

COMMENT ON FUNCTION "config"."__immutable_fetched_w4ieitdf5h"() IS 'immutability guard of Fetched';

COMMENT ON FUNCTION "config"."__immutable_finished_pzlczquedn"() IS 'immutability guard of Finished';

COMMENT ON FUNCTION "config"."__immutable_hand_intensity_22ucq75mns"() IS 'immutability guard of HandIntensity';

COMMENT ON FUNCTION "config"."__immutable_hand_shares_ao427iy3r4"() IS 'immutability guard of HandShares';

COMMENT ON FUNCTION "config"."__immutable_held_tudk727g3d"() IS 'immutability guard of Held';

COMMENT ON FUNCTION "config"."__immutable_identity_pj4slyfx4z"() IS 'immutability guard of Identity';

COMMENT ON FUNCTION "config"."__immutable_index_rule_27pllsvrhd"() IS 'immutability guard of IndexRule';

COMMENT ON FUNCTION "config"."__immutable_ipo_request_laakbsdrsu"() IS 'immutability guard of IpoRequest';

COMMENT ON FUNCTION "config"."__immutable_issuer_pxzpusmqlm"() IS 'immutability guard of Issuer';

COMMENT ON FUNCTION "config"."__immutable_last_year_tax_osywwrwn3r"() IS 'immutability guard of LastYearTax';

COMMENT ON FUNCTION "config"."__immutable_law_x6i2qt67bq"() IS 'immutability guard of Law';

COMMENT ON FUNCTION "config"."__immutable_listing_6424uhsjo2"() IS 'immutability guard of Listing';

COMMENT ON FUNCTION "config"."__immutable_lot_mctnjy7cdk"() IS 'immutability guard of Lot';

COMMENT ON FUNCTION "config"."__immutable_mailed_7demv5e2x3"() IS 'immutability guard of Mailed';

COMMENT ON FUNCTION "config"."__immutable_names_yjwwhasgts"() IS 'immutability guard of Names';

COMMENT ON FUNCTION "config"."__immutable_operations_gnwt5wrlsu"() IS 'immutability guard of Operations';

COMMENT ON FUNCTION "config"."__immutable_paired_lwkspwknyg"() IS 'immutability guard of Paired';

COMMENT ON FUNCTION "config"."__immutable_part_t57ngk7546"() IS 'immutability guard of Part';

COMMENT ON FUNCTION "config"."__immutable_placed_antjlff5w5"() IS 'immutability guard of Placed';

COMMENT ON FUNCTION "config"."__immutable_purchase_nhvncvmlcx"() IS 'immutability guard of Purchase';

COMMENT ON FUNCTION "config"."__immutable_rd_concept_uc5ratljl3"() IS 'immutability guard of RdConcept';

COMMENT ON FUNCTION "config"."__immutable_rd_override_r2fqp6uwha"() IS 'immutability guard of RdOverride';

COMMENT ON FUNCTION "config"."__immutable_realized_outside_25yttoeauc"() IS 'immutability guard of RealizedOutside';

COMMENT ON FUNCTION "config"."__immutable_recipient_enkpycwq6f"() IS 'immutability guard of Recipient';

COMMENT ON FUNCTION "config"."__immutable_refresh_izspoxniuq"() IS 'immutability guard of Refresh';

COMMENT ON FUNCTION "config"."__immutable_refused_dxn6omdu5y"() IS 'immutability guard of Refused';

COMMENT ON FUNCTION "config"."__immutable_relief_unw5xecrlu"() IS 'immutability guard of Relief';

COMMENT ON FUNCTION "config"."__immutable_roth_lu7fuqvekf"() IS 'immutability guard of Roth';

COMMENT ON FUNCTION "config"."__immutable_run_xty4m42fka"() IS 'immutability guard of Run';

COMMENT ON FUNCTION "config"."__immutable_sale_3v7mxzae2f"() IS 'immutability guard of Sale';

COMMENT ON FUNCTION "config"."__immutable_sender_itwhdc6ioo"() IS 'immutability guard of Sender';

COMMENT ON FUNCTION "config"."__immutable_sold_e3yxhhf3hy"() IS 'immutability guard of Sold';

COMMENT ON FUNCTION "config"."__immutable_spanned_n35u2ipr4d"() IS 'immutability guard of Spanned';

COMMENT ON FUNCTION "config"."__immutable_split_r6qjlpewr2"() IS 'immutability guard of Split';

COMMENT ON FUNCTION "config"."__immutable_stated_wsnw2rv2hd"() IS 'immutability guard of Stated';

COMMENT ON FUNCTION "config"."__immutable_stood_e5zcrqvm6m"() IS 'immutability guard of Stood';

COMMENT ON FUNCTION "config"."__immutable_target_4pjek5roqa"() IS 'immutability guard of Target';

COMMENT ON FUNCTION "config"."__immutable_tick_gtewgo2jzk"() IS 'immutability guard of Tick';

COMMENT ON FUNCTION "config"."__immutable_trading_bnlkmzk4a7"() IS 'immutability guard of Trading';

COMMENT ON FUNCTION "config"."__immutable_withheld_ietqh7l2cq"() IS 'immutability guard of Withheld';
