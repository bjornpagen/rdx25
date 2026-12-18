ALTER TABLE "rdx25_sec"."CoverCount" ADD CONSTRAINT "CoverCount_refresh_cik_in_Fetched_refresh_cik" FOREIGN KEY ("refresh", "cik") REFERENCES "rdx25_sec"."Fetched" ("refresh", "cik");
