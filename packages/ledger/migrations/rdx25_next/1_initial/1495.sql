CREATE POLICY "keeper__writer_select__policy" ON "rdx25_account"."Adopted" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__keeper" USING (true);
