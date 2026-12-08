CREATE TABLE "account"."adopted" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "lot" "config"."__text_3lsrt4l3su" NOT NULL,
  "acquired" "pg_catalog"."date" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "shares" "config"."__domain_3fcmko5jy4" NOT NULL,
  "cost" "config"."__domain_3fcmko5jy4" NOT NULL,
  CONSTRAINT "__adopted_pk_qfl7o2zylu" PRIMARY KEY ("tick", "seq"),
  CONSTRAINT "__adopted_key_lot_34afggnkch" UNIQUE NULLS DISTINCT ("lot"),
  CONSTRAINT "__adopted_key_lot_cik_ggsj5w7auv" UNIQUE NULLS DISTINCT ("lot", "cik"),
  CONSTRAINT "__adopted_range_acquired_tdmoscmvyk" CHECK (("acquired" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."bought" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "lot" "config"."__text_3lsrt4l3su" NOT NULL,
  "day" "pg_catalog"."date" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "shares" "config"."__domain_3fcmko5jy4" NOT NULL,
  "price" "config"."__domain_3fcmko5jy4" NOT NULL,
  "fees" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__bought_pk_uuacwfwel2" PRIMARY KEY ("tick", "seq"),
  CONSTRAINT "__bought_key_lot_ap73wrlmb7" UNIQUE NULLS DISTINCT ("lot"),
  CONSTRAINT "__bought_key_lot_cik_47l5kntgcj" UNIQUE NULLS DISTINCT ("lot", "cik"),
  CONSTRAINT "__bought_range_day_jktyuqs3cc" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."carried_in" (
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "character" "config"."character" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__carried_in_pk_s4lmuezdqt" PRIMARY KEY ("year", "character", "as_of"),
  CONSTRAINT "__carried_in_range_as_of_4rwhcllgqp" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."client_secret" (
  "server" "account"."server" NOT NULL,
  "secret" "config"."__text_mvtvgfpro4" NOT NULL,
  CONSTRAINT "__client_secret_pk_h2abpziyxv" PRIMARY KEY ("server")
);

CREATE TABLE "account"."dividends" (
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__dividends_pk_utthhkossd" PRIMARY KEY ("year", "as_of"),
  CONSTRAINT "__dividends_range_as_of_3ettc2iliu" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."event" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "kind" "account"."kind" NOT NULL,
  "__index_events_t7pn6avpuy" bigint NOT NULL,
  "__next_events_nmrgqg4pvq" bigint NOT NULL,
  "__predecessor_events_rtehg6ldla" bigint GENERATED ALWAYS AS (CASE WHEN "__index_events_t7pn6avpuy" > 0::bigint THEN "__index_events_t7pn6avpuy"::numeric - (1::bigint)::numeric END) STORED,
  "__pred_seq_jrs27cqvku" bigint GENERATED ALWAYS AS (CASE WHEN "seq" > 0::bigint THEN "seq"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__event_pk_naiipqznk3" PRIMARY KEY ("tick", "seq"),
  CONSTRAINT "__event_key_tick_index_events_zruu6b2noz" UNIQUE NULLS DISTINCT ("tick", "__index_events_t7pn6avpuy"),
  CONSTRAINT "__event_key_tick_index_events_next_events_n5fs65gunl" UNIQUE NULLS DISTINCT ("tick", "__index_events_t7pn6avpuy", "__next_events_nmrgqg4pvq"),
  CONSTRAINT "__event_key_tick_predecessor_events_ebarmrlq4k" UNIQUE NULLS DISTINCT ("tick", "__predecessor_events_rtehg6ldla"),
  CONSTRAINT "__event_check_event_counted_tick_events_2pw3jjijxo" CHECK (("__index_events_t7pn6avpuy" >= 0::bigint) IS TRUE)
);

CREATE TABLE "account"."grant" (
  "server" "account"."server" NOT NULL,
  "issuer" "config"."__text_mvtvgfpro4" NOT NULL,
  "client" "config"."__text_mvtvgfpro4" NOT NULL,
  "refresh" "config"."__text_mvtvgfpro4" NOT NULL,
  CONSTRAINT "__grant_pk_2d6hyqo7h6" PRIMARY KEY ("server")
);

CREATE TABLE "account"."granted_scope" (
  "server" "account"."server" NOT NULL,
  "scope" "config"."__text_owocrozpj7" NOT NULL,
  CONSTRAINT "__granted_scope_pk_eldfa6rl2y" PRIMARY KEY ("server", "scope")
);

CREATE TABLE "account"."ipo_request" (
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "made" "pg_catalog"."date" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  "dollars" "config"."__domain_3fcmko5jy4" NOT NULL,
  "ipo" "pg_catalog"."date" NOT NULL,
  CONSTRAINT "__ipo_request_pk_5pzojf2rhw" PRIMARY KEY ("cik", "made"),
  CONSTRAINT "request_before_ipo" CHECK (("made" <= "ipo") IS TRUE),
  CONSTRAINT "__ipo_request_range_made_crkajx6z55" CHECK (("made" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__ipo_request_range_ipo_lxwia2u6zu" CHECK (("ipo" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."issuer" (
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  CONSTRAINT "__issuer_pk_ot7ocwp7lf" PRIMARY KEY ("cik")
);

CREATE TABLE "account"."last_year_tax" (
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__last_year_tax_pk_xoisw5bc4h" PRIMARY KEY ("year", "as_of"),
  CONSTRAINT "__last_year_tax_range_as_of_77bcpw5txr" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."lot" (
  "id" "config"."__text_3lsrt4l3su" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "opening" "account"."kind" NOT NULL,
  "__id_ylrv7tp56f" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" GENERATED ALWAYS AS (CASE WHEN "opening" = 0::smallint THEN "id" END) STORED,
  "__id_sig67xwxem" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8" GENERATED ALWAYS AS (CASE WHEN "opening" = 1::smallint THEN "id" END) STORED,
  CONSTRAINT "__lot_pk_lbs6zl6woj" PRIMARY KEY ("id"),
  CONSTRAINT "__lot_key_id_cik_ndyb5szi7s" UNIQUE NULLS DISTINCT ("id", "cik"),
  CONSTRAINT "__lot_subset_opening_nr3snfhmce" CHECK (("opening" IN (0::smallint, 1::smallint)) IS TRUE),
  CONSTRAINT "__lot_key_id_cik_3ev7aesdwc" UNIQUE NULLS DISTINCT ("__id_ylrv7tp56f", "cik"),
  CONSTRAINT "__lot_key_id_cik_3augle676h" UNIQUE NULLS DISTINCT ("__id_sig67xwxem", "cik")
);

CREATE TABLE "account"."realized_outside" (
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "character" "config"."character" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_fmse5ie6v4" NOT NULL,
  CONSTRAINT "__realized_outside_pk_pdhvf46efe" PRIMARY KEY ("year", "character", "as_of"),
  CONSTRAINT "__realized_outside_range_as_of_bz6rnecpzr" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."relief" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "lot" "config"."__text_3lsrt4l3su" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "shares" "config"."__domain_3fcmko5jy4" NOT NULL,
  "__index_lots_owym7c3562" bigint NOT NULL,
  "__next_lots_qrigkeaeaa" bigint NOT NULL,
  "__predecessor_lots_62zxfeqleg" bigint GENERATED ALWAYS AS (CASE WHEN "__index_lots_owym7c3562" > 0::bigint THEN "__index_lots_owym7c3562"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__relief_pk_dzup6ft3jc" PRIMARY KEY ("tick", "seq", "lot"),
  CONSTRAINT "__relief_key_tick_seq_index_lots_cmvlnrbep7" UNIQUE NULLS DISTINCT ("tick", "seq", "__index_lots_owym7c3562"),
  CONSTRAINT "__relief_key_tick_seq_index_lots_next_lots_vfzfukqujl" UNIQUE NULLS DISTINCT ("tick", "seq", "__index_lots_owym7c3562", "__next_lots_qrigkeaeaa"),
  CONSTRAINT "__relief_key_tick_seq_predecessor_lots_xrq2m5c2yv" UNIQUE NULLS DISTINCT ("tick", "seq", "__predecessor_lots_62zxfeqleg"),
  CONSTRAINT "__relief_check_relief_counted_sold_lots_plurkl5caw" CHECK (("__index_lots_owym7c3562" >= 0::bigint) IS TRUE)
);

CREATE TABLE "account"."roth" (
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__roth_pk_cbzolzrmpf" PRIMARY KEY ("as_of"),
  CONSTRAINT "__roth_range_as_of_3sm5nqqnfx" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."sold" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "order" "config"."__text_yaxdse7h4y" NOT NULL,
  "day" "pg_catalog"."date" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "price" "config"."__domain_3fcmko5jy4" NOT NULL,
  "fees" "config"."__domain_mbior6hifm" NOT NULL,
  "lots" "config"."__domain_azhscbpabj" NOT NULL,
  "__tick_acs5leka4g" bigint GENERATED ALWAYS AS (CASE WHEN "lots" > 0::bigint THEN "tick" END) STORED,
  "__pred_lots_v4rsjn76w3" bigint GENERATED ALWAYS AS (CASE WHEN "lots" > 0::bigint THEN "lots"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__sold_pk_hybp3qhulv" PRIMARY KEY ("tick", "seq"),
  CONSTRAINT "__sold_key_order_jg747bzf4t" UNIQUE NULLS DISTINCT ("order"),
  CONSTRAINT "__sold_key_tick_seq_cik_yqg4ybxqkf" UNIQUE NULLS DISTINCT ("tick", "seq", "cik"),
  CONSTRAINT "sale_relieves_lots" CHECK (("lots" >= 1::bigint) IS TRUE),
  CONSTRAINT "__sold_range_day_lbq4zwigdd" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__sold_key_tick_seq_pbavwcyole" UNIQUE NULLS DISTINCT ("__tick_acs5leka4g", "seq")
);

CREATE TABLE "account"."split" (
  "tick" "config"."__domain_azhscbpabj" NOT NULL,
  "seq" "config"."__domain_azhscbpabj" NOT NULL,
  "day" "pg_catalog"."date" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "issued" "config"."__domain_ck3xxummmy" NOT NULL,
  "surrendered" "config"."__domain_ck3xxummmy" NOT NULL,
  CONSTRAINT "__split_pk_qxnzjg74xz" PRIMARY KEY ("tick", "seq"),
  CONSTRAINT "__split_key_cik_day_rkwph22ifz" UNIQUE NULLS DISTINCT ("cik", "day"),
  CONSTRAINT "split_splits" CHECK (("issued" <> "surrendered") IS TRUE),
  CONSTRAINT "__split_range_day_75fq3nojmc" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "account"."tick" (
  "at" "config"."__domain_azhscbpabj" NOT NULL,
  "events" "config"."__domain_azhscbpabj" NOT NULL,
  "__at_ucexvtkjrr" bigint GENERATED ALWAYS AS (CASE WHEN "events" > 0::bigint THEN "at" END) STORED,
  "__pred_events_fdnkliet2a" bigint GENERATED ALWAYS AS (CASE WHEN "events" > 0::bigint THEN "events"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__tick_pk_lm5iylq3xr" PRIMARY KEY ("at"),
  CONSTRAINT "tick_holds_events" CHECK (("events" >= 1::bigint) IS TRUE),
  CONSTRAINT "__tick_key_at_d23xtoya3b" UNIQUE NULLS DISTINCT ("__at_ucexvtkjrr")
);

CREATE TABLE "account"."withheld" (
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "dollars" "config"."__domain_mbior6hifm" NOT NULL,
  CONSTRAINT "__withheld_pk_fybq63zxkj" PRIMARY KEY ("year", "as_of"),
  CONSTRAINT "__withheld_range_as_of_2yn3ebywt6" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "config"."alerts" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "mercury_floor" "config"."__domain_mbior6hifm" NOT NULL,
  "slippage_ceiling" "config"."__domain_3fcmko5jy4" NOT NULL,
  CONSTRAINT "__alerts_pk_gd2jen4yva" PRIMARY KEY ("edition")
);

CREATE TABLE "config"."alias" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "of" "config"."__domain_eccfo2bncw" NOT NULL,
  CONSTRAINT "__alias_pk_c3romjjh4r" PRIMARY KEY ("edition", "cik"),
  CONSTRAINT "alias_is_another" CHECK (("cik" <> "of") IS TRUE)
);

CREATE TABLE "config"."candidate" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  CONSTRAINT "__candidate_pk_c5s6kqnafq" PRIMARY KEY ("edition", "cik")
);

CREATE TABLE "config"."decision" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "gamma" "config"."__domain_3fcmko5jy4" NOT NULL,
  "kappa" "config"."__domain_qxyt3skugt" NOT NULL,
  "covariance_window" "config"."__domain_ck3xxummmy" NOT NULL,
  "cliff_from" "config"."__domain_ck3xxummmy" NOT NULL,
  "basis_value" "config"."__domain_qxyt3skugt" NOT NULL,
  "carry_discount" "config"."__domain_qxyt3skugt" NOT NULL,
  "gain_flow" "config"."__domain_qxyt3skugt" NOT NULL,
  CONSTRAINT "__decision_pk_udqfk5liyt" PRIMARY KEY ("edition")
);

CREATE TABLE "config"."depositary" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  "ordinary_per_receipt" "config"."__domain_3fcmko5jy4" NOT NULL,
  "reason" "config"."__text_ct7ngqzdfk" NOT NULL,
  CONSTRAINT "__depositary_pk_uauk4hxyj6" PRIMARY KEY ("edition", "ticker")
);

CREATE TABLE "config"."edition" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "made" "pg_catalog"."date" NOT NULL,
  "from" "pg_catalog"."date" NOT NULL,
  "note" "config"."__text_ct7ngqzdfk" NOT NULL,
  "__pred_edition_vl44cnbk2y" bigint GENERATED ALWAYS AS (CASE WHEN "edition" > 0::bigint THEN "edition"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__edition_pk_66mnp43cha" PRIMARY KEY ("edition"),
  CONSTRAINT "edition_governs" CHECK (("made" <= "from") IS TRUE),
  CONSTRAINT "__edition_range_made_qylmgp4noq" CHECK (("made" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__edition_range_from_kqkc5lpawv" CHECK (("from" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "config"."hand_intensity" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  "intensity" "config"."__domain_qxyt3skugt" NOT NULL,
  "reason" "config"."__text_ct7ngqzdfk" NOT NULL,
  CONSTRAINT "__hand_intensity_pk_pj7z5nkjr3" PRIMARY KEY ("edition", "ticker")
);

CREATE TABLE "config"."hand_shares" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  "shares" "config"."__domain_ck3xxummmy" NOT NULL,
  "as_of" "pg_catalog"."date" NOT NULL,
  "reason" "config"."__text_ct7ngqzdfk" NOT NULL,
  CONSTRAINT "__hand_shares_pk_lc6l3zghr7" PRIMARY KEY ("edition", "ticker"),
  CONSTRAINT "__hand_shares_range_as_of_ugrnuzttrv" CHECK (("as_of" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "config"."identity" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "primary_ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  CONSTRAINT "__identity_pk_hprdisy66z" PRIMARY KEY ("edition", "cik")
);

CREATE TABLE "config"."index_rule" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "size" "config"."__domain_ck3xxummmy" NOT NULL,
  "enter" "config"."__domain_qxyt3skugt" NOT NULL,
  "stay" "config"."__domain_qxyt3skugt" NOT NULL,
  "buffer" "config"."__domain_ck3xxummmy" NOT NULL,
  "persist" "config"."__domain_ck3xxummmy" NOT NULL,
  "rank_window" "config"."__domain_ck3xxummmy" NOT NULL,
  CONSTRAINT "__index_rule_pk_eflgts5dst" PRIMARY KEY ("edition")
);

CREATE TABLE "config"."law" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "year" "config"."__domain_gbguwyw25u" NOT NULL,
  "long_term_after" "config"."__domain_ck3xxummmy" NOT NULL,
  "ordinary_taxable" "config"."__domain_mbior6hifm" NOT NULL,
  "long_term_top" "config"."__domain_mbior6hifm" NOT NULL,
  "ordinary" "config"."__domain_qxyt3skugt" NOT NULL,
  "niit" "config"."__domain_qxyt3skugt" NOT NULL,
  "long_term_low" "config"."__domain_qxyt3skugt" NOT NULL,
  "long_term_high" "config"."__domain_qxyt3skugt" NOT NULL,
  "loss_offset" "config"."__domain_mbior6hifm" NOT NULL,
  "safe_harbor" "config"."__domain_3fcmko5jy4" NOT NULL,
  CONSTRAINT "__law_pk_bryetenwav" PRIMARY KEY ("edition", "year")
);

CREATE TABLE "config"."listing" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "ticker" "config"."__domain_mlpio6xvip" NOT NULL,
  "shares" "config"."__domain_ck3xxummmy" NOT NULL,
  "price" "config"."__domain_3fcmko5jy4" NOT NULL,
  "intensity" "config"."__domain_qxyt3skugt" NOT NULL,
  CONSTRAINT "__listing_pk_zfzx4grjf3" PRIMARY KEY ("edition", "cik")
);

CREATE TABLE "config"."operations" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "max_sold_share" "config"."__domain_qxyt3skugt" NOT NULL,
  "max_sale_share" "config"."__domain_qxyt3skugt" NOT NULL,
  "quote_freshness_seconds" "config"."__domain_ck3xxummmy" NOT NULL,
  "max_spread" "config"."__domain_qxyt3skugt" NOT NULL,
  "max_membership_changes_per_week" "config"."__domain_ck3xxummmy" NOT NULL,
  CONSTRAINT "__operations_pk_sgorfjf25k" PRIMARY KEY ("edition")
);

CREATE TABLE "config"."rd_concept" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "concept" "config"."__text_ygwhfbvgnv" NOT NULL,
  "__index_concepts_ubwlyb5a7b" bigint NOT NULL,
  "__next_concepts_sr6iq66n4d" bigint NOT NULL,
  "__predecessor_concepts_uglrat7dq4" bigint GENERATED ALWAYS AS (CASE WHEN "__index_concepts_ubwlyb5a7b" > 0::bigint THEN "__index_concepts_ubwlyb5a7b"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__rd_concept_pk_levspvf5gq" PRIMARY KEY ("edition", "cik", "concept"),
  CONSTRAINT "__rd_concept_key_edition_cik_index_concepts_ieyozsqyru" UNIQUE NULLS DISTINCT ("edition", "cik", "__index_concepts_ubwlyb5a7b"),
  CONSTRAINT "__rd_concept_key_edition_cik_index_concepts_next_2o6ckvhitw" UNIQUE NULLS DISTINCT ("edition", "cik", "__index_concepts_ubwlyb5a7b", "__next_concepts_sr6iq66n4d"),
  CONSTRAINT "__rd_concept_key_edition_cik_predecessor_concepts_rkol7myoae" UNIQUE NULLS DISTINCT ("edition", "cik", "__predecessor_concepts_uglrat7dq4"),
  CONSTRAINT "__rd_concept_check_rd_concept_counted_rd_override_uniu32n6wt" CHECK (("__index_concepts_ubwlyb5a7b" >= 0::bigint) IS TRUE)
);

CREATE TABLE "config"."rd_override" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "sentence" "config"."__text_ct7ngqzdfk" NOT NULL,
  "concepts" "config"."__domain_azhscbpabj" NOT NULL,
  "__edition_uhgobebt3b" bigint GENERATED ALWAYS AS (CASE WHEN "concepts" > 0::bigint THEN "edition" END) STORED,
  "__pred_concepts_7ibpnx27p2" bigint GENERATED ALWAYS AS (CASE WHEN "concepts" > 0::bigint THEN "concepts"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__rd_override_pk_6jpk2nithz" PRIMARY KEY ("edition", "cik"),
  CONSTRAINT "override_reads_concepts" CHECK (("concepts" >= 1::bigint) IS TRUE),
  CONSTRAINT "__rd_override_key_edition_cik_mcgcrmpi5b" UNIQUE NULLS DISTINCT ("__edition_uhgobebt3b", "cik")
);

CREATE TABLE "config"."recipient" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "to" "config"."__text_7wzwz65nxd" NOT NULL,
  "__index_recipients_bimqga6nlq" bigint NOT NULL,
  "__next_recipients_izl54dvynd" bigint NOT NULL,
  "__predecessor_recipients_ohaqay4hmu" bigint GENERATED ALWAYS AS (CASE WHEN "__index_recipients_bimqga6nlq" > 0::bigint THEN "__index_recipients_bimqga6nlq"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__recipient_pk_n3xedeb6mt" PRIMARY KEY ("edition", "to"),
  CONSTRAINT "__recipient_key_edition_index_recipients_rep7yjizvl" UNIQUE NULLS DISTINCT ("edition", "__index_recipients_bimqga6nlq"),
  CONSTRAINT "__recipient_key_edition_index_recipients_next_nscz5tl4rb" UNIQUE NULLS DISTINCT ("edition", "__index_recipients_bimqga6nlq", "__next_recipients_izl54dvynd"),
  CONSTRAINT "__recipient_key_edition_predecessor_recipients_4tll3tc2w2" UNIQUE NULLS DISTINCT ("edition", "__predecessor_recipients_ohaqay4hmu"),
  CONSTRAINT "__recipient_check_recipient_counted_sender_3n255tpwtz" CHECK (("__index_recipients_bimqga6nlq" >= 0::bigint) IS TRUE)
);

CREATE TABLE "config"."sender" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "from" "config"."__text_mz6waibcdu" NOT NULL,
  "recipients" "config"."__domain_azhscbpabj" NOT NULL,
  "__edition_h5kg7wu5pb" bigint GENERATED ALWAYS AS (CASE WHEN "recipients" > 0::bigint THEN "edition" END) STORED,
  "__pred_recipients_4twoptm2ei" bigint GENERATED ALWAYS AS (CASE WHEN "recipients" > 0::bigint THEN "recipients"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__sender_pk_lllvowqz3u" PRIMARY KEY ("edition"),
  CONSTRAINT "sender_reaches_someone" CHECK (("recipients" >= 1::bigint) IS TRUE),
  CONSTRAINT "__sender_key_edition_cd3znygdj7" UNIQUE NULLS DISTINCT ("__edition_h5kg7wu5pb")
);

CREATE TABLE "config"."trading" (
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "live" boolean NOT NULL,
  CONSTRAINT "__trading_pk_3a7qz3lpbm" PRIMARY KEY ("edition")
);

CREATE TABLE "desk"."awaiting" (
  "approval" "config"."__text_yaxdse7h4y" NOT NULL,
  "on" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "side" "desk"."side" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  CONSTRAINT "__awaiting_pk_6gy2cla5vf" PRIMARY KEY ("approval"),
  CONSTRAINT "__awaiting_range_on_exhjyjbqtg" CHECK (("on" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."claim" (
  "on" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "side" "desk"."side" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  "holder" "config"."__domain_azhscbpabj" NOT NULL,
  CONSTRAINT "__claim_pk_yzokh2nlym" PRIMARY KEY ("on", "cik", "side", "part"),
  CONSTRAINT "purchase_is_one_part" CHECK (("part" = 0::bigint OR "side" = 1::smallint) IS TRUE),
  CONSTRAINT "__claim_range_on_sclt3uduuy" CHECK (("on" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."decided" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "at" "config"."__domain_azhscbpabj" NOT NULL,
  "edition" "config"."__domain_azhscbpabj" NOT NULL,
  "refresh" "config"."__domain_jlb553b6ty" NOT NULL,
  "total" "config"."__domain_mbior6hifm" NOT NULL,
  "solve" "desk"."solve" NOT NULL,
  "verdict" "desk"."verdict" NOT NULL,
  "standings" "config"."__domain_azhscbpabj" NOT NULL,
  "purchases" "config"."__domain_azhscbpabj" NOT NULL,
  "sales" "config"."__domain_azhscbpabj" NOT NULL,
  "__day_oxh3zxs5c5" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "purchases" > 0::bigint THEN "day" END) STORED,
  "__day_cjoypius3o" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "sales" > 0::bigint THEN "day" END) STORED,
  "__day_sitzsbzps7" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "standings" > 0::bigint THEN "day" END) STORED,
  "__pred_purchases_pbgp5fj6zn" bigint GENERATED ALWAYS AS (CASE WHEN "purchases" > 0::bigint THEN "purchases"::numeric - (1::bigint)::numeric END) STORED,
  "__pred_sales_mlimfcb4nz" bigint GENERATED ALWAYS AS (CASE WHEN "sales" > 0::bigint THEN "sales"::numeric - (1::bigint)::numeric END) STORED,
  "__pred_standings_3gyrrsztub" bigint GENERATED ALWAYS AS (CASE WHEN "standings" > 0::bigint THEN "standings"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__decided_pk_zmfflsre7x" PRIMARY KEY ("day"),
  CONSTRAINT "__decided_range_day_in5f2zdqkv" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__decided_range_refresh_tkqxugpiqv" CHECK (("refresh" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__decided_key_day_3vckwxrnlt" UNIQUE NULLS DISTINCT ("__day_oxh3zxs5c5"),
  CONSTRAINT "__decided_key_day_iczob5hvwm" UNIQUE NULLS DISTINCT ("__day_cjoypius3o"),
  CONSTRAINT "__decided_key_day_b67o4zusjc" UNIQUE NULLS DISTINCT ("__day_sitzsbzps7")
);

CREATE TABLE "desk"."finished" (
  "at" "config"."__domain_azhscbpabj" NOT NULL,
  "outcome" "config"."outcome" NOT NULL,
  CONSTRAINT "__finished_pk_t5jdirz2qc" PRIMARY KEY ("at")
);

CREATE TABLE "desk"."held" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "gate" "desk"."gate" NOT NULL,
  "line" "config"."__text_mfcdhjaw6p" NOT NULL,
  CONSTRAINT "__held_pk_ppg5d46yfj" PRIMARY KEY ("day", "gate", "line"),
  CONSTRAINT "__held_range_day_63f7zfgtl5" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."mailed" (
  "on" "config"."__domain_jlb553b6ty" NOT NULL,
  "mail" "desk"."mail" NOT NULL,
  "at" "config"."__domain_azhscbpabj" NOT NULL,
  CONSTRAINT "__mailed_pk_cbnuitr7mg" PRIMARY KEY ("on", "mail"),
  CONSTRAINT "__mailed_range_on_z3vwqikfob" CHECK (("on" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."names" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  "lot" "config"."__text_3lsrt4l3su" NOT NULL,
  "shares" "config"."__domain_3fcmko5jy4" NOT NULL,
  "__index_lots_6bxttkmfo6" bigint NOT NULL,
  "__next_lots_y2v7plhrja" bigint NOT NULL,
  "__predecessor_lots_n5e3tl3al2" bigint GENERATED ALWAYS AS (CASE WHEN "__index_lots_6bxttkmfo6" > 0::bigint THEN "__index_lots_6bxttkmfo6"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__names_pk_qyxiiysuly" PRIMARY KEY ("day", "cik", "part", "lot"),
  CONSTRAINT "__names_range_day_fmux6xpg7m" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__names_key_day_cik_part_index_lots_jtzaa73dhp" UNIQUE NULLS DISTINCT ("day", "cik", "part", "__index_lots_6bxttkmfo6"),
  CONSTRAINT "__names_key_day_cik_part_index_lots_next_lots_q7qahsgbgo" UNIQUE NULLS DISTINCT ("day", "cik", "part", "__index_lots_6bxttkmfo6", "__next_lots_y2v7plhrja"),
  CONSTRAINT "__names_key_day_cik_part_predecessor_lots_ls4iliyxrj" UNIQUE NULLS DISTINCT ("day", "cik", "part", "__predecessor_lots_n5e3tl3al2"),
  CONSTRAINT "__names_check_names_counted_part_lots_dhfpy5h6qk" CHECK (("__index_lots_6bxttkmfo6" >= 0::bigint) IS TRUE)
);

CREATE TABLE "desk"."paired" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  "lot" "config"."__text_3lsrt4l3su" NOT NULL,
  "broker_lot" "config"."__text_yaxdse7h4y" NOT NULL,
  CONSTRAINT "__paired_pk_4suaxtpc2q" PRIMARY KEY ("day", "cik", "part", "lot"),
  CONSTRAINT "__paired_key_day_broker_lot_hzaizvdzzp" UNIQUE NULLS DISTINCT ("day", "broker_lot"),
  CONSTRAINT "__paired_range_day_bojblk2x57" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."part" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  "lots" "config"."__domain_azhscbpabj" NOT NULL,
  "__index_parts_dsv5ufgpfi" bigint NOT NULL,
  "__next_parts_hg2iiauzy2" bigint NOT NULL,
  "__predecessor_parts_lno4xbzpp2" bigint GENERATED ALWAYS AS (CASE WHEN "__index_parts_dsv5ufgpfi" > 0::bigint THEN "__index_parts_dsv5ufgpfi"::numeric - (1::bigint)::numeric END) STORED,
  "__day_4bsuoqouy6" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "lots" > 0::bigint THEN "day" END) STORED,
  "__pred_lots_v4rsjn76w3" bigint GENERATED ALWAYS AS (CASE WHEN "lots" > 0::bigint THEN "lots"::numeric - (1::bigint)::numeric END) STORED,
  "__pred_part_5fw34pxdxz" bigint GENERATED ALWAYS AS (CASE WHEN "part" > 0::bigint THEN "part"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__part_pk_qvpanwjnvi" PRIMARY KEY ("day", "cik", "part"),
  CONSTRAINT "part_names_lots" CHECK (("lots" >= 1::bigint) IS TRUE),
  CONSTRAINT "__part_range_day_qq2q6zckmx" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__part_key_day_cik_index_parts_wcbfhvcufn" UNIQUE NULLS DISTINCT ("day", "cik", "__index_parts_dsv5ufgpfi"),
  CONSTRAINT "__part_key_day_cik_index_parts_next_parts_fu4c23hovx" UNIQUE NULLS DISTINCT ("day", "cik", "__index_parts_dsv5ufgpfi", "__next_parts_hg2iiauzy2"),
  CONSTRAINT "__part_key_day_cik_predecessor_parts_cc6d4w6xdv" UNIQUE NULLS DISTINCT ("day", "cik", "__predecessor_parts_lno4xbzpp2"),
  CONSTRAINT "__part_key_day_cik_part_rd4y7syzws" UNIQUE NULLS DISTINCT ("__day_4bsuoqouy6", "cik", "part"),
  CONSTRAINT "__part_check_part_counted_sale_parts_yv5huartws" CHECK (("__index_parts_dsv5ufgpfi" >= 0::bigint) IS TRUE)
);

CREATE TABLE "desk"."placed" (
  "order" "config"."__text_yaxdse7h4y" NOT NULL,
  "on" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "side" "desk"."side" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  CONSTRAINT "__placed_pk_fl3dzaqwqb" PRIMARY KEY ("order"),
  CONSTRAINT "__placed_range_on_ynekapnlal" CHECK (("on" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."purchase" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "dollars" "config"."__domain_3fcmko5jy4" NOT NULL,
  "mid" "config"."__domain_3fcmko5jy4" NOT NULL,
  "__index_purchases_al4ur6kkkx" bigint NOT NULL,
  "__next_purchases_znmiynytm7" bigint NOT NULL,
  "__predecessor_purchases_fj3zbysrki" bigint GENERATED ALWAYS AS (CASE WHEN "__index_purchases_al4ur6kkkx" > 0::bigint THEN "__index_purchases_al4ur6kkkx"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__purchase_pk_cos3ghimhb" PRIMARY KEY ("day", "cik"),
  CONSTRAINT "__purchase_range_day_vheobhfpye" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__purchase_key_day_index_purchases_t4ne66zpo3" UNIQUE NULLS DISTINCT ("day", "__index_purchases_al4ur6kkkx"),
  CONSTRAINT "__purchase_key_day_index_purchases_next_purchases_ncx34tvnx3" UNIQUE NULLS DISTINCT ("day", "__index_purchases_al4ur6kkkx", "__next_purchases_znmiynytm7"),
  CONSTRAINT "__purchase_key_day_predecessor_purchases_pfe2tj3l2u" UNIQUE NULLS DISTINCT ("day", "__predecessor_purchases_fj3zbysrki"),
  CONSTRAINT "__purchase_check_purchase_counted_decided_purchases_ovvfu7bwlk" CHECK (("__index_purchases_al4ur6kkkx" >= 0::bigint) IS TRUE)
);

CREATE TABLE "desk"."refused" (
  "on" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "side" "desk"."side" NOT NULL,
  "part" "config"."__domain_azhscbpabj" NOT NULL,
  "refusal" "desk"."refusal_kind" NOT NULL,
  CONSTRAINT "__refused_pk_h2d2gbniqo" PRIMARY KEY ("on", "cik", "side", "part"),
  CONSTRAINT "__refused_range_on_hxdpy74j3f" CHECK (("on" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."run" (
  "at" "config"."__domain_azhscbpabj" NOT NULL,
  "day" "pg_catalog"."date" NOT NULL,
  CONSTRAINT "__run_pk_sbjqzd626k" PRIMARY KEY ("at"),
  CONSTRAINT "__run_range_day_r3r46gftfk" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "desk"."sale" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "reason" "desk"."sale_reason" NOT NULL,
  "mid" "config"."__domain_3fcmko5jy4" NOT NULL,
  "parts" "config"."__domain_azhscbpabj" NOT NULL,
  "__index_sales_jbyuropswx" bigint NOT NULL,
  "__next_sales_hcgoyxtw2j" bigint NOT NULL,
  "__predecessor_sales_dgcho2ggnh" bigint GENERATED ALWAYS AS (CASE WHEN "__index_sales_jbyuropswx" > 0::bigint THEN "__index_sales_jbyuropswx"::numeric - (1::bigint)::numeric END) STORED,
  "__day_qj7ncu5gmr" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "parts" > 0::bigint THEN "day" END) STORED,
  "__pred_parts_32uebfen7t" bigint GENERATED ALWAYS AS (CASE WHEN "parts" > 0::bigint THEN "parts"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__sale_pk_756pldcwjn" PRIMARY KEY ("day", "cik"),
  CONSTRAINT "sale_goes_out" CHECK (("parts" >= 1::bigint) IS TRUE),
  CONSTRAINT "__sale_range_day_p3qdsrxmoe" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__sale_key_day_index_sales_gb4azrc3ig" UNIQUE NULLS DISTINCT ("day", "__index_sales_jbyuropswx"),
  CONSTRAINT "__sale_key_day_index_sales_next_sales_i43xfq6sex" UNIQUE NULLS DISTINCT ("day", "__index_sales_jbyuropswx", "__next_sales_hcgoyxtw2j"),
  CONSTRAINT "__sale_key_day_predecessor_sales_a4v56325db" UNIQUE NULLS DISTINCT ("day", "__predecessor_sales_dgcho2ggnh"),
  CONSTRAINT "__sale_key_day_cik_mjzshcbuol" UNIQUE NULLS DISTINCT ("__day_qj7ncu5gmr", "cik"),
  CONSTRAINT "__sale_check_sale_counted_decided_sales_emmmc2fu77" CHECK (("__index_sales_jbyuropswx" >= 0::bigint) IS TRUE)
);

CREATE TABLE "desk"."stood" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "standing" "config"."standing" NOT NULL,
  "__index_standings_g5l4bi4e3y" bigint NOT NULL,
  "__next_standings_tfuxsmdcwr" bigint NOT NULL,
  "__predecessor_standings_5mjcqzkkyw" bigint GENERATED ALWAYS AS (CASE WHEN "__index_standings_g5l4bi4e3y" > 0::bigint THEN "__index_standings_g5l4bi4e3y"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__stood_pk_n23pmrd5uc" PRIMARY KEY ("day", "cik"),
  CONSTRAINT "__stood_range_day_3djctdjc46" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__stood_key_day_index_standings_ne4ohrtxwx" UNIQUE NULLS DISTINCT ("day", "__index_standings_g5l4bi4e3y"),
  CONSTRAINT "__stood_key_day_index_standings_next_standings_2tbdlhaerf" UNIQUE NULLS DISTINCT ("day", "__index_standings_g5l4bi4e3y", "__next_standings_tfuxsmdcwr"),
  CONSTRAINT "__stood_key_day_predecessor_standings_jr2erzdjei" UNIQUE NULLS DISTINCT ("day", "__predecessor_standings_5mjcqzkkyw"),
  CONSTRAINT "__stood_check_stood_counted_decided_standings_ua7kcufcm3" CHECK (("__index_standings_g5l4bi4e3y" >= 0::bigint) IS TRUE)
);

CREATE TABLE "desk"."target" (
  "day" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "weight" "config"."__domain_qxyt3skugt" NOT NULL,
  CONSTRAINT "__target_pk_bgvh4gh7mf" PRIMARY KEY ("day", "cik"),
  CONSTRAINT "__target_range_day_v3c5ylqogp" CHECK (("day" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "sec"."fetched" (
  "refresh" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "__index_fetched_4cn2xvnbgg" bigint NOT NULL,
  "__next_fetched_ehuur276ky" bigint NOT NULL,
  "__predecessor_fetched_la43dipjac" bigint GENERATED ALWAYS AS (CASE WHEN "__index_fetched_4cn2xvnbgg" > 0::bigint THEN "__index_fetched_4cn2xvnbgg"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__fetched_pk_ybxfjbnzsx" PRIMARY KEY ("refresh", "cik"),
  CONSTRAINT "__fetched_range_refresh_4mhi7aqgnr" CHECK (("refresh" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__fetched_key_refresh_index_fetched_xrgflw4hgk" UNIQUE NULLS DISTINCT ("refresh", "__index_fetched_4cn2xvnbgg"),
  CONSTRAINT "__fetched_key_refresh_index_fetched_next_fetched_77le57aaqk" UNIQUE NULLS DISTINCT ("refresh", "__index_fetched_4cn2xvnbgg", "__next_fetched_ehuur276ky"),
  CONSTRAINT "__fetched_key_refresh_predecessor_fetched_ff7l2nxngl" UNIQUE NULLS DISTINCT ("refresh", "__predecessor_fetched_la43dipjac"),
  CONSTRAINT "__fetched_check_fetched_counted_refresh_fetched_6y422ekyhn" CHECK (("__index_fetched_4cn2xvnbgg" >= 0::bigint) IS TRUE)
);

CREATE TABLE "sec"."refresh" (
  "refresh" "config"."__domain_jlb553b6ty" NOT NULL,
  "fetched" "config"."__domain_azhscbpabj" NOT NULL,
  "__refresh_xwxzmknjha" "pg_catalog"."date" GENERATED ALWAYS AS (CASE WHEN "fetched" > 0::bigint THEN "refresh" END) STORED,
  "__pred_fetched_ctzruhbyrl" bigint GENERATED ALWAYS AS (CASE WHEN "fetched" > 0::bigint THEN "fetched"::numeric - (1::bigint)::numeric END) STORED,
  CONSTRAINT "__refresh_pk_rhttv4vcsh" PRIMARY KEY ("refresh"),
  CONSTRAINT "__refresh_range_refresh_gvxoq3auk4" CHECK (("refresh" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__refresh_key_refresh_it63py56he" UNIQUE NULLS DISTINCT ("__refresh_xwxzmknjha")
);

CREATE TABLE "sec"."spanned" (
  "refresh" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "taxonomy" "sec"."taxonomy" NOT NULL,
  "concept" "config"."__text_ygwhfbvgnv" NOT NULL,
  "unit" "config"."__text_5ev4yhj7y2" NOT NULL,
  "accession" "config"."__text_ds5ub52haj" NOT NULL,
  "start" "pg_catalog"."date" NOT NULL,
  "end" "pg_catalog"."date" NOT NULL,
  "value" "config"."__domain_ovnpezqlws" NOT NULL,
  "form" "config"."__text_2nx3hima3n" NOT NULL,
  "filed" "pg_catalog"."date" NOT NULL,
  CONSTRAINT "__spanned_pk_y4riyrn47g" PRIMARY KEY ("refresh", "cik", "taxonomy", "concept", "unit", "accession", "start", "end"),
  CONSTRAINT "span_ends_after_start" CHECK (("start" < "end") IS TRUE),
  CONSTRAINT "__spanned_range_refresh_kwhkdwnoic" CHECK (("refresh" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__spanned_range_start_mru4ly4hq2" CHECK (("start" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__spanned_range_end_mb4d3sxmoo" CHECK (("end" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__spanned_range_filed_4w3ggk7djf" CHECK (("filed" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "sec"."stated" (
  "refresh" "config"."__domain_jlb553b6ty" NOT NULL,
  "cik" "config"."__domain_eccfo2bncw" NOT NULL,
  "taxonomy" "sec"."taxonomy" NOT NULL,
  "concept" "config"."__text_ygwhfbvgnv" NOT NULL,
  "unit" "config"."__text_5ev4yhj7y2" NOT NULL,
  "accession" "config"."__text_ds5ub52haj" NOT NULL,
  "end" "pg_catalog"."date" NOT NULL,
  "value" "config"."__domain_ovnpezqlws" NOT NULL,
  "form" "config"."__text_2nx3hima3n" NOT NULL,
  "filed" "pg_catalog"."date" NOT NULL,
  CONSTRAINT "__stated_pk_vynio5v53d" PRIMARY KEY ("refresh", "cik", "taxonomy", "concept", "unit", "accession", "end"),
  CONSTRAINT "__stated_range_refresh_in5o632wze" CHECK (("refresh" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__stated_range_end_jqjy5r5vqr" CHECK (("end" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE),
  CONSTRAINT "__stated_range_filed_44r4ihzzzf" CHECK (("filed" BETWEEN '0001-01-01'::"pg_catalog"."date" AND '9999-12-31'::"pg_catalog"."date") IS TRUE)
);

CREATE TABLE "config"."__day_unit_founding_yn2k6hokz4" (
  "day" "pg_catalog"."date" NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  CONSTRAINT "__day_unit_founding_pk_735or2nyjg" PRIMARY KEY ("day")
);

REVOKE ALL ON TABLE "config"."__day_unit_founding_yn2k6hokz4" FROM PUBLIC;

CREATE TABLE "config"."__edition_unit_founding_sc7vwlap6r" (
  "edition" bigint NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  CONSTRAINT "__edition_unit_founding_pk_kbpjrebblo" PRIMARY KEY ("edition")
);

REVOKE ALL ON TABLE "config"."__edition_unit_founding_sc7vwlap6r" FROM PUBLIC;

CREATE TABLE "config"."__refresh_unit_founding_zsecixga7h" (
  "refresh" "pg_catalog"."date" NOT NULL,
  "__founder" "pg_catalog"."xid8" NOT NULL,
  CONSTRAINT "__refresh_unit_founding_pk_rlz4qgrfwl" PRIMARY KEY ("refresh")
);

REVOKE ALL ON TABLE "config"."__refresh_unit_founding_zsecixga7h" FROM PUBLIC;

ALTER TABLE "account"."adopted" ADD CONSTRAINT "__adopted_fk_lot_cik_ewflvmhvjd" FOREIGN KEY ("lot", "cik") REFERENCES "account"."lot" ("__id_ylrv7tp56f", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."bought" ADD CONSTRAINT "__bought_fk_lot_cik_d7yoea46bp" FOREIGN KEY ("lot", "cik") REFERENCES "account"."lot" ("__id_sig67xwxem", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."event"
  ADD CONSTRAINT "__event_fk_tick_nfehbnpvkd" FOREIGN KEY ("tick") REFERENCES "account"."tick" ("__at_ucexvtkjrr") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__event_fk_tick_predecessor_events_index_events_3cbfv7r77o" FOREIGN KEY ("tick", "__predecessor_events_rtehg6ldla", "__index_events_t7pn6avpuy") REFERENCES "account"."event" ("tick", "__index_events_t7pn6avpuy", "__next_events_nmrgqg4pvq") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__event_fk_tick_pred_seq_aafofckyul" FOREIGN KEY ("tick", "__pred_seq_jrs27cqvku") REFERENCES "account"."event" ("tick", "seq") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."lot"
  ADD CONSTRAINT "__lot_fk_cik_ahlxlobhvc" FOREIGN KEY ("cik") REFERENCES "account"."issuer" ("cik") MATCH SIMPLE,
  ADD CONSTRAINT "__lot_fk_id_cik_j574gyyrxz" FOREIGN KEY ("__id_ylrv7tp56f", "cik") REFERENCES "account"."adopted" ("lot", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__lot_fk_id_cik_em3d4bddke" FOREIGN KEY ("__id_sig67xwxem", "cik") REFERENCES "account"."bought" ("lot", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."relief"
  ADD CONSTRAINT "__relief_fk_lot_cik_znvoyjczsk" FOREIGN KEY ("lot", "cik") REFERENCES "account"."lot" ("id", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__relief_fk_tick_seq_etqzt5brdr" FOREIGN KEY ("tick", "seq") REFERENCES "account"."sold" ("__tick_acs5leka4g", "seq") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__relief_fk_tick_seq_cik_vkgt263exa" FOREIGN KEY ("tick", "seq", "cik") REFERENCES "account"."sold" ("tick", "seq", "cik") MATCH SIMPLE,
  ADD CONSTRAINT "__relief_fk_tick_seq_predecessor_lots_index_lots_inw3dt25pt" FOREIGN KEY ("tick", "seq", "__predecessor_lots_62zxfeqleg", "__index_lots_owym7c3562") REFERENCES "account"."relief" ("tick", "seq", "__index_lots_owym7c3562", "__next_lots_qrigkeaeaa") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."sold"
  ADD CONSTRAINT "__sold_fk_cik_tief2qf3qv" FOREIGN KEY ("cik") REFERENCES "account"."issuer" ("cik") MATCH SIMPLE,
  ADD CONSTRAINT "__sold_fk_order_2g3foij35u" FOREIGN KEY ("order") REFERENCES "desk"."placed" ("order") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__sold_fk_tick_seq_pred_lots_pred_lots_fxwmjvqeo2" FOREIGN KEY ("tick", "seq", "__pred_lots_v4rsjn76w3", "__pred_lots_v4rsjn76w3") REFERENCES "account"."relief" ("tick", "seq", "__index_lots_owym7c3562", "__next_lots_qrigkeaeaa") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "account"."split" ADD CONSTRAINT "__split_fk_cik_qbehuwspff" FOREIGN KEY ("cik") REFERENCES "account"."issuer" ("cik") MATCH SIMPLE;

ALTER TABLE "account"."tick"
  ADD CONSTRAINT "__tick_fk_at_pred_events_n5jzv6b5ge" FOREIGN KEY ("at", "__pred_events_fdnkliet2a") REFERENCES "account"."event" ("tick", "seq") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__tick_fk_at_pred_events_pred_events_gui7qs3r6d" FOREIGN KEY ("at", "__pred_events_fdnkliet2a", "__pred_events_fdnkliet2a") REFERENCES "account"."event" ("tick", "__index_events_t7pn6avpuy", "__next_events_nmrgqg4pvq") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."alerts" ADD CONSTRAINT "__alerts_fk_edition_gz44zlharc" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."alias" ADD CONSTRAINT "__alias_fk_edition_of_5oolwn3sfm" FOREIGN KEY ("edition", "of") REFERENCES "config"."identity" ("edition", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."candidate" ADD CONSTRAINT "__candidate_fk_edition_hpkwtbtmra" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."decision" ADD CONSTRAINT "__decision_fk_edition_is3mp4uptw" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."depositary" ADD CONSTRAINT "__depositary_fk_edition_al4bpasbam" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."edition"
  ADD CONSTRAINT "__edition_fk_edition_lg2yapz6fy" FOREIGN KEY ("edition") REFERENCES "config"."alerts" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_edition_wde7opr3fz" FOREIGN KEY ("edition") REFERENCES "config"."decision" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_edition_qdvfojd6pw" FOREIGN KEY ("edition") REFERENCES "config"."index_rule" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_edition_dovl6hff73" FOREIGN KEY ("edition") REFERENCES "config"."operations" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_edition_atbylzl3qd" FOREIGN KEY ("edition") REFERENCES "config"."sender" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_edition_ngbuwzzd4w" FOREIGN KEY ("edition") REFERENCES "config"."trading" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__edition_fk_pred_edition_vzc3qmcuwa" FOREIGN KEY ("__pred_edition_vl44cnbk2y") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."hand_intensity" ADD CONSTRAINT "__hand_intensity_fk_edition_zdxeqtkhu5" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."hand_shares" ADD CONSTRAINT "__hand_shares_fk_edition_2nuq3i5rbj" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."identity" ADD CONSTRAINT "__identity_fk_edition_6zn2yd5d4i" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."index_rule" ADD CONSTRAINT "__index_rule_fk_edition_c5q6iklrju" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."law" ADD CONSTRAINT "__law_fk_edition_ibx7h3mzad" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."listing" ADD CONSTRAINT "__listing_fk_edition_hwbm5vax2y" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."operations" ADD CONSTRAINT "__operations_fk_edition_x3qyrchsjj" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."rd_concept"
  ADD CONSTRAINT "__rd_concept_fk_edition_cik_o5l7pxedz3" FOREIGN KEY ("edition", "cik") REFERENCES "config"."rd_override" ("__edition_uhgobebt3b", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__rd_concept_fk_edition_cik_predecessor_concepts_uwztpkxwis" FOREIGN KEY ("edition", "cik", "__predecessor_concepts_uglrat7dq4", "__index_concepts_ubwlyb5a7b") REFERENCES "config"."rd_concept" ("edition", "cik", "__index_concepts_ubwlyb5a7b", "__next_concepts_sr6iq66n4d") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."rd_override"
  ADD CONSTRAINT "__rd_override_fk_edition_36q2rbyvtd" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__rd_override_fk_edition_cik_pred_concepts_pred_7szlegyrt4" FOREIGN KEY ("edition", "cik", "__pred_concepts_7ibpnx27p2", "__pred_concepts_7ibpnx27p2") REFERENCES "config"."rd_concept" ("edition", "cik", "__index_concepts_ubwlyb5a7b", "__next_concepts_sr6iq66n4d") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."recipient"
  ADD CONSTRAINT "__recipient_fk_edition_kyt2lzhgyt" FOREIGN KEY ("edition") REFERENCES "config"."sender" ("__edition_h5kg7wu5pb") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__recipient_fk_edition_predecessor_recipients_index_by2qnqcvs4" FOREIGN KEY ("edition", "__predecessor_recipients_ohaqay4hmu", "__index_recipients_bimqga6nlq") REFERENCES "config"."recipient" ("edition", "__index_recipients_bimqga6nlq", "__next_recipients_izl54dvynd") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."sender"
  ADD CONSTRAINT "__sender_fk_edition_v7dkidy47m" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__sender_fk_edition_pred_recipients_pred_recipients_bhribbm74s" FOREIGN KEY ("edition", "__pred_recipients_4twoptm2ei", "__pred_recipients_4twoptm2ei") REFERENCES "config"."recipient" ("edition", "__index_recipients_bimqga6nlq", "__next_recipients_izl54dvynd") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "config"."trading" ADD CONSTRAINT "__trading_fk_edition_cw3wu2zkhk" FOREIGN KEY ("edition") REFERENCES "config"."edition" ("edition") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."awaiting" ADD CONSTRAINT "__awaiting_fk_on_cik_side_part_nfjwsddgl7" FOREIGN KEY ("on", "cik", "side", "part") REFERENCES "desk"."claim" ("on", "cik", "side", "part") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."claim" ADD CONSTRAINT "__claim_fk_holder_mwsix5xp4e" FOREIGN KEY ("holder") REFERENCES "desk"."run" ("at") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."decided"
  ADD CONSTRAINT "__decided_fk_day_pred_purchases_pred_purchases_y5vfpsgavq" FOREIGN KEY ("day", "__pred_purchases_pbgp5fj6zn", "__pred_purchases_pbgp5fj6zn") REFERENCES "desk"."purchase" ("day", "__index_purchases_al4ur6kkkx", "__next_purchases_znmiynytm7") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__decided_fk_day_pred_sales_pred_sales_mpfk37t6iv" FOREIGN KEY ("day", "__pred_sales_mlimfcb4nz", "__pred_sales_mlimfcb4nz") REFERENCES "desk"."sale" ("day", "__index_sales_jbyuropswx", "__next_sales_hcgoyxtw2j") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__decided_fk_day_pred_standings_pred_standings_lomdoy3ax6" FOREIGN KEY ("day", "__pred_standings_3gyrrsztub", "__pred_standings_3gyrrsztub") REFERENCES "desk"."stood" ("day", "__index_standings_g5l4bi4e3y", "__next_standings_tfuxsmdcwr") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."finished" ADD CONSTRAINT "__finished_fk_at_toj63ugcr2" FOREIGN KEY ("at") REFERENCES "desk"."run" ("at") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."held" ADD CONSTRAINT "__held_fk_day_h6u5wsy4iv" FOREIGN KEY ("day") REFERENCES "desk"."decided" ("day") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."names"
  ADD CONSTRAINT "__names_fk_day_cik_part_msdilahffw" FOREIGN KEY ("day", "cik", "part") REFERENCES "desk"."part" ("__day_4bsuoqouy6", "cik", "part") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__names_fk_day_cik_part_predecessor_lots_index_lots_h5owl7tblc" FOREIGN KEY ("day", "cik", "part", "__predecessor_lots_n5e3tl3al2", "__index_lots_6bxttkmfo6") REFERENCES "desk"."names" ("day", "cik", "part", "__index_lots_6bxttkmfo6", "__next_lots_y2v7plhrja") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__names_fk_lot_jnsooy4ljv" FOREIGN KEY ("lot") REFERENCES "account"."lot" ("id") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."paired" ADD CONSTRAINT "__paired_fk_day_cik_part_lot_u2xuuf37tj" FOREIGN KEY ("day", "cik", "part", "lot") REFERENCES "desk"."names" ("day", "cik", "part", "lot") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."part"
  ADD CONSTRAINT "__part_fk_day_cik_erc5lgrq5n" FOREIGN KEY ("day", "cik") REFERENCES "desk"."sale" ("__day_qj7ncu5gmr", "cik") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__part_fk_day_cik_part_pred_lots_pred_lots_3y5waxh3wr" FOREIGN KEY ("day", "cik", "part", "__pred_lots_v4rsjn76w3", "__pred_lots_v4rsjn76w3") REFERENCES "desk"."names" ("day", "cik", "part", "__index_lots_6bxttkmfo6", "__next_lots_y2v7plhrja") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__part_fk_day_cik_predecessor_parts_index_parts_btttgppuox" FOREIGN KEY ("day", "cik", "__predecessor_parts_lno4xbzpp2", "__index_parts_dsv5ufgpfi") REFERENCES "desk"."part" ("day", "cik", "__index_parts_dsv5ufgpfi", "__next_parts_hg2iiauzy2") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__part_fk_day_cik_pred_part_belrkgaly6" FOREIGN KEY ("day", "cik", "__pred_part_5fw34pxdxz") REFERENCES "desk"."part" ("day", "cik", "part") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."placed" ADD CONSTRAINT "__placed_fk_on_cik_side_part_5zaughb5xu" FOREIGN KEY ("on", "cik", "side", "part") REFERENCES "desk"."claim" ("on", "cik", "side", "part") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."purchase"
  ADD CONSTRAINT "__purchase_fk_day_tgzsuxjagx" FOREIGN KEY ("day") REFERENCES "desk"."decided" ("__day_oxh3zxs5c5") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__purchase_fk_day_predecessor_purchases_index_25vtp3yngp" FOREIGN KEY ("day", "__predecessor_purchases_fj3zbysrki", "__index_purchases_al4ur6kkkx") REFERENCES "desk"."purchase" ("day", "__index_purchases_al4ur6kkkx", "__next_purchases_znmiynytm7") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."refused" ADD CONSTRAINT "__refused_fk_on_cik_side_part_jmjpw5dzt4" FOREIGN KEY ("on", "cik", "side", "part") REFERENCES "desk"."claim" ("on", "cik", "side", "part") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."sale"
  ADD CONSTRAINT "__sale_fk_day_raxh76cyos" FOREIGN KEY ("day") REFERENCES "desk"."decided" ("__day_cjoypius3o") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__sale_fk_day_cik_pred_parts_pred_parts_jawi5hko2j" FOREIGN KEY ("day", "cik", "__pred_parts_32uebfen7t", "__pred_parts_32uebfen7t") REFERENCES "desk"."part" ("day", "cik", "__index_parts_dsv5ufgpfi", "__next_parts_hg2iiauzy2") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__sale_fk_day_predecessor_sales_index_sales_zwadqdecmq" FOREIGN KEY ("day", "__predecessor_sales_dgcho2ggnh", "__index_sales_jbyuropswx") REFERENCES "desk"."sale" ("day", "__index_sales_jbyuropswx", "__next_sales_hcgoyxtw2j") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."stood"
  ADD CONSTRAINT "__stood_fk_day_d4kqin6hgw" FOREIGN KEY ("day") REFERENCES "desk"."decided" ("__day_sitzsbzps7") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__stood_fk_day_predecessor_standings_index_standings_fers3wi6u4" FOREIGN KEY ("day", "__predecessor_standings_5mjcqzkkyw", "__index_standings_g5l4bi4e3y") REFERENCES "desk"."stood" ("day", "__index_standings_g5l4bi4e3y", "__next_standings_tfuxsmdcwr") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "desk"."target" ADD CONSTRAINT "__target_fk_day_ro2qnt2jx2" FOREIGN KEY ("day") REFERENCES "desk"."decided" ("day") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "sec"."fetched"
  ADD CONSTRAINT "__fetched_fk_refresh_sqew4g3nzu" FOREIGN KEY ("refresh") REFERENCES "sec"."refresh" ("__refresh_xwxzmknjha") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED,
  ADD CONSTRAINT "__fetched_fk_refresh_predecessor_fetched_index_agudwdwiwu" FOREIGN KEY ("refresh", "__predecessor_fetched_la43dipjac", "__index_fetched_4cn2xvnbgg") REFERENCES "sec"."fetched" ("refresh", "__index_fetched_4cn2xvnbgg", "__next_fetched_ehuur276ky") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "sec"."refresh" ADD CONSTRAINT "__refresh_fk_refresh_pred_fetched_pred_fetched_usc3c44kho" FOREIGN KEY ("refresh", "__pred_fetched_ctzruhbyrl", "__pred_fetched_ctzruhbyrl") REFERENCES "sec"."fetched" ("refresh", "__index_fetched_4cn2xvnbgg", "__next_fetched_ehuur276ky") MATCH SIMPLE DEFERRABLE INITIALLY DEFERRED;

ALTER TABLE "sec"."spanned" ADD CONSTRAINT "__spanned_fk_refresh_cik_eczby5srer" FOREIGN KEY ("refresh", "cik") REFERENCES "sec"."fetched" ("refresh", "cik") MATCH SIMPLE;

ALTER TABLE "sec"."stated" ADD CONSTRAINT "__stated_fk_refresh_cik_luvk5myuql" FOREIGN KEY ("refresh", "cik") REFERENCES "sec"."fetched" ("refresh", "cik") MATCH SIMPLE;

COMMENT ON CONSTRAINT "__adopted_pk_qfl7o2zylu" ON "account"."adopted" IS 'primary key of Adopted';

COMMENT ON CONSTRAINT "__adopted_key_lot_34afggnkch" ON "account"."adopted" IS 'key Adopted(lot)';

COMMENT ON CONSTRAINT "__adopted_key_lot_cik_ggsj5w7auv" ON "account"."adopted" IS 'key Adopted(lot, cik)';

COMMENT ON CONSTRAINT "__adopted_range_acquired_tdmoscmvyk" ON "account"."adopted" IS 'date range check of Adopted.acquired';

COMMENT ON CONSTRAINT "__bought_pk_uuacwfwel2" ON "account"."bought" IS 'primary key of Bought';

COMMENT ON CONSTRAINT "__bought_key_lot_ap73wrlmb7" ON "account"."bought" IS 'key Bought(lot)';

COMMENT ON CONSTRAINT "__bought_key_lot_cik_47l5kntgcj" ON "account"."bought" IS 'key Bought(lot, cik)';

COMMENT ON CONSTRAINT "__bought_range_day_jktyuqs3cc" ON "account"."bought" IS 'date range check of Bought.day';

COMMENT ON CONSTRAINT "__carried_in_pk_s4lmuezdqt" ON "account"."carried_in" IS 'primary key of CarriedIn';

COMMENT ON CONSTRAINT "__carried_in_range_as_of_4rwhcllgqp" ON "account"."carried_in" IS 'date range check of CarriedIn.asOf';

COMMENT ON CONSTRAINT "__client_secret_pk_h2abpziyxv" ON "account"."client_secret" IS 'primary key of ClientSecret';

COMMENT ON CONSTRAINT "__dividends_pk_utthhkossd" ON "account"."dividends" IS 'primary key of Dividends';

COMMENT ON CONSTRAINT "__dividends_range_as_of_3ettc2iliu" ON "account"."dividends" IS 'date range check of Dividends.asOf';

COMMENT ON CONSTRAINT "__event_pk_naiipqznk3" ON "account"."event" IS 'primary key of Event';

COMMENT ON CONSTRAINT "__grant_pk_2d6hyqo7h6" ON "account"."grant" IS 'primary key of Grant';

COMMENT ON CONSTRAINT "__granted_scope_pk_eldfa6rl2y" ON "account"."granted_scope" IS 'primary key of GrantedScope';

COMMENT ON CONSTRAINT "__ipo_request_pk_5pzojf2rhw" ON "account"."ipo_request" IS 'primary key of IpoRequest';

COMMENT ON CONSTRAINT "__ipo_request_range_made_crkajx6z55" ON "account"."ipo_request" IS 'date range check of IpoRequest.made';

COMMENT ON CONSTRAINT "__ipo_request_range_ipo_lxwia2u6zu" ON "account"."ipo_request" IS 'date range check of IpoRequest.ipo';

COMMENT ON CONSTRAINT "__issuer_pk_ot7ocwp7lf" ON "account"."issuer" IS 'primary key of Issuer';

COMMENT ON CONSTRAINT "__last_year_tax_pk_xoisw5bc4h" ON "account"."last_year_tax" IS 'primary key of LastYearTax';

COMMENT ON CONSTRAINT "__last_year_tax_range_as_of_77bcpw5txr" ON "account"."last_year_tax" IS 'date range check of LastYearTax.asOf';

COMMENT ON CONSTRAINT "__lot_pk_lbs6zl6woj" ON "account"."lot" IS 'primary key of Lot';

COMMENT ON CONSTRAINT "__lot_key_id_cik_ndyb5szi7s" ON "account"."lot" IS 'key Lot(id, cik)';

COMMENT ON CONSTRAINT "__lot_subset_opening_nr3snfhmce" ON "account"."lot" IS 'closed id subset check of Lot.opening';

COMMENT ON CONSTRAINT "__realized_outside_pk_pdhvf46efe" ON "account"."realized_outside" IS 'primary key of RealizedOutside';

COMMENT ON CONSTRAINT "__realized_outside_range_as_of_bz6rnecpzr" ON "account"."realized_outside" IS 'date range check of RealizedOutside.asOf';

COMMENT ON CONSTRAINT "__relief_pk_dzup6ft3jc" ON "account"."relief" IS 'primary key of Relief';

COMMENT ON CONSTRAINT "__roth_pk_cbzolzrmpf" ON "account"."roth" IS 'primary key of Roth';

COMMENT ON CONSTRAINT "__roth_range_as_of_3sm5nqqnfx" ON "account"."roth" IS 'date range check of Roth.asOf';

COMMENT ON CONSTRAINT "__sold_pk_hybp3qhulv" ON "account"."sold" IS 'primary key of Sold';

COMMENT ON CONSTRAINT "__sold_key_order_jg747bzf4t" ON "account"."sold" IS 'key Sold(order)';

COMMENT ON CONSTRAINT "__sold_key_tick_seq_cik_yqg4ybxqkf" ON "account"."sold" IS 'key Sold(tick, seq, cik)';

COMMENT ON CONSTRAINT "__sold_range_day_lbq4zwigdd" ON "account"."sold" IS 'date range check of Sold.day';

COMMENT ON CONSTRAINT "__split_pk_qxnzjg74xz" ON "account"."split" IS 'primary key of Split';

COMMENT ON CONSTRAINT "__split_key_cik_day_rkwph22ifz" ON "account"."split" IS 'key Split(cik, day)';

COMMENT ON CONSTRAINT "__split_range_day_75fq3nojmc" ON "account"."split" IS 'date range check of Split.day';

COMMENT ON CONSTRAINT "__tick_pk_lm5iylq3xr" ON "account"."tick" IS 'primary key of Tick';

COMMENT ON CONSTRAINT "__withheld_pk_fybq63zxkj" ON "account"."withheld" IS 'primary key of Withheld';

COMMENT ON CONSTRAINT "__withheld_range_as_of_2yn3ebywt6" ON "account"."withheld" IS 'date range check of Withheld.asOf';

COMMENT ON CONSTRAINT "__alerts_pk_gd2jen4yva" ON "config"."alerts" IS 'primary key of Alerts';

COMMENT ON CONSTRAINT "__alias_pk_c3romjjh4r" ON "config"."alias" IS 'primary key of Alias';

COMMENT ON CONSTRAINT "__candidate_pk_c5s6kqnafq" ON "config"."candidate" IS 'primary key of Candidate';

COMMENT ON CONSTRAINT "__decision_pk_udqfk5liyt" ON "config"."decision" IS 'primary key of Decision';

COMMENT ON CONSTRAINT "__depositary_pk_uauk4hxyj6" ON "config"."depositary" IS 'primary key of Depositary';

COMMENT ON CONSTRAINT "__edition_pk_66mnp43cha" ON "config"."edition" IS 'primary key of Edition';

COMMENT ON CONSTRAINT "__edition_range_made_qylmgp4noq" ON "config"."edition" IS 'date range check of Edition.made';

COMMENT ON CONSTRAINT "__edition_range_from_kqkc5lpawv" ON "config"."edition" IS 'date range check of Edition.from';

COMMENT ON CONSTRAINT "__hand_intensity_pk_pj7z5nkjr3" ON "config"."hand_intensity" IS 'primary key of HandIntensity';

COMMENT ON CONSTRAINT "__hand_shares_pk_lc6l3zghr7" ON "config"."hand_shares" IS 'primary key of HandShares';

COMMENT ON CONSTRAINT "__hand_shares_range_as_of_ugrnuzttrv" ON "config"."hand_shares" IS 'date range check of HandShares.asOf';

COMMENT ON CONSTRAINT "__identity_pk_hprdisy66z" ON "config"."identity" IS 'primary key of Identity';

COMMENT ON CONSTRAINT "__index_rule_pk_eflgts5dst" ON "config"."index_rule" IS 'primary key of IndexRule';

COMMENT ON CONSTRAINT "__law_pk_bryetenwav" ON "config"."law" IS 'primary key of Law';

COMMENT ON CONSTRAINT "__listing_pk_zfzx4grjf3" ON "config"."listing" IS 'primary key of Listing';

COMMENT ON CONSTRAINT "__operations_pk_sgorfjf25k" ON "config"."operations" IS 'primary key of Operations';

COMMENT ON CONSTRAINT "__rd_concept_pk_levspvf5gq" ON "config"."rd_concept" IS 'primary key of RdConcept';

COMMENT ON CONSTRAINT "__rd_override_pk_6jpk2nithz" ON "config"."rd_override" IS 'primary key of RdOverride';

COMMENT ON CONSTRAINT "__recipient_pk_n3xedeb6mt" ON "config"."recipient" IS 'primary key of Recipient';

COMMENT ON CONSTRAINT "__sender_pk_lllvowqz3u" ON "config"."sender" IS 'primary key of Sender';

COMMENT ON CONSTRAINT "__trading_pk_3a7qz3lpbm" ON "config"."trading" IS 'primary key of Trading';

COMMENT ON CONSTRAINT "__awaiting_pk_6gy2cla5vf" ON "desk"."awaiting" IS 'primary key of Awaiting';

COMMENT ON CONSTRAINT "__awaiting_range_on_exhjyjbqtg" ON "desk"."awaiting" IS 'date range check of Awaiting.on';

COMMENT ON CONSTRAINT "__claim_pk_yzokh2nlym" ON "desk"."claim" IS 'primary key of Claim';

COMMENT ON CONSTRAINT "__claim_range_on_sclt3uduuy" ON "desk"."claim" IS 'date range check of Claim.on';

COMMENT ON CONSTRAINT "__decided_pk_zmfflsre7x" ON "desk"."decided" IS 'primary key of Decided';

COMMENT ON CONSTRAINT "__decided_range_day_in5f2zdqkv" ON "desk"."decided" IS 'date range check of Decided.day';

COMMENT ON CONSTRAINT "__decided_range_refresh_tkqxugpiqv" ON "desk"."decided" IS 'date range check of Decided.refresh';

COMMENT ON CONSTRAINT "__finished_pk_t5jdirz2qc" ON "desk"."finished" IS 'primary key of Finished';

COMMENT ON CONSTRAINT "__held_pk_ppg5d46yfj" ON "desk"."held" IS 'primary key of Held';

COMMENT ON CONSTRAINT "__held_range_day_63f7zfgtl5" ON "desk"."held" IS 'date range check of Held.day';

COMMENT ON CONSTRAINT "__mailed_pk_cbnuitr7mg" ON "desk"."mailed" IS 'primary key of Mailed';

COMMENT ON CONSTRAINT "__mailed_range_on_z3vwqikfob" ON "desk"."mailed" IS 'date range check of Mailed.on';

COMMENT ON CONSTRAINT "__names_pk_qyxiiysuly" ON "desk"."names" IS 'primary key of Names';

COMMENT ON CONSTRAINT "__names_range_day_fmux6xpg7m" ON "desk"."names" IS 'date range check of Names.day';

COMMENT ON CONSTRAINT "__paired_pk_4suaxtpc2q" ON "desk"."paired" IS 'primary key of Paired';

COMMENT ON CONSTRAINT "__paired_key_day_broker_lot_hzaizvdzzp" ON "desk"."paired" IS 'key Paired(day, brokerLot)';

COMMENT ON CONSTRAINT "__paired_range_day_bojblk2x57" ON "desk"."paired" IS 'date range check of Paired.day';

COMMENT ON CONSTRAINT "__part_pk_qvpanwjnvi" ON "desk"."part" IS 'primary key of Part';

COMMENT ON CONSTRAINT "__part_range_day_qq2q6zckmx" ON "desk"."part" IS 'date range check of Part.day';

COMMENT ON CONSTRAINT "__placed_pk_fl3dzaqwqb" ON "desk"."placed" IS 'primary key of Placed';

COMMENT ON CONSTRAINT "__placed_range_on_ynekapnlal" ON "desk"."placed" IS 'date range check of Placed.on';

COMMENT ON CONSTRAINT "__purchase_pk_cos3ghimhb" ON "desk"."purchase" IS 'primary key of Purchase';

COMMENT ON CONSTRAINT "__purchase_range_day_vheobhfpye" ON "desk"."purchase" IS 'date range check of Purchase.day';

COMMENT ON CONSTRAINT "__refused_pk_h2d2gbniqo" ON "desk"."refused" IS 'primary key of Refused';

COMMENT ON CONSTRAINT "__refused_range_on_hxdpy74j3f" ON "desk"."refused" IS 'date range check of Refused.on';

COMMENT ON CONSTRAINT "__run_pk_sbjqzd626k" ON "desk"."run" IS 'primary key of Run';

COMMENT ON CONSTRAINT "__run_range_day_r3r46gftfk" ON "desk"."run" IS 'date range check of Run.day';

COMMENT ON CONSTRAINT "__sale_pk_756pldcwjn" ON "desk"."sale" IS 'primary key of Sale';

COMMENT ON CONSTRAINT "__sale_range_day_p3qdsrxmoe" ON "desk"."sale" IS 'date range check of Sale.day';

COMMENT ON CONSTRAINT "__stood_pk_n23pmrd5uc" ON "desk"."stood" IS 'primary key of Stood';

COMMENT ON CONSTRAINT "__stood_range_day_3djctdjc46" ON "desk"."stood" IS 'date range check of Stood.day';

COMMENT ON CONSTRAINT "__target_pk_bgvh4gh7mf" ON "desk"."target" IS 'primary key of Target';

COMMENT ON CONSTRAINT "__target_range_day_v3c5ylqogp" ON "desk"."target" IS 'date range check of Target.day';

COMMENT ON CONSTRAINT "__fetched_pk_ybxfjbnzsx" ON "sec"."fetched" IS 'primary key of Fetched';

COMMENT ON CONSTRAINT "__fetched_range_refresh_4mhi7aqgnr" ON "sec"."fetched" IS 'date range check of Fetched.refresh';

COMMENT ON CONSTRAINT "__refresh_pk_rhttv4vcsh" ON "sec"."refresh" IS 'primary key of Refresh';

COMMENT ON CONSTRAINT "__refresh_range_refresh_gvxoq3auk4" ON "sec"."refresh" IS 'date range check of Refresh.refresh';

COMMENT ON CONSTRAINT "__spanned_pk_y4riyrn47g" ON "sec"."spanned" IS 'primary key of Spanned';

COMMENT ON CONSTRAINT "__spanned_range_refresh_kwhkdwnoic" ON "sec"."spanned" IS 'date range check of Spanned.refresh';

COMMENT ON CONSTRAINT "__spanned_range_start_mru4ly4hq2" ON "sec"."spanned" IS 'date range check of Spanned.start';

COMMENT ON CONSTRAINT "__spanned_range_end_mb4d3sxmoo" ON "sec"."spanned" IS 'date range check of Spanned.end';

COMMENT ON CONSTRAINT "__spanned_range_filed_4w3ggk7djf" ON "sec"."spanned" IS 'date range check of Spanned.filed';

COMMENT ON CONSTRAINT "__stated_pk_vynio5v53d" ON "sec"."stated" IS 'primary key of Stated';

COMMENT ON CONSTRAINT "__stated_range_refresh_in5o632wze" ON "sec"."stated" IS 'date range check of Stated.refresh';

COMMENT ON CONSTRAINT "__stated_range_end_jqjy5r5vqr" ON "sec"."stated" IS 'date range check of Stated.end';

COMMENT ON CONSTRAINT "__stated_range_filed_44r4ihzzzf" ON "sec"."stated" IS 'date range check of Stated.filed';

COMMENT ON COLUMN "account"."event"."__index_events_t7pn6avpuy" IS 'the index of the family Tick.events';

COMMENT ON COLUMN "account"."event"."__next_events_nmrgqg4pvq" IS 'the successor of the family Tick.events';

COMMENT ON COLUMN "account"."event"."__predecessor_events_rtehg6ldla" IS 'the predecessor of the index of the family Tick.events';

COMMENT ON COLUMN "account"."event"."__pred_seq_jrs27cqvku" IS 'pred(seq)';

COMMENT ON COLUMN "account"."lot"."__id_ylrv7tp56f" IS 'id where Logic.eq(opening, "Adopted")';

COMMENT ON COLUMN "account"."lot"."__id_sig67xwxem" IS 'id where Logic.eq(opening, "Bought")';

COMMENT ON COLUMN "account"."relief"."__index_lots_owym7c3562" IS 'the index of the family Sold.lots';

COMMENT ON COLUMN "account"."relief"."__next_lots_qrigkeaeaa" IS 'the successor of the family Sold.lots';

COMMENT ON COLUMN "account"."relief"."__predecessor_lots_62zxfeqleg" IS 'the predecessor of the index of the family Sold.lots';

COMMENT ON COLUMN "account"."sold"."__tick_acs5leka4g" IS 'tick where Logic.gt(lots, 0n)';

COMMENT ON COLUMN "account"."sold"."__pred_lots_v4rsjn76w3" IS 'pred(lots)';

COMMENT ON COLUMN "account"."tick"."__at_ucexvtkjrr" IS 'at where Logic.gt(events, 0n)';

COMMENT ON COLUMN "account"."tick"."__pred_events_fdnkliet2a" IS 'pred(events)';

COMMENT ON COLUMN "config"."edition"."__pred_edition_vl44cnbk2y" IS 'pred(edition)';

COMMENT ON COLUMN "config"."rd_concept"."__index_concepts_ubwlyb5a7b" IS 'the index of the family RdOverride.concepts';

COMMENT ON COLUMN "config"."rd_concept"."__next_concepts_sr6iq66n4d" IS 'the successor of the family RdOverride.concepts';

COMMENT ON COLUMN "config"."rd_concept"."__predecessor_concepts_uglrat7dq4" IS 'the predecessor of the index of the family RdOverride.concepts';

COMMENT ON COLUMN "config"."rd_override"."__edition_uhgobebt3b" IS 'edition where Logic.gt(concepts, 0n)';

COMMENT ON COLUMN "config"."rd_override"."__pred_concepts_7ibpnx27p2" IS 'pred(concepts)';

COMMENT ON COLUMN "config"."recipient"."__index_recipients_bimqga6nlq" IS 'the index of the family Sender.recipients';

COMMENT ON COLUMN "config"."recipient"."__next_recipients_izl54dvynd" IS 'the successor of the family Sender.recipients';

COMMENT ON COLUMN "config"."recipient"."__predecessor_recipients_ohaqay4hmu" IS 'the predecessor of the index of the family Sender.recipients';

COMMENT ON COLUMN "config"."sender"."__edition_h5kg7wu5pb" IS 'edition where Logic.gt(recipients, 0n)';

COMMENT ON COLUMN "config"."sender"."__pred_recipients_4twoptm2ei" IS 'pred(recipients)';

COMMENT ON COLUMN "desk"."decided"."__day_oxh3zxs5c5" IS 'day where Logic.gt(purchases, 0n)';

COMMENT ON COLUMN "desk"."decided"."__day_cjoypius3o" IS 'day where Logic.gt(sales, 0n)';

COMMENT ON COLUMN "desk"."decided"."__day_sitzsbzps7" IS 'day where Logic.gt(standings, 0n)';

COMMENT ON COLUMN "desk"."decided"."__pred_purchases_pbgp5fj6zn" IS 'pred(purchases)';

COMMENT ON COLUMN "desk"."decided"."__pred_sales_mlimfcb4nz" IS 'pred(sales)';

COMMENT ON COLUMN "desk"."decided"."__pred_standings_3gyrrsztub" IS 'pred(standings)';

COMMENT ON COLUMN "desk"."names"."__index_lots_6bxttkmfo6" IS 'the index of the family Part.lots';

COMMENT ON COLUMN "desk"."names"."__next_lots_y2v7plhrja" IS 'the successor of the family Part.lots';

COMMENT ON COLUMN "desk"."names"."__predecessor_lots_n5e3tl3al2" IS 'the predecessor of the index of the family Part.lots';

COMMENT ON COLUMN "desk"."part"."__index_parts_dsv5ufgpfi" IS 'the index of the family Sale.parts';

COMMENT ON COLUMN "desk"."part"."__next_parts_hg2iiauzy2" IS 'the successor of the family Sale.parts';

COMMENT ON COLUMN "desk"."part"."__predecessor_parts_lno4xbzpp2" IS 'the predecessor of the index of the family Sale.parts';

COMMENT ON COLUMN "desk"."part"."__day_4bsuoqouy6" IS 'day where Logic.gt(lots, 0n)';

COMMENT ON COLUMN "desk"."part"."__pred_lots_v4rsjn76w3" IS 'pred(lots)';

COMMENT ON COLUMN "desk"."part"."__pred_part_5fw34pxdxz" IS 'pred(part)';

COMMENT ON COLUMN "desk"."purchase"."__index_purchases_al4ur6kkkx" IS 'the index of the family Decided.purchases';

COMMENT ON COLUMN "desk"."purchase"."__next_purchases_znmiynytm7" IS 'the successor of the family Decided.purchases';

COMMENT ON COLUMN "desk"."purchase"."__predecessor_purchases_fj3zbysrki" IS 'the predecessor of the index of the family Decided.purchases';

COMMENT ON COLUMN "desk"."sale"."__index_sales_jbyuropswx" IS 'the index of the family Decided.sales';

COMMENT ON COLUMN "desk"."sale"."__next_sales_hcgoyxtw2j" IS 'the successor of the family Decided.sales';

COMMENT ON COLUMN "desk"."sale"."__predecessor_sales_dgcho2ggnh" IS 'the predecessor of the index of the family Decided.sales';

COMMENT ON COLUMN "desk"."sale"."__day_qj7ncu5gmr" IS 'day where Logic.gt(parts, 0n)';

COMMENT ON COLUMN "desk"."sale"."__pred_parts_32uebfen7t" IS 'pred(parts)';

COMMENT ON COLUMN "desk"."stood"."__index_standings_g5l4bi4e3y" IS 'the index of the family Decided.standings';

COMMENT ON COLUMN "desk"."stood"."__next_standings_tfuxsmdcwr" IS 'the successor of the family Decided.standings';

COMMENT ON COLUMN "desk"."stood"."__predecessor_standings_5mjcqzkkyw" IS 'the predecessor of the index of the family Decided.standings';

COMMENT ON COLUMN "sec"."fetched"."__index_fetched_4cn2xvnbgg" IS 'the index of the family Refresh.fetched';

COMMENT ON COLUMN "sec"."fetched"."__next_fetched_ehuur276ky" IS 'the successor of the family Refresh.fetched';

COMMENT ON COLUMN "sec"."fetched"."__predecessor_fetched_la43dipjac" IS 'the predecessor of the index of the family Refresh.fetched';

COMMENT ON COLUMN "sec"."refresh"."__refresh_xwxzmknjha" IS 'refresh where Logic.gt(fetched, 0n)';

COMMENT ON COLUMN "sec"."refresh"."__pred_fetched_ctzruhbyrl" IS 'pred(fetched)';

COMMENT ON CONSTRAINT "__event_key_tick_index_events_zruu6b2noz" ON "account"."event" IS 'key Event(tick, the index of the family Tick.events)';

COMMENT ON CONSTRAINT "__event_key_tick_index_events_next_events_n5fs65gunl" ON "account"."event" IS 'key Event(tick, the index of the family Tick.events, the successor of the family Tick.events)';

COMMENT ON CONSTRAINT "__event_key_tick_predecessor_events_ebarmrlq4k" ON "account"."event" IS 'key Event(tick, the predecessor of the index of the family Tick.events)';

COMMENT ON CONSTRAINT "__lot_key_id_cik_3ev7aesdwc" ON "account"."lot" IS 'key Lot(id where Logic.eq(opening, "Adopted"), cik)';

COMMENT ON CONSTRAINT "__lot_key_id_cik_3augle676h" ON "account"."lot" IS 'key Lot(id where Logic.eq(opening, "Bought"), cik)';

COMMENT ON CONSTRAINT "__relief_key_tick_seq_index_lots_cmvlnrbep7" ON "account"."relief" IS 'key Relief(tick, seq, the index of the family Sold.lots)';

COMMENT ON CONSTRAINT "__relief_key_tick_seq_index_lots_next_lots_vfzfukqujl" ON "account"."relief" IS 'key Relief(tick, seq, the index of the family Sold.lots, the successor of the family Sold.lots)';

COMMENT ON CONSTRAINT "__relief_key_tick_seq_predecessor_lots_xrq2m5c2yv" ON "account"."relief" IS 'key Relief(tick, seq, the predecessor of the index of the family Sold.lots)';

COMMENT ON CONSTRAINT "__sold_key_tick_seq_pbavwcyole" ON "account"."sold" IS 'key Sold(tick where Logic.gt(lots, 0n), seq)';

COMMENT ON CONSTRAINT "__tick_key_at_d23xtoya3b" ON "account"."tick" IS 'key Tick(at where Logic.gt(events, 0n))';

COMMENT ON CONSTRAINT "__rd_concept_key_edition_cik_index_concepts_ieyozsqyru" ON "config"."rd_concept" IS 'key RdConcept(edition, cik, the index of the family RdOverride.concepts)';

COMMENT ON CONSTRAINT "__rd_concept_key_edition_cik_index_concepts_next_2o6ckvhitw" ON "config"."rd_concept" IS 'key RdConcept(edition, cik, the index of the family RdOverride.concepts, the successor of the family RdOverride.concepts)';

COMMENT ON CONSTRAINT "__rd_concept_key_edition_cik_predecessor_concepts_rkol7myoae" ON "config"."rd_concept" IS 'key RdConcept(edition, cik, the predecessor of the index of the family RdOverride.concepts)';

COMMENT ON CONSTRAINT "__rd_override_key_edition_cik_mcgcrmpi5b" ON "config"."rd_override" IS 'key RdOverride(edition where Logic.gt(concepts, 0n), cik)';

COMMENT ON CONSTRAINT "__recipient_key_edition_index_recipients_rep7yjizvl" ON "config"."recipient" IS 'key Recipient(edition, the index of the family Sender.recipients)';

COMMENT ON CONSTRAINT "__recipient_key_edition_index_recipients_next_nscz5tl4rb" ON "config"."recipient" IS 'key Recipient(edition, the index of the family Sender.recipients, the successor of the family Sender.recipients)';

COMMENT ON CONSTRAINT "__recipient_key_edition_predecessor_recipients_4tll3tc2w2" ON "config"."recipient" IS 'key Recipient(edition, the predecessor of the index of the family Sender.recipients)';

COMMENT ON CONSTRAINT "__sender_key_edition_cd3znygdj7" ON "config"."sender" IS 'key Sender(edition where Logic.gt(recipients, 0n))';

COMMENT ON CONSTRAINT "__decided_key_day_3vckwxrnlt" ON "desk"."decided" IS 'key Decided(day where Logic.gt(purchases, 0n))';

COMMENT ON CONSTRAINT "__decided_key_day_iczob5hvwm" ON "desk"."decided" IS 'key Decided(day where Logic.gt(sales, 0n))';

COMMENT ON CONSTRAINT "__decided_key_day_b67o4zusjc" ON "desk"."decided" IS 'key Decided(day where Logic.gt(standings, 0n))';

COMMENT ON CONSTRAINT "__names_key_day_cik_part_index_lots_jtzaa73dhp" ON "desk"."names" IS 'key Names(day, cik, part, the index of the family Part.lots)';

COMMENT ON CONSTRAINT "__names_key_day_cik_part_index_lots_next_lots_q7qahsgbgo" ON "desk"."names" IS 'key Names(day, cik, part, the index of the family Part.lots, the successor of the family Part.lots)';

COMMENT ON CONSTRAINT "__names_key_day_cik_part_predecessor_lots_ls4iliyxrj" ON "desk"."names" IS 'key Names(day, cik, part, the predecessor of the index of the family Part.lots)';

COMMENT ON CONSTRAINT "__part_key_day_cik_index_parts_wcbfhvcufn" ON "desk"."part" IS 'key Part(day, cik, the index of the family Sale.parts)';

COMMENT ON CONSTRAINT "__part_key_day_cik_index_parts_next_parts_fu4c23hovx" ON "desk"."part" IS 'key Part(day, cik, the index of the family Sale.parts, the successor of the family Sale.parts)';

COMMENT ON CONSTRAINT "__part_key_day_cik_predecessor_parts_cc6d4w6xdv" ON "desk"."part" IS 'key Part(day, cik, the predecessor of the index of the family Sale.parts)';

COMMENT ON CONSTRAINT "__part_key_day_cik_part_rd4y7syzws" ON "desk"."part" IS 'key Part(day where Logic.gt(lots, 0n), cik, part)';

COMMENT ON CONSTRAINT "__purchase_key_day_index_purchases_t4ne66zpo3" ON "desk"."purchase" IS 'key Purchase(day, the index of the family Decided.purchases)';

COMMENT ON CONSTRAINT "__purchase_key_day_index_purchases_next_purchases_ncx34tvnx3" ON "desk"."purchase" IS 'key Purchase(day, the index of the family Decided.purchases, the successor of the family Decided.purchases)';

COMMENT ON CONSTRAINT "__purchase_key_day_predecessor_purchases_pfe2tj3l2u" ON "desk"."purchase" IS 'key Purchase(day, the predecessor of the index of the family Decided.purchases)';

COMMENT ON CONSTRAINT "__sale_key_day_index_sales_gb4azrc3ig" ON "desk"."sale" IS 'key Sale(day, the index of the family Decided.sales)';

COMMENT ON CONSTRAINT "__sale_key_day_index_sales_next_sales_i43xfq6sex" ON "desk"."sale" IS 'key Sale(day, the index of the family Decided.sales, the successor of the family Decided.sales)';

COMMENT ON CONSTRAINT "__sale_key_day_predecessor_sales_a4v56325db" ON "desk"."sale" IS 'key Sale(day, the predecessor of the index of the family Decided.sales)';

COMMENT ON CONSTRAINT "__sale_key_day_cik_mjzshcbuol" ON "desk"."sale" IS 'key Sale(day where Logic.gt(parts, 0n), cik)';

COMMENT ON CONSTRAINT "__stood_key_day_index_standings_ne4ohrtxwx" ON "desk"."stood" IS 'key Stood(day, the index of the family Decided.standings)';

COMMENT ON CONSTRAINT "__stood_key_day_index_standings_next_standings_2tbdlhaerf" ON "desk"."stood" IS 'key Stood(day, the index of the family Decided.standings, the successor of the family Decided.standings)';

COMMENT ON CONSTRAINT "__stood_key_day_predecessor_standings_jr2erzdjei" ON "desk"."stood" IS 'key Stood(day, the predecessor of the index of the family Decided.standings)';

COMMENT ON CONSTRAINT "__fetched_key_refresh_index_fetched_xrgflw4hgk" ON "sec"."fetched" IS 'key Fetched(refresh, the index of the family Refresh.fetched)';

COMMENT ON CONSTRAINT "__fetched_key_refresh_index_fetched_next_fetched_77le57aaqk" ON "sec"."fetched" IS 'key Fetched(refresh, the index of the family Refresh.fetched, the successor of the family Refresh.fetched)';

COMMENT ON CONSTRAINT "__fetched_key_refresh_predecessor_fetched_ff7l2nxngl" ON "sec"."fetched" IS 'key Fetched(refresh, the predecessor of the index of the family Refresh.fetched)';

COMMENT ON CONSTRAINT "__refresh_key_refresh_it63py56he" ON "sec"."refresh" IS 'key Refresh(refresh where Logic.gt(fetched, 0n))';

COMMENT ON CONSTRAINT "__event_check_event_counted_tick_events_2pw3jjijxo" ON "account"."event" IS 'check of Event for law counted Event(tick) in fin(Tick, events)';

COMMENT ON CONSTRAINT "__relief_check_relief_counted_sold_lots_plurkl5caw" ON "account"."relief" IS 'check of Relief for law counted Relief(tick, seq) in fin(Sold, lots)';

COMMENT ON CONSTRAINT "__rd_concept_check_rd_concept_counted_rd_override_uniu32n6wt" ON "config"."rd_concept" IS 'check of RdConcept for law counted RdConcept(edition, cik) in fin(RdOverride, concepts)';

COMMENT ON CONSTRAINT "__recipient_check_recipient_counted_sender_3n255tpwtz" ON "config"."recipient" IS 'check of Recipient for law counted Recipient(edition) in fin(Sender, recipients)';

COMMENT ON CONSTRAINT "__names_check_names_counted_part_lots_dhfpy5h6qk" ON "desk"."names" IS 'check of Names for law counted Names(day, cik, part) in fin(Part, lots)';

COMMENT ON CONSTRAINT "__part_check_part_counted_sale_parts_yv5huartws" ON "desk"."part" IS 'check of Part for law counted Part(day, cik) in fin(Sale, parts)';

COMMENT ON CONSTRAINT "__purchase_check_purchase_counted_decided_purchases_ovvfu7bwlk" ON "desk"."purchase" IS 'check of Purchase for law counted Purchase(day) in fin(Decided, purchases)';

COMMENT ON CONSTRAINT "__sale_check_sale_counted_decided_sales_emmmc2fu77" ON "desk"."sale" IS 'check of Sale for law counted Sale(day) in fin(Decided, sales)';

COMMENT ON CONSTRAINT "__stood_check_stood_counted_decided_standings_ua7kcufcm3" ON "desk"."stood" IS 'check of Stood for law counted Stood(day) in fin(Decided, standings)';

COMMENT ON CONSTRAINT "__fetched_check_fetched_counted_refresh_fetched_6y422ekyhn" ON "sec"."fetched" IS 'check of Fetched for law counted Fetched(refresh) in fin(Refresh, fetched)';

COMMENT ON CONSTRAINT "__adopted_fk_lot_cik_ewflvmhvjd" ON "account"."adopted" IS 'foreign key Adopted(lot, cik) to Lot(id where Logic.eq(opening, "Adopted"), cik)';

COMMENT ON CONSTRAINT "__bought_fk_lot_cik_d7yoea46bp" ON "account"."bought" IS 'foreign key Bought(lot, cik) to Lot(id where Logic.eq(opening, "Bought"), cik)';

COMMENT ON CONSTRAINT "__event_fk_tick_nfehbnpvkd" ON "account"."event" IS 'foreign key Event(tick) to Tick(at where Logic.gt(events, 0n))';

COMMENT ON CONSTRAINT "__event_fk_tick_predecessor_events_index_events_3cbfv7r77o" ON "account"."event" IS 'foreign key Event(tick, the predecessor of the index of the family Tick.events, the index of the family Tick.events) to Event(tick, the index of the family Tick.events, the successor of the family Tick.events)';

COMMENT ON CONSTRAINT "__event_fk_tick_pred_seq_aafofckyul" ON "account"."event" IS 'foreign key Event(tick, pred(seq)) to Event(tick, seq)';

COMMENT ON CONSTRAINT "__lot_fk_cik_ahlxlobhvc" ON "account"."lot" IS 'foreign key Lot(cik) to Issuer(cik)';

COMMENT ON CONSTRAINT "__lot_fk_id_cik_j574gyyrxz" ON "account"."lot" IS 'foreign key Lot(id where Logic.eq(opening, "Adopted"), cik) to Adopted(lot, cik)';

COMMENT ON CONSTRAINT "__lot_fk_id_cik_em3d4bddke" ON "account"."lot" IS 'foreign key Lot(id where Logic.eq(opening, "Bought"), cik) to Bought(lot, cik)';

COMMENT ON CONSTRAINT "__relief_fk_lot_cik_znvoyjczsk" ON "account"."relief" IS 'foreign key Relief(lot, cik) to Lot(id, cik)';

COMMENT ON CONSTRAINT "__relief_fk_tick_seq_etqzt5brdr" ON "account"."relief" IS 'foreign key Relief(tick, seq) to Sold(tick where Logic.gt(lots, 0n), seq)';

COMMENT ON CONSTRAINT "__relief_fk_tick_seq_cik_vkgt263exa" ON "account"."relief" IS 'foreign key Relief(tick, seq, cik) to Sold(tick, seq, cik)';

COMMENT ON CONSTRAINT "__relief_fk_tick_seq_predecessor_lots_index_lots_inw3dt25pt" ON "account"."relief" IS 'foreign key Relief(tick, seq, the predecessor of the index of the family Sold.lots, the index of the family Sold.lots) to Relief(tick, seq, the index of the family Sold.lots, the successor of the family Sold.lots)';

COMMENT ON CONSTRAINT "__sold_fk_cik_tief2qf3qv" ON "account"."sold" IS 'foreign key Sold(cik) to Issuer(cik)';

COMMENT ON CONSTRAINT "__sold_fk_order_2g3foij35u" ON "account"."sold" IS 'foreign key Sold(order) to Placed(order)';

COMMENT ON CONSTRAINT "__sold_fk_tick_seq_pred_lots_pred_lots_fxwmjvqeo2" ON "account"."sold" IS 'foreign key Sold(tick, seq, pred(lots), pred(lots)) to Relief(tick, seq, the index of the family Sold.lots, the successor of the family Sold.lots)';

COMMENT ON CONSTRAINT "__split_fk_cik_qbehuwspff" ON "account"."split" IS 'foreign key Split(cik) to Issuer(cik)';

COMMENT ON CONSTRAINT "__tick_fk_at_pred_events_n5jzv6b5ge" ON "account"."tick" IS 'foreign key Tick(at, pred(events)) to Event(tick, seq)';

COMMENT ON CONSTRAINT "__tick_fk_at_pred_events_pred_events_gui7qs3r6d" ON "account"."tick" IS 'foreign key Tick(at, pred(events), pred(events)) to Event(tick, the index of the family Tick.events, the successor of the family Tick.events)';

COMMENT ON CONSTRAINT "__alerts_fk_edition_gz44zlharc" ON "config"."alerts" IS 'foreign key Alerts(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__alias_fk_edition_of_5oolwn3sfm" ON "config"."alias" IS 'foreign key Alias(edition, of) to Identity(edition, cik)';

COMMENT ON CONSTRAINT "__candidate_fk_edition_hpkwtbtmra" ON "config"."candidate" IS 'foreign key Candidate(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__decision_fk_edition_is3mp4uptw" ON "config"."decision" IS 'foreign key Decision(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__depositary_fk_edition_al4bpasbam" ON "config"."depositary" IS 'foreign key Depositary(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_lg2yapz6fy" ON "config"."edition" IS 'foreign key Edition(edition) to Alerts(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_wde7opr3fz" ON "config"."edition" IS 'foreign key Edition(edition) to Decision(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_qdvfojd6pw" ON "config"."edition" IS 'foreign key Edition(edition) to IndexRule(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_dovl6hff73" ON "config"."edition" IS 'foreign key Edition(edition) to Operations(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_atbylzl3qd" ON "config"."edition" IS 'foreign key Edition(edition) to Sender(edition)';

COMMENT ON CONSTRAINT "__edition_fk_edition_ngbuwzzd4w" ON "config"."edition" IS 'foreign key Edition(edition) to Trading(edition)';

COMMENT ON CONSTRAINT "__edition_fk_pred_edition_vzc3qmcuwa" ON "config"."edition" IS 'foreign key Edition(pred(edition)) to Edition(edition)';

COMMENT ON CONSTRAINT "__hand_intensity_fk_edition_zdxeqtkhu5" ON "config"."hand_intensity" IS 'foreign key HandIntensity(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__hand_shares_fk_edition_2nuq3i5rbj" ON "config"."hand_shares" IS 'foreign key HandShares(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__identity_fk_edition_6zn2yd5d4i" ON "config"."identity" IS 'foreign key Identity(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__index_rule_fk_edition_c5q6iklrju" ON "config"."index_rule" IS 'foreign key IndexRule(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__law_fk_edition_ibx7h3mzad" ON "config"."law" IS 'foreign key Law(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__listing_fk_edition_hwbm5vax2y" ON "config"."listing" IS 'foreign key Listing(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__operations_fk_edition_x3qyrchsjj" ON "config"."operations" IS 'foreign key Operations(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__rd_concept_fk_edition_cik_o5l7pxedz3" ON "config"."rd_concept" IS 'foreign key RdConcept(edition, cik) to RdOverride(edition where Logic.gt(concepts, 0n), cik)';

COMMENT ON CONSTRAINT "__rd_concept_fk_edition_cik_predecessor_concepts_uwztpkxwis" ON "config"."rd_concept" IS 'foreign key RdConcept(edition, cik, the predecessor of the index of the family RdOverride.concepts, the index of the family RdOverride.concepts) to RdConcept(edition, cik, the index of the family RdOverride.concepts, the successor of the family RdOverride.concepts)';

COMMENT ON CONSTRAINT "__rd_override_fk_edition_36q2rbyvtd" ON "config"."rd_override" IS 'foreign key RdOverride(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__rd_override_fk_edition_cik_pred_concepts_pred_7szlegyrt4" ON "config"."rd_override" IS 'foreign key RdOverride(edition, cik, pred(concepts), pred(concepts)) to RdConcept(edition, cik, the index of the family RdOverride.concepts, the successor of the family RdOverride.concepts)';

COMMENT ON CONSTRAINT "__recipient_fk_edition_kyt2lzhgyt" ON "config"."recipient" IS 'foreign key Recipient(edition) to Sender(edition where Logic.gt(recipients, 0n))';

COMMENT ON CONSTRAINT "__recipient_fk_edition_predecessor_recipients_index_by2qnqcvs4" ON "config"."recipient" IS 'foreign key Recipient(edition, the predecessor of the index of the family Sender.recipients, the index of the family Sender.recipients) to Recipient(edition, the index of the family Sender.recipients, the successor of the family Sender.recipients)';

COMMENT ON CONSTRAINT "__sender_fk_edition_v7dkidy47m" ON "config"."sender" IS 'foreign key Sender(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__sender_fk_edition_pred_recipients_pred_recipients_bhribbm74s" ON "config"."sender" IS 'foreign key Sender(edition, pred(recipients), pred(recipients)) to Recipient(edition, the index of the family Sender.recipients, the successor of the family Sender.recipients)';

COMMENT ON CONSTRAINT "__trading_fk_edition_cw3wu2zkhk" ON "config"."trading" IS 'foreign key Trading(edition) to Edition(edition)';

COMMENT ON CONSTRAINT "__awaiting_fk_on_cik_side_part_nfjwsddgl7" ON "desk"."awaiting" IS 'foreign key Awaiting(on, cik, side, part) to Claim(on, cik, side, part)';

COMMENT ON CONSTRAINT "__claim_fk_holder_mwsix5xp4e" ON "desk"."claim" IS 'foreign key Claim(holder) to Run(at)';

COMMENT ON CONSTRAINT "__decided_fk_day_pred_purchases_pred_purchases_y5vfpsgavq" ON "desk"."decided" IS 'foreign key Decided(day, pred(purchases), pred(purchases)) to Purchase(day, the index of the family Decided.purchases, the successor of the family Decided.purchases)';

COMMENT ON CONSTRAINT "__decided_fk_day_pred_sales_pred_sales_mpfk37t6iv" ON "desk"."decided" IS 'foreign key Decided(day, pred(sales), pred(sales)) to Sale(day, the index of the family Decided.sales, the successor of the family Decided.sales)';

COMMENT ON CONSTRAINT "__decided_fk_day_pred_standings_pred_standings_lomdoy3ax6" ON "desk"."decided" IS 'foreign key Decided(day, pred(standings), pred(standings)) to Stood(day, the index of the family Decided.standings, the successor of the family Decided.standings)';

COMMENT ON CONSTRAINT "__finished_fk_at_toj63ugcr2" ON "desk"."finished" IS 'foreign key Finished(at) to Run(at)';

COMMENT ON CONSTRAINT "__held_fk_day_h6u5wsy4iv" ON "desk"."held" IS 'foreign key Held(day) to Decided(day)';

COMMENT ON CONSTRAINT "__names_fk_day_cik_part_msdilahffw" ON "desk"."names" IS 'foreign key Names(day, cik, part) to Part(day where Logic.gt(lots, 0n), cik, part)';

COMMENT ON CONSTRAINT "__names_fk_day_cik_part_predecessor_lots_index_lots_h5owl7tblc" ON "desk"."names" IS 'foreign key Names(day, cik, part, the predecessor of the index of the family Part.lots, the index of the family Part.lots) to Names(day, cik, part, the index of the family Part.lots, the successor of the family Part.lots)';

COMMENT ON CONSTRAINT "__names_fk_lot_jnsooy4ljv" ON "desk"."names" IS 'foreign key Names(lot) to Lot(id)';

COMMENT ON CONSTRAINT "__paired_fk_day_cik_part_lot_u2xuuf37tj" ON "desk"."paired" IS 'foreign key Paired(day, cik, part, lot) to Names(day, cik, part, lot)';

COMMENT ON CONSTRAINT "__part_fk_day_cik_erc5lgrq5n" ON "desk"."part" IS 'foreign key Part(day, cik) to Sale(day where Logic.gt(parts, 0n), cik)';

COMMENT ON CONSTRAINT "__part_fk_day_cik_part_pred_lots_pred_lots_3y5waxh3wr" ON "desk"."part" IS 'foreign key Part(day, cik, part, pred(lots), pred(lots)) to Names(day, cik, part, the index of the family Part.lots, the successor of the family Part.lots)';

COMMENT ON CONSTRAINT "__part_fk_day_cik_predecessor_parts_index_parts_btttgppuox" ON "desk"."part" IS 'foreign key Part(day, cik, the predecessor of the index of the family Sale.parts, the index of the family Sale.parts) to Part(day, cik, the index of the family Sale.parts, the successor of the family Sale.parts)';

COMMENT ON CONSTRAINT "__part_fk_day_cik_pred_part_belrkgaly6" ON "desk"."part" IS 'foreign key Part(day, cik, pred(part)) to Part(day, cik, part)';

COMMENT ON CONSTRAINT "__placed_fk_on_cik_side_part_5zaughb5xu" ON "desk"."placed" IS 'foreign key Placed(on, cik, side, part) to Claim(on, cik, side, part)';

COMMENT ON CONSTRAINT "__purchase_fk_day_tgzsuxjagx" ON "desk"."purchase" IS 'foreign key Purchase(day) to Decided(day where Logic.gt(purchases, 0n))';

COMMENT ON CONSTRAINT "__purchase_fk_day_predecessor_purchases_index_25vtp3yngp" ON "desk"."purchase" IS 'foreign key Purchase(day, the predecessor of the index of the family Decided.purchases, the index of the family Decided.purchases) to Purchase(day, the index of the family Decided.purchases, the successor of the family Decided.purchases)';

COMMENT ON CONSTRAINT "__refused_fk_on_cik_side_part_jmjpw5dzt4" ON "desk"."refused" IS 'foreign key Refused(on, cik, side, part) to Claim(on, cik, side, part)';

COMMENT ON CONSTRAINT "__sale_fk_day_raxh76cyos" ON "desk"."sale" IS 'foreign key Sale(day) to Decided(day where Logic.gt(sales, 0n))';

COMMENT ON CONSTRAINT "__sale_fk_day_cik_pred_parts_pred_parts_jawi5hko2j" ON "desk"."sale" IS 'foreign key Sale(day, cik, pred(parts), pred(parts)) to Part(day, cik, the index of the family Sale.parts, the successor of the family Sale.parts)';

COMMENT ON CONSTRAINT "__sale_fk_day_predecessor_sales_index_sales_zwadqdecmq" ON "desk"."sale" IS 'foreign key Sale(day, the predecessor of the index of the family Decided.sales, the index of the family Decided.sales) to Sale(day, the index of the family Decided.sales, the successor of the family Decided.sales)';

COMMENT ON CONSTRAINT "__stood_fk_day_d4kqin6hgw" ON "desk"."stood" IS 'foreign key Stood(day) to Decided(day where Logic.gt(standings, 0n))';

COMMENT ON CONSTRAINT "__stood_fk_day_predecessor_standings_index_standings_fers3wi6u4" ON "desk"."stood" IS 'foreign key Stood(day, the predecessor of the index of the family Decided.standings, the index of the family Decided.standings) to Stood(day, the index of the family Decided.standings, the successor of the family Decided.standings)';

COMMENT ON CONSTRAINT "__target_fk_day_ro2qnt2jx2" ON "desk"."target" IS 'foreign key Target(day) to Decided(day)';

COMMENT ON CONSTRAINT "__fetched_fk_refresh_sqew4g3nzu" ON "sec"."fetched" IS 'foreign key Fetched(refresh) to Refresh(refresh where Logic.gt(fetched, 0n))';

COMMENT ON CONSTRAINT "__fetched_fk_refresh_predecessor_fetched_index_agudwdwiwu" ON "sec"."fetched" IS 'foreign key Fetched(refresh, the predecessor of the index of the family Refresh.fetched, the index of the family Refresh.fetched) to Fetched(refresh, the index of the family Refresh.fetched, the successor of the family Refresh.fetched)';

COMMENT ON CONSTRAINT "__refresh_fk_refresh_pred_fetched_pred_fetched_usc3c44kho" ON "sec"."refresh" IS 'foreign key Refresh(refresh, pred(fetched), pred(fetched)) to Fetched(refresh, the index of the family Refresh.fetched, the successor of the family Refresh.fetched)';

COMMENT ON CONSTRAINT "__spanned_fk_refresh_cik_eczby5srer" ON "sec"."spanned" IS 'foreign key Spanned(refresh, cik) to Fetched(refresh, cik)';

COMMENT ON CONSTRAINT "__stated_fk_refresh_cik_luvk5myuql" ON "sec"."stated" IS 'foreign key Stated(refresh, cik) to Fetched(refresh, cik)';

COMMENT ON TABLE "config"."__day_unit_founding_yn2k6hokz4" IS 'founding of unit DayUnit';

COMMENT ON CONSTRAINT "__day_unit_founding_pk_735or2nyjg" ON "config"."__day_unit_founding_yn2k6hokz4" IS 'key of the founding of unit DayUnit';

COMMENT ON TABLE "config"."__edition_unit_founding_sc7vwlap6r" IS 'founding of unit EditionUnit';

COMMENT ON CONSTRAINT "__edition_unit_founding_pk_kbpjrebblo" ON "config"."__edition_unit_founding_sc7vwlap6r" IS 'key of the founding of unit EditionUnit';

COMMENT ON TABLE "config"."__refresh_unit_founding_zsecixga7h" IS 'founding of unit RefreshUnit';

COMMENT ON CONSTRAINT "__refresh_unit_founding_pk_rlz4qgrfwl" ON "config"."__refresh_unit_founding_zsecixga7h" IS 'key of the founding of unit RefreshUnit';
