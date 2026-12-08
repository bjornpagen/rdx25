DROP VIEW "__config"."sender";

ALTER TABLE "config"."sender" ALTER COLUMN "from" TYPE "config"."__text_7wzwz65nxd" USING "pg_catalog"."regexp_replace"("from", '^[^<>]*<([^<>]+)>$', '\1')::"config"."__text_7wzwz65nxd";

CREATE VIEW "__config"."sender" ("edition", "from", "recipients") AS
SELECT "SENDER"."edition", "SENDER"."from", "SENDER"."recipients"
FROM "config"."sender" AS "SENDER";

GRANT SELECT ON TABLE "__config"."sender" TO :"account__editor";

GRANT SELECT ON TABLE "__config"."sender" TO :"desk__keeper";

GRANT SELECT ON TABLE "__config"."sender" TO :"sec__refresher";
