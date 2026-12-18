ALTER TABLE "rdx25_config"."Alias" ADD CONSTRAINT "Alias_edition_of_in_Identity_edition_cik" FOREIGN KEY ("edition", "of") REFERENCES "rdx25_config"."Identity" ("edition", "cik");
