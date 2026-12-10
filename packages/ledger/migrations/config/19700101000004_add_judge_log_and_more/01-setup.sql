CREATE TYPE "config"."__delta_news_bought_2jxa6f74pv" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "notional" numeric(18, 6), "price" numeric(18, 6), "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_bought_2jxa6f74pv" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_sold_uhw4xyz6xq" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lots" bigint, "notional" numeric(18, 6), "order" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "price" numeric(18, 6), "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_sold_uhw4xyz6xq" FROM PUBLIC;

COMMENT ON TYPE "config"."__delta_news_bought_2jxa6f74pv" IS 'delta of news of Bought';

COMMENT ON TYPE "config"."__delta_news_sold_uhw4xyz6xq" IS 'delta of news of Sold';
