CREATE SCHEMA "account";

CREATE SCHEMA "config";

CREATE SCHEMA "desk";

CREATE SCHEMA "sec";

CREATE FUNCTION "config"."__character_names_3dhvoadupw"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"short","long"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__character_names_3dhvoadupw"() FROM PUBLIC;

CREATE FUNCTION "config"."__gate_names_d7aflswkzu"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"account-unread","cash-deficit","foreign-buy","lots-apart","membership-churn","quote-stale","shares-apart","single-sale","solver-status","total-sold","unknown-symbol","unquoted","weights-invalid"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__gate_names_d7aflswkzu"() FROM PUBLIC;

CREATE FUNCTION "config"."__kind_names_jens2j3odz"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"Adopted","Bought","Sold","Split"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__kind_names_jens2j3odz"() FROM PUBLIC;

CREATE FUNCTION "config"."__mail_names_nhpzibelkx"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"digest","tick"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__mail_names_nhpzibelkx"() FROM PUBLIC;

CREATE FUNCTION "config"."__outcome_kind_names_f5w3yswzop"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"closed","crashed","done"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__outcome_kind_names_f5w3yswzop"() FROM PUBLIC;

CREATE FUNCTION "config"."__refusal_kind_names_py4qyizsio"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"alert","declined","expired"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__refusal_kind_names_py4qyizsio"() FROM PUBLIC;

CREATE FUNCTION "config"."__sale_reason_names_mt3vuoqqhr"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"harvest","trim"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__sale_reason_names_mt3vuoqqhr"() FROM PUBLIC;

CREATE FUNCTION "config"."__server_names_krkcpugm5y"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"mercury","robinhood"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__server_names_krkcpugm5y"() FROM PUBLIC;

CREATE FUNCTION "config"."__side_names_kvwpgwxwuw"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"buy","sell"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__side_names_kvwpgwxwuw"() FROM PUBLIC;

CREATE FUNCTION "config"."__solve_names_gjmutpw4my"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"halted","solved","unfunded","unpriced"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__solve_names_gjmutpw4my"() FROM PUBLIC;

CREATE FUNCTION "config"."__stage_names_46n7sj7wom"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"observe","decide","place","settle","record","report"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__stage_names_46n7sj7wom"() FROM PUBLIC;

CREATE FUNCTION "config"."__standing_kind_names_dgbmymfvf5"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"joining","leaving","member"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__standing_kind_names_dgbmymfvf5"() FROM PUBLIC;

CREATE FUNCTION "config"."__taxonomy_names_p7qth2gtfx"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"dei","ifrs-full","us-gaap"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__taxonomy_names_p7qth2gtfx"() FROM PUBLIC;

CREATE FUNCTION "config"."__verdict_names_hjp2vuimxy"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"dry-run","held","trade"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__verdict_names_hjp2vuimxy"() FROM PUBLIC;

CREATE FUNCTION "config"."__character_live_khutoe477a"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'C0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__character_live_khutoe477a"() FROM PUBLIC;

CREATE FUNCTION "config"."__gate_live_cfxpc3pfgh"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'FFF8'::bit varying;

REVOKE ALL ON FUNCTION "config"."__gate_live_cfxpc3pfgh"() FROM PUBLIC;

CREATE FUNCTION "config"."__kind_live_sjvuh6gbdh"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'F0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__kind_live_sjvuh6gbdh"() FROM PUBLIC;

CREATE FUNCTION "config"."__mail_live_jziipng5wy"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'C0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__mail_live_jziipng5wy"() FROM PUBLIC;

CREATE FUNCTION "config"."__outcome_kind_live_4mkipn6655"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'E0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__outcome_kind_live_4mkipn6655"() FROM PUBLIC;

CREATE FUNCTION "config"."__refusal_kind_live_vyrkawv7t5"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'E0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__refusal_kind_live_vyrkawv7t5"() FROM PUBLIC;

CREATE FUNCTION "config"."__sale_reason_live_dy6m5lgyzt"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'C0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__sale_reason_live_dy6m5lgyzt"() FROM PUBLIC;

CREATE FUNCTION "config"."__server_live_zbfo3esczl"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'C0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__server_live_zbfo3esczl"() FROM PUBLIC;

CREATE FUNCTION "config"."__side_live_iwjdxfniuy"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'C0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__side_live_iwjdxfniuy"() FROM PUBLIC;

CREATE FUNCTION "config"."__solve_live_cy42jkv43j"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'F0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__solve_live_cy42jkv43j"() FROM PUBLIC;

CREATE FUNCTION "config"."__stage_live_w2gdroxah7"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'FC'::bit varying;

REVOKE ALL ON FUNCTION "config"."__stage_live_w2gdroxah7"() FROM PUBLIC;

CREATE FUNCTION "config"."__standing_kind_live_pbhq3y67yc"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'E0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__standing_kind_live_pbhq3y67yc"() FROM PUBLIC;

CREATE FUNCTION "config"."__taxonomy_live_4wjm6lgtke"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'E0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__taxonomy_live_4wjm6lgtke"() FROM PUBLIC;

CREATE FUNCTION "config"."__verdict_live_pb54epxnby"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'E0'::bit varying;

REVOKE ALL ON FUNCTION "config"."__verdict_live_pb54epxnby"() FROM PUBLIC;

CREATE DOMAIN "account"."kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__kind_live_sjvuh6gbdh"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "account"."server" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__server_live_zbfo3esczl"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "config"."__sha256" AS "pg_catalog"."bytea" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) = 32) IS TRUE);

CREATE TABLE "config"."__ledger" (
  "folder" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" NOT NULL,
  "ordinal" integer NOT NULL,
  "file" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" NOT NULL,
  "source" "config"."__sha256" NOT NULL,
  "target" "config"."__sha256" NOT NULL,
  "files" integer NOT NULL,
  "digest" "config"."__sha256" NOT NULL,
  CONSTRAINT "__ledger_pk" PRIMARY KEY ("folder", "ordinal"),
  CONSTRAINT "__ledger_ordinal_check" CHECK (("ordinal" >= 0) IS TRUE),
  CONSTRAINT "__ledger_files_check" CHECK (("files" >= 0) IS TRUE)
);

REVOKE ALL ON TABLE "config"."__ledger" FROM PUBLIC;

CREATE TABLE "config"."__ledger_head" (
  "head" boolean NOT NULL,
  "folder" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" NOT NULL,
  "target" "config"."__sha256" NOT NULL,
  "complete" boolean NOT NULL,
  CONSTRAINT "__ledger_head_pk" PRIMARY KEY ("head"),
  CONSTRAINT "__ledger_head_row_check" CHECK (("head") IS TRUE)
);

REVOKE ALL ON TABLE "config"."__ledger_head" FROM PUBLIC;

CREATE TABLE "config"."__drift_proofs" (
  "object" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" NOT NULL,
  "ddl" "config"."__sha256" NOT NULL,
  "description" "config"."__sha256" NOT NULL,
  CONSTRAINT "__drift_proofs_pk" PRIMARY KEY ("object")
);

REVOKE ALL ON TABLE "config"."__drift_proofs" FROM PUBLIC;

CREATE DOMAIN "config"."character" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__character_live_khutoe477a"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "config"."__domain_3fcmko5jy4" AS numeric(18, 6) CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE > 0::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_jlb553b6ty" AS "pg_catalog"."date";

CREATE DOMAIN "config"."__domain_gbguwyw25u" AS integer CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE >= 2000 AND VALUE <= 9999) IS TRUE);

CREATE DOMAIN "config"."__domain_ck3xxummmy" AS bigint CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE > 0::bigint) IS TRUE);

CREATE DOMAIN "config"."__domain_qxyt3skugt" AS numeric(12, 10) CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE >= 0::numeric AND VALUE <= 1::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_azhscbpabj" AS bigint CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE >= 0::bigint) IS TRUE);

CREATE DOMAIN "config"."__domain_ovnpezqlws" AS numeric(24, 6);

CREATE DOMAIN "config"."__domain_eccfo2bncw" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[\u0001-\U0010FFFF]{10}\Z'::"pg_catalog"."text" AND VALUE ~ '\A[0-9]{10}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__domain_mlpio6xvip" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[A-Z][\-\.0-9A-Z]{0,11}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__domain_fmse5ie6v4" AS numeric(18, 6);

CREATE DOMAIN "config"."__domain_mbior6hifm" AS numeric(18, 6) CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE >= 0::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_vclsdy7vyh" AS bigint CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE >= 1::bigint) IS TRUE);

CREATE DOMAIN "config"."__text_mfcdhjaw6p" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) <= 1000 AND VALUE ~ '\A[\u0001-\u0009\u000B-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_ygwhfbvgnv" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[A-Za-z][0-9A-Za-z]{0,199}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_7wzwz65nxd" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) <= 320 AND VALUE ~ '\A[\u0001-\u0009\u000B-\u001F\!-\;\=\?A-\U0010FFFF]+\@[\u0001-\u0009\u000B-\u001F\!-\;\=\?A-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_2nx3hima3n" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[0-9A-Z][ \-\/-9A-Z]{0,19}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_ct7ngqzdfk" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) <= 4000 AND VALUE ~ '\A[\u0001-\u0009\u000B-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_owocrozpj7" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[\!\#-\[\]-\~]{1,255}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_mvtvgfpro4" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) <= 8192 AND VALUE ~ '\A[\!-\~]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_5ev4yhj7y2" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[\*\-\/-9A-Z\_a-z]{1,60}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_ds5ub52haj" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[0-9]{10}\-[0-9]{2}\-[0-9]{6}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_mz6waibcdu" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR ("pg_catalog"."octet_length"(VALUE) <= 320 AND VALUE ~ '\A[\u0001-\u0009\u000B-\;\=\?-\U0010FFFF]+(?:\<[\u0001-\u0009\u000B-\;\=\?A-\U0010FFFF]+\@[\u0001-\u0009\u000B-\;\=\?A-\U0010FFFF]+\>)?\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_3lsrt4l3su" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[ \-\.0-\:A-Z\_a-z]{1,200}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_yaxdse7h4y" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NULL OR (VALUE ~ '\A[\-\.0-\:A-Z\_a-z]{1,160}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "desk"."gate" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 16 THEN "pg_catalog"."get_bit"("config"."__gate_live_cfxpc3pfgh"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."mail" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__mail_live_jziipng5wy"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."outcome_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__outcome_kind_live_4mkipn6655"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."refusal_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__refusal_kind_live_vyrkawv7t5"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."sale_reason" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__sale_reason_live_dy6m5lgyzt"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."side" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__side_live_iwjdxfniuy"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."solve" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__solve_live_cy42jkv43j"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."stage" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__stage_live_w2gdroxah7"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."standing_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__standing_kind_live_pbhq3y67yc"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."verdict" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__verdict_live_pb54epxnby"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "sec"."taxonomy" AS smallint CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__taxonomy_live_4wjm6lgtke"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE TYPE "config"."__delta_news_adopted_giddh4vzmv" AS ("acquired" "pg_catalog"."date", "cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "cost" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_adopted_giddh4vzmv" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_bought_7vlsgbvn7i" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "price" numeric(18, 6), "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_bought_7vlsgbvn7i" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_claim_lw6327gkbx" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "holder" bigint, "on" "pg_catalog"."date", "part" bigint, "side" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_claim_lw6327gkbx" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_client_secret_fb5o3cbsvh" AS ("secret" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_client_secret_fb5o3cbsvh" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_event_fcab3zrn6c" AS ("kind" smallint, "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_event_fcab3zrn6c" FROM PUBLIC;

CREATE TYPE "config"."__delta_olds_grant_bqs234dojf" AS ("client" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "issuer" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "refresh" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint);

REVOKE ALL ON TYPE "config"."__delta_olds_grant_bqs234dojf" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_granted_scope_u5oxykqtnt" AS ("scope" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_granted_scope_u5oxykqtnt" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_sold_yoilwzggbc" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lots" bigint, "order" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "price" numeric(18, 6), "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_sold_yoilwzggbc" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_split_f4cd2icnde" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "issued" bigint, "seq" bigint, "surrendered" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_split_f4cd2icnde" FROM PUBLIC;

CREATE TYPE "config"."__outcome_row_ed2wvuigq4" AS ("tag" smallint, "__a1_stage_d23slqu2jv" smallint);

REVOKE ALL ON TYPE "config"."__outcome_row_ed2wvuigq4" FROM PUBLIC;

CREATE DOMAIN "config"."outcome" AS "config"."__outcome_row_ed2wvuigq4" CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE (VALUE)."tag" WHEN 0::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a1_stage_d23slqu2jv") = 0 WHEN 1::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a1_stage_d23slqu2jv"::"desk"."stage") = 0 WHEN 2::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a1_stage_d23slqu2jv") = 0 ELSE false END) IS TRUE);

CREATE TYPE "config"."__standing_row_he4z3q34ke" AS ("tag" smallint, "__a0_days_3b2axvcsac" bigint, "__a1_days_m4feakarxs" bigint);

REVOKE ALL ON TYPE "config"."__standing_row_he4z3q34ke" FROM PUBLIC;

CREATE DOMAIN "config"."standing" AS "config"."__standing_row_he4z3q34ke" CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE (VALUE)."tag" WHEN 0::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a0_days_3b2axvcsac"::"config"."__domain_vclsdy7vyh") = 0 AND "pg_catalog"."num_nonnulls"((VALUE)."__a1_days_m4feakarxs") = 0 WHEN 1::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a1_days_m4feakarxs"::"config"."__domain_vclsdy7vyh") = 0 AND "pg_catalog"."num_nonnulls"((VALUE)."__a0_days_3b2axvcsac") = 0 WHEN 2::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a0_days_3b2axvcsac", (VALUE)."__a1_days_m4feakarxs") = 0 ELSE false END) IS TRUE);

CREATE OR REPLACE FUNCTION "config"."__refuse"("state" "pg_catalog"."text", "constraint_name" "pg_catalog"."text", "detail" "pg_catalog"."text") RETURNS boolean
LANGUAGE plpgsql VOLATILE PARALLEL SAFE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  RAISE EXCEPTION 'grizzle refused the statement' USING ERRCODE = "state", CONSTRAINT = "constraint_name", DETAIL = "detail";
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__refuse"("pg_catalog"."text", "pg_catalog"."text", "pg_catalog"."text") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__borrow"("ids" bigint[], "exclusive" boolean[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'NO_GATHER(r1)'
AS $$
DECLARE
  "at" integer;
BEGIN
  FOR "at" IN SELECT DISTINCT "r1"."c1" FROM "pg_catalog"."generate_subscripts"("ids", 1) AS "r1"("c1") ORDER BY "r1"."c1" LOOP IF ("exclusive")["at"] THEN PERFORM "pg_catalog"."pg_advisory_xact_lock"(("ids")["at"]); ELSE PERFORM "pg_catalog"."pg_advisory_xact_lock_shared"(("ids")["at"]); END IF; END LOOP;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__borrow"(bigint[], boolean[]) FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__snapshot_guard"("fingerprint" "pg_catalog"."text") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'SEQ_SCAN(r3@r2) NO_GATHER(r3@r2)'
AS $$
DECLARE
  "verdict" "pg_catalog"."text";
BEGIN
  IF NOT EXISTS (SELECT 1 FROM "pg_catalog"."pg_get_loaded_modules"() AS "r1"("c1", "c2", "c3") WHERE "r1"."c1" = 'pg_plan_advice'::"pg_catalog"."text") THEN RAISE EXCEPTION 'pg_plan_advice is not loaded in this session: a superuser loads it for the database (ALTER DATABASE ... SET session_preload_libraries = ''pg_plan_advice'') or for the server (shared_preload_libraries = ''pg_plan_advice'')' USING ERRCODE = '55Z04'::"pg_catalog"."text"; END IF;
  "verdict" := COALESCE((SELECT "r2"."c1" FROM (SELECT CASE WHEN NOT "r3"."complete" THEN 'migrating'::"pg_catalog"."text" WHEN "r3"."target" = "pg_catalog"."decode"("fingerprint", 'hex'::"pg_catalog"."text") THEN 'admitted'::"pg_catalog"."text" ELSE 'migrated'::"pg_catalog"."text" END FROM "config"."__ledger_head" AS "r3" OFFSET 0::bigint) AS "r2"("c1")), 'migrated'::"pg_catalog"."text");
  IF "verdict" = 'migrating'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a grizzle migration of this schema is running or stopped part-way' USING ERRCODE = '55Z02'::"pg_catalog"."text"; ELSIF "verdict" <> 'admitted'::"pg_catalog"."text" THEN RAISE EXCEPTION 'the latest grizzle migration of this schema is not the snapshot of this Db' USING ERRCODE = '55Z01'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") FROM PUBLIC;

COMMENT ON FUNCTION "config"."__character_names_3dhvoadupw"() IS 'names of roster Character (4c8816e232ec8c191cc17f65429a16dcbee15334110b0bdf3cf1653669b25372)';

COMMENT ON FUNCTION "config"."__gate_names_d7aflswkzu"() IS 'names of roster Gate (4c161efb24e05a28a0db8f4f5b93453f2a7f87c4d1172c9e72206a3018c285ac)';

COMMENT ON FUNCTION "config"."__kind_names_jens2j3odz"() IS 'names of roster Kind (8516e70e00ac8f38f5408cdd31ac9c37a3660f0b29f1bd816933cdc134a11802)';

COMMENT ON FUNCTION "config"."__mail_names_nhpzibelkx"() IS 'names of roster Mail (19712d5b006f2a64d0cf2f859c20f4748894c30e7c60ac04f826b182a67acdbc)';

COMMENT ON FUNCTION "config"."__outcome_kind_names_f5w3yswzop"() IS 'names of roster OutcomeKind (4b5643b363ffa259435edca76bbdffad4e51b2cd57f2a261ff1ae951fcf06286)';

COMMENT ON FUNCTION "config"."__refusal_kind_names_py4qyizsio"() IS 'names of roster RefusalKind (7501a4d09d31a0b965997e2f768411a04fe48de83255375f131632d6e2e0b2b1)';

COMMENT ON FUNCTION "config"."__sale_reason_names_mt3vuoqqhr"() IS 'names of roster SaleReason (436d357a44a91db9efcb1e8f29953804b3037beb5c441c35f2249c08dc43e632)';

COMMENT ON FUNCTION "config"."__server_names_krkcpugm5y"() IS 'names of roster Server (c3588a66b180e19d34be8d4629861e9b4dd3170a04965f1d06140fdec4c64a41)';

COMMENT ON FUNCTION "config"."__side_names_kvwpgwxwuw"() IS 'names of roster Side (7161264bc2ed9afdb6a77346dff1edb165801f2eb0869078ec0a5c5e58668684)';

COMMENT ON FUNCTION "config"."__solve_names_gjmutpw4my"() IS 'names of roster Solve (d00a947faf334ee24c94e8e8be5e8588558e5577ff00f24474390ec56884c633)';

COMMENT ON FUNCTION "config"."__stage_names_46n7sj7wom"() IS 'names of roster Stage (71b53617826ead7b74dc040975c86adf46512ccd4ce58627caf4dab29d124cfa)';

COMMENT ON FUNCTION "config"."__standing_kind_names_dgbmymfvf5"() IS 'names of roster StandingKind (7351d41bb773551ae26913f0ed9740c609ec50c14bdde87229fa707f31040f66)';

COMMENT ON FUNCTION "config"."__taxonomy_names_p7qth2gtfx"() IS 'names of roster Taxonomy (c7f6eecd420f6f9c472bf1445f6bf865e46e77cd91db572514e7bd4eb63a67aa)';

COMMENT ON FUNCTION "config"."__verdict_names_hjp2vuimxy"() IS 'names of roster Verdict (8ed64c27d57670e76724bb4cc99cb1f26e3a7b3fd902a1c519d45bedff6a5447)';

COMMENT ON FUNCTION "config"."__character_live_khutoe477a"() IS 'live codes of roster Character (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__gate_live_cfxpc3pfgh"() IS 'live codes of roster Gate (e79bfce2f47606d52f27e502d6c35b0c7b3674a75f45a4bd15d681032e76277f)';

COMMENT ON FUNCTION "config"."__kind_live_sjvuh6gbdh"() IS 'live codes of roster Kind (b74579d3b64ecff081cab2731adb2464f839e99b2eed45d65b3c1547c74f2de1)';

COMMENT ON FUNCTION "config"."__mail_live_jziipng5wy"() IS 'live codes of roster Mail (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__outcome_kind_live_4mkipn6655"() IS 'live codes of roster OutcomeKind (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__refusal_kind_live_vyrkawv7t5"() IS 'live codes of roster RefusalKind (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__sale_reason_live_dy6m5lgyzt"() IS 'live codes of roster SaleReason (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__server_live_zbfo3esczl"() IS 'live codes of roster Server (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__side_live_iwjdxfniuy"() IS 'live codes of roster Side (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__solve_live_cy42jkv43j"() IS 'live codes of roster Solve (b74579d3b64ecff081cab2731adb2464f839e99b2eed45d65b3c1547c74f2de1)';

COMMENT ON FUNCTION "config"."__stage_live_w2gdroxah7"() IS 'live codes of roster Stage (ff25cb7ef936c9a259d64952fb881db2ec478880c026b52a90e1c8d8fa961147)';

COMMENT ON FUNCTION "config"."__standing_kind_live_pbhq3y67yc"() IS 'live codes of roster StandingKind (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__taxonomy_live_4wjm6lgtke"() IS 'live codes of roster Taxonomy (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__verdict_live_pb54epxnby"() IS 'live codes of roster Verdict (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON DOMAIN "config"."__domain_3fcmko5jy4" IS 'domain of definition 0852e0b8be66090a68c878aa2bd0b26b3e893dc1c9746eeb199e5bb6455e4a65';

COMMENT ON DOMAIN "config"."__domain_jlb553b6ty" IS 'domain of definition 08cf5a80d5cccb30b8d2533ace3eca31500d0a433d0ebb2ddd18cec398f6d33c';

COMMENT ON DOMAIN "config"."__domain_gbguwyw25u" IS 'domain of definition 1f33f5d91210c2f46db1759c6094b8137239cc005b3f55373717d4f4388d4ad7';

COMMENT ON DOMAIN "config"."__domain_ck3xxummmy" IS 'domain of definition 26ef9965feb35618a5f75261249c9861fd14d8fdafcde3e719c93ec9b8b4f811';

COMMENT ON DOMAIN "config"."__domain_qxyt3skugt" IS 'domain of definition 2fb942e4bd66ec63b819e7abcb97801ce3b283ce22d918198d17557f88a3655a';

COMMENT ON DOMAIN "config"."__domain_azhscbpabj" IS 'domain of definition 39922592cedecf769d6df372d6df99e0b82206b0bf6dacd9722d0490f83cc782';

COMMENT ON DOMAIN "config"."__domain_ovnpezqlws" IS 'domain of definition 53db08745a6f7373fa635222e5d81c2dc013dc8a1524a1f2ac13b0e9075a6320';

COMMENT ON DOMAIN "config"."__domain_eccfo2bncw" IS 'domain of definition 56253c0a49a0495c39185b75ef6e6e56ab6aa95dfc8c756a570e90047efa149d';

COMMENT ON DOMAIN "config"."__domain_mlpio6xvip" IS 'domain of definition 771967a8ae9f2617cb92102eed50279b3d04f70df5790a6d925e99036b7e8c39';

COMMENT ON DOMAIN "config"."__domain_fmse5ie6v4" IS 'domain of definition 7c5ad0b1aa83d5f22162fb70ea1dbc1557b658c96e132be3c0f7e2b3cd1f4001';

COMMENT ON DOMAIN "config"."__domain_mbior6hifm" IS 'domain of definition 9bc56d9240b701bd8aaed90a6a4264741957daa5516770f038060085d9d0c199';

COMMENT ON DOMAIN "config"."__domain_vclsdy7vyh" IS 'domain of definition bc2f0f7223b20e6b9c8e1ee013f12374b92d7880be408a46fb4a175750f41469';

COMMENT ON DOMAIN "config"."__text_mfcdhjaw6p" IS 'text domain of definition 2285aa8b9a24dabcc5297fbcb97b4c36b2a8e8914d5d29cc8317bd25a89c76b3';

COMMENT ON DOMAIN "config"."__text_ygwhfbvgnv" IS 'text domain of definition 2a33d211674e46aff81e6fdd7b797e634bbeba168d0cb34f870cd398658fe925';

COMMENT ON DOMAIN "config"."__text_7wzwz65nxd" IS 'text domain of definition 35a879ddbb61cbc8ebca8c36d671b489f3064a67809043b9a07ba256b12ccaa8';

COMMENT ON DOMAIN "config"."__text_2nx3hima3n" IS 'text domain of definition 3fea7f44f81bef79883908653318cc3a01a74c16cb15a6ba694f6468654da5f0';

COMMENT ON DOMAIN "config"."__text_ct7ngqzdfk" IS 'text domain of definition 6a65e301ccedac0dfb723f0bbbb34e854182623ed5f5a0ee514a320e693b0558';

COMMENT ON DOMAIN "config"."__text_owocrozpj7" IS 'text domain of definition 7be720f289babddd0b509d56fd295eb44dc763f0f98e60059c64d7047eb21b90';

COMMENT ON DOMAIN "config"."__text_mvtvgfpro4" IS 'text domain of definition 7d8939aa40ed4177feaf90a3620c42bad520955558719cab694746c2ab338bbe';

COMMENT ON DOMAIN "config"."__text_5ev4yhj7y2" IS 'text domain of definition 7f90e1109039649be45726da35428325a763aa237c1cd71f771405ccea7065f3';

COMMENT ON DOMAIN "config"."__text_ds5ub52haj" IS 'text domain of definition 98f7e04d3182feea77abf17fe24e98c5f3f57223bec7c373e5227e1539ad0c2b';

COMMENT ON DOMAIN "config"."__text_mz6waibcdu" IS 'text domain of definition aea740b6760fa1e821f26190e49f4ae01b589c4334bb42539f150019b988369b';

COMMENT ON DOMAIN "config"."__text_3lsrt4l3su" IS 'text domain of definition cf8fc65967fce29ef6bf7b711b5944f7576d3b6a5b0d3eb8a891acd302379f15';

COMMENT ON DOMAIN "config"."__text_yaxdse7h4y" IS 'text domain of definition d3cdcd8a6b2fe06096ceb40b3e6ed99c6c767ee3c4f0cec03f84fefed98463e6';

COMMENT ON TYPE "config"."__delta_news_adopted_giddh4vzmv" IS 'delta of news of Adopted';

COMMENT ON TYPE "config"."__delta_news_bought_7vlsgbvn7i" IS 'delta of news of Bought';

COMMENT ON TYPE "config"."__delta_news_claim_lw6327gkbx" IS 'delta of news of Claim';

COMMENT ON TYPE "config"."__delta_news_client_secret_fb5o3cbsvh" IS 'delta of news of ClientSecret';

COMMENT ON TYPE "config"."__delta_news_event_fcab3zrn6c" IS 'delta of news of Event';

COMMENT ON TYPE "config"."__delta_olds_grant_bqs234dojf" IS 'delta of olds of Grant';

COMMENT ON TYPE "config"."__delta_news_granted_scope_u5oxykqtnt" IS 'delta of news of GrantedScope';

COMMENT ON TYPE "config"."__delta_news_sold_yoilwzggbc" IS 'delta of news of Sold';

COMMENT ON TYPE "config"."__delta_news_split_f4cd2icnde" IS 'delta of news of Split';

COMMENT ON TYPE "config"."__outcome_row_ed2wvuigq4" IS 'the composite of variant Outcome';

COMMENT ON TYPE "config"."__standing_row_he4z3q34ke" IS 'the composite of variant Standing';
