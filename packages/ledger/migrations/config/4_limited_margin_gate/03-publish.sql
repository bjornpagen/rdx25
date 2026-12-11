GRANT EXECUTE ON FUNCTION "config"."__gate_names_7mve2qhgiz"(), "config"."__gate_live_hw2qbb5kp6"() TO :"desk__keeper";

DROP FUNCTION "config"."__gate_live_cfxpc3pfgh"() RESTRICT;

DROP FUNCTION "config"."__gate_names_d7aflswkzu"() RESTRICT;

ALTER DOMAIN "desk"."gate" VALIDATE CONSTRAINT "check";
