ALTER TABLE "rdx25_next"."Finished" ADD CONSTRAINT "Finished_at_in_Run_at" FOREIGN KEY ("at") REFERENCES "rdx25_next"."Run" ("at");
