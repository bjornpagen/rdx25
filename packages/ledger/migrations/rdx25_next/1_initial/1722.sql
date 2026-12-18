CREATE POLICY "internals__maintain_select__policy" ON "rdx25_next"."Sale" AS PERMISSIVE FOR SELECT TO "rdx25_next__internals" USING (true);
