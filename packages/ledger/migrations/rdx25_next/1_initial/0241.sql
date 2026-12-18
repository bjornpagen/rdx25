ALTER TABLE "rdx25_sec"."WeightedCount" ADD CONSTRAINT "WeightedCount_refresh_cik_in_Fetched_refresh_cik" FOREIGN KEY ("refresh", "cik") REFERENCES "rdx25_sec"."Fetched" ("refresh", "cik");
