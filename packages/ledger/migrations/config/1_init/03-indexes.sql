CREATE INDEX "__event_ix_tick_pred_seq_jrs_27_cqvku_cww7ripx77" ON "account"."event" USING btree ("tick", "__pred_seq_jrs27cqvku");

CREATE INDEX "__lot_ix_cik_ayzwuqsqvu" ON "account"."lot" USING btree ("cik");

CREATE INDEX "__relief_ix_lot_cik_3uye6xezx4" ON "account"."relief" USING btree ("lot", "cik");

CREATE INDEX "__sold_ix_cik_j6ke3rsuuo" ON "account"."sold" USING btree ("cik");

CREATE INDEX "__alias_ix_edition_of_lchk62ylhu" ON "config"."alias" USING btree ("edition", "of");

CREATE INDEX "__edition_ix_pred_edition_vl_44_cnbk_2_y_5mu7fhkmsd" ON "config"."edition" USING btree ("__pred_edition_vl44cnbk2y");

CREATE INDEX "__awaiting_ix_on_cik_side_part_lwoyyxgjex" ON "desk"."awaiting" USING btree ("on", "cik", "side", "part");

CREATE INDEX "__claim_ix_holder_ugyw7ga4it" ON "desk"."claim" USING btree ("holder");

CREATE INDEX "__names_ix_lot_ygzcawbjsm" ON "desk"."names" USING btree ("lot");

CREATE INDEX "__part_ix_day_cik_pred_part_5_fw_34_pxdxz_l6yeos2jsg" ON "desk"."part" USING btree ("day", "cik", "__pred_part_5fw34pxdxz");

CREATE INDEX "__placed_ix_on_cik_side_part_bjhau2pjad" ON "desk"."placed" USING btree ("on", "cik", "side", "part");

CREATE INDEX "__run_ix_day_42whmwkjq5" ON "desk"."run" USING btree ("day");

COMMENT ON INDEX "account"."__event_ix_tick_pred_seq_jrs_27_cqvku_cww7ripx77" IS 'btree index Event(tick, __pred_seq_jrs27cqvku)';

COMMENT ON INDEX "account"."__lot_ix_cik_ayzwuqsqvu" IS 'btree index Lot(cik)';

COMMENT ON INDEX "account"."__relief_ix_lot_cik_3uye6xezx4" IS 'btree index Relief(lot, cik)';

COMMENT ON INDEX "account"."__sold_ix_cik_j6ke3rsuuo" IS 'btree index Sold(cik)';

COMMENT ON INDEX "config"."__alias_ix_edition_of_lchk62ylhu" IS 'btree index Alias(edition, of)';

COMMENT ON INDEX "config"."__edition_ix_pred_edition_vl_44_cnbk_2_y_5mu7fhkmsd" IS 'btree index Edition(__pred_edition_vl44cnbk2y)';

COMMENT ON INDEX "desk"."__awaiting_ix_on_cik_side_part_lwoyyxgjex" IS 'btree index Awaiting(on, cik, side, part)';

COMMENT ON INDEX "desk"."__claim_ix_holder_ugyw7ga4it" IS 'btree index Claim(holder)';

COMMENT ON INDEX "desk"."__names_ix_lot_ygzcawbjsm" IS 'btree index Names(lot)';

COMMENT ON INDEX "desk"."__part_ix_day_cik_pred_part_5_fw_34_pxdxz_l6yeos2jsg" IS 'btree index Part(day, cik, __pred_part_5fw34pxdxz)';

COMMENT ON INDEX "desk"."__placed_ix_on_cik_side_part_bjhau2pjad" IS 'btree index Placed(on, cik, side, part)';

COMMENT ON INDEX "desk"."__run_ix_day_42whmwkjq5" IS 'btree index Run(day)';
