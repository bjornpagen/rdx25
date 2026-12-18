ALTER TABLE "rdx25_account"."Sold" ADD CONSTRAINT "Account_relations_Sold_order_in_Placed_order" FOREIGN KEY ("order") REFERENCES "rdx25_next"."Placed" ("order");
