CREATE POLICY "editor__select__policy" ON "rdx25_config"."Operations" AS PERMISSIVE FOR SELECT TO "r__rdx25_next__editor" USING (true);
