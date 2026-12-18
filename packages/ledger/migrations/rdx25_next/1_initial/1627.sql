CREATE POLICY "editor__append_select__policy" ON "rdx25_config"."RdConcept" AS PERMISSIVE FOR SELECT TO "w__rdx25_next__editor" USING (true);
