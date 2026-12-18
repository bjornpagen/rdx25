CREATE POLICY "refresher__writer_select__policy" ON "rdx25_sec"."WeightedCount" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__refresher" USING (true);
