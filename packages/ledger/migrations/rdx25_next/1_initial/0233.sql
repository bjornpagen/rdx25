ALTER TABLE "rdx25_next"."Purchase" ADD CONSTRAINT "Decided_purchases_count" FOREIGN KEY ("day") REFERENCES "rdx25_next"."Decided" ("day");
