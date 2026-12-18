CREATE POLICY "editor__select__policy" ON "rdx25_config"."RdConcept" AS PERMISSIVE FOR SELECT TO "r__rdx25_next__editor" USING (true);
