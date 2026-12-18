CREATE POLICY "editor__append__policy" ON "rdx25_config"."RdOverride" AS PERMISSIVE FOR UPDATE TO "w__rdx25_next__editor" USING (true) WITH CHECK (true);
