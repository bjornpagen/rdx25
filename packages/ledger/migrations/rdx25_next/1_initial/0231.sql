ALTER TABLE "rdx25_next"."Part" ADD CONSTRAINT "Sale_parts_count" FOREIGN KEY ("day", "cik") REFERENCES "rdx25_next"."Sale" ("day", "cik");
