CREATE POLICY "keeper__select__policy" ON "rdx25_sec"."WeightedCount" AS PERMISSIVE FOR SELECT TO "r__rdx25_next__keeper" USING (true);
