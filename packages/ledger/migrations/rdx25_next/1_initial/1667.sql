CREATE POLICY "keeper__delete__policy" ON "rdx25_next"."ClientSecret" AS PERMISSIVE FOR DELETE TO "w__rdx25_next__keeper" USING (true);
