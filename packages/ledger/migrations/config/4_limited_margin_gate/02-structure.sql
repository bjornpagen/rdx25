DROP VIEW "__desk_nmwiuazmn2"."held";

ALTER DOMAIN "desk"."gate" DROP CONSTRAINT "check";

ALTER DOMAIN "desk"."gate" ADD CONSTRAINT "check" CHECK (VALUE IS NOT DISTINCT FROM NULL OR (CASE WHEN VALUE >= 0 AND VALUE < 16 THEN "pg_catalog"."get_bit"("config"."__gate_live_hw2qbb5kp6"(), VALUE::integer) = 1 ELSE false END) IS TRUE) NOT VALID;

CREATE VIEW "__desk_nmwiuazmn2"."held" ("day", "gate", "gate_name", "line") AS
SELECT "HELD"."day", "HELD"."gate", ("config"."__gate_names_7mve2qhgiz"())["HELD"."gate" + 1]::"pg_catalog"."text", "HELD"."line"
FROM "desk"."held" AS "HELD";

GRANT SELECT ON TABLE "__desk_nmwiuazmn2"."held" TO :"desk__keeper";
