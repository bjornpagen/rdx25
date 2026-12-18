ALTER TABLE "rdx25_config"."RdOverride" ADD CONSTRAINT "RdOverride_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
