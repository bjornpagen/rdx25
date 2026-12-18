ALTER TABLE "rdx25_next"."Names" ADD CONSTRAINT "Names_lot_in_Account_relations_Lot" FOREIGN KEY ("lot") REFERENCES "rdx25_account"."Lot" ("id");
