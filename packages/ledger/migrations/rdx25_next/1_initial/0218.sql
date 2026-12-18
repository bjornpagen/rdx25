ALTER TABLE "rdx25_config"."Identity" ADD CONSTRAINT "Identity_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
