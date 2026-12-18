ALTER TABLE "rdx25_account"."Relief" ADD CONSTRAINT "Sold_lots_count" FOREIGN KEY ("tick", "seq") REFERENCES "rdx25_account"."Sold" ("tick", "seq");
