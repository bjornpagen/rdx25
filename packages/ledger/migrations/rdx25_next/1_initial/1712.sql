CREATE POLICY "keeper__append_select__policy" ON "rdx25_next"."Purchase" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__keeper" USING (true);
