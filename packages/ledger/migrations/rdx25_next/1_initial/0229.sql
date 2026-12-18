ALTER TABLE "rdx25_next"."Names" ADD CONSTRAINT "Part_lots_count" FOREIGN KEY ("day", "cik", "part") REFERENCES "rdx25_next"."Part" ("day", "cik", "part");
