CREATE POLICY "refresher__append__policy" ON "rdx25_sec"."Refresh" AS PERMISSIVE FOR UPDATE TO "w__rdx25_next__refresher" USING (true) WITH CHECK (true);
