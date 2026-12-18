ALTER TABLE "rdx25_config"."Law" ADD CONSTRAINT "Law_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
