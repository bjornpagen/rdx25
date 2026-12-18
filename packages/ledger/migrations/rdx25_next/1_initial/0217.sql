ALTER TABLE "rdx25_config"."HandShares" ADD CONSTRAINT "HandShares_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
