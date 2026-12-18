CREATE POLICY "refresher__insert__policy" ON "rdx25_sec"."WeightedCount" AS PERMISSIVE FOR INSERT TO "w__rdx25_next__refresher" WITH CHECK (true);
