CREATE POLICY "refresher__select__policy" ON "rdx25_config"."Alerts" AS PERMISSIVE FOR SELECT TO "r__rdx25_next__refresher" USING (true);
