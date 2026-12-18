ALTER TABLE "rdx25_next"."Sale" ADD CONSTRAINT "Decided_sales_count" FOREIGN KEY ("day") REFERENCES "rdx25_next"."Decided" ("day");
