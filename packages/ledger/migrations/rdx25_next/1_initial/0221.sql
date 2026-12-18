ALTER TABLE "rdx25_config"."RdConcept" ADD CONSTRAINT "RdOverride_concepts_count" FOREIGN KEY ("edition", "cik") REFERENCES "rdx25_config"."RdOverride" ("edition", "cik");
