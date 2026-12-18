ALTER TABLE "rdx25_sec"."Fetched" ADD CONSTRAINT "Refresh_fetched_count" FOREIGN KEY ("refresh") REFERENCES "rdx25_sec"."Refresh" ("refresh");
