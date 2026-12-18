ALTER TABLE "rdx25_config"."Candidate" ADD CONSTRAINT "Candidate_edition_in_Edition_edition" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Edition" ("edition");
