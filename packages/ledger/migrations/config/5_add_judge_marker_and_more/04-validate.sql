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

CREATE OR REPLACE FUNCTION "config"."__judge_prefix"() RETURNS "pg_catalog"."text"
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r2@r1)'
AS $$
BEGIN
  RETURN (SELECT "r1"."c1" FROM (SELECT 'grizzle.j'::"pg_catalog"."text" || "pg_catalog"."encode"("pg_catalog"."substring"("r2"."secret", 1, 16), 'hex'::"pg_catalog"."text") FROM "config"."__judge_secret" AS "r2" WHERE "r2"."ctid" = '(0,1)'::"pg_catalog"."tid" OFFSET 0) AS "r1"("c1"));
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_prefix"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__recheck"() RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'SEQ_SCAN(r2@r1) NO_GATHER(r2@r1) INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) NO_GATHER(r1) SEQ_SCAN(r6@r5) NO_GATHER(r6@r5) INDEX_SCAN(r8@r7 account.__event_pk_naiipqznk3) NO_GATHER(r8@r7) NO_GATHER(r5) SEQ_SCAN(r10@r9) NO_GATHER(r10@r9) INDEX_ONLY_SCAN(r12@r11 account.__bought_pk_uuacwfwel2) NO_GATHER(r12@r11) NO_GATHER(r9) SEQ_SCAN(r14@r13) NO_GATHER(r14@r13) INDEX_SCAN(r16@r15 account.__event_pk_naiipqznk3) NO_GATHER(r16@r15) NO_GATHER(r13) SEQ_SCAN(r18@r17) NO_GATHER(r18@r17) INDEX_SCAN(r20@r19 account.__event_pk_naiipqznk3) NO_GATHER(r20@r19) NO_GATHER(r17) SEQ_SCAN(r22@r21) NO_GATHER(r22@r21) INDEX_ONLY_SCAN(r24@r23 account.__split_pk_qxnzjg74xz) NO_GATHER(r24@r23) NO_GATHER(r21) SEQ_SCAN(r26@r25) NO_GATHER(r26@r25) INDEX_ONLY_SCAN(r28@r27 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r28@r27) NO_GATHER(r25) SEQ_SCAN(r30@r29) NO_GATHER(r30@r29) INDEX_SCAN(r32@r31 account.__event_pk_naiipqznk3) NO_GATHER(r32@r31) NO_GATHER(r29) SEQ_SCAN(r39@r38) NO_GATHER(r39@r38) NO_GATHER(r38@r37) NO_GATHER(r37@r35) INDEX_SCAN(r45@r44 account.__lot_pk_lbs6zl6woj) NO_GATHER(r45@r44) JOIN_ORDER(r43@r42 r44@r42) NESTED_LOOP_PLAIN(r44@r42) NO_GATHER(r44@r42) JOIN_ORDER(r41@r34 r42@r34) HASH_JOIN(r42@r34) NO_GATHER(r42@r34) NO_GATHER(r34@r33) NO_GATHER(r33) SEQ_SCAN(r47@r46) NO_GATHER(r47@r46) INDEX_ONLY_SCAN(r49@r48 desk.__part_pk_qvpanwjnvi) NO_GATHER(r49@r48) NO_GATHER(r46) SEQ_SCAN(r51@r50) NO_GATHER(r51@r50) INDEX_ONLY_SCAN(r53@r52 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r53@r52) NO_GATHER(r50)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."tick", "r2"."seq" FROM "account"."event" AS "r2" WHERE "r2"."kind" = 2::smallint) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r1"."c10" AND "r4"."seq" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_sold_wtar77doo6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_sold_wtar77doo6'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r5"."c5", "r5"."c6" FROM (SELECT DISTINCT "r6"."tick", "r6"."seq" FROM "account"."split" AS "r6") AS "r5"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."tick" FROM "account"."event" AS "r8" WHERE "r8"."tick" = "r5"."c5" AND "r8"."seq" = "r5"."c6" AND "r8"."kind" = 3::smallint OFFSET 0) AS "r7"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __split_in_event_ca222clvpx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__split_in_event_ca222clvpx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r9"."c10", "r9"."c11" FROM (SELECT DISTINCT "r10"."tick", "r10"."seq" FROM "account"."event" AS "r10" WHERE "r10"."kind" = 1::smallint) AS "r9"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r12"."tick" FROM "account"."bought" AS "r12" WHERE "r12"."tick" = "r9"."c10" AND "r12"."seq" = "r9"."c11" OFFSET 0) AS "r11"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_bought_jw3c5f72nx is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_bought_jw3c5f72nx'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r13"."c5", "r13"."c6" FROM (SELECT DISTINCT "r14"."tick", "r14"."seq" FROM "account"."adopted" AS "r14") AS "r13"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r16"."tick" FROM "account"."event" AS "r16" WHERE "r16"."tick" = "r13"."c5" AND "r16"."seq" = "r13"."c6" AND "r16"."kind" = 0::smallint OFFSET 0) AS "r15"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __adopted_in_event_23iqg4ictd is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__adopted_in_event_23iqg4ictd'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r17"."c5", "r17"."c6" FROM (SELECT DISTINCT "r18"."tick", "r18"."seq" FROM "account"."sold" AS "r18") AS "r17"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r20"."tick" FROM "account"."event" AS "r20" WHERE "r20"."tick" = "r17"."c5" AND "r20"."seq" = "r17"."c6" AND "r20"."kind" = 2::smallint OFFSET 0) AS "r19"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __sold_in_event_w57gzplxym is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__sold_in_event_w57gzplxym'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r21"."c10", "r21"."c11" FROM (SELECT DISTINCT "r22"."tick", "r22"."seq" FROM "account"."event" AS "r22" WHERE "r22"."kind" = 3::smallint) AS "r21"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r24"."tick" FROM "account"."split" AS "r24" WHERE "r24"."tick" = "r21"."c10" AND "r24"."seq" = "r21"."c11" OFFSET 0) AS "r23"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_split_bli7arvqex is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_split_bli7arvqex'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r25"."c10", "r25"."c11" FROM (SELECT DISTINCT "r26"."tick", "r26"."seq" FROM "account"."event" AS "r26" WHERE "r26"."kind" = 0::smallint) AS "r25"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r28"."tick" FROM "account"."adopted" AS "r28" WHERE "r28"."tick" = "r25"."c10" AND "r28"."seq" = "r25"."c11" OFFSET 0) AS "r27"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __event_kind_in_adopted_zjgq7kfub5 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__event_kind_in_adopted_zjgq7kfub5'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r29"."c5", "r29"."c6" FROM (SELECT DISTINCT "r30"."tick", "r30"."seq" FROM "account"."bought" AS "r30") AS "r29"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r32"."tick" FROM "account"."event" AS "r32" WHERE "r32"."tick" = "r29"."c5" AND "r32"."seq" = "r29"."c6" AND "r32"."kind" = 1::smallint OFFSET 0) AS "r31"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __bought_in_event_k3aw6sfdx2 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__bought_in_event_k3aw6sfdx2'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r33"."c62", "r33"."c63", "r33"."c64", "r33"."c65", "r33"."c66" FROM (SELECT DISTINCT "r34"."c55", "r34"."c56", "r34"."c60", "r34"."c59", "r34"."c61" FROM (WITH "r35"("c50", "c51", "c52", "c53", "c54") AS MATERIALIZED (SELECT "r37"."c24", "r37"."c25", "r37"."c26", "r37"."c27", "r37"."c28" FROM (SELECT DISTINCT "r38"."c19", "r38"."c20", "r38"."c21", "r38"."c22", "r38"."c23" FROM (SELECT "r39"."tick", "r39"."seq", "r39"."lot", "r39"."cik", "r39"."day" FROM "account"."relief" AS "r39" OFFSET 0) AS "r38"("c19", "c20", "c21", "c22", "c23")) AS "r37"("c24", "c25", "c26", "c27", "c28")), "r36"("c1", "c2", "c3") AS MATERIALIZED (SELECT DISTINCT "r40"."c52", "r40"."c53", "r40"."c54" FROM "r35" AS "r40") SELECT "r41"."c50", "r41"."c51", "r41"."c54", "r42"."c48", "r42"."c49" FROM "r35" AS "r41" CROSS JOIN (SELECT DISTINCT "r44"."c46", "r44"."c47", "r43"."c1", "r43"."c2", "r43"."c3" FROM "r36" AS "r43" CROSS JOIN LATERAL (SELECT "r45"."id", "r45"."opened" FROM "account"."lot" AS "r45" WHERE "r45"."id" = "r43"."c1" AND "r45"."cik" = "r43"."c2" AND "r45"."opened" > "r43"."c3" OFFSET 0) AS "r44"("c46", "c47")) AS "r42"("c48", "c49", "c1", "c2", "c3") WHERE "r42"."c1" = "r41"."c52" AND "r42"."c2" = "r41"."c53" AND "r42"."c3" = "r41"."c54") AS "r34"("c55", "c56", "c59", "c60", "c61")) AS "r33"("c62", "c63", "c64", "c65", "c66")) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __relieved_lot_check_sold_after_opening_g3krihtxy6 is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__relieved_lot_check_sold_after_opening_g3krihtxy6'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r46"."c13", "r46"."c14", "r46"."c15" FROM (SELECT DISTINCT "r47"."on", "r47"."cik", "r47"."part" FROM "desk"."claim" AS "r47" WHERE "r47"."side" = 1::smallint) AS "r46"("c13", "c14", "c15") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r49"."day" FROM "desk"."part" AS "r49" WHERE "r49"."day" = "r46"."c13" AND "r49"."cik" = "r46"."c14" AND "r49"."part" = "r46"."c15" OFFSET 0) AS "r48"("c22"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_part_tdaxyoigjw is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_part_tdaxyoigjw'::"pg_catalog"."text"; END IF; PERFORM 1 FROM (SELECT "r50"."c10", "r50"."c11" FROM (SELECT DISTINCT "r51"."on", "r51"."cik" FROM "desk"."claim" AS "r51" WHERE "r51"."side" = 0::smallint) AS "r50"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r53"."day" FROM "desk"."purchase" AS "r53" WHERE "r53"."day" = "r50"."c10" AND "r53"."cik" = "r50"."c11" OFFSET 0) AS "r52"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'law __claim_side_in_purchase_73whdn46sq is violated by existing rows' USING ERRCODE = 'integrity_constraint_violation'::"pg_catalog"."text", CONSTRAINT = '__claim_side_in_purchase_73whdn46sq'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__recheck"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__day_unit_founding_fresh_bsapm7jstc"("__k1" "pg_catalog"."date"[], "__run" "pg_catalog"."uuid") RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__stale" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1", "c2") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND ("r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" OR "r2"."__judged" = "__run") AS "c2" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE NOT "r4"."c2" IS TRUE INTO "__stale";
  RETURN "pg_catalog"."num_nonnulls"("__stale") = 0;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__day_unit_founding_fresh_bsapm7jstc"("pg_catalog"."date"[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__edition_unit_founding_fresh_tcwmze5y57"("__k1" bigint[], "__run" "pg_catalog"."uuid") RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__stale" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1", "c2") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND ("r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" OR "r2"."__judged" = "__run") AS "c2" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE NOT "r4"."c2" IS TRUE INTO "__stale";
  RETURN "pg_catalog"."num_nonnulls"("__stale") = 0;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__edition_unit_founding_fresh_tcwmze5y57"(bigint[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__refresh_unit_founding_fresh_z26ctdo7fz"("__k1" "pg_catalog"."date"[], "__run" "pg_catalog"."uuid") RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__stale" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1", "c2") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND ("r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" OR "r2"."__judged" = "__run") AS "c2" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE NOT "r4"."c2" IS TRUE INTO "__stale";
  RETURN "pg_catalog"."num_nonnulls"("__stale") = 0;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__refresh_unit_founding_fresh_z26ctdo7fz"("pg_catalog"."date"[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__day_unit_founding_judged_ltz5ptzlhq"("__k1" "pg_catalog"."date"[], "__run" "pg_catalog"."uuid") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  WITH "r1"("c1", "c0") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("day") DO SELECT RETURNING "r2"."day" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" AS "c0" ) INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r4" ("day", "__founder", "__judged") SELECT DISTINCT "r5"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "r1" AS "r5" WHERE "r5"."c0" ON CONFLICT ("day") DO UPDATE SET "__judged" = "__run" WHERE "r4"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r4"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__day_unit_founding_judged_ltz5ptzlhq"("pg_catalog"."date"[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__edition_unit_founding_judged_rzzzqczfyn"("__k1" bigint[], "__run" "pg_catalog"."uuid") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  WITH "r1"("c1", "c0") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("edition") DO SELECT RETURNING "r2"."edition" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" AS "c0" ) INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r4" ("edition", "__founder", "__judged") SELECT DISTINCT "r5"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "r1" AS "r5" WHERE "r5"."c0" ON CONFLICT ("edition") DO UPDATE SET "__judged" = "__run" WHERE "r4"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r4"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__edition_unit_founding_judged_rzzzqczfyn"(bigint[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__refresh_unit_founding_judged_eaq2ajhewd"("__k1" "pg_catalog"."date"[], "__run" "pg_catalog"."uuid") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  WITH "r1"("c1", "c0") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "pg_catalog"."unnest"("__k1") WITH ORDINALITY AS "r3"("c1", "c2") ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."refresh" AS "c1", "r2"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r2"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" AS "c0" ) INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r4" ("refresh", "__founder", "__judged") SELECT DISTINCT "r5"."c1", "pg_catalog"."pg_current_xact_id"(), "__run" FROM "r1" AS "r5" WHERE "r5"."c0" ON CONFLICT ("refresh") DO UPDATE SET "__judged" = "__run" WHERE "r4"."__founder" = "pg_catalog"."pg_current_xact_id"() AND "r4"."__judged" = '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__refresh_unit_founding_judged_eaq2ajhewd"("pg_catalog"."date"[], "pg_catalog"."uuid") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("__delta_news_client_secret_onjt6xsbsz" "config"."__delta_news_client_secret_onjt6xsbsz"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__client_secret_pk_h2abpziyxv) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c3" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_client_secret_onjt6xsbsz") AS "r6"("c1", "c2")) AS "r5"("c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r5"."c3" OFFSET 0) AS "r7"("c6"))) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_client_secret_onjt6xsbsz") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."server" FROM "desk"."client_secret" AS "r4" WHERE "r4"."server" = "r2"."server" LIMIT 1) AS "r3"("server") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_client_secret_in_grant_7jz4ejuc3b'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'client_secret'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("config"."__delta_news_client_secret_onjt6xsbsz"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("__delta_news_granted_scope_66ky244fh2" "config"."__delta_news_granted_scope_66ky244fh2"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__granted_scope_pk_eldfa6rl2y) NO_GATHER(r4@r3) JOIN_ORDER(r2@r1 r3@r1) NESTED_LOOP_PLAIN(r3@r1) NO_GATHER(r3@r1) INDEX_ONLY_SCAN(r8@r7 desk.__grant_pk_2d6hyqo7h6) NO_GATHER(r8@r7) NO_GATHER(r5)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r5"."c3" FROM (SELECT DISTINCT "r6"."c2" FROM "pg_catalog"."unnest"("__delta_news_granted_scope_66ky244fh2") AS "r6"("c1", "c2")) AS "r5"("c3") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r8"."server" FROM "desk"."grant" AS "r8" WHERE "r8"."server" = "r5"."c3" OFFSET 0) AS "r7"("c6"))) AS "found"; IF FOUND THEN IF EXISTS (SELECT FROM (SELECT FROM "pg_catalog"."unnest"("__delta_news_granted_scope_66ky244fh2") AS "r2" CROSS JOIN LATERAL (SELECT "r4"."scope" FROM "desk"."granted_scope" AS "r4" WHERE "r4"."server" = "r2"."server" AND "r4"."scope" = "r2"."scope" LIMIT 1) AS "r3"("scope") OFFSET 0) AS "r1") THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_granted_scope_in_grant_p7b43klym5'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'granted_scope'::"pg_catalog"."text"; END IF; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("config"."__delta_news_granted_scope_66ky244fh2"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_in_event_kq5bcwyzja"("__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c5", "r1"."c6" FROM (SELECT DISTINCT "r2"."c7", "r2"."c5" FROM "pg_catalog"."unnest"("__delta_news_adopted_5bvhafe4ng") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7")) AS "r1"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r1"."c5" AND "r4"."seq" = "r1"."c6" AND "r4"."kind" = 0::smallint OFFSET 0) AS "r3"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_adopted_in_event_txob3ggdes'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'adopted'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_in_event_kq5bcwyzja"("config"."__delta_news_adopted_5bvhafe4ng"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_in_event_mmdfc4uwnl"("__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c5", "r1"."c6" FROM (SELECT DISTINCT "r2"."c9", "r2"."c7" FROM "pg_catalog"."unnest"("__delta_news_bought_3ifvmj6ix6") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9")) AS "r1"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r1"."c5" AND "r4"."seq" = "r1"."c6" AND "r4"."kind" = 1::smallint OFFSET 0) AS "r3"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_bought_in_event_x2o22a7hlw'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'bought'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_in_event_mmdfc4uwnl"("config"."__delta_news_bought_3ifvmj6ix6"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("__selection_news_claim_alahwzno7o" "config"."__delta_news_claim_qa223jhkvi"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__purchase_pk_cos3ghimhb) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1" FROM "pg_catalog"."unnest"("__selection_news_claim_alahwzno7o") AS "r2"("c1", "c2", "c3", "c4", "c5")) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."purchase" AS "r4" WHERE "r4"."day" = "r1"."c10" AND "r4"."cik" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_purchase_gacj5guwts'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("config"."__delta_news_claim_qa223jhkvi"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_side_in_part_c4qnw4zxfu"("__selection_news_claim_37copdkfkn" "config"."__delta_news_claim_qa223jhkvi"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 desk.__part_pk_qvpanwjnvi) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c13", "r1"."c14", "r1"."c15" FROM (SELECT DISTINCT "r2"."c3", "r2"."c1", "r2"."c4" FROM "pg_catalog"."unnest"("__selection_news_claim_37copdkfkn") AS "r2"("c1", "c2", "c3", "c4", "c5")) AS "r1"("c13", "c14", "c15") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."day" FROM "desk"."part" AS "r4" WHERE "r4"."day" = "r1"."c13" AND "r4"."cik" = "r1"."c14" AND "r4"."part" = "r1"."c15" OFFSET 0) AS "r3"("c22"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_claim_side_in_part_gycjsvcytc'::"pg_catalog"."text", SCHEMA = 'desk'::"pg_catalog"."text", TABLE = 'claim'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_side_in_part_c4qnw4zxfu"("config"."__delta_news_claim_qa223jhkvi"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("__selection_news_event_lp6ppdc3sn" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__adopted_pk_qfl7o2zylu) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_lp6ppdc3sn") AS "r2"("c1", "c2", "c3")) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."adopted" AS "r4" WHERE "r4"."tick" = "r1"."c10" AND "r4"."seq" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_adopted_nmhzdr37ft'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_bought_sebfuz6y5i"("__selection_news_event_sx77liu67b" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__bought_pk_uuacwfwel2) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_sx77liu67b") AS "r2"("c1", "c2", "c3")) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."bought" AS "r4" WHERE "r4"."tick" = "r1"."c10" AND "r4"."seq" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_bought_dqqn7drfvx'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_bought_sebfuz6y5i"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_sold_mj7wn44kt5"("__selection_news_event_oa6v2walvr" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__sold_pk_hybp3qhulv) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_oa6v2walvr") AS "r2"("c1", "c2", "c3")) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."sold" AS "r4" WHERE "r4"."tick" = "r1"."c10" AND "r4"."seq" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_sold_eydcfbc6wb'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_sold_mj7wn44kt5"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_kind_in_split_htdlgnno6c"("__selection_news_event_dnvwrpkfqu" "config"."__delta_news_event_esraf3tjss"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_ONLY_SCAN(r4@r3 account.__split_pk_qxnzjg74xz) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c10", "r1"."c11" FROM (SELECT DISTINCT "r2"."c3", "r2"."c2" FROM "pg_catalog"."unnest"("__selection_news_event_dnvwrpkfqu") AS "r2"("c1", "c2", "c3")) AS "r1"("c10", "c11") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."split" AS "r4" WHERE "r4"."tick" = "r1"."c10" AND "r4"."seq" = "r1"."c11" OFFSET 0) AS "r3"("c16"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_event_kind_in_split_vxzxpyfvpp'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'event'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_kind_in_split_htdlgnno6c"("config"."__delta_news_event_esraf3tjss"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_in_event_snjhfx7i7l"("__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c5", "r1"."c6" FROM (SELECT DISTINCT "r2"."c9", "r2"."c8" FROM "pg_catalog"."unnest"("__delta_news_sold_e46itmljwx") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9")) AS "r1"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r1"."c5" AND "r4"."seq" = "r1"."c6" AND "r4"."kind" = 2::smallint OFFSET 0) AS "r3"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_sold_in_event_zov5pm2oke'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'sold'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_in_event_snjhfx7i7l"("config"."__delta_news_sold_e46itmljwx"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_in_event_nelnkcueju"("__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r4@r3 account.__event_pk_naiipqznk3) NO_GATHER(r4@r3) NO_GATHER(r1)'
AS $$
BEGIN
  PERFORM 1 FROM (SELECT "r1"."c5", "r1"."c6" FROM (SELECT DISTINCT "r2"."c6", "r2"."c4" FROM "pg_catalog"."unnest"("__delta_news_split_y5jsr7sbx5") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6")) AS "r1"("c5", "c6") WHERE NOT EXISTS (SELECT 1 FROM (SELECT "r4"."tick" FROM "account"."event" AS "r4" WHERE "r4"."tick" = "r1"."c5" AND "r4"."seq" = "r1"."c6" AND "r4"."kind" = 3::smallint OFFSET 0) AS "r3"("c20"))) AS "found"; IF FOUND THEN RAISE EXCEPTION 'a write breaks a rule over a query' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__rule_split_in_event_efsrdjsci5'::"pg_catalog"."text", SCHEMA = 'account'::"pg_catalog"."text", TABLE = 'split'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_in_event_nelnkcueju"("config"."__delta_news_split_y5jsr7sbx5"[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"() RETURNS SETOF "config"."__judge_netted_adopted_c44ruyornq"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_adopted_5bvhafe4ng" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_adopted_5bvhafe4ng"[];
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6", "r2"."c7", "r2"."c8")::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM (SELECT "r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_adopted_5bvhafe4ng") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10") WHERE "r2"."c9" > 0::bigint AND "r2"."c10" = 1::bigint INTO "__delta_news_adopted_5bvhafe4ng"; END IF;
  RETURN QUERY SELECT "__delta_news_adopted_5bvhafe4ng" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_adopted_zmku4nyvrh"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
BEGIN
  IF 276975361323430::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_adopted_c5nndvwcaw"() AS "r1"("c1") INTO "__delta_news_adopted_5bvhafe4ng"; ELSE "__delta_news_adopted_5bvhafe4ng" := '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN PERFORM "config"."__judge_adopted_in_event_kq5bcwyzja"("__delta_news_adopted_5bvhafe4ng"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_adopted_zmku4nyvrh"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"() RETURNS SETOF "config"."__judge_netted_bought_mwudtzcno7"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_bought_3ifvmj6ix6" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_bought_3ifvmj6ix6"[];
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6", "r2"."c7", "r2"."c8", "r2"."c9", "r2"."c10")::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM (SELECT "r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_bought_3ifvmj6ix6") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r2"."c11" > 0::bigint AND "r2"."c12" = 1::bigint INTO "__delta_news_bought_3ifvmj6ix6"; END IF;
  RETURN QUERY SELECT "__delta_news_bought_3ifvmj6ix6" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_bought_bdphhhssni"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
BEGIN
  IF 635150915446604::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_bought_7zjvwb4xm4"() AS "r1"("c1") INTO "__delta_news_bought_3ifvmj6ix6"; ELSE "__delta_news_bought_3ifvmj6ix6" := '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN PERFORM "config"."__judge_bought_in_event_mmdfc4uwnl"("__delta_news_bought_3ifvmj6ix6"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_bought_bdphhhssni"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_claim_uwwoqe7un7"() RETURNS SETOF "config"."__judge_netted_claim_snl3lc46ok"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_claim_qa223jhkvi" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_claim_qa223jhkvi"[];
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6")::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM (SELECT "r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."on", "r3"."cik", "r3"."side", "r3"."part"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."on", "r3"."cik", "r3"."side", "r3"."part" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_claim_qa223jhkvi") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8") WHERE "r2"."c7" > 0::bigint AND "r2"."c8" = 1::bigint INTO "__delta_news_claim_qa223jhkvi"; END IF;
  RETURN QUERY SELECT "__delta_news_claim_qa223jhkvi" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_claim_uwwoqe7un7"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_claim_77rcstegzj"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__selection_news_claim_alahwzno7o" "config"."__delta_news_claim_qa223jhkvi"[];
  "__selection_news_claim_37copdkfkn" "config"."__delta_news_claim_qa223jhkvi"[];
  "__group_key_1" smallint;
  "__group_rows_1" "config"."__delta_news_claim_qa223jhkvi"[];
BEGIN
  IF 265644254994471::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_claim_uwwoqe7un7"() AS "r1"("c1") INTO "__delta_news_claim_qa223jhkvi"; ELSE "__delta_news_claim_qa223jhkvi" := '{}'::"config"."__delta_news_claim_qa223jhkvi"[]; END IF;
  SELECT '{}'::"config"."__delta_news_claim_qa223jhkvi"[] AS "c1", '{}'::"config"."__delta_news_claim_qa223jhkvi"[] AS "c2" INTO "__selection_news_claim_alahwzno7o", "__selection_news_claim_37copdkfkn";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."side" AS "c1", "pg_catalog"."array_agg"(("r2"."cik", "r2"."holder", "r2"."on", "r2"."part", "r2"."side", "r2"."__count")::"config"."__delta_news_claim_qa223jhkvi") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_claim_qa223jhkvi") AS "r2" WHERE "r2"."side" IN (0::smallint, 1::smallint) GROUP BY "r2"."side" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_claim_alahwzno7o" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_claim_37copdkfkn" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_claim_37copdkfkn") > 0 THEN PERFORM "config"."__judge_claim_side_in_part_c4qnw4zxfu"("__selection_news_claim_37copdkfkn"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_claim_alahwzno7o") > 0 THEN PERFORM "config"."__judge_claim_side_in_purchase_ucpoj2bii3"("__selection_news_claim_alahwzno7o"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_claim_77rcstegzj"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_event_ajqlfs6ywq"() RETURNS SETOF "config"."__judge_netted_event_rmyk7iz4uj"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_event_esraf3tjss" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_event_esraf3tjss"[];
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4")::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM (SELECT "r3"."kind", "r3"."seq", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq", "r3"."kind"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq", "r3"."kind" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_event_esraf3tjss") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6") WHERE "r2"."c5" > 0::bigint AND "r2"."c6" = 1::bigint INTO "__delta_news_event_esraf3tjss"; END IF;
  RETURN QUERY SELECT "__delta_news_event_esraf3tjss" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_event_ajqlfs6ywq"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_event_zpb4c6jn6g"("__tags" bigint[]) RETURNS "pg_catalog"."void"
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
  IF 557398222891367::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_event_ajqlfs6ywq"() AS "r1"("c1") INTO "__delta_news_event_esraf3tjss"; ELSE "__delta_news_event_esraf3tjss" := '{}'::"config"."__delta_news_event_esraf3tjss"[]; END IF;
  SELECT '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c1", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c2", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c3", '{}'::"config"."__delta_news_event_esraf3tjss"[] AS "c4" INTO "__selection_news_event_lp6ppdc3sn", "__selection_news_event_sx77liu67b", "__selection_news_event_oa6v2walvr", "__selection_news_event_dnvwrpkfqu";
  FOR "__group_key_1", "__group_rows_1" IN SELECT "r2"."kind" AS "c1", "pg_catalog"."array_agg"(("r2"."kind", "r2"."seq", "r2"."tick", "r2"."__count")::"config"."__delta_news_event_esraf3tjss") AS "c2" FROM "pg_catalog"."unnest"("__delta_news_event_esraf3tjss") AS "r2" WHERE "r2"."kind" IN (0::smallint, 1::smallint, 2::smallint, 3::smallint) GROUP BY "r2"."kind" LOOP CASE "__group_key_1" WHEN 0::smallint THEN "__selection_news_event_lp6ppdc3sn" := "__group_rows_1"; WHEN 1::smallint THEN "__selection_news_event_sx77liu67b" := "__group_rows_1"; WHEN 2::smallint THEN "__selection_news_event_oa6v2walvr" := "__group_rows_1"; WHEN 3::smallint THEN "__selection_news_event_dnvwrpkfqu" := "__group_rows_1"; END CASE; END LOOP;
  IF "pg_catalog"."cardinality"("__selection_news_event_lp6ppdc3sn") > 0 THEN PERFORM "config"."__judge_event_kind_in_adopted_j26z5iy5wg"("__selection_news_event_lp6ppdc3sn"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_sx77liu67b") > 0 THEN PERFORM "config"."__judge_event_kind_in_bought_sebfuz6y5i"("__selection_news_event_sx77liu67b"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_oa6v2walvr") > 0 THEN PERFORM "config"."__judge_event_kind_in_sold_mj7wn44kt5"("__selection_news_event_oa6v2walvr"); END IF;
  IF "pg_catalog"."cardinality"("__selection_news_event_dnvwrpkfqu") > 0 THEN PERFORM "config"."__judge_event_kind_in_split_htdlgnno6c"("__selection_news_event_dnvwrpkfqu"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_event_zpb4c6jn6g"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_relief_4vfkwpf7au"() RETURNS SETOF "config"."__judge_netted_relief_f6cey42egy"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_relief_cy3eovs6kk" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_relief_cy3eovs6kk"[];
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6", "r2"."c7")::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM (SELECT "r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq", "r3"."lot", "r3"."cik", "r3"."day"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq", "r3"."lot", "r3"."cik", "r3"."day" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_relief_cy3eovs6kk") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r2"."c8" > 0::bigint AND "r2"."c9" = 1::bigint INTO "__delta_news_relief_cy3eovs6kk"; END IF;
  RETURN QUERY SELECT "__delta_news_relief_cy3eovs6kk" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_relief_4vfkwpf7au"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_relief_3r744r4z67"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
BEGIN
  IF 1013496265448718::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_relief_4vfkwpf7au"() AS "r1"("c1") INTO "__delta_news_relief_cy3eovs6kk"; ELSE "__delta_news_relief_cy3eovs6kk" := '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN PERFORM "config"."__judge_relieved_lot_check_sold_after_opening_uc5nekmzaq"("__delta_news_relief_cy3eovs6kk"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_relief_3r744r4z67"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_sold_dwpsyax2ck"() RETURNS SETOF "config"."__judge_netted_sold_cm4opylq57"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_sold_e46itmljwx" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_sold_e46itmljwx"[];
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6", "r2"."c7", "r2"."c8", "r2"."c9", "r2"."c10")::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM (SELECT "r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_sold_e46itmljwx") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12") WHERE "r2"."c11" > 0::bigint AND "r2"."c12" = 1::bigint INTO "__delta_news_sold_e46itmljwx"; END IF;
  RETURN QUERY SELECT "__delta_news_sold_e46itmljwx" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_sold_dwpsyax2ck"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_sold_3gryuduxnu"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
BEGIN
  IF 1117764582348666::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_sold_dwpsyax2ck"() AS "r1"("c1") INTO "__delta_news_sold_e46itmljwx"; ELSE "__delta_news_sold_e46itmljwx" := '{}'::"config"."__delta_news_sold_e46itmljwx"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN PERFORM "config"."__judge_sold_in_event_snjhfx7i7l"("__delta_news_sold_e46itmljwx"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_sold_3gryuduxnu"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_net_split_oq7zc6mwl4"() RETURNS SETOF "config"."__judge_netted_split_atch6pel7a"
LANGUAGE plpgsql VOLATILE ROWS 1 SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'NO_GATHER(r2)'
AS $$
DECLARE
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
BEGIN
  SELECT "r1"."c1" FROM "config"."__judge_prefix"() AS "r1"("c1") INTO "__prefix";
  "__delta_news_split_y5jsr7sbx5" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_split_y5jsr7sbx5"[];
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN SELECT COALESCE("pg_catalog"."array_agg"(("r2"."c1", "r2"."c2", "r2"."c3", "r2"."c4", "r2"."c5", "r2"."c6", "r2"."c7")::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM (SELECT "r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", "r3"."__count", "pg_catalog"."sum"("r3"."__count") OVER (PARTITION BY "r3"."tick", "r3"."seq"), "pg_catalog"."row_number"() OVER (PARTITION BY "r3"."tick", "r3"."seq" ORDER BY "r3"."__count" DESC) FROM "pg_catalog"."unnest"("__delta_news_split_y5jsr7sbx5") AS "r3") AS "r2"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9") WHERE "r2"."c8" > 0::bigint AND "r2"."c9" = 1::bigint INTO "__delta_news_split_y5jsr7sbx5"; END IF;
  RETURN QUERY SELECT "__delta_news_split_y5jsr7sbx5" ;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_net_split_oq7zc6mwl4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge_split_p3uacaa7xf"("__tags" bigint[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
BEGIN
  IF 402667374527988::bigint = ANY ("__tags") THEN SELECT "r1"."c1" FROM "config"."__judge_net_split_oq7zc6mwl4"() AS "r1"("c1") INTO "__delta_news_split_y5jsr7sbx5"; ELSE "__delta_news_split_y5jsr7sbx5" := '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]; END IF;
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN PERFORM "config"."__judge_split_in_event_nelnkcueju"("__delta_news_split_y5jsr7sbx5"); END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge_split_p3uacaa7xf"(bigint[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__judge"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r2)'
AS $$
DECLARE
  "__tags" bigint[];
  "__walked" bigint[];
  "__tag" bigint;
  "__due" smallint[];
  "__part" smallint;
  "__lo" smallint;
  "__hi" smallint;
  "__again" boolean;
  "__locks" bigint[];
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  IF "pg_catalog"."pg_trigger_depth"() > 1 THEN SET CONSTRAINTS "config"."__judge" DEFERRED; INSERT INTO "config"."__judge_marker" AS "r1" ("nonce") VALUES (NEW."nonce") RETURNING "r1"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r2" WHERE "r2"."ctid" = "__at" ; ELSE SELECT "r3"."c1" FROM "config"."__judge_prefix"() AS "r3"("c1") INTO "__prefix"; IF COALESCE("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text") <> NEW."nonce"::"pg_catalog"."text" THEN RAISE EXCEPTION 'the rule judge''s state of this transaction was reset before COMMIT' USING ERRCODE = '55000'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'a RESET ALL or DISCARD after a write discards what the rule judge reads of it at COMMIT; write again in a transaction that resets no setting'::"pg_catalog"."text"; END IF; "__set" := "pg_catalog"."set_config"("__prefix" || '_run'::"pg_catalog"."text", "pg_catalog"."gen_random_uuid"()::"pg_catalog"."text", true); "__due" := '{}'::smallint[]; "__tags" := '{}'::bigint[]; "__walked" := COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[]; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", ''::"pg_catalog"."text", true); "__tags" := "__tags" || "__walked"; FOR "__tag" IN SELECT DISTINCT "r4"."c1" AS "c1" FROM "pg_catalog"."unnest"("__walked") AS "r4"("c1") LOOP IF "__tag" < 557398222891367::bigint THEN IF "__tag" < 276975361323430::bigint THEN "__due" := "__due" || '{2}'::smallint[]; ELSE IF "__tag" < 402667374527988::bigint THEN "__due" := "__due" || '{0}'::smallint[]; ELSE "__due" := "__due" || '{6}'::smallint[]; END IF; END IF; ELSE IF "__tag" < 1013496265448718::bigint THEN IF "__tag" < 635150915446604::bigint THEN "__due" := "__due" || '{3}'::smallint[]; ELSE "__due" := "__due" || '{1}'::smallint[]; END IF; ELSE IF "__tag" < 1117764582348666::bigint THEN "__due" := "__due" || '{4}'::smallint[]; ELSE "__due" := "__due" || '{5}'::smallint[]; END IF; END IF; END IF; END LOOP; FOR "__lo", "__hi", "__again" IN SELECT ('{0}'::smallint[])["r5"."c1"] AS "c2", ('{7}'::smallint[])["r5"."c1"] AS "c3", ('{false}'::boolean[])["r5"."c1"] AS "c4" FROM "pg_catalog"."unnest"('{1}'::integer[]) AS "r5"("c1") ORDER BY "r5"."c1" LOOP FOR "__part" IN SELECT DISTINCT "r6"."c1" AS "c1" FROM "pg_catalog"."unnest"("__due") AS "r6"("c1") WHERE "r6"."c1" >= "__lo" AND "r6"."c1" < "__hi" ORDER BY "r6"."c1" LOOP IF "__part" < 3::smallint THEN IF "__part" < 1::smallint THEN PERFORM "config"."__judge_adopted_zmku4nyvrh"("__tags"); ELSE IF "__part" < 2::smallint THEN PERFORM "config"."__judge_bought_bdphhhssni"("__tags"); ELSE PERFORM "config"."__judge_claim_77rcstegzj"("__tags"); END IF; END IF; ELSE IF "__part" < 5::smallint THEN IF "__part" < 4::smallint THEN PERFORM "config"."__judge_event_zpb4c6jn6g"("__tags"); ELSE PERFORM "config"."__judge_relief_3r744r4z67"("__tags"); END IF; ELSE IF "__part" < 6::smallint THEN PERFORM "config"."__judge_sold_3gryuduxnu"("__tags"); ELSE PERFORM "config"."__judge_split_p3uacaa7xf"("__tags"); END IF; END IF; END IF; END LOOP; END LOOP; FOR "__tag" IN SELECT DISTINCT "r7"."c1" AS "c1" FROM "pg_catalog"."unnest"("__tags") AS "r7"("c1") LOOP IF "__tag" < 557398222891367::bigint THEN IF "__tag" < 276975361323430::bigint THEN "__set" := "pg_catalog"."set_config"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); ELSE IF "__tag" < 402667374527988::bigint THEN "__set" := "pg_catalog"."set_config"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); ELSE "__set" := "pg_catalog"."set_config"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); END IF; END IF; ELSE IF "__tag" < 1013496265448718::bigint THEN IF "__tag" < 635150915446604::bigint THEN "__set" := "pg_catalog"."set_config"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); ELSE "__set" := "pg_catalog"."set_config"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); END IF; ELSE IF "__tag" < 1117764582348666::bigint THEN "__set" := "pg_catalog"."set_config"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); ELSE "__set" := "pg_catalog"."set_config"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", ''::"pg_catalog"."text", true); END IF; END IF; END IF; END LOOP; "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", ''::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_run'::"pg_catalog"."text", ''::"pg_catalog"."text", true); END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__judge"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__sealed_decided_wcbvibjwht"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "__foreign" "pg_catalog"."xid8";
BEGIN
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__day_unit_founding_yn2k6hokz4" AS "r2" ("day", "__founder", "__judged") SELECT DISTINCT "r3"."day", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("day") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__edition_unit_founding_sc7vwlap6r" AS "r2" ("edition", "__founder", "__judged") SELECT DISTINCT "r3"."edition", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("edition") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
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
  WITH "r1"("c1") AS ( INSERT INTO "config"."__refresh_unit_founding_zsecixga7h" AS "r2" ("refresh", "__founder", "__judged") SELECT DISTINCT "r3"."refresh", "pg_catalog"."pg_current_xact_id"(), '00000000-0000-0000-0000-000000000000'::"pg_catalog"."uuid" FROM "news" AS "r3" ON CONFLICT ("refresh") DO SELECT RETURNING "r2"."__founder" AS "c1" ) SELECT "r4"."c1" FROM "r1" AS "r4" WHERE "r4"."c1" <> "pg_catalog"."pg_current_xact_id"() INTO "__foreign";
  IF "pg_catalog"."num_nonnulls"("__foreign") > 0 THEN RAISE EXCEPTION 'a row of sealed unit RefreshUnit is inserted at a key another transaction founded' USING ERRCODE = 'foreign_key_violation'::"pg_catalog"."text", CONSTRAINT = '__sealed'::"pg_catalog"."text", SCHEMA = TG_TABLE_SCHEMA, TABLE = TG_TABLE_NAME, HINT = 'insert every row of unit RefreshUnit at a key in the transaction that inserts the first of them'::"pg_catalog"."text"; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__sealed_weighted_count_35necetq6n"() FROM PUBLIC;

CREATE UNLOGGED TABLE "config"."__judge_marker" ("nonce" pg_catalog.uuid NOT NULL) WITH (vacuum_truncate = false);

REVOKE ALL ON TABLE "config"."__judge_marker" FROM PUBLIC;

CREATE CONSTRAINT TRIGGER "__judge"
  AFTER INSERT ON "config"."__judge_marker"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION "config"."__judge"();

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "olds" AS "r1" INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 276975361323430::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_adopted_5bvhafe4ng"[] || "__delta_news_adopted_5bvhafe4ng")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_delete_rfx23hdj2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "news" AS "r1" INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 276975361323430::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_adopted_5bvhafe4ng"[] || "__delta_news_adopted_5bvhafe4ng")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_insert_e6y5fuhmzt"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."acquired", "r1"."cik", "r1"."cost", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_adopted_5bvhafe4ng";
  SELECT "__delta_news_adopted_5bvhafe4ng" || COALESCE("pg_catalog"."array_agg"(("r3"."acquired", "r3"."cik", "r3"."cost", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_adopted_5bvhafe4ng"), '{}'::"config"."__delta_news_adopted_5bvhafe4ng"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_adopted_5bvhafe4ng";
  IF "pg_catalog"."cardinality"("__delta_news_adopted_5bvhafe4ng") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 276975361323430::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d276975361323430_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_adopted_5bvhafe4ng"[] || "__delta_news_adopted_5bvhafe4ng")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_adopted_update_qaehsu37ja"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "olds" AS "r1" INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 635150915446604::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_bought_3ifvmj6ix6"[] || "__delta_news_bought_3ifvmj6ix6")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_delete_h267o7pa6n"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "news" AS "r1" INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 635150915446604::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_bought_3ifvmj6ix6"[] || "__delta_news_bought_3ifvmj6ix6")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_insert_dl5evcmixm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lot", "r1"."notional", "r1"."price", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_bought_3ifvmj6ix6";
  SELECT "__delta_news_bought_3ifvmj6ix6" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lot", "r3"."notional", "r3"."price", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_bought_3ifvmj6ix6"), '{}'::"config"."__delta_news_bought_3ifvmj6ix6"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_bought_3ifvmj6ix6";
  IF "pg_catalog"."cardinality"("__delta_news_bought_3ifvmj6ix6") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 635150915446604::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d635150915446604_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_bought_3ifvmj6ix6"[] || "__delta_news_bought_3ifvmj6ix6")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_bought_update_nsrxlnke2z"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", (-1)::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "olds" AS "r1" INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 265644254994471::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_claim_qa223jhkvi"[] || "__delta_news_claim_qa223jhkvi")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_delete_yk47qfjwdm"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "news" AS "r1" INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 265644254994471::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_claim_qa223jhkvi"[] || "__delta_news_claim_qa223jhkvi")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_insert_tjzb4g4xot"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."holder", "r1"."on", "r1"."part", "r1"."side", 1::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."on" = "r1"."on" AND "r2"."cik" = "r1"."cik" AND "r2"."side" = "r1"."side" AND "r2"."part" = "r1"."part") INTO "__delta_news_claim_qa223jhkvi";
  SELECT "__delta_news_claim_qa223jhkvi" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."holder", "r3"."on", "r3"."part", "r3"."side", (-1)::smallint)::"config"."__delta_news_claim_qa223jhkvi"), '{}'::"config"."__delta_news_claim_qa223jhkvi"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."on" = "r3"."on" AND "r4"."cik" = "r3"."cik" AND "r4"."side" = "r3"."side" AND "r4"."part" = "r3"."part") INTO "__delta_news_claim_qa223jhkvi";
  IF "pg_catalog"."cardinality"("__delta_news_claim_qa223jhkvi") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 265644254994471::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d265644254994471_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_claim_qa223jhkvi"[] || "__delta_news_claim_qa223jhkvi")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_claim_update_3s3nm37kkh"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_delete_sbty7nzini"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "olds" AS "r1" INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 557398222891367::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_event_esraf3tjss"[] || "__delta_news_event_esraf3tjss")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_delete_sbty7nzini"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_insert_2k6p464wye"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "news" AS "r1" INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 557398222891367::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_event_esraf3tjss"[] || "__delta_news_event_esraf3tjss")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_insert_2k6p464wye"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_event_update_2jy3jeyite"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."kind", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."kind" = "r1"."kind") INTO "__delta_news_event_esraf3tjss";
  SELECT "__delta_news_event_esraf3tjss" || COALESCE("pg_catalog"."array_agg"(("r3"."kind", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_event_esraf3tjss"), '{}'::"config"."__delta_news_event_esraf3tjss"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."kind" = "r3"."kind") INTO "__delta_news_event_esraf3tjss";
  IF "pg_catalog"."cardinality"("__delta_news_event_esraf3tjss") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 557398222891367::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d557398222891367_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_event_esraf3tjss"[] || "__delta_news_event_esraf3tjss")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_event_update_2jy3jeyite"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", (-1)::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "olds" AS "r1" INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1013496265448718::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_relief_cy3eovs6kk"[] || "__delta_news_relief_cy3eovs6kk")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_delete_cwgcyx66az"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "news" AS "r1" INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1013496265448718::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_relief_cy3eovs6kk"[] || "__delta_news_relief_cy3eovs6kk")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_insert_diyoeiunz4"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."lot", "r1"."seq", "r1"."shares", "r1"."tick", 1::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq" AND "r2"."lot" = "r1"."lot" AND "r2"."cik" = "r1"."cik" AND "r2"."day" = "r1"."day") INTO "__delta_news_relief_cy3eovs6kk";
  SELECT "__delta_news_relief_cy3eovs6kk" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."lot", "r3"."seq", "r3"."shares", "r3"."tick", (-1)::smallint)::"config"."__delta_news_relief_cy3eovs6kk"), '{}'::"config"."__delta_news_relief_cy3eovs6kk"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq" AND "r4"."lot" = "r3"."lot" AND "r4"."cik" = "r3"."cik" AND "r4"."day" = "r3"."day") INTO "__delta_news_relief_cy3eovs6kk";
  IF "pg_catalog"."cardinality"("__delta_news_relief_cy3eovs6kk") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1013496265448718::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1013496265448718_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_relief_cy3eovs6kk"[] || "__delta_news_relief_cy3eovs6kk")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_relief_update_u7pjqkcxub"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", (-1)::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "olds" AS "r1" INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1117764582348666::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_sold_e46itmljwx"[] || "__delta_news_sold_e46itmljwx")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_delete_ft22rw6prr"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "news" AS "r1" INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1117764582348666::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_sold_e46itmljwx"[] || "__delta_news_sold_e46itmljwx")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_insert_yda6qvplu2"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_sold_update_myl2ac6btk"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."fees", "r1"."lots", "r1"."notional", "r1"."order", "r1"."price", "r1"."seq", "r1"."tick", 1::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_sold_e46itmljwx";
  SELECT "__delta_news_sold_e46itmljwx" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."fees", "r3"."lots", "r3"."notional", "r3"."order", "r3"."price", "r3"."seq", "r3"."tick", (-1)::smallint)::"config"."__delta_news_sold_e46itmljwx"), '{}'::"config"."__delta_news_sold_e46itmljwx"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_sold_e46itmljwx";
  IF "pg_catalog"."cardinality"("__delta_news_sold_e46itmljwx") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 1117764582348666::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d1117764582348666_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_sold_e46itmljwx"[] || "__delta_news_sold_e46itmljwx")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_sold_update_myl2ac6btk"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", (-1)::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "olds" AS "r1" INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 402667374527988::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_split_y5jsr7sbx5"[] || "__delta_news_split_y5jsr7sbx5")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_delete_xfi6c7iudw"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_insert_c2kuivpxru"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'TID_SCAN(r4)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "news" AS "r1" INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN SELECT "r2"."c1" FROM "config"."__judge_prefix"() AS "r2"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 402667374527988::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_split_y5jsr7sbx5"[] || "__delta_news_split_y5jsr7sbx5")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r3" ("nonce") VALUES ("__armed") RETURNING "r3"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r4" WHERE "r4"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_insert_c2kuivpxru"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__capture_split_update_mxhqzaubi2"() RETURNS "pg_catalog"."trigger"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET "extra_float_digits" = '1' SET "DateStyle" = 'ISO, YMD' SET "IntervalStyle" = 'postgres' SET "lc_monetary" = 'C.UTF-8' SET pg_plan_advice.advice = 'JOIN_ORDER(r1 r2) HASH_JOIN(r2) JOIN_ORDER(r3 r4) HASH_JOIN(r4) TID_SCAN(r7)'
AS $$
DECLARE
  "__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[];
  "__armed" "pg_catalog"."uuid";
  "__at" "pg_catalog"."tid";
  "__prefix" "pg_catalog"."text";
  "__set" "pg_catalog"."text";
BEGIN
  SELECT COALESCE("pg_catalog"."array_agg"(("r1"."cik", "r1"."day", "r1"."issued", "r1"."seq", "r1"."surrendered", "r1"."tick", 1::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "news" AS "r1" WHERE NOT EXISTS (SELECT FROM "olds" AS "r2" WHERE "r2"."tick" = "r1"."tick" AND "r2"."seq" = "r1"."seq") INTO "__delta_news_split_y5jsr7sbx5";
  SELECT "__delta_news_split_y5jsr7sbx5" || COALESCE("pg_catalog"."array_agg"(("r3"."cik", "r3"."day", "r3"."issued", "r3"."seq", "r3"."surrendered", "r3"."tick", (-1)::smallint)::"config"."__delta_news_split_y5jsr7sbx5"), '{}'::"config"."__delta_news_split_y5jsr7sbx5"[]) FROM "olds" AS "r3" WHERE NOT EXISTS (SELECT FROM "news" AS "r4" WHERE "r4"."tick" = "r3"."tick" AND "r4"."seq" = "r3"."seq") INTO "__delta_news_split_y5jsr7sbx5";
  IF "pg_catalog"."cardinality"("__delta_news_split_y5jsr7sbx5") > 0 THEN SELECT "r5"."c1" FROM "config"."__judge_prefix"() AS "r5"("c1") INTO "__prefix"; "__set" := "pg_catalog"."set_config"("__prefix" || '_tags'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_tags'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::bigint[] || 402667374527988::bigint)::"pg_catalog"."text", true); "__set" := "pg_catalog"."set_config"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", (COALESCE(NULLIF("pg_catalog"."current_setting"("__prefix" || '_d402667374527988_a'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), '{}'::"pg_catalog"."text")::"config"."__delta_news_split_y5jsr7sbx5"[] || "__delta_news_split_y5jsr7sbx5")::"pg_catalog"."text", true); "__armed" := NULLIF("pg_catalog"."current_setting"("__prefix" || '_armed'::"pg_catalog"."text", true), ''::"pg_catalog"."text")::"pg_catalog"."uuid"; IF "pg_catalog"."num_nonnulls"("__armed") = 0 THEN "__armed" := "pg_catalog"."gen_random_uuid"(); "__set" := "pg_catalog"."set_config"("__prefix" || '_armed'::"pg_catalog"."text", "__armed"::"pg_catalog"."text", true); INSERT INTO "config"."__judge_marker" AS "r6" ("nonce") VALUES ("__armed") RETURNING "r6"."ctid" INTO "__at"; DELETE FROM "config"."__judge_marker" AS "r7" WHERE "r7"."ctid" = "__at" ; END IF; END IF;
  RETURN NEW;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__capture_split_update_mxhqzaubi2"() FROM PUBLIC;

CREATE TRIGGER "__truncate"
  BEFORE TRUNCATE ON "config"."__judge_marker"
  FOR EACH STATEMENT EXECUTE FUNCTION "config"."__truncate_guard"();

COMMENT ON FUNCTION "config"."__day_unit_founding_fresh_bsapm7jstc"("pg_catalog"."date"[], "pg_catalog"."uuid") IS 'fresh founding of unit DayUnit';

COMMENT ON FUNCTION "config"."__edition_unit_founding_fresh_tcwmze5y57"(bigint[], "pg_catalog"."uuid") IS 'fresh founding of unit EditionUnit';

COMMENT ON FUNCTION "config"."__refresh_unit_founding_fresh_z26ctdo7fz"("pg_catalog"."date"[], "pg_catalog"."uuid") IS 'fresh founding of unit RefreshUnit';

COMMENT ON FUNCTION "config"."__day_unit_founding_judged_ltz5ptzlhq"("pg_catalog"."date"[], "pg_catalog"."uuid") IS 'judged founding of unit DayUnit';

COMMENT ON FUNCTION "config"."__edition_unit_founding_judged_rzzzqczfyn"(bigint[], "pg_catalog"."uuid") IS 'judged founding of unit EditionUnit';

COMMENT ON FUNCTION "config"."__refresh_unit_founding_judged_eaq2ajhewd"("pg_catalog"."date"[], "pg_catalog"."uuid") IS 'judged founding of unit RefreshUnit';

COMMENT ON FUNCTION "config"."__probe_client_secret_in_grant_xcsjh4ghbs"("config"."__delta_news_client_secret_onjt6xsbsz"[]) IS 'the row probe of rule ClientSecret(server) in Grant(server) over the rows a write adds to ClientSecret';

COMMENT ON FUNCTION "config"."__probe_granted_scope_in_grant_dwv2xzjxvc"("config"."__delta_news_granted_scope_66ky244fh2"[]) IS 'the row probe of rule GrantedScope(server) in Grant(server) over the rows a write adds to GrantedScope';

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

COMMENT ON FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"() IS 'the netting of the deltas of Adopted the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_adopted_zmku4nyvrh"(bigint[]) IS 'the rule judge of the deltas of Adopted and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"() IS 'the netting of the deltas of Bought the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_bought_bdphhhssni"(bigint[]) IS 'the rule judge of the deltas of Bought and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_claim_uwwoqe7un7"() IS 'the netting of the deltas of Claim the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_claim_77rcstegzj"(bigint[]) IS 'the rule judge of the deltas of Claim and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_event_ajqlfs6ywq"() IS 'the netting of the deltas of Event the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_event_zpb4c6jn6g"(bigint[]) IS 'the rule judge of the deltas of Event and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_relief_4vfkwpf7au"() IS 'the netting of the deltas of Relief the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_relief_3r744r4z67"(bigint[]) IS 'the rule judge of the deltas of Relief and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_sold_dwpsyax2ck"() IS 'the netting of the deltas of Sold the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_sold_3gryuduxnu"(bigint[]) IS 'the rule judge of the deltas of Sold and the relations its rules join it to';

COMMENT ON FUNCTION "config"."__judge_net_split_oq7zc6mwl4"() IS 'the netting of the deltas of Split the rule judge''s parts read';

COMMENT ON FUNCTION "config"."__judge_split_p3uacaa7xf"(bigint[]) IS 'the rule judge of the deltas of Split and the relations its rules join it to';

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
