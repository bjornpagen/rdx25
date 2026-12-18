CREATE POLICY "keeper__insert__policy" ON "rdx25_account"."Adopted" AS PERMISSIVE FOR INSERT TO "w__rdx25_next__keeper" WITH CHECK (true);
