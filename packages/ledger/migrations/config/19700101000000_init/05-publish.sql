CREATE ROLE :"account__editor" NOLOGIN;

GRANT :"account__editor" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE ROLE :"account__owner" LOGIN NOINHERIT;

GRANT :"account__owner" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE ROLE :"desk__bot" LOGIN NOINHERIT;

GRANT :"desk__bot" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE ROLE :"desk__keeper" NOLOGIN;

GRANT :"desk__keeper" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE ROLE :"sec__refresh" LOGIN NOINHERIT;

GRANT :"sec__refresh" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE ROLE :"sec__refresher" NOLOGIN;

GRANT :"sec__refresher" TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;

CREATE SCHEMA "__account";

CREATE SCHEMA "__config";

CREATE SCHEMA "__desk";

CREATE SCHEMA "__sec";

CREATE VIEW "__account"."adopted" ("tick", "seq", "lot", "acquired", "cik", "shares", "cost") AS
SELECT "ADOPTED"."tick", "ADOPTED"."seq", "ADOPTED"."lot", "ADOPTED"."acquired", "ADOPTED"."cik", "ADOPTED"."shares", "ADOPTED"."cost"
FROM "account"."adopted" AS "ADOPTED";

CREATE VIEW "__account"."bought" ("tick", "seq", "lot", "day", "cik", "shares", "price", "fees") AS
SELECT "BOUGHT"."tick", "BOUGHT"."seq", "BOUGHT"."lot", "BOUGHT"."day", "BOUGHT"."cik", "BOUGHT"."shares", "BOUGHT"."price", "BOUGHT"."fees"
FROM "account"."bought" AS "BOUGHT";

CREATE VIEW "__account"."carried_in" ("year", "character", "character_name", "as_of", "dollars") AS
SELECT "CARRIED_IN"."year", "CARRIED_IN"."character", ("config"."__character_names_3dhvoadupw"())["CARRIED_IN"."character" + 1]::"pg_catalog"."text", "CARRIED_IN"."as_of", "CARRIED_IN"."dollars"
FROM "account"."carried_in" AS "CARRIED_IN";

CREATE VIEW "__account"."client_secret" ("server", "server_name", "secret") AS
SELECT "CLIENT_SECRET"."server", ("config"."__server_names_krkcpugm5y"())["CLIENT_SECRET"."server" + 1]::"pg_catalog"."text", "CLIENT_SECRET"."secret"
FROM "account"."client_secret" AS "CLIENT_SECRET";

CREATE VIEW "__account"."dividends" ("year", "as_of", "dollars") AS
SELECT "DIVIDENDS"."year", "DIVIDENDS"."as_of", "DIVIDENDS"."dollars"
FROM "account"."dividends" AS "DIVIDENDS";

CREATE VIEW "__account"."event" ("tick", "seq", "kind", "kind_name") AS
SELECT "EVENT"."tick", "EVENT"."seq", "EVENT"."kind", ("config"."__kind_names_jens2j3odz"())["EVENT"."kind" + 1]::"pg_catalog"."text"
FROM "account"."event" AS "EVENT";

CREATE VIEW "__account"."grant" ("server", "server_name", "issuer", "client", "refresh") AS
SELECT "GRANT"."server", ("config"."__server_names_krkcpugm5y"())["GRANT"."server" + 1]::"pg_catalog"."text", "GRANT"."issuer", "GRANT"."client", "GRANT"."refresh"
FROM "account"."grant" AS "GRANT";

CREATE VIEW "__account"."granted_scope" ("server", "server_name", "scope") AS
SELECT "GRANTED_SCOPE"."server", ("config"."__server_names_krkcpugm5y"())["GRANTED_SCOPE"."server" + 1]::"pg_catalog"."text", "GRANTED_SCOPE"."scope"
FROM "account"."granted_scope" AS "GRANTED_SCOPE";

CREATE VIEW "__account"."ipo_request" ("cik", "made", "ticker", "dollars", "ipo") AS
SELECT "IPO_REQUEST"."cik", "IPO_REQUEST"."made", "IPO_REQUEST"."ticker", "IPO_REQUEST"."dollars", "IPO_REQUEST"."ipo"
FROM "account"."ipo_request" AS "IPO_REQUEST";

CREATE VIEW "__account"."issuer" ("cik") AS
SELECT "ISSUER"."cik"
FROM "account"."issuer" AS "ISSUER";

CREATE VIEW "__account"."last_year_tax" ("year", "as_of", "dollars") AS
SELECT "LAST_YEAR_TAX"."year", "LAST_YEAR_TAX"."as_of", "LAST_YEAR_TAX"."dollars"
FROM "account"."last_year_tax" AS "LAST_YEAR_TAX";

CREATE VIEW "__account"."lot" ("id", "cik", "opening", "opening_name") AS
SELECT "LOT"."id", "LOT"."cik", "LOT"."opening", ("config"."__kind_names_jens2j3odz"())["LOT"."opening" + 1]::"pg_catalog"."text"
FROM "account"."lot" AS "LOT";

CREATE VIEW "__account"."realized_outside" ("year", "character", "character_name", "as_of", "dollars") AS
SELECT "REALIZED_OUTSIDE"."year", "REALIZED_OUTSIDE"."character", ("config"."__character_names_3dhvoadupw"())["REALIZED_OUTSIDE"."character" + 1]::"pg_catalog"."text", "REALIZED_OUTSIDE"."as_of", "REALIZED_OUTSIDE"."dollars"
FROM "account"."realized_outside" AS "REALIZED_OUTSIDE";

CREATE VIEW "__account"."relief" ("tick", "seq", "lot", "cik", "shares") AS
SELECT "RELIEF"."tick", "RELIEF"."seq", "RELIEF"."lot", "RELIEF"."cik", "RELIEF"."shares"
FROM "account"."relief" AS "RELIEF";

CREATE VIEW "__account"."roth" ("as_of", "dollars") AS
SELECT "ROTH"."as_of", "ROTH"."dollars"
FROM "account"."roth" AS "ROTH";

CREATE VIEW "__account"."sold" ("tick", "seq", "order", "day", "cik", "price", "fees", "lots") AS
SELECT "SOLD"."tick", "SOLD"."seq", "SOLD"."order", "SOLD"."day", "SOLD"."cik", "SOLD"."price", "SOLD"."fees", "SOLD"."lots"
FROM "account"."sold" AS "SOLD";

CREATE VIEW "__account"."split" ("tick", "seq", "day", "cik", "issued", "surrendered") AS
SELECT "SPLIT"."tick", "SPLIT"."seq", "SPLIT"."day", "SPLIT"."cik", "SPLIT"."issued", "SPLIT"."surrendered"
FROM "account"."split" AS "SPLIT";

CREATE VIEW "__account"."tick" ("at", "events") AS
SELECT "TICK"."at", "TICK"."events"
FROM "account"."tick" AS "TICK";

CREATE VIEW "__account"."withheld" ("year", "as_of", "dollars") AS
SELECT "WITHHELD"."year", "WITHHELD"."as_of", "WITHHELD"."dollars"
FROM "account"."withheld" AS "WITHHELD";

CREATE VIEW "__config"."alerts" ("edition", "mercury_floor", "slippage_ceiling") AS
SELECT "ALERTS"."edition", "ALERTS"."mercury_floor", "ALERTS"."slippage_ceiling"
FROM "config"."alerts" AS "ALERTS";

CREATE VIEW "__config"."alias" ("edition", "cik", "of") AS
SELECT "ALIAS"."edition", "ALIAS"."cik", "ALIAS"."of"
FROM "config"."alias" AS "ALIAS";

CREATE VIEW "__config"."candidate" ("edition", "cik", "ticker") AS
SELECT "CANDIDATE"."edition", "CANDIDATE"."cik", "CANDIDATE"."ticker"
FROM "config"."candidate" AS "CANDIDATE";

CREATE VIEW "__config"."decision" ("edition", "gamma", "kappa", "covariance_window", "cliff_from", "basis_value", "carry_discount", "gain_flow") AS
SELECT "DECISION"."edition", "DECISION"."gamma", "DECISION"."kappa", "DECISION"."covariance_window", "DECISION"."cliff_from", "DECISION"."basis_value", "DECISION"."carry_discount", "DECISION"."gain_flow"
FROM "config"."decision" AS "DECISION";

CREATE VIEW "__config"."depositary" ("edition", "ticker", "ordinary_per_receipt", "reason") AS
SELECT "DEPOSITARY"."edition", "DEPOSITARY"."ticker", "DEPOSITARY"."ordinary_per_receipt", "DEPOSITARY"."reason"
FROM "config"."depositary" AS "DEPOSITARY";

CREATE VIEW "__config"."edition" ("edition", "made", "from", "note") AS
SELECT "EDITION"."edition", "EDITION"."made", "EDITION"."from", "EDITION"."note"
FROM "config"."edition" AS "EDITION";

CREATE VIEW "__config"."hand_intensity" ("edition", "ticker", "intensity", "reason") AS
SELECT "HAND_INTENSITY"."edition", "HAND_INTENSITY"."ticker", "HAND_INTENSITY"."intensity", "HAND_INTENSITY"."reason"
FROM "config"."hand_intensity" AS "HAND_INTENSITY";

CREATE VIEW "__config"."hand_shares" ("edition", "ticker", "shares", "as_of", "reason") AS
SELECT "HAND_SHARES"."edition", "HAND_SHARES"."ticker", "HAND_SHARES"."shares", "HAND_SHARES"."as_of", "HAND_SHARES"."reason"
FROM "config"."hand_shares" AS "HAND_SHARES";

CREATE VIEW "__config"."identity" ("edition", "cik", "primary_ticker") AS
SELECT "IDENTITY"."edition", "IDENTITY"."cik", "IDENTITY"."primary_ticker"
FROM "config"."identity" AS "IDENTITY";

CREATE VIEW "__config"."index_rule" ("edition", "size", "enter", "stay", "buffer", "persist", "rank_window") AS
SELECT "INDEX_RULE"."edition", "INDEX_RULE"."size", "INDEX_RULE"."enter", "INDEX_RULE"."stay", "INDEX_RULE"."buffer", "INDEX_RULE"."persist", "INDEX_RULE"."rank_window"
FROM "config"."index_rule" AS "INDEX_RULE";

CREATE VIEW "__config"."law" ("edition", "year", "long_term_after", "ordinary_taxable", "long_term_top", "ordinary", "niit", "long_term_low", "long_term_high", "loss_offset", "safe_harbor") AS
SELECT "LAW"."edition", "LAW"."year", "LAW"."long_term_after", "LAW"."ordinary_taxable", "LAW"."long_term_top", "LAW"."ordinary", "LAW"."niit", "LAW"."long_term_low", "LAW"."long_term_high", "LAW"."loss_offset", "LAW"."safe_harbor"
FROM "config"."law" AS "LAW";

CREATE VIEW "__config"."listing" ("edition", "cik", "ticker", "shares", "price", "intensity") AS
SELECT "LISTING"."edition", "LISTING"."cik", "LISTING"."ticker", "LISTING"."shares", "LISTING"."price", "LISTING"."intensity"
FROM "config"."listing" AS "LISTING";

CREATE VIEW "__config"."operations" ("edition", "max_sold_share", "max_sale_share", "quote_freshness_seconds", "max_spread", "max_membership_changes_per_week") AS
SELECT "OPERATIONS"."edition", "OPERATIONS"."max_sold_share", "OPERATIONS"."max_sale_share", "OPERATIONS"."quote_freshness_seconds", "OPERATIONS"."max_spread", "OPERATIONS"."max_membership_changes_per_week"
FROM "config"."operations" AS "OPERATIONS";

CREATE VIEW "__config"."rd_concept" ("edition", "cik", "concept") AS
SELECT "RD_CONCEPT"."edition", "RD_CONCEPT"."cik", "RD_CONCEPT"."concept"
FROM "config"."rd_concept" AS "RD_CONCEPT";

CREATE VIEW "__config"."rd_override" ("edition", "cik", "sentence", "concepts") AS
SELECT "RD_OVERRIDE"."edition", "RD_OVERRIDE"."cik", "RD_OVERRIDE"."sentence", "RD_OVERRIDE"."concepts"
FROM "config"."rd_override" AS "RD_OVERRIDE";

CREATE VIEW "__config"."recipient" ("edition", "to") AS
SELECT "RECIPIENT"."edition", "RECIPIENT"."to"
FROM "config"."recipient" AS "RECIPIENT";

CREATE VIEW "__config"."sender" ("edition", "from", "recipients") AS
SELECT "SENDER"."edition", "SENDER"."from", "SENDER"."recipients"
FROM "config"."sender" AS "SENDER";

CREATE VIEW "__config"."trading" ("edition", "live") AS
SELECT "TRADING"."edition", "TRADING"."live"
FROM "config"."trading" AS "TRADING";

CREATE VIEW "__desk"."awaiting" ("approval", "on", "cik", "side", "side_name", "part") AS
SELECT "AWAITING"."approval", "AWAITING"."on", "AWAITING"."cik", "AWAITING"."side", ("config"."__side_names_kvwpgwxwuw"())["AWAITING"."side" + 1]::"pg_catalog"."text", "AWAITING"."part"
FROM "desk"."awaiting" AS "AWAITING";

CREATE VIEW "__desk"."claim" ("on", "cik", "side", "side_name", "part", "holder") AS
SELECT "CLAIM"."on", "CLAIM"."cik", "CLAIM"."side", ("config"."__side_names_kvwpgwxwuw"())["CLAIM"."side" + 1]::"pg_catalog"."text", "CLAIM"."part", "CLAIM"."holder"
FROM "desk"."claim" AS "CLAIM";

CREATE VIEW "__desk"."decided" ("day", "at", "edition", "refresh", "total", "solve", "solve_name", "verdict", "verdict_name", "standings", "purchases", "sales") AS
SELECT "DECIDED"."day", "DECIDED"."at", "DECIDED"."edition", "DECIDED"."refresh", "DECIDED"."total", "DECIDED"."solve", ("config"."__solve_names_gjmutpw4my"())["DECIDED"."solve" + 1]::"pg_catalog"."text", "DECIDED"."verdict", ("config"."__verdict_names_hjp2vuimxy"())["DECIDED"."verdict" + 1]::"pg_catalog"."text", "DECIDED"."standings", "DECIDED"."purchases", "DECIDED"."sales"
FROM "desk"."decided" AS "DECIDED";

CREATE VIEW "__desk"."finished" ("at", "outcome") AS
SELECT "FINISHED"."at", "FINISHED"."outcome"
FROM "desk"."finished" AS "FINISHED";

CREATE VIEW "__desk"."held" ("day", "gate", "gate_name", "line") AS
SELECT "HELD"."day", "HELD"."gate", ("config"."__gate_names_d7aflswkzu"())["HELD"."gate" + 1]::"pg_catalog"."text", "HELD"."line"
FROM "desk"."held" AS "HELD";

CREATE VIEW "__desk"."mailed" ("on", "mail", "mail_name", "at") AS
SELECT "MAILED"."on", "MAILED"."mail", ("config"."__mail_names_nhpzibelkx"())["MAILED"."mail" + 1]::"pg_catalog"."text", "MAILED"."at"
FROM "desk"."mailed" AS "MAILED";

CREATE VIEW "__desk"."names" ("day", "cik", "part", "lot", "shares") AS
SELECT "NAMES"."day", "NAMES"."cik", "NAMES"."part", "NAMES"."lot", "NAMES"."shares"
FROM "desk"."names" AS "NAMES";

CREATE VIEW "__desk"."paired" ("day", "cik", "part", "lot", "broker_lot") AS
SELECT "PAIRED"."day", "PAIRED"."cik", "PAIRED"."part", "PAIRED"."lot", "PAIRED"."broker_lot"
FROM "desk"."paired" AS "PAIRED";

CREATE VIEW "__desk"."part" ("day", "cik", "part", "lots") AS
SELECT "PART"."day", "PART"."cik", "PART"."part", "PART"."lots"
FROM "desk"."part" AS "PART";

CREATE VIEW "__desk"."placed" ("order", "on", "cik", "side", "side_name", "part") AS
SELECT "PLACED"."order", "PLACED"."on", "PLACED"."cik", "PLACED"."side", ("config"."__side_names_kvwpgwxwuw"())["PLACED"."side" + 1]::"pg_catalog"."text", "PLACED"."part"
FROM "desk"."placed" AS "PLACED";

CREATE VIEW "__desk"."purchase" ("day", "cik", "dollars", "mid") AS
SELECT "PURCHASE"."day", "PURCHASE"."cik", "PURCHASE"."dollars", "PURCHASE"."mid"
FROM "desk"."purchase" AS "PURCHASE";

CREATE VIEW "__desk"."refused" ("on", "cik", "side", "side_name", "part", "refusal", "refusal_name") AS
SELECT "REFUSED"."on", "REFUSED"."cik", "REFUSED"."side", ("config"."__side_names_kvwpgwxwuw"())["REFUSED"."side" + 1]::"pg_catalog"."text", "REFUSED"."part", "REFUSED"."refusal", ("config"."__refusal_kind_names_py4qyizsio"())["REFUSED"."refusal" + 1]::"pg_catalog"."text"
FROM "desk"."refused" AS "REFUSED";

CREATE VIEW "__desk"."run" ("at", "day") AS
SELECT "RUN"."at", "RUN"."day"
FROM "desk"."run" AS "RUN";

CREATE VIEW "__desk"."sale" ("day", "cik", "reason", "reason_name", "mid", "parts") AS
SELECT "SALE"."day", "SALE"."cik", "SALE"."reason", ("config"."__sale_reason_names_mt3vuoqqhr"())["SALE"."reason" + 1]::"pg_catalog"."text", "SALE"."mid", "SALE"."parts"
FROM "desk"."sale" AS "SALE";

CREATE VIEW "__desk"."stood" ("day", "cik", "standing") AS
SELECT "STOOD"."day", "STOOD"."cik", "STOOD"."standing"
FROM "desk"."stood" AS "STOOD";

CREATE VIEW "__desk"."target" ("day", "cik", "weight") AS
SELECT "TARGET"."day", "TARGET"."cik", "TARGET"."weight"
FROM "desk"."target" AS "TARGET";

CREATE VIEW "__sec"."fetched" ("refresh", "cik") AS
SELECT "FETCHED"."refresh", "FETCHED"."cik"
FROM "sec"."fetched" AS "FETCHED";

CREATE VIEW "__sec"."refresh" ("refresh", "fetched") AS
SELECT "REFRESH"."refresh", "REFRESH"."fetched"
FROM "sec"."refresh" AS "REFRESH";

CREATE VIEW "__sec"."spanned" ("refresh", "cik", "taxonomy", "taxonomy_name", "concept", "unit", "accession", "start", "end", "value", "form", "filed") AS
SELECT "SPANNED"."refresh", "SPANNED"."cik", "SPANNED"."taxonomy", ("config"."__taxonomy_names_p7qth2gtfx"())["SPANNED"."taxonomy" + 1]::"pg_catalog"."text", "SPANNED"."concept", "SPANNED"."unit", "SPANNED"."accession", "SPANNED"."start", "SPANNED"."end", "SPANNED"."value", "SPANNED"."form", "SPANNED"."filed"
FROM "sec"."spanned" AS "SPANNED";

CREATE VIEW "__sec"."stated" ("refresh", "cik", "taxonomy", "taxonomy_name", "concept", "unit", "accession", "end", "value", "form", "filed") AS
SELECT "STATED"."refresh", "STATED"."cik", "STATED"."taxonomy", ("config"."__taxonomy_names_p7qth2gtfx"())["STATED"."taxonomy" + 1]::"pg_catalog"."text", "STATED"."concept", "STATED"."unit", "STATED"."accession", "STATED"."end", "STATED"."value", "STATED"."form", "STATED"."filed"
FROM "sec"."stated" AS "STATED";

GRANT :"account__editor" TO :"account__owner" WITH INHERIT FALSE, SET TRUE;

GRANT :"desk__keeper" TO :"desk__bot" WITH INHERIT FALSE, SET TRUE;

GRANT :"sec__refresher" TO :"sec__refresh" WITH INHERIT FALSE, SET TRUE;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config", "sec", "account", "__account", "__config", "__sec" TO :"account__editor";

GRANT SELECT ON TABLE "__account"."adopted", "__config"."alerts", "__config"."alias", "__account"."bought", "__config"."candidate", "__account"."carried_in", "__account"."client_secret", "__config"."decision", "__config"."depositary", "__account"."dividends", "__config"."edition", "__account"."event", "__sec"."fetched", "__account"."grant", "__account"."granted_scope", "__config"."hand_intensity", "__config"."hand_shares", "__config"."identity", "__config"."index_rule", "__account"."ipo_request", "__account"."issuer", "__account"."last_year_tax", "__config"."law", "__config"."listing", "__account"."lot", "__config"."operations", "__config"."rd_concept", "__config"."rd_override", "__account"."realized_outside", "__config"."recipient", "__sec"."refresh", "__account"."relief", "__account"."roth", "__config"."sender", "__account"."sold", "__sec"."spanned", "__account"."split", "__sec"."stated", "__account"."tick", "__config"."trading", "__account"."withheld" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."alerts" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."alias" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."candidate" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."carried_in" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."decision" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."depositary" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."dividends" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."edition" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."hand_intensity" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."hand_shares" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."identity" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."index_rule" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."ipo_request" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."last_year_tax" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."law" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."listing" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."operations" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."rd_concept" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."rd_override" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."realized_outside" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."recipient" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."roth" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."sender" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "config"."trading" TO :"account__editor";

GRANT SELECT, INSERT ON TABLE "account"."withheld" TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__refuse"("pg_catalog"."text", "pg_catalog"."text", "pg_catalog"."text") TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__borrow"(bigint[], boolean[]) TO :"account__editor";

GRANT EXECUTE ON FUNCTION "config"."__character_names_3dhvoadupw"(), "config"."__kind_names_jens2j3odz"(), "config"."__server_names_krkcpugm5y"(), "config"."__taxonomy_names_p7qth2gtfx"(), "config"."__character_live_khutoe477a"(), "config"."__kind_live_sjvuh6gbdh"(), "config"."__server_live_zbfo3esczl"(), "config"."__taxonomy_live_4wjm6lgtke"() TO :"account__editor";

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config" TO :"account__owner";

GRANT EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") TO :"account__owner";

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config" TO :"desk__bot";

GRANT EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") TO :"desk__bot";

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config", "sec", "account", "desk", "__account", "__config", "__desk", "__sec" TO :"desk__keeper";

GRANT SELECT ON TABLE "__account"."adopted", "__config"."alerts", "__config"."alias", "__desk"."awaiting", "__account"."bought", "__config"."candidate", "__account"."carried_in", "__desk"."claim", "__account"."client_secret", "__desk"."decided", "__config"."decision", "__config"."depositary", "__account"."dividends", "__config"."edition", "__account"."event", "__sec"."fetched", "__desk"."finished", "__account"."grant", "__account"."granted_scope", "__config"."hand_intensity", "__config"."hand_shares", "__desk"."held", "__config"."identity", "__config"."index_rule", "__account"."ipo_request", "__account"."issuer", "__account"."last_year_tax", "__config"."law", "__config"."listing", "__account"."lot", "__desk"."mailed", "__desk"."names", "__config"."operations", "__desk"."paired", "__desk"."part", "__desk"."placed", "__desk"."purchase", "__config"."rd_concept", "__config"."rd_override", "__account"."realized_outside", "__config"."recipient", "__sec"."refresh", "__desk"."refused", "__account"."relief", "__account"."roth", "__desk"."run", "__desk"."sale", "__config"."sender", "__account"."sold", "__sec"."spanned", "__account"."split", "__sec"."stated", "__desk"."stood", "__desk"."target", "__account"."tick", "__config"."trading", "__account"."withheld" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."adopted" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."alerts" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."alias" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."awaiting" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."bought" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."candidate" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."carried_in" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."claim" TO :"desk__keeper";

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "account"."client_secret" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."decided" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."decision" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."depositary" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."dividends" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."edition" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."event" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "sec"."fetched" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."finished" TO :"desk__keeper";

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "account"."grant" TO :"desk__keeper";

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "account"."granted_scope" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."hand_intensity" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."hand_shares" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."held" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."identity" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."index_rule" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."ipo_request" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."issuer" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."last_year_tax" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."law" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."listing" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."lot" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."mailed" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."names" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."operations" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."paired" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."part" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."placed" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."purchase" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."rd_concept" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."rd_override" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."realized_outside" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."recipient" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "sec"."refresh" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."refused" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."relief" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."roth" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."run" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."sale" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."sender" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."sold" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "sec"."spanned" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."split" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "sec"."stated" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."stood" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "desk"."target" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."tick" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "config"."trading" TO :"desk__keeper";

GRANT SELECT, INSERT ON TABLE "account"."withheld" TO :"desk__keeper";

GRANT EXECUTE ON FUNCTION "config"."__refuse"("pg_catalog"."text", "pg_catalog"."text", "pg_catalog"."text") TO :"desk__keeper";

GRANT EXECUTE ON FUNCTION "config"."__borrow"(bigint[], boolean[]) TO :"desk__keeper";

GRANT EXECUTE ON FUNCTION "config"."__character_names_3dhvoadupw"(), "config"."__gate_names_d7aflswkzu"(), "config"."__kind_names_jens2j3odz"(), "config"."__mail_names_nhpzibelkx"(), "config"."__refusal_kind_names_py4qyizsio"(), "config"."__sale_reason_names_mt3vuoqqhr"(), "config"."__server_names_krkcpugm5y"(), "config"."__side_names_kvwpgwxwuw"(), "config"."__solve_names_gjmutpw4my"(), "config"."__taxonomy_names_p7qth2gtfx"(), "config"."__verdict_names_hjp2vuimxy"(), "config"."__character_live_khutoe477a"(), "config"."__gate_live_cfxpc3pfgh"(), "config"."__kind_live_sjvuh6gbdh"(), "config"."__mail_live_jziipng5wy"(), "config"."__outcome_kind_live_4mkipn6655"(), "config"."__refusal_kind_live_vyrkawv7t5"(), "config"."__sale_reason_live_dy6m5lgyzt"(), "config"."__server_live_zbfo3esczl"(), "config"."__side_live_iwjdxfniuy"(), "config"."__solve_live_cy42jkv43j"(), "config"."__stage_live_w2gdroxah7"(), "config"."__standing_kind_live_pbhq3y67yc"(), "config"."__taxonomy_live_4wjm6lgtke"(), "config"."__verdict_live_pb54epxnby"() TO :"desk__keeper";

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config" TO :"sec__refresh";

GRANT EXECUTE ON FUNCTION "config"."__snapshot_guard"("pg_catalog"."text") TO :"sec__refresh";

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
GRANT USAGE ON SCHEMA "config", "sec", "__config", "__sec" TO :"sec__refresher";

GRANT SELECT ON TABLE "__config"."alerts", "__config"."alias", "__config"."candidate", "__config"."decision", "__config"."depositary", "__config"."edition", "__sec"."fetched", "__config"."hand_intensity", "__config"."hand_shares", "__config"."identity", "__config"."index_rule", "__config"."law", "__config"."listing", "__config"."operations", "__config"."rd_concept", "__config"."rd_override", "__config"."recipient", "__sec"."refresh", "__config"."sender", "__sec"."spanned", "__sec"."stated", "__config"."trading" TO :"sec__refresher";

GRANT SELECT, INSERT ON TABLE "sec"."fetched" TO :"sec__refresher";

GRANT SELECT, INSERT ON TABLE "sec"."refresh" TO :"sec__refresher";

GRANT SELECT, INSERT ON TABLE "sec"."spanned" TO :"sec__refresher";

GRANT SELECT, INSERT ON TABLE "sec"."stated" TO :"sec__refresher";

GRANT EXECUTE ON FUNCTION "config"."__refuse"("pg_catalog"."text", "pg_catalog"."text", "pg_catalog"."text") TO :"sec__refresher";

GRANT EXECUTE ON FUNCTION "config"."__borrow"(bigint[], boolean[]) TO :"sec__refresher";

GRANT EXECUTE ON FUNCTION "config"."__taxonomy_names_p7qth2gtfx"(), "config"."__character_live_khutoe477a"(), "config"."__taxonomy_live_4wjm6lgtke"() TO :"sec__refresher";

GRANT SELECT ON TABLE "config"."__ledger" TO :"desk__bot", :"account__owner", :"sec__refresh";

ALTER ROLE :"desk__bot" SET search_path = "pg_catalog", "pg_temp";

ALTER ROLE :"desk__bot" SET extra_float_digits = '1';

ALTER ROLE :"desk__bot" SET DateStyle = 'ISO, YMD';

ALTER ROLE :"desk__bot" SET bytea_output = 'hex';

ALTER ROLE :"desk__bot" SET lc_monetary = 'C.UTF-8';

ALTER ROLE :"desk__bot" SET lc_numeric = 'C.UTF-8';

ALTER ROLE :"desk__bot" SET lc_time = 'C.UTF-8';

ALTER ROLE :"desk__bot" SET plan_cache_mode = 'force_generic_plan';

ALTER ROLE :"account__owner" SET search_path = "pg_catalog", "pg_temp";

ALTER ROLE :"account__owner" SET extra_float_digits = '1';

ALTER ROLE :"account__owner" SET DateStyle = 'ISO, YMD';

ALTER ROLE :"account__owner" SET bytea_output = 'hex';

ALTER ROLE :"account__owner" SET lc_monetary = 'C.UTF-8';

ALTER ROLE :"account__owner" SET lc_numeric = 'C.UTF-8';

ALTER ROLE :"account__owner" SET lc_time = 'C.UTF-8';

ALTER ROLE :"account__owner" SET plan_cache_mode = 'force_generic_plan';

ALTER ROLE :"sec__refresh" SET search_path = "pg_catalog", "pg_temp";

ALTER ROLE :"sec__refresh" SET extra_float_digits = '1';

ALTER ROLE :"sec__refresh" SET DateStyle = 'ISO, YMD';

ALTER ROLE :"sec__refresh" SET bytea_output = 'hex';

ALTER ROLE :"sec__refresh" SET lc_monetary = 'C.UTF-8';

ALTER ROLE :"sec__refresh" SET lc_numeric = 'C.UTF-8';

ALTER ROLE :"sec__refresh" SET lc_time = 'C.UTF-8';

ALTER ROLE :"sec__refresh" SET plan_cache_mode = 'force_generic_plan';

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
REVOKE ALL ON SCHEMA "config", "sec", "account", "desk", "__account", "__config", "__desk", "__sec" FROM PUBLIC;

REVOKE ALL ON TABLE "account"."adopted", "config"."alerts", "config"."alias", "desk"."awaiting", "account"."bought", "config"."candidate", "account"."carried_in", "desk"."claim", "account"."client_secret", "desk"."decided", "config"."decision", "config"."depositary", "account"."dividends", "config"."edition", "account"."event", "sec"."fetched", "desk"."finished", "account"."grant", "account"."granted_scope", "config"."hand_intensity", "config"."hand_shares", "desk"."held", "config"."identity", "config"."index_rule", "account"."ipo_request", "account"."issuer", "account"."last_year_tax", "config"."law", "config"."listing", "account"."lot", "desk"."mailed", "desk"."names", "config"."operations", "desk"."paired", "desk"."part", "desk"."placed", "desk"."purchase", "config"."rd_concept", "config"."rd_override", "account"."realized_outside", "config"."recipient", "sec"."refresh", "desk"."refused", "account"."relief", "account"."roth", "desk"."run", "desk"."sale", "config"."sender", "account"."sold", "sec"."spanned", "account"."split", "sec"."stated", "desk"."stood", "desk"."target", "account"."tick", "config"."trading", "account"."withheld", "__account"."adopted", "__config"."alerts", "__config"."alias", "__desk"."awaiting", "__account"."bought", "__config"."candidate", "__account"."carried_in", "__desk"."claim", "__account"."client_secret", "__desk"."decided", "__config"."decision", "__config"."depositary", "__account"."dividends", "__config"."edition", "__account"."event", "__sec"."fetched", "__desk"."finished", "__account"."grant", "__account"."granted_scope", "__config"."hand_intensity", "__config"."hand_shares", "__desk"."held", "__config"."identity", "__config"."index_rule", "__account"."ipo_request", "__account"."issuer", "__account"."last_year_tax", "__config"."law", "__config"."listing", "__account"."lot", "__desk"."mailed", "__desk"."names", "__config"."operations", "__desk"."paired", "__desk"."part", "__desk"."placed", "__desk"."purchase", "__config"."rd_concept", "__config"."rd_override", "__account"."realized_outside", "__config"."recipient", "__sec"."refresh", "__desk"."refused", "__account"."relief", "__account"."roth", "__desk"."run", "__desk"."sale", "__config"."sender", "__account"."sold", "__sec"."spanned", "__account"."split", "__sec"."stated", "__desk"."stood", "__desk"."target", "__account"."tick", "__config"."trading", "__account"."withheld" FROM PUBLIC;

REVOKE ALL ON DOMAIN "config"."__sha256", "config"."character", "desk"."gate", "account"."kind", "desk"."mail", "desk"."outcome_kind", "desk"."refusal_kind", "desk"."sale_reason", "account"."server", "desk"."side", "desk"."solve", "desk"."stage", "desk"."standing_kind", "sec"."taxonomy", "desk"."verdict", "config"."__text_3lsrt4l3su", "config"."__text_yaxdse7h4y", "config"."__text_mvtvgfpro4", "config"."__text_ct7ngqzdfk", "config"."__text_owocrozpj7", "config"."__text_mfcdhjaw6p", "config"."__text_ygwhfbvgnv", "config"."__text_7wzwz65nxd", "config"."__text_mz6waibcdu", "config"."__text_ds5ub52haj", "config"."__text_2nx3hima3n", "config"."__text_5ev4yhj7y2", "config"."__domain_fmse5ie6v4", "config"."__domain_eccfo2bncw", "config"."__domain_ck3xxummmy", "config"."__domain_3fcmko5jy4", "config"."__domain_azhscbpabj", "config"."__domain_3fcmko5jy4", "config"."__domain_mbior6hifm", "config"."__domain_qxyt3skugt", "config"."__domain_mbior6hifm", "config"."__domain_azhscbpabj", "config"."__domain_3fcmko5jy4", "config"."__domain_jlb553b6ty", "config"."__domain_ovnpezqlws", "config"."__domain_3fcmko5jy4", "config"."__domain_vclsdy7vyh", "config"."__domain_gbguwyw25u", "config"."__domain_mlpio6xvip", "config"."__domain_jlb553b6ty", "config"."__domain_azhscbpabj", "config"."outcome", "config"."standing" FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "config" REVOKE ALL ON TABLES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "config" REVOKE ALL ON SEQUENCES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "sec" REVOKE ALL ON TABLES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "sec" REVOKE ALL ON SEQUENCES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "account" REVOKE ALL ON TABLES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "account" REVOKE ALL ON SEQUENCES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "desk" REVOKE ALL ON TABLES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES IN SCHEMA "desk" REVOKE ALL ON SEQUENCES FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES REVOKE ALL ON FUNCTIONS FROM PUBLIC;

SELECT "pg_catalog"."pg_advisory_xact_lock"(5448515225636816524::bigint);
ALTER DEFAULT PRIVILEGES REVOKE ALL ON TYPES FROM PUBLIC;
