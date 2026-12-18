ALTER TABLE "rdx25_next"."Held" ADD CONSTRAINT "Held_day_in_Decided_day" FOREIGN KEY ("day") REFERENCES "rdx25_next"."Decided" ("day");
