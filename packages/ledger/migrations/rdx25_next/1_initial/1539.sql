CREATE POLICY "keeper__append__policy" ON "rdx25_account"."Sold" AS PERMISSIVE FOR UPDATE TO "w__rdx25_next__keeper" USING (true) WITH CHECK (true);
