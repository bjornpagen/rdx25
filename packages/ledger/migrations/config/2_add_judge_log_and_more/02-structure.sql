ALTER TABLE "account"."adopted" ADD CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."bought" ADD CONSTRAINT "__bought_nfc_cik_pn6v55abpf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."ipo_request" ADD CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."issuer" ADD CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."lot" ADD CONSTRAINT "__lot_nfc_cik_ldtq6ouxae" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."relief" ADD CONSTRAINT "__relief_nfc_cik_i4e7orm2dd" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."sold" ADD CONSTRAINT "__sold_nfc_cik_stpeyzuoy4" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "account"."split" ADD CONSTRAINT "__split_nfc_cik_f3b35vofgq" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."alias"
  ADD CONSTRAINT "__alias_nfc_cik_y5wudp3rf6" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID,
  ADD CONSTRAINT "__alias_nfc_of_4fpoibzbne" CHECK (("pg_catalog"."octet_length"("of") = "pg_catalog"."char_length"("of") OR "pg_catalog"."is_normalized"("of", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."candidate" ADD CONSTRAINT "__candidate_nfc_cik_ainaro3fzw" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."depositary" ADD CONSTRAINT "__depositary_nfc_reason_xg2hujisck" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "pg_catalog"."is_normalized"("reason", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."edition" ADD CONSTRAINT "__edition_nfc_note_ov57ipa35e" CHECK (("pg_catalog"."octet_length"("note") = "pg_catalog"."char_length"("note") OR "pg_catalog"."is_normalized"("note", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."hand_intensity" ADD CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "pg_catalog"."is_normalized"("reason", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."hand_shares" ADD CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj" CHECK (("pg_catalog"."octet_length"("reason") = "pg_catalog"."char_length"("reason") OR "pg_catalog"."is_normalized"("reason", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."identity" ADD CONSTRAINT "__identity_nfc_cik_x7qagh6bkb" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."listing" ADD CONSTRAINT "__listing_nfc_cik_ydlwkptkak" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."rd_concept" ADD CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."rd_override"
  ADD CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID,
  ADD CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u" CHECK (("pg_catalog"."octet_length"("sentence") = "pg_catalog"."char_length"("sentence") OR "pg_catalog"."is_normalized"("sentence", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."recipient" ADD CONSTRAINT "__recipient_nfc_to_juyu4k7oox" CHECK (("pg_catalog"."octet_length"("to") = "pg_catalog"."char_length"("to") OR "pg_catalog"."is_normalized"("to", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "config"."sender" ADD CONSTRAINT "__sender_nfc_from_np7gkwxoeu" CHECK (("pg_catalog"."octet_length"("from") = "pg_catalog"."char_length"("from") OR "pg_catalog"."is_normalized"("from", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."awaiting" ADD CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."claim" ADD CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."held" ADD CONSTRAINT "__held_nfc_line_dkbfxrq4js" CHECK (("pg_catalog"."octet_length"("line") = "pg_catalog"."char_length"("line") OR "pg_catalog"."is_normalized"("line", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."names" ADD CONSTRAINT "__names_nfc_cik_a2fv5ubt2t" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."paired" ADD CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."part" ADD CONSTRAINT "__part_nfc_cik_wmbpf26dlv" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."placed" ADD CONSTRAINT "__placed_nfc_cik_kdggm5ujb2" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."purchase" ADD CONSTRAINT "__purchase_nfc_cik_tebergoisz" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."refused" ADD CONSTRAINT "__refused_nfc_cik_6en54fcro4" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."sale" ADD CONSTRAINT "__sale_nfc_cik_swvkblgwrh" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."stood" ADD CONSTRAINT "__stood_nfc_cik_ppxivgjove" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "desk"."target" ADD CONSTRAINT "__target_nfc_cik_mmz5zt5bnh" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."annual_intensity" ADD CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."cover_count" ADD CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."fetched" ADD CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."spanned" ADD CONSTRAINT "__spanned_nfc_cik_2psiv37yd7" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."stated" ADD CONSTRAINT "__stated_nfc_cik_md3wx3q7uf" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

ALTER TABLE "sec"."weighted_count" ADD CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm" CHECK (("pg_catalog"."octet_length"("cik") = "pg_catalog"."char_length"("cik") OR "pg_catalog"."is_normalized"("cik", 'NFC'::"pg_catalog"."text")) IS TRUE) NOT VALID;

COMMENT ON CONSTRAINT "__adopted_nfc_cik_hyeojwxt3b" ON "account"."adopted" IS 'NFC check of Adopted.cik';

COMMENT ON CONSTRAINT "__bought_nfc_cik_pn6v55abpf" ON "account"."bought" IS 'NFC check of Bought.cik';

COMMENT ON CONSTRAINT "__ipo_request_nfc_cik_5xpdyrcxt7" ON "account"."ipo_request" IS 'NFC check of IpoRequest.cik';

COMMENT ON CONSTRAINT "__issuer_nfc_cik_t4rb6uy2cf" ON "account"."issuer" IS 'NFC check of Issuer.cik';

COMMENT ON CONSTRAINT "__lot_nfc_cik_ldtq6ouxae" ON "account"."lot" IS 'NFC check of Lot.cik';

COMMENT ON CONSTRAINT "__relief_nfc_cik_i4e7orm2dd" ON "account"."relief" IS 'NFC check of Relief.cik';

COMMENT ON CONSTRAINT "__sold_nfc_cik_stpeyzuoy4" ON "account"."sold" IS 'NFC check of Sold.cik';

COMMENT ON CONSTRAINT "__split_nfc_cik_f3b35vofgq" ON "account"."split" IS 'NFC check of Split.cik';

COMMENT ON CONSTRAINT "__alias_nfc_cik_y5wudp3rf6" ON "config"."alias" IS 'NFC check of Alias.cik';

COMMENT ON CONSTRAINT "__alias_nfc_of_4fpoibzbne" ON "config"."alias" IS 'NFC check of Alias.of';

COMMENT ON CONSTRAINT "__candidate_nfc_cik_ainaro3fzw" ON "config"."candidate" IS 'NFC check of Candidate.cik';

COMMENT ON CONSTRAINT "__depositary_nfc_reason_xg2hujisck" ON "config"."depositary" IS 'NFC check of Depositary.reason';

COMMENT ON CONSTRAINT "__edition_nfc_note_ov57ipa35e" ON "config"."edition" IS 'NFC check of Edition.note';

COMMENT ON CONSTRAINT "__hand_intensity_nfc_reason_sa2rs5pxdb" ON "config"."hand_intensity" IS 'NFC check of HandIntensity.reason';

COMMENT ON CONSTRAINT "__hand_shares_nfc_reason_xu676wpqnj" ON "config"."hand_shares" IS 'NFC check of HandShares.reason';

COMMENT ON CONSTRAINT "__identity_nfc_cik_x7qagh6bkb" ON "config"."identity" IS 'NFC check of Identity.cik';

COMMENT ON CONSTRAINT "__listing_nfc_cik_ydlwkptkak" ON "config"."listing" IS 'NFC check of Listing.cik';

COMMENT ON CONSTRAINT "__rd_concept_nfc_cik_4n3a44jflw" ON "config"."rd_concept" IS 'NFC check of RdConcept.cik';

COMMENT ON CONSTRAINT "__rd_override_nfc_cik_qt3czg3xqn" ON "config"."rd_override" IS 'NFC check of RdOverride.cik';

COMMENT ON CONSTRAINT "__rd_override_nfc_sentence_zunjc4dh4u" ON "config"."rd_override" IS 'NFC check of RdOverride.sentence';

COMMENT ON CONSTRAINT "__recipient_nfc_to_juyu4k7oox" ON "config"."recipient" IS 'NFC check of Recipient.to';

COMMENT ON CONSTRAINT "__sender_nfc_from_np7gkwxoeu" ON "config"."sender" IS 'NFC check of Sender.from';

COMMENT ON CONSTRAINT "__awaiting_nfc_cik_czq2ih54pi" ON "desk"."awaiting" IS 'NFC check of Awaiting.cik';

COMMENT ON CONSTRAINT "__claim_nfc_cik_ghpmqpmxvf" ON "desk"."claim" IS 'NFC check of Claim.cik';

COMMENT ON CONSTRAINT "__held_nfc_line_dkbfxrq4js" ON "desk"."held" IS 'NFC check of Held.line';

COMMENT ON CONSTRAINT "__names_nfc_cik_a2fv5ubt2t" ON "desk"."names" IS 'NFC check of Names.cik';

COMMENT ON CONSTRAINT "__paired_nfc_cik_ga2hg3fsjb" ON "desk"."paired" IS 'NFC check of Paired.cik';

COMMENT ON CONSTRAINT "__part_nfc_cik_wmbpf26dlv" ON "desk"."part" IS 'NFC check of Part.cik';

COMMENT ON CONSTRAINT "__placed_nfc_cik_kdggm5ujb2" ON "desk"."placed" IS 'NFC check of Placed.cik';

COMMENT ON CONSTRAINT "__purchase_nfc_cik_tebergoisz" ON "desk"."purchase" IS 'NFC check of Purchase.cik';

COMMENT ON CONSTRAINT "__refused_nfc_cik_6en54fcro4" ON "desk"."refused" IS 'NFC check of Refused.cik';

COMMENT ON CONSTRAINT "__sale_nfc_cik_swvkblgwrh" ON "desk"."sale" IS 'NFC check of Sale.cik';

COMMENT ON CONSTRAINT "__stood_nfc_cik_ppxivgjove" ON "desk"."stood" IS 'NFC check of Stood.cik';

COMMENT ON CONSTRAINT "__target_nfc_cik_mmz5zt5bnh" ON "desk"."target" IS 'NFC check of Target.cik';

COMMENT ON CONSTRAINT "__annual_intensity_nfc_cik_mfoyzfs7tc" ON "sec"."annual_intensity" IS 'NFC check of AnnualIntensity.cik';

COMMENT ON CONSTRAINT "__cover_count_nfc_cik_av3jpy3rbv" ON "sec"."cover_count" IS 'NFC check of CoverCount.cik';

COMMENT ON CONSTRAINT "__fetched_nfc_cik_g2j7xt7lfs" ON "sec"."fetched" IS 'NFC check of Fetched.cik';

COMMENT ON CONSTRAINT "__spanned_nfc_cik_2psiv37yd7" ON "sec"."spanned" IS 'NFC check of Spanned.cik';

COMMENT ON CONSTRAINT "__stated_nfc_cik_md3wx3q7uf" ON "sec"."stated" IS 'NFC check of Stated.cik';

COMMENT ON CONSTRAINT "__weighted_count_nfc_cik_jqi4jcq7vm" ON "sec"."weighted_count" IS 'NFC check of WeightedCount.cik';
