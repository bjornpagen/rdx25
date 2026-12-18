CREATE INDEX "AnnualIntensity__refresh__available__cik__end__idx" ON "rdx25_sec"."AnnualIntensity" USING btree ("refresh", "available", "cik", "end");
