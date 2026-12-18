ALTER TABLE "rdx25_next"."Stood" ADD CONSTRAINT "Decided_standings_count" FOREIGN KEY ("day") REFERENCES "rdx25_next"."Decided" ("day");
