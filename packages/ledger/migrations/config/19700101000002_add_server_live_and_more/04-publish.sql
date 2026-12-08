GRANT EXECUTE ON FUNCTION "config"."__server_names_ax4lbclnuo"(), "config"."__server_live_45m33573ke"() TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__server_names_ax4lbclnuo"(), "config"."__server_live_45m33573ke"() TO :"desk__keeper";

ALTER TABLE "config"."alerts" DROP COLUMN "mercury_floor";

DROP FUNCTION "config"."__server_live_zbfo3esczl"() RESTRICT;

DROP FUNCTION "config"."__server_names_krkcpugm5y"() RESTRICT;

ALTER DOMAIN "account"."server" VALIDATE CONSTRAINT "check";
