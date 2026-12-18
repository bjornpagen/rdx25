ALTER TABLE "rdx25_next"."Target" ADD CONSTRAINT "Target_day_in_Decided_day" FOREIGN KEY ("day") REFERENCES "rdx25_next"."Decided" ("day");
