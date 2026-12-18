ALTER TABLE "rdx25_config"."Listing" ADD CONSTRAINT "Listing_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
