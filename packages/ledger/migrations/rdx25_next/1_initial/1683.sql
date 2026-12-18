CREATE POLICY "keeper__update__policy" ON "rdx25_next"."Grant" AS PERMISSIVE FOR UPDATE TO "w__rdx25_next__keeper" USING (true) WITH CHECK (true);
