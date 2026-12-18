ALTER TABLE "rdx25_config"."HandIntensity" ADD CONSTRAINT "HandIntensity_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
