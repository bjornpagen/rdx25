CREATE POLICY "refresher__writer_select__policy" ON "rdx25_sec"."AnnualIntensity" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__refresher" USING (true);
