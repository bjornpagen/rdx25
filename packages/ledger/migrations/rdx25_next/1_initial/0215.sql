ALTER TABLE "rdx25_config"."Depositary" ADD CONSTRAINT "Depositary_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
