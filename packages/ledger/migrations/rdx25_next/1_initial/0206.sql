ALTER TABLE "rdx25_account"."Lot" ADD CONSTRAINT "Lot_cik_in_Issuer_cik" FOREIGN KEY ("cik") REFERENCES "rdx25_account"."Issuer" ("cik");
