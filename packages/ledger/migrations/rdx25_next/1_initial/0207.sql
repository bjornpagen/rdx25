ALTER TABLE "rdx25_account"."Relief" ADD CONSTRAINT "Relief_lot_cik_in_Lot_id_cik" FOREIGN KEY ("lot", "cik") REFERENCES "rdx25_account"."Lot" ("id", "cik");
