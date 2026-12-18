CREATE POLICY "internals__maintain_update__policy" ON "rdx25_next"."Grant" AS PERMISSIVE FOR UPDATE TO "rdx25_next__internals" USING (true) WITH CHECK (true);
