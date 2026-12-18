ALTER TABLE "rdx25_account"."Sold" ADD CONSTRAINT "Sold_cik_in_Issuer_cik" FOREIGN KEY ("cik") REFERENCES "rdx25_account"."Issuer" ("cik");
