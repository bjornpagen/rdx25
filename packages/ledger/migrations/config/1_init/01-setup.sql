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

CREATE FUNCTION "config"."__server_names_mpkr6kng5j"() RETURNS "pg_catalog"."name"[]
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN '{"robinhood"}'::"pg_catalog"."name"[];

REVOKE ALL ON FUNCTION "config"."__server_names_mpkr6kng5j"() FROM PUBLIC;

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

CREATE FUNCTION "config"."__server_live_pl6rhcxh2a"() RETURNS bit varying
LANGUAGE sql IMMUTABLE PARALLEL SAFE
RETURN X'80'::bit varying;

REVOKE ALL ON FUNCTION "config"."__server_live_pl6rhcxh2a"() FROM PUBLIC;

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

CREATE DOMAIN "account"."kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__kind_live_sjvuh6gbdh"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "config"."__sha256" AS "pg_catalog"."bytea" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) = 32) IS TRUE);

CREATE DOMAIN "config"."__ledger_file_name" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) <= 255) IS TRUE);

CREATE TABLE "config"."__ledger" (
  "folder" "config"."__ledger_file_name" NOT NULL,
  "source" "config"."__sha256" NOT NULL,
  "target" "config"."__sha256" NOT NULL,
  "files" integer NOT NULL,
  "meta" "config"."__sha256" NOT NULL,
  "started" integer NOT NULL,
  CONSTRAINT "__ledger_pk" PRIMARY KEY ("folder"),
  CONSTRAINT "__ledger_files_check" CHECK (("files" >= 0) IS TRUE),
  CONSTRAINT "__ledger_started_check" CHECK (("started" >= 0) IS TRUE)
);

REVOKE ALL ON TABLE "config"."__ledger" FROM PUBLIC;

CREATE TABLE "config"."__ledger_files" (
  "folder" "config"."__ledger_file_name" NOT NULL,
  "ordinal" integer NOT NULL,
  "file" "config"."__ledger_file_name" NOT NULL,
  "digest" "config"."__sha256" NOT NULL,
  CONSTRAINT "__ledger_files_pk" PRIMARY KEY ("folder", "ordinal"),
  CONSTRAINT "__ledger_files_ordinal_check" CHECK (("ordinal" >= 1) IS TRUE)
);

ALTER TABLE "config"."__ledger_files" ADD CONSTRAINT "__ledger_files_folder_fk" FOREIGN KEY ("folder") REFERENCES "config"."__ledger" ("folder") MATCH SIMPLE;

REVOKE ALL ON TABLE "config"."__ledger_files" FROM PUBLIC;

CREATE TABLE "config"."__ledger_head" (
  "head" boolean NOT NULL,
  "folder" "config"."__ledger_file_name" NOT NULL,
  "target" "config"."__sha256" NOT NULL,
  "complete" boolean NOT NULL,
  CONSTRAINT "__ledger_head_pk" PRIMARY KEY ("head"),
  CONSTRAINT "__ledger_head_row_check" CHECK (("head") IS TRUE)
);

ALTER TABLE "config"."__ledger_head" ADD CONSTRAINT "__ledger_head_folder_fk" FOREIGN KEY ("folder") REFERENCES "config"."__ledger" ("folder") MATCH SIMPLE;

REVOKE ALL ON TABLE "config"."__ledger_head" FROM PUBLIC;

CREATE TABLE "config"."__drift_proofs" (
  "object" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" NOT NULL,
  "ddl" "config"."__sha256" NOT NULL,
  "description" "config"."__sha256" NOT NULL,
  CONSTRAINT "__drift_proofs_pk" PRIMARY KEY ("object")
);

REVOKE ALL ON TABLE "config"."__drift_proofs" FROM PUBLIC;

CREATE DOMAIN "config"."character" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__character_live_khutoe477a"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "config"."__domain_esriwhonmn" AS numeric(24, 10);

CREATE DOMAIN "config"."__domain_hjgty42lu6" AS integer CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE >= 2000 AND VALUE <= 9999) IS TRUE);

CREATE DOMAIN "config"."__domain_yy3ppesudp" AS numeric(12, 10) CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE >= 0::numeric AND VALUE <= 1::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_lapyt6ffsm" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[A-Z][\-\.0-9A-Z]{0,11}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__domain_kp7mk3o6bk" AS "pg_catalog"."date";

CREATE DOMAIN "config"."__domain_aiwg6pz34x" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[\u0001-\U0010FFFF]{10}\Z'::"pg_catalog"."text" AND VALUE ~ '\A[0-9]{10}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__domain_ndlxap5tfx" AS numeric(18, 6);

CREATE DOMAIN "config"."__domain_4rhue24ldm" AS bigint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE >= 0::bigint) IS TRUE);

CREATE DOMAIN "config"."__domain_3uhriclup2" AS bigint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE > 0::bigint) IS TRUE);

CREATE DOMAIN "config"."__domain_iuw2cft7it" AS bigint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE >= 1::bigint) IS TRUE);

CREATE DOMAIN "config"."__domain_bmerqzde3w" AS numeric(18, 6) CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE >= 0::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_dsonswrtfi" AS numeric(18, 6) CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE > 0::numeric) IS TRUE);

CREATE DOMAIN "config"."__domain_veeupwa7kz" AS numeric(24, 6);

CREATE DOMAIN "config"."__text_o3t5yo62nw" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[ \-\.0-\:A-Z\_a-z]{1,200}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_5vvt3nd5ak" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) <= 8192 AND VALUE ~ '\A[\!-\~]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_vfgd7km6uo" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[0-9A-Z][ \-\/-9A-Z]{0,19}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_7l3vykhg4t" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) <= 320 AND VALUE ~ '\A[\u0001-\u0009\u000B-\u001F\!-\;\=\?A-\U0010FFFF]+\@[\u0001-\u0009\u000B-\u001F\!-\;\=\?A-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_pcrspjmnvy" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[\!\#-\[\]-\~]{1,255}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_vosfc4ezst" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[\-\.0-\:A-Z\_a-z]{1,160}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_rkug5i72ft" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) <= 1000 AND VALUE ~ '\A[\u0001-\u0009\u000B-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_nntkbzkfxk" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR ("pg_catalog"."octet_length"(VALUE) <= 4000 AND VALUE ~ '\A[\u0001-\u0009\u000B-\U0010FFFF]+\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_w6cn7kkhqx" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[0-9]{10}\-[0-9]{2}\-[0-9]{6}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_ez2dd6xjso" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[A-Za-z][0-9A-Za-z]{0,199}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "config"."__text_lwfezz3tdj" AS "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (VALUE ~ '\A[\*\-\/-9A-Z\_a-z]{1,60}\Z'::"pg_catalog"."text") IS TRUE);

CREATE DOMAIN "desk"."gate" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 16 THEN "pg_catalog"."get_bit"("config"."__gate_live_cfxpc3pfgh"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."mail" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__mail_live_jziipng5wy"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."outcome_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__outcome_kind_live_4mkipn6655"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."refusal_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__refusal_kind_live_vyrkawv7t5"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."sale_reason" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__sale_reason_live_dy6m5lgyzt"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."server" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__server_live_pl6rhcxh2a"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."side" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__side_live_iwjdxfniuy"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."solve" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__solve_live_cy42jkv43j"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."stage" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__stage_live_w2gdroxah7"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."standing_kind" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__standing_kind_live_pbhq3y67yc"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "desk"."verdict" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__verdict_live_pb54epxnby"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE DOMAIN "sec"."taxonomy" AS smallint CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__taxonomy_live_4wjm6lgtke"(), VALUE::integer) = 1 ELSE false END) IS TRUE);

CREATE TYPE "config"."__delta_news_adopted_caz3vo44x3" AS ("acquired" "pg_catalog"."date", "cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "cost" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_adopted_caz3vo44x3" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_bought_ijofamehgv" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "notional" numeric(18, 6), "price" numeric(18, 6), "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_bought_ijofamehgv" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_claim_czgvw3rer2" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "holder" bigint, "on" "pg_catalog"."date", "part" bigint, "side" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_claim_czgvw3rer2" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_client_secret_png6r6qw6q" AS ("secret" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_client_secret_png6r6qw6q" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_event_qq6gc4hi6t" AS ("kind" smallint, "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_event_qq6gc4hi6t" FROM PUBLIC;

CREATE TYPE "config"."__delta_olds_grant_d7vohfgnzx" AS ("client" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "issuer" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "refresh" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint);

REVOKE ALL ON TYPE "config"."__delta_olds_grant_d7vohfgnzx" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_granted_scope_esg2zsvppr" AS ("scope" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_granted_scope_esg2zsvppr" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_relief_g6bxweyg7v" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_relief_g6bxweyg7v" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_sold_f6u3b6sbpr" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lots" bigint, "notional" numeric(18, 6), "order" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "price" numeric(18, 6), "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_sold_f6u3b6sbpr" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_split_mlenjahayh" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "issued" bigint, "seq" bigint, "surrendered" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_split_mlenjahayh" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_adopted_oyc2nk7wng" AS ("__delta_news_adopted_caz3vo44x3" "config"."__delta_news_adopted_caz3vo44x3"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_adopted_oyc2nk7wng" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_bought_fbczqiivmv" AS ("__delta_news_bought_ijofamehgv" "config"."__delta_news_bought_ijofamehgv"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_bought_fbczqiivmv" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_claim_53dhyoa45h" AS ("__delta_news_claim_czgvw3rer2" "config"."__delta_news_claim_czgvw3rer2"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_claim_53dhyoa45h" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_event_amgxndlj7a" AS ("__delta_news_event_qq6gc4hi6t" "config"."__delta_news_event_qq6gc4hi6t"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_event_amgxndlj7a" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_relief_lewbi2ig6l" AS ("__delta_news_relief_g6bxweyg7v" "config"."__delta_news_relief_g6bxweyg7v"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_relief_lewbi2ig6l" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_sold_mrnqv4sswt" AS ("__delta_news_sold_f6u3b6sbpr" "config"."__delta_news_sold_f6u3b6sbpr"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_sold_mrnqv4sswt" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_split_xpn274wu66" AS ("__delta_news_split_mlenjahayh" "config"."__delta_news_split_mlenjahayh"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_split_xpn274wu66" FROM PUBLIC;

CREATE TYPE "config"."__outcome_row_ed2wvuigq4" AS ("tag" smallint, "__a1_stage_d23slqu2jv" smallint);

REVOKE ALL ON TYPE "config"."__outcome_row_ed2wvuigq4" FROM PUBLIC;

CREATE DOMAIN "config"."outcome" AS "config"."__outcome_row_ed2wvuigq4" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE (VALUE)."tag" WHEN 0::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a1_stage_d23slqu2jv") = 0 WHEN 1::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a1_stage_d23slqu2jv"::"desk"."stage") = 0 WHEN 2::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a1_stage_d23slqu2jv") = 0 ELSE false END) IS TRUE);

CREATE TYPE "config"."__standing_row_he4z3q34ke" AS ("tag" smallint, "__a0_days_3b2axvcsac" bigint, "__a1_days_m4feakarxs" bigint);

REVOKE ALL ON TYPE "config"."__standing_row_he4z3q34ke" FROM PUBLIC;

CREATE DOMAIN "config"."standing" AS "config"."__standing_row_he4z3q34ke" CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE (VALUE)."tag" WHEN 0::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a0_days_3b2axvcsac"::"config"."__domain_iuw2cft7it") = 0 AND "pg_catalog"."num_nonnulls"((VALUE)."__a1_days_m4feakarxs") = 0 WHEN 1::smallint THEN "pg_catalog"."num_nulls"((VALUE)."__a1_days_m4feakarxs"::"config"."__domain_iuw2cft7it") = 0 AND "pg_catalog"."num_nonnulls"((VALUE)."__a0_days_3b2axvcsac") = 0 WHEN 2::smallint THEN "pg_catalog"."num_nonnulls"((VALUE)."__a0_days_3b2axvcsac", (VALUE)."__a1_days_m4feakarxs") = 0 ELSE false END) IS TRUE);

CREATE OR REPLACE FUNCTION "config"."__refuse"("state" "pg_catalog"."text", "constraint_name" "pg_catalog"."text", "detail" "pg_catalog"."text") RETURNS boolean
LANGUAGE plpgsql VOLATILE PARALLEL SAFE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
BEGIN
  RAISE EXCEPTION 'grizzle refused the statement' USING ERRCODE = "state", CONSTRAINT = "constraint_name", DETAIL = "detail";
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__refuse"("pg_catalog"."text", "pg_catalog"."text", "pg_catalog"."text") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__borrow"("ids" bigint[], "exclusive" boolean[]) RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "at" integer;
BEGIN
  FOR "at" IN SELECT DISTINCT "r1"."c1" FROM "pg_catalog"."generate_subscripts"("ids", 1) AS "r1"("c1") ORDER BY "r1"."c1" LOOP PERFORM CASE WHEN ("exclusive")["at"] THEN "pg_catalog"."pg_advisory_xact_lock"(("ids")["at"]) ELSE "pg_catalog"."pg_advisory_xact_lock_shared"(("ids")["at"]) END; END LOOP;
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
  "verdict" := COALESCE((SELECT "r2"."c1" FROM (SELECT CASE WHEN NOT "r3"."complete" THEN 'migrating'::"pg_catalog"."text" WHEN "r3"."target" = "pg_catalog"."decode"("fingerprint", 'hex'::"pg_catalog"."text") THEN 'admitted'::"pg_catalog"."text" ELSE 'migrated'::"pg_catalog"."text" END FROM "config"."__ledger_head" AS "r3" OFFSET 0) AS "r2"("c1")), 'migrated'::"pg_catalog"."text");
  IF "verdict" = 'migrating'::"pg_catalog"."text" THEN RAISE EXCEPTION 'a grizzle migration of this schema is running or stopped part-way' USING ERRCODE = '55Z02'::"pg_catalog"."text"; ELSIF "verdict" <> 'admitted'::"pg_catalog"."text" THEN RAISE EXCEPTION 'the latest grizzle migration of this schema is not the snapshot of this Db' USING ERRCODE = '55Z01'::"pg_catalog"."text"; END IF;
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__claims"() RETURNS "pg_catalog"."text"
LANGUAGE plpgsql VOLATILE PARALLEL RESTRICTED SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r2@r1 config.__sessions_pk) NO_GATHER(r2@r1)'
AS $$
BEGIN
  RETURN (SELECT "r1"."c1" FROM (SELECT CASE WHEN "pg_catalog"."left"(COALESCE("pg_catalog"."current_setting"('grizzle.claims'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), 64) = "pg_catalog"."encode"("pg_catalog"."sha256"("pg_catalog"."uuid_send"("r2"."__secret") || "pg_catalog"."sha256"("pg_catalog"."convert_to"((("pg_catalog"."extract"('epoch'::"pg_catalog"."text", "pg_catalog"."transaction_timestamp"()) * 1000000::numeric)::bigint)::"pg_catalog"."text" || ':'::"pg_catalog"."text" || "pg_catalog"."substring"(COALESCE("pg_catalog"."current_setting"('grizzle.claims'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), 65), 'UTF8'::"pg_catalog"."text"))), 'hex'::"pg_catalog"."text") THEN "pg_catalog"."substring"(COALESCE("pg_catalog"."current_setting"('grizzle.claims'::"pg_catalog"."text", true), ''::"pg_catalog"."text"), 65) ELSE ''::"pg_catalog"."text" END FROM "config"."__sessions" AS "r2" WHERE "r2"."__pid" = "pg_catalog"."pg_backend_pid"() OFFSET 0) AS "r1"("c1"));
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__claims"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__enter_claims"("key" "pg_catalog"."uuid", "document" "pg_catalog"."text") RETURNS "pg_catalog"."void"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = 'INDEX_SCAN(r2@r1 config.__sessions_pk) NO_GATHER(r2@r1)'
AS $$
BEGIN
  IF NOT COALESCE((SELECT "r1"."c1" FROM (SELECT "r2"."__secret" = "key" FROM "config"."__sessions" AS "r2" WHERE "r2"."__pid" = "pg_catalog"."pg_backend_pid"() OFFSET 0) AS "r1"("c1")), false) THEN RAISE EXCEPTION 'these claims are refused: the key is not this session''s secret, or no seal sealed it' USING ERRCODE = '28Z01'::"pg_catalog"."text"; END IF;
  PERFORM "pg_catalog"."set_config"('grizzle.claims'::"pg_catalog"."text", "pg_catalog"."encode"("pg_catalog"."sha256"("pg_catalog"."uuid_send"("key") || "pg_catalog"."sha256"("pg_catalog"."convert_to"((("pg_catalog"."extract"('epoch'::"pg_catalog"."text", "pg_catalog"."transaction_timestamp"()) * 1000000::numeric)::bigint)::"pg_catalog"."text" || ':'::"pg_catalog"."text" || "document", 'UTF8'::"pg_catalog"."text"))), 'hex'::"pg_catalog"."text") || "document", true);
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__enter_claims"("pg_catalog"."uuid", "pg_catalog"."text") FROM PUBLIC;

CREATE OR REPLACE FUNCTION "config"."__seal_session"() RETURNS "pg_catalog"."uuid"
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = "pg_catalog", "pg_temp" SET pg_plan_advice.advice = ''
AS $$
DECLARE
  "begun" bigint;
  "sealed" "pg_catalog"."uuid";
BEGIN
  "begun" := (SELECT ("pg_catalog"."extract"('epoch'::"pg_catalog"."text", "r1"."c11") * 1000000::numeric)::bigint FROM "pg_catalog"."pg_stat_get_activity"("pg_catalog"."pg_backend_pid"()) AS "r1"("c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11"));
  INSERT INTO "config"."__sessions" AS "r2" ("__pid", "__started", "__secret") VALUES ("pg_catalog"."pg_backend_pid"(), "begun", "pg_catalog"."gen_random_uuid"()) ON CONFLICT ("__pid") DO UPDATE SET "__started" = EXCLUDED."__started", "__secret" = EXCLUDED."__secret" WHERE "r2"."__started" <> EXCLUDED."__started" RETURNING "r2"."__secret" INTO "sealed";
  IF "pg_catalog"."num_nulls"("sealed") = 1 THEN RAISE EXCEPTION 'a session is sealed once: this one is sealed already' USING ERRCODE = '55Z05'::"pg_catalog"."text"; END IF;
  RETURN "sealed";
END
$$;

REVOKE EXECUTE ON FUNCTION "config"."__seal_session"() FROM PUBLIC;

COMMENT ON FUNCTION "config"."__character_names_3dhvoadupw"() IS 'names of roster Character (4c8816e232ec8c191cc17f65429a16dcbee15334110b0bdf3cf1653669b25372)';

COMMENT ON FUNCTION "config"."__gate_names_d7aflswkzu"() IS 'names of roster Gate (4c161efb24e05a28a0db8f4f5b93453f2a7f87c4d1172c9e72206a3018c285ac)';

COMMENT ON FUNCTION "config"."__kind_names_jens2j3odz"() IS 'names of roster Kind (8516e70e00ac8f38f5408cdd31ac9c37a3660f0b29f1bd816933cdc134a11802)';

COMMENT ON FUNCTION "config"."__mail_names_nhpzibelkx"() IS 'names of roster Mail (19712d5b006f2a64d0cf2f859c20f4748894c30e7c60ac04f826b182a67acdbc)';

COMMENT ON FUNCTION "config"."__outcome_kind_names_f5w3yswzop"() IS 'names of roster OutcomeKind (4b5643b363ffa259435edca76bbdffad4e51b2cd57f2a261ff1ae951fcf06286)';

COMMENT ON FUNCTION "config"."__refusal_kind_names_py4qyizsio"() IS 'names of roster RefusalKind (7501a4d09d31a0b965997e2f768411a04fe48de83255375f131632d6e2e0b2b1)';

COMMENT ON FUNCTION "config"."__sale_reason_names_mt3vuoqqhr"() IS 'names of roster SaleReason (436d357a44a91db9efcb1e8f29953804b3037beb5c441c35f2249c08dc43e632)';

COMMENT ON FUNCTION "config"."__server_names_mpkr6kng5j"() IS 'names of roster Server (3f64bdb11ae3b3b63a3ebb81d1a0f2e6febce7d02d7d3a2a206c330745093984)';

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

COMMENT ON FUNCTION "config"."__server_live_pl6rhcxh2a"() IS 'live codes of roster Server (d7a5edc3955cc1a7992fa761c9cc9bd7d80a48366065a6306e8b39e1ca3932ab)';

COMMENT ON FUNCTION "config"."__side_live_iwjdxfniuy"() IS 'live codes of roster Side (f80b6953419f9aa8ea93323a6d5e3f06182c57018d537842383ceca681622491)';

COMMENT ON FUNCTION "config"."__solve_live_cy42jkv43j"() IS 'live codes of roster Solve (b74579d3b64ecff081cab2731adb2464f839e99b2eed45d65b3c1547c74f2de1)';

COMMENT ON FUNCTION "config"."__stage_live_w2gdroxah7"() IS 'live codes of roster Stage (ff25cb7ef936c9a259d64952fb881db2ec478880c026b52a90e1c8d8fa961147)';

COMMENT ON FUNCTION "config"."__standing_kind_live_pbhq3y67yc"() IS 'live codes of roster StandingKind (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__taxonomy_live_4wjm6lgtke"() IS 'live codes of roster Taxonomy (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON FUNCTION "config"."__verdict_live_pb54epxnby"() IS 'live codes of roster Verdict (172efd8b2eef24193d3dce248edca3d8416daad89c20bd6348c3a5d0e86d4d5b)';

COMMENT ON DOMAIN "config"."__domain_esriwhonmn" IS 'domain of definition 128ad387e8b01b0c819f6714caa636d85589364c5e005388f70134902f87a0fb';

COMMENT ON DOMAIN "config"."__domain_hjgty42lu6" IS 'domain of definition 155ecc85e6bca0940817a2cced51db2fdfddfa552e1b6e08a8f37dd0376b2d6b';

COMMENT ON DOMAIN "config"."__domain_yy3ppesudp" IS 'domain of definition 1cdf1847a6e8316c9164bd8168b3840bf401dc94e5797e3f3a4bc0ac257ded01';

COMMENT ON DOMAIN "config"."__domain_lapyt6ffsm" IS 'domain of definition 1fde80740db7bbcf5e97f2109ea5816594da0a1272a733342380e6b4adb46406';

COMMENT ON DOMAIN "config"."__domain_kp7mk3o6bk" IS 'domain of definition 3f8205f3acd4ffe16c936d0a64db3489e2d37ab9330df109fff4e1ef72934040';

COMMENT ON DOMAIN "config"."__domain_aiwg6pz34x" IS 'domain of definition 4520fd3c80307498a4590f175217811cd46dd87f4c722c879f0961819ff4ec20';

COMMENT ON DOMAIN "config"."__domain_ndlxap5tfx" IS 'domain of definition 5d2224ff509fdebd39363f1a8504dda9d82d35f8f506d6a000ebb3cc4bd8251b';

COMMENT ON DOMAIN "config"."__domain_4rhue24ldm" IS 'domain of definition 61283aac928bbb8d77b28ebcd8f7209b7bcd7ae09df73f712c3056eb0104d4dd';

COMMENT ON DOMAIN "config"."__domain_3uhriclup2" IS 'domain of definition 9249c35a6ef5466ed5cb2797c52f78c1d1ed39ad20f379121043e47dc8d4edd5';

COMMENT ON DOMAIN "config"."__domain_iuw2cft7it" IS 'domain of definition c7127174385081eaf669b08e8d0805ea2cecb078debeec899094c45683f22f0d';

COMMENT ON DOMAIN "config"."__domain_bmerqzde3w" IS 'domain of definition e7aab998f990d936514aa728768ef24d390f04b19631baf957481a19926f327d';

COMMENT ON DOMAIN "config"."__domain_dsonswrtfi" IS 'domain of definition f11afb4795e2b99d6b874fbf0979fcea515852fa24fc6e1d45be25b732112117';

COMMENT ON DOMAIN "config"."__domain_veeupwa7kz" IS 'domain of definition f68bdad3474a234c9a9b51ef62012e5c9dc89ba3707707a1ed02934396eca9a2';

COMMENT ON DOMAIN "config"."__text_o3t5yo62nw" IS 'text domain of definition 198d19be572435a7d25c8ec38b2d6b2826dba5fdb30cb5d11fe113fce94ec13f';

COMMENT ON DOMAIN "config"."__text_5vvt3nd5ak" IS 'text domain of definition 19c378a00957f6a703be934631ad09998773eeabd72a6a925d04d3940e1590eb';

COMMENT ON DOMAIN "config"."__text_vfgd7km6uo" IS 'text domain of definition 333d96d0e316df1c96a8ecab1aec16cd1e1278308a1d781c972106a0cdcb3bd9';

COMMENT ON DOMAIN "config"."__text_7l3vykhg4t" IS 'text domain of definition 3d6c5ea06c0512fb859bbbe5ba1cd718bb63d64d4cd03823c133ed897a6b5a2d';

COMMENT ON DOMAIN "config"."__text_pcrspjmnvy" IS 'text domain of definition 4357c6db4c9c3f89739599a74e723ef565a3e756ff0105cfca5a3fb55aa33fb6';

COMMENT ON DOMAIN "config"."__text_vosfc4ezst" IS 'text domain of definition 5cdd1e893f05bfb3fa99c305d37664aba267ffa5644aa6ecf0475034eba348f3';

COMMENT ON DOMAIN "config"."__text_rkug5i72ft" IS 'text domain of definition 9deb50908d605939fdefa6e059517c96356f6fffad7889e2ecbb72b40f0919ed';

COMMENT ON DOMAIN "config"."__text_nntkbzkfxk" IS 'text domain of definition ad153e2a911fe001ca592fe5495bdedf18ba9ae90a222f4218817de8a7a9bcb1';

COMMENT ON DOMAIN "config"."__text_w6cn7kkhqx" IS 'text domain of definition c7f95e429c4114fb7ac468572c67dd6b8ec20bd9e4adc34b3ff72def74860277';

COMMENT ON DOMAIN "config"."__text_ez2dd6xjso" IS 'text domain of definition f3f1fd8392bc13c39d2aebc59628dd0ac134884dc790f3f9ad3b96d45ba70332';

COMMENT ON DOMAIN "config"."__text_lwfezz3tdj" IS 'text domain of definition fdc58cc1f7ea54c6523b96222ef7dc953ac92576d5fb4b3085dc6bfd3db0af05';

COMMENT ON TYPE "config"."__delta_news_adopted_caz3vo44x3" IS 'delta of news of Adopted';

COMMENT ON TYPE "config"."__delta_news_bought_ijofamehgv" IS 'delta of news of Bought';

COMMENT ON TYPE "config"."__delta_news_claim_czgvw3rer2" IS 'delta of news of Claim';

COMMENT ON TYPE "config"."__delta_news_client_secret_png6r6qw6q" IS 'delta of news of ClientSecret';

COMMENT ON TYPE "config"."__delta_news_event_qq6gc4hi6t" IS 'delta of news of Event';

COMMENT ON TYPE "config"."__delta_olds_grant_d7vohfgnzx" IS 'delta of olds of Grant';

COMMENT ON TYPE "config"."__delta_news_granted_scope_esg2zsvppr" IS 'delta of news of GrantedScope';

COMMENT ON TYPE "config"."__delta_news_relief_g6bxweyg7v" IS 'delta of news of Relief';

COMMENT ON TYPE "config"."__delta_news_sold_f6u3b6sbpr" IS 'delta of news of Sold';

COMMENT ON TYPE "config"."__delta_news_split_mlenjahayh" IS 'delta of news of Split';

COMMENT ON TYPE "config"."__judge_netted_adopted_oyc2nk7wng" IS 'the netted deltas of Adopted its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_bought_fbczqiivmv" IS 'the netted deltas of Bought its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_claim_53dhyoa45h" IS 'the netted deltas of Claim its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_event_amgxndlj7a" IS 'the netted deltas of Event its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_relief_lewbi2ig6l" IS 'the netted deltas of Relief its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_sold_mrnqv4sswt" IS 'the netted deltas of Sold its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_split_xpn274wu66" IS 'the netted deltas of Split its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__outcome_row_ed2wvuigq4" IS 'the composite of variant Outcome';

COMMENT ON TYPE "config"."__standing_row_he4z3q34ke" IS 'the composite of variant Standing';
