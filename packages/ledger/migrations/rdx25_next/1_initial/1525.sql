CREATE POLICY "editor__insert__policy" ON "rdx25_account"."RealizedOutside" AS PERMISSIVE FOR INSERT TO "w__rdx25_next__editor" WITH CHECK (true);
