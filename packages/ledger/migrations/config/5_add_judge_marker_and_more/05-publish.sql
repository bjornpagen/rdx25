ALTER TABLE "sec"."fetched" DROP CONSTRAINT "__fetched_key_refresh_predecessor_fetched_c4rxd5l36x";

ALTER TABLE "desk"."stood" DROP CONSTRAINT "__stood_key_day_predecessor_standings_szi4rzdxxs";

ALTER TABLE "desk"."sale" DROP CONSTRAINT "__sale_key_day_predecessor_sales_56l7vnl3b7";

ALTER TABLE "desk"."purchase" DROP CONSTRAINT "__purchase_key_day_predecessor_purchases_divez3cse4";

ALTER TABLE "desk"."part" DROP CONSTRAINT "__part_key_day_cik_predecessor_parts_a5ja4z2q7b";

ALTER TABLE "desk"."names" DROP CONSTRAINT "__names_key_day_cik_part_predecessor_lots_jyxhprfrjx";

ALTER TABLE "config"."recipient" DROP CONSTRAINT "__recipient_key_edition_predecessor_recipients_aikmfqlgls";

ALTER TABLE "config"."rd_concept" DROP CONSTRAINT "__rd_concept_key_edition_cik_predecessor_concepts_vgwhzvnkhf";

ALTER TABLE "account"."relief" DROP CONSTRAINT "__relief_key_tick_seq_predecessor_lots_27kiip2ch5";

ALTER TABLE "account"."event" DROP CONSTRAINT "__event_key_tick_predecessor_events_jj6srktdtb";

GRANT SELECT ("tick", "seq", "lot", "acquired", "cik", "shares", "cost") ON TABLE "account"."adopted" TO :"account__editor";

GRANT SELECT ("refresh", "cik", "end", "available", "intensity") ON TABLE "sec"."annual_intensity" TO :"account__editor";

GRANT SELECT ("tick", "seq", "lot", "day", "cik", "shares", "price", "notional", "fees") ON TABLE "account"."bought" TO :"account__editor";

GRANT SELECT ("refresh", "cik", "end", "shares") ON TABLE "sec"."cover_count" TO :"account__editor";

GRANT SELECT ("tick", "seq", "kind") ON TABLE "account"."event" TO :"account__editor";

GRANT SELECT ("refresh", "cik") ON TABLE "sec"."fetched" TO :"account__editor";

GRANT SELECT ("cik") ON TABLE "account"."issuer" TO :"account__editor";

GRANT SELECT ("id", "cik", "opened", "opening") ON TABLE "account"."lot" TO :"account__editor";

GRANT SELECT ("refresh", "fetched") ON TABLE "sec"."refresh" TO :"account__editor";

GRANT SELECT ("tick", "seq", "lot", "cik", "day", "shares") ON TABLE "account"."relief" TO :"account__editor";

GRANT SELECT ("tick", "seq", "order", "day", "cik", "price", "notional", "fees", "lots") ON TABLE "account"."sold" TO :"account__editor";

GRANT SELECT ("cik", "taxonomy", "concept", "unit", "accession", "start", "end", "value", "form", "filed") ON TABLE "sec"."spanned" TO :"account__editor";

GRANT SELECT ("tick", "seq", "day", "cik", "issued", "surrendered") ON TABLE "account"."split" TO :"account__editor";

GRANT SELECT ("cik", "taxonomy", "concept", "unit", "accession", "end", "value", "form", "filed") ON TABLE "sec"."stated" TO :"account__editor";

GRANT SELECT ("at", "events") ON TABLE "account"."tick" TO :"account__editor";

GRANT SELECT ("refresh", "cik", "end", "shares") ON TABLE "sec"."weighted_count" TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__borrow_escalating"(bigint[], boolean[], bigint, bigint[]) TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__row_gwn5w7dgvu"("config"."__text_7l3vykhg4t"), "config"."__row_7lebznz4p5"("config"."__domain_aiwg6pz34x"), "config"."__row_7b6rypwc2f"("config"."__text_nntkbzkfxk") TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__borrow_escalating"(bigint[], boolean[], bigint, bigint[]) TO :"desk__keeper";

GRANT EXECUTE ON FUNCTION "config"."__row_mti7lf2kh4"("config"."__text_rkug5i72ft"), "config"."__row_gwn5w7dgvu"("config"."__text_7l3vykhg4t"), "config"."__row_7lebznz4p5"("config"."__domain_aiwg6pz34x"), "config"."__row_7b6rypwc2f"("config"."__text_nntkbzkfxk") TO :"desk__keeper";

GRANT SELECT ("edition", "slippage_ceiling") ON TABLE "config"."alerts" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "of") ON TABLE "config"."alias" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "ticker") ON TABLE "config"."candidate" TO :"sec__refresher";

GRANT SELECT ("edition", "gamma", "kappa", "covariance_window", "cliff_from", "basis_value", "carry_discount", "gain_flow") ON TABLE "config"."decision" TO :"sec__refresher";

GRANT SELECT ("edition", "ticker", "ordinary_per_receipt", "reason") ON TABLE "config"."depositary" TO :"sec__refresher";

GRANT SELECT ("edition", "made", "from", "note") ON TABLE "config"."edition" TO :"sec__refresher";

GRANT SELECT ("edition", "ticker", "intensity", "reason") ON TABLE "config"."hand_intensity" TO :"sec__refresher";

GRANT SELECT ("edition", "ticker", "shares", "as_of", "reason") ON TABLE "config"."hand_shares" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "primary_ticker") ON TABLE "config"."identity" TO :"sec__refresher";

GRANT SELECT ("edition", "size", "enter", "stay", "buffer", "persist", "rank_window") ON TABLE "config"."index_rule" TO :"sec__refresher";

GRANT SELECT ("edition", "year", "long_term_after", "ordinary_taxable", "long_term_top", "ordinary", "niit", "long_term_low", "long_term_high", "loss_offset", "safe_harbor") ON TABLE "config"."law" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "ticker", "shares", "price", "intensity") ON TABLE "config"."listing" TO :"sec__refresher";

GRANT SELECT ("edition", "max_sold_share", "max_sale_share", "quote_freshness_seconds", "max_spread", "max_membership_changes_per_week") ON TABLE "config"."operations" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "concept") ON TABLE "config"."rd_concept" TO :"sec__refresher";

GRANT SELECT ("edition", "cik", "sentence", "concepts") ON TABLE "config"."rd_override" TO :"sec__refresher";

GRANT SELECT ("edition", "to") ON TABLE "config"."recipient" TO :"sec__refresher";

GRANT SELECT ("edition", "from", "recipients") ON TABLE "config"."sender" TO :"sec__refresher";

GRANT SELECT ("edition", "live") ON TABLE "config"."trading" TO :"sec__refresher";

GRANT EXECUTE ON FUNCTION "config"."__borrow_escalating"(bigint[], boolean[], bigint, bigint[]) TO :"sec__refresher";

GRANT EXECUTE ON FUNCTION "config"."__row_7lebznz4p5"("config"."__domain_aiwg6pz34x") TO :"sec__refresher";

GRANT SELECT ON TABLE "config"."__ledger_head" TO :"desk__bot";

GRANT SELECT ON TABLE "config"."__ledger_head" TO :"account__owner";

GRANT SELECT ON TABLE "config"."__ledger_head" TO :"sec__refresh";

ALTER ROLE :"desk__bot" SET transaction_timeout = 30001;

ALTER ROLE :"desk__bot" SET idle_in_transaction_session_timeout = 30000;

ALTER ROLE :"account__owner" SET transaction_timeout = 30001;

ALTER ROLE :"account__owner" SET idle_in_transaction_session_timeout = 30000;

ALTER ROLE :"sec__refresh" SET transaction_timeout = 60001;

ALTER ROLE :"sec__refresh" SET idle_in_transaction_session_timeout = 60000;

DROP TRIGGER "__truncate" ON "config"."__judge_rows_split_dkwpya7jfy";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_sold_b2f5okfy36";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_relief_i3tr35ids4";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_event_cps2nydbi6";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_claim_evyaaz2iob";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_bought_4spletfkwn";

DROP TRIGGER "__truncate" ON "config"."__judge_rows_adopted_w7lydx5r25";

DROP TRIGGER "__truncate" ON "config"."__judge_log_bia7qtxb75";

DROP INDEX "desk"."__part_ix_day_cik_pred_part_5_fw_34_pxdxz_l6yeos2jsg";

DROP INDEX "desk"."__names_ix_lot_ygzcawbjsm";

DROP INDEX "desk"."__claim_ix_holder_ugyw7ga4it";

DROP INDEX "desk"."__awaiting_ix_on_cik_side_part_lwoyyxgjex";

DROP INDEX "config"."__edition_ix_pred_edition_vl_44_cnbk_2_y_5mu7fhkmsd";

DROP INDEX "config"."__alias_ix_edition_of_lchk62ylhu";

DROP INDEX "account"."__sold_ix_cik_j6ke3rsuuo";

DROP INDEX "account"."__relief_ix_lot_cik_3uye6xezx4";

DROP INDEX "account"."__lot_ix_cik_ayzwuqsqvu";

DROP INDEX "account"."__event_ix_tick_pred_seq_jrs_27_cqvku_cww7ripx77";

DROP FUNCTION "config"."__judge_clear_split_jm4lud56by"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_sold_527n4w6d7z"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_relief_zrwkl2l3es"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_event_vznyio3dv4"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_claim_ssvl77vc2j"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_bought_rpffq3xnvp"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_clear_adopted_3vb3hd3a4b"("pg_catalog"."tid"[]) RESTRICT;

DROP FUNCTION "config"."__judge_split_p3uacaa7xf"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_split_oq7zc6mwl4"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_sold_3gryuduxnu"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_sold_dwpsyax2ck"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_relief_3r744r4z67"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_relief_4vfkwpf7au"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_event_zpb4c6jn6g"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_event_ajqlfs6ywq"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_claim_77rcstegzj"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_claim_uwwoqe7un7"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_bought_bdphhhssni"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_bought_7zjvwb4xm4"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_adopted_zmku4nyvrh"("pg_catalog"."tid"[], smallint[], "pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP FUNCTION "config"."__judge_net_adopted_c5nndvwcaw"("pg_catalog"."tid"[], smallint[]) RESTRICT;

DROP TABLE "config"."__judge_log_bia7qtxb75";

DROP TABLE "config"."__judge_rows_split_dkwpya7jfy";

DROP TABLE "config"."__judge_rows_sold_b2f5okfy36";

DROP TABLE "config"."__judge_rows_relief_i3tr35ids4";

DROP TABLE "config"."__judge_rows_event_cps2nydbi6";

DROP TABLE "config"."__judge_rows_claim_evyaaz2iob";

DROP TABLE "config"."__judge_rows_bought_4spletfkwn";

DROP TABLE "config"."__judge_rows_adopted_w7lydx5r25";

COMMENT ON FUNCTION "config"."__character_names_3dhvoadupw"() IS 'names of roster Character (4c8816e232ec8c191cc17f65429a16dcbee15334110b0bdf3cf1653669b25372)';

COMMENT ON FUNCTION "config"."__gate_names_7mve2qhgiz"() IS 'names of roster Gate (f24acee7c57cd96e8a7c47c621b24cd8c62fb5dc6624f9bea189553f8bfea0da)';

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

COMMENT ON FUNCTION "config"."__gate_live_hw2qbb5kp6"() IS 'live codes of roster Gate (984c80a55441b00bda8b39e9a1809f2edd74837fc5a2c01260ec9c8f7220c9c8)';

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
