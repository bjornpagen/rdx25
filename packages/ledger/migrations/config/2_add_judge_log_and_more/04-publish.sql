DROP TRIGGER "__immutable_truncate" ON "sec"."weighted_count";

DROP TRIGGER "__immutable_truncate" ON "sec"."stated";

DROP TRIGGER "__immutable_truncate" ON "sec"."spanned";

DROP TRIGGER "__immutable_truncate" ON "sec"."refresh";

DROP TRIGGER "__immutable_truncate" ON "sec"."fetched";

DROP TRIGGER "__immutable_truncate" ON "sec"."cover_count";

DROP TRIGGER "__immutable_truncate" ON "sec"."annual_intensity";

DROP TRIGGER "__immutable_truncate" ON "desk"."target";

DROP TRIGGER "__immutable_truncate" ON "desk"."stood";

DROP TRIGGER "__immutable_truncate" ON "desk"."sale";

DROP TRIGGER "__immutable_truncate" ON "desk"."run";

DROP TRIGGER "__immutable_truncate" ON "desk"."refused";

DROP TRIGGER "__immutable_truncate" ON "desk"."purchase";

DROP TRIGGER "__immutable_truncate" ON "desk"."placed";

DROP TRIGGER "__immutable_truncate" ON "desk"."part";

DROP TRIGGER "__immutable_truncate" ON "desk"."paired";

DROP TRIGGER "__immutable_truncate" ON "desk"."names";

DROP TRIGGER "__immutable_truncate" ON "desk"."mailed";

DROP TRIGGER "__immutable_truncate" ON "desk"."held";

DROP TRIGGER "__immutable_truncate" ON "desk"."finished";

DROP TRIGGER "__immutable_truncate" ON "desk"."decided";

DROP TRIGGER "__immutable_truncate" ON "desk"."claim";

DROP TRIGGER "__immutable_truncate" ON "desk"."awaiting";

DROP TRIGGER "__immutable_truncate" ON "config"."trading";

DROP TRIGGER "__immutable_truncate" ON "config"."sender";

DROP TRIGGER "__immutable_truncate" ON "config"."recipient";

DROP TRIGGER "__immutable_truncate" ON "config"."rd_override";

DROP TRIGGER "__immutable_truncate" ON "config"."rd_concept";

DROP TRIGGER "__immutable_truncate" ON "config"."operations";

DROP TRIGGER "__immutable_truncate" ON "config"."listing";

DROP TRIGGER "__immutable_truncate" ON "config"."law";

DROP TRIGGER "__immutable_truncate" ON "config"."index_rule";

DROP TRIGGER "__immutable_truncate" ON "config"."identity";

DROP TRIGGER "__immutable_truncate" ON "config"."hand_shares";

DROP TRIGGER "__immutable_truncate" ON "config"."hand_intensity";

DROP TRIGGER "__immutable_truncate" ON "config"."edition";

DROP TRIGGER "__immutable_truncate" ON "config"."depositary";

DROP TRIGGER "__immutable_truncate" ON "config"."decision";

DROP TRIGGER "__immutable_truncate" ON "config"."candidate";

DROP TRIGGER "__immutable_truncate" ON "config"."alias";

DROP TRIGGER "__immutable_truncate" ON "config"."alerts";

DROP TRIGGER "__immutable_truncate" ON "account"."withheld";

DROP TRIGGER "__immutable_truncate" ON "account"."tick";

DROP TRIGGER "__immutable_truncate" ON "account"."split";

DROP TRIGGER "__immutable_truncate" ON "account"."sold";

DROP TRIGGER "__immutable_truncate" ON "account"."roth";

DROP TRIGGER "__immutable_truncate" ON "account"."relief";

DROP TRIGGER "__immutable_truncate" ON "account"."realized_outside";

DROP TRIGGER "__immutable_truncate" ON "account"."lot";

DROP TRIGGER "__immutable_truncate" ON "account"."last_year_tax";

DROP TRIGGER "__immutable_truncate" ON "account"."issuer";

DROP TRIGGER "__immutable_truncate" ON "account"."ipo_request";

DROP TRIGGER "__immutable_truncate" ON "account"."event";

DROP TRIGGER "__immutable_truncate" ON "account"."dividends";

DROP TRIGGER "__immutable_truncate" ON "account"."carried_in";

DROP TRIGGER "__immutable_truncate" ON "account"."bought";

DROP TRIGGER "__immutable_truncate" ON "account"."adopted";

DROP FUNCTION "config"."__judge_clear_split_acz6essfmc"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_sold_xmyl7lcx2b"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_relief_j5pb5xg6gc"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_event_23pqajhmlo"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_claim_ctz23asr4b"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_bought_5z2qyxhsl7"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_adopted_q6bencbdve"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_split_braseijqx4"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_split_hqtgou26sv"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_sold_gpsttkwiaq"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_sold_o7dzld46y4"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_relief_qk473wcxpl"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_relief_saurylmxbu"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_v36e2tkzpw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_event_sevhaurxds"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_claim_7ldrqfdcze"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_claim_itunvxdgvi"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_bought_3zuzy6xqll"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_bought_oualha3trf"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_adopted_tne7sl3yhw"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_adopted_2t6q2fkxxb"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_split_in_event_6mqhaywlos"("config"."__delta_news_split_mlenjahayh"[]) RESTRICT;

DROP FUNCTION "config"."__judge_sold_in_event_44inv6xpis"("config"."__delta_news_sold_f6u3b6sbpr"[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_kind_in_split_4m6hlg56gn"("config"."__delta_news_event_qq6gc4hi6t"[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_kind_in_sold_24ia7jkgbi"("config"."__delta_news_event_qq6gc4hi6t"[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_kind_in_bought_kpifut5oeg"("config"."__delta_news_event_qq6gc4hi6t"[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_kind_in_adopted_idsnepmvbw"("config"."__delta_news_event_qq6gc4hi6t"[]) RESTRICT;

DROP FUNCTION "config"."__judge_claim_side_in_part_7ie326qsgo"("config"."__delta_news_claim_czgvw3rer2"[]) RESTRICT;

DROP FUNCTION "config"."__judge_claim_side_in_purchase_vu6cn6cj4s"("config"."__delta_news_claim_czgvw3rer2"[]) RESTRICT;

DROP FUNCTION "config"."__judge_bought_in_event_gqlcruc3jf"("config"."__delta_news_bought_ijofamehgv"[]) RESTRICT;

DROP FUNCTION "config"."__judge_adopted_in_event_6s326n6nvn"("config"."__delta_news_adopted_caz3vo44x3"[]) RESTRICT;

DROP FUNCTION "config"."__judge_relieved_lot_check_sold_after_opening_closxl6awd"("config"."__delta_news_relief_g6bxweyg7v"[]) RESTRICT;

DROP FUNCTION "config"."__probe_granted_scope_in_grant_3ik7tr4q3m"("config"."__delta_news_granted_scope_esg2zsvppr"[]) RESTRICT;

DROP FUNCTION "config"."__probe_granted_scope_in_grant_gpohikgix5"("config"."__delta_olds_grant_d7vohfgnzx"[]) RESTRICT;

DROP FUNCTION "config"."__probe_client_secret_in_grant_qmofsirvnd"("config"."__delta_olds_grant_d7vohfgnzx"[]) RESTRICT;

DROP FUNCTION "config"."__probe_client_secret_in_grant_gghix62rda"("config"."__delta_news_client_secret_png6r6qw6q"[]) RESTRICT;

DROP TABLE "config"."__judge_log_uro3o65kty";

DROP TABLE "config"."__judge_rows_split_zh5qfglzot";

DROP TABLE "config"."__judge_rows_sold_xeaxyvunqq";

DROP TABLE "config"."__judge_rows_relief_wlqn7ocvsc";

DROP TABLE "config"."__judge_rows_event_atalguudv3";

DROP TABLE "config"."__judge_rows_claim_rrl32xk4mg";

DROP TABLE "config"."__judge_rows_bought_huvasde3df";

DROP TABLE "config"."__judge_rows_adopted_ffbov6ywak";

DROP TYPE "config"."__judge_netted_split_xpn274wu66";

DROP TYPE "config"."__judge_netted_sold_mrnqv4sswt";

DROP TYPE "config"."__judge_netted_relief_lewbi2ig6l";

DROP TYPE "config"."__judge_netted_event_amgxndlj7a";

DROP TYPE "config"."__judge_netted_claim_53dhyoa45h";

DROP TYPE "config"."__judge_netted_bought_fbczqiivmv";

DROP TYPE "config"."__judge_netted_adopted_oyc2nk7wng";

DROP TYPE "config"."__delta_news_split_mlenjahayh";

DROP TYPE "config"."__delta_news_sold_f6u3b6sbpr";

DROP TYPE "config"."__delta_news_relief_g6bxweyg7v";

DROP TYPE "config"."__delta_news_granted_scope_esg2zsvppr";

DROP TYPE "config"."__delta_olds_grant_d7vohfgnzx";

DROP TYPE "config"."__delta_news_event_qq6gc4hi6t";

DROP TYPE "config"."__delta_news_client_secret_png6r6qw6q";

DROP TYPE "config"."__delta_news_claim_czgvw3rer2";

DROP TYPE "config"."__delta_news_bought_ijofamehgv";

DROP TYPE "config"."__delta_news_adopted_caz3vo44x3";
