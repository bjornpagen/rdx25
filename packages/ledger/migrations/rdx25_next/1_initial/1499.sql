CREATE POLICY "keeper__writer_select__policy" ON "rdx25_account"."Bought" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__keeper" USING (true);
