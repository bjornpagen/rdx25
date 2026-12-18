ALTER TABLE "rdx25_account"."Event" ADD CONSTRAINT "Tick_events_sequence" FOREIGN KEY ("tick") REFERENCES "rdx25_account"."Tick" ("at");
