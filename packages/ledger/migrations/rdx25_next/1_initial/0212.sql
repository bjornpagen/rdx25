ALTER TABLE "rdx25_account"."Split" ADD CONSTRAINT "Split_cik_in_Issuer_cik" FOREIGN KEY ("cik") REFERENCES "rdx25_account"."Issuer" ("cik");
