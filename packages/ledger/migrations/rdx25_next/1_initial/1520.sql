CREATE POLICY "editor__writer_select__policy" ON "rdx25_account"."LastYearTax" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__editor" USING (true);
