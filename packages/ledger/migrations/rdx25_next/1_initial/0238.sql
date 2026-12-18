ALTER TABLE "rdx25_sec"."AnnualIntensity" ADD CONSTRAINT "AnnualIntensity_refresh_cik_in_Fetched" FOREIGN KEY ("refresh", "cik") REFERENCES "rdx25_sec"."Fetched" ("refresh", "cik");
