DROP VIEW "__config"."alerts";

DROP VIEW "__account"."granted_scope";

DROP VIEW "__account"."grant";

DROP VIEW "__account"."client_secret";

ALTER DOMAIN "account"."server" DROP CONSTRAINT "check";

ALTER DOMAIN "account"."server" ADD CONSTRAINT "check" CHECK (VALUE IS NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 8 THEN "pg_catalog"."get_bit"("config"."__server_live_45m33573ke"(), VALUE::integer) = 1 ELSE false END) IS TRUE) NOT VALID;

CREATE VIEW "__account"."client_secret" ("server", "server_name", "secret") AS
SELECT "CLIENT_SECRET"."server", ("config"."__server_names_ax4lbclnuo"())["CLIENT_SECRET"."server" + 1]::"pg_catalog"."text", "CLIENT_SECRET"."secret"
FROM "account"."client_secret" AS "CLIENT_SECRET";

GRANT SELECT ON TABLE "__account"."client_secret" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."client_secret" TO :"desk__keeper";

CREATE VIEW "__account"."grant" ("server", "server_name", "issuer", "client", "refresh") AS
SELECT "GRANT"."server", ("config"."__server_names_ax4lbclnuo"())["GRANT"."server" + 1]::"pg_catalog"."text", "GRANT"."issuer", "GRANT"."client", "GRANT"."refresh"
FROM "account"."grant" AS "GRANT";

GRANT SELECT ON TABLE "__account"."grant" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."grant" TO :"desk__keeper";

CREATE VIEW "__account"."granted_scope" ("server", "server_name", "scope") AS
SELECT "GRANTED_SCOPE"."server", ("config"."__server_names_ax4lbclnuo"())["GRANTED_SCOPE"."server" + 1]::"pg_catalog"."text", "GRANTED_SCOPE"."scope"
FROM "account"."granted_scope" AS "GRANTED_SCOPE";

GRANT SELECT ON TABLE "__account"."granted_scope" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."granted_scope" TO :"desk__keeper";

CREATE VIEW "__config"."alerts" ("edition", "slippage_ceiling") AS
SELECT "ALERTS"."edition", "ALERTS"."slippage_ceiling"
FROM "config"."alerts" AS "ALERTS";

GRANT SELECT ON TABLE "__config"."alerts" TO :"account__editor";

GRANT SELECT ON TABLE "__config"."alerts" TO :"desk__keeper";

GRANT SELECT ON TABLE "__config"."alerts" TO :"sec__refresher";
