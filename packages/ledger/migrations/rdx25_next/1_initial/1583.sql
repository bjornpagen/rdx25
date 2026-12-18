CREATE POLICY "refresher__select__policy" ON "rdx25_config"."Depositary" AS PERMISSIVE FOR SELECT TO "r__rdx25_next__refresher" USING (true);
