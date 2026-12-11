CREATE TYPE "config"."__delta_news_adopted_5bvhafe4ng" AS ("acquired" "pg_catalog"."date", "cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "cost" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_adopted_5bvhafe4ng" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_bought_3ifvmj6ix6" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "notional" numeric(18, 6), "price" numeric(18, 6), "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_bought_3ifvmj6ix6" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_claim_qa223jhkvi" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "holder" bigint, "on" "pg_catalog"."date", "part" bigint, "side" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_claim_qa223jhkvi" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_client_secret_onjt6xsbsz" AS ("secret" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_client_secret_onjt6xsbsz" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_event_esraf3tjss" AS ("kind" smallint, "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_event_esraf3tjss" FROM PUBLIC;

CREATE TYPE "config"."__delta_olds_grant_cf3afkufjn" AS ("client" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "issuer" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "refresh" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint);

REVOKE ALL ON TYPE "config"."__delta_olds_grant_cf3afkufjn" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_granted_scope_66ky244fh2" AS ("scope" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "server" smallint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_granted_scope_66ky244fh2" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_relief_cy3eovs6kk" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "lot" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "seq" bigint, "shares" numeric(18, 6), "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_relief_cy3eovs6kk" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_sold_e46itmljwx" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "fees" numeric(18, 6), "lots" bigint, "notional" numeric(18, 6), "order" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "price" numeric(18, 6), "seq" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_sold_e46itmljwx" FROM PUBLIC;

CREATE TYPE "config"."__delta_news_split_y5jsr7sbx5" AS ("cik" "pg_catalog"."text" COLLATE "pg_catalog"."pg_c_utf8", "day" "pg_catalog"."date", "issued" bigint, "seq" bigint, "surrendered" bigint, "tick" bigint, "__count" smallint);

REVOKE ALL ON TYPE "config"."__delta_news_split_y5jsr7sbx5" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_adopted_c44ruyornq" AS ("__delta_news_adopted_5bvhafe4ng" "config"."__delta_news_adopted_5bvhafe4ng"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_adopted_c44ruyornq" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_bought_mwudtzcno7" AS ("__delta_news_bought_3ifvmj6ix6" "config"."__delta_news_bought_3ifvmj6ix6"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_bought_mwudtzcno7" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_claim_snl3lc46ok" AS ("__delta_news_claim_qa223jhkvi" "config"."__delta_news_claim_qa223jhkvi"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_claim_snl3lc46ok" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_event_rmyk7iz4uj" AS ("__delta_news_event_esraf3tjss" "config"."__delta_news_event_esraf3tjss"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_event_rmyk7iz4uj" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_relief_f6cey42egy" AS ("__delta_news_relief_cy3eovs6kk" "config"."__delta_news_relief_cy3eovs6kk"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_relief_f6cey42egy" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_sold_cm4opylq57" AS ("__delta_news_sold_e46itmljwx" "config"."__delta_news_sold_e46itmljwx"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_sold_cm4opylq57" FROM PUBLIC;

CREATE TYPE "config"."__judge_netted_split_atch6pel7a" AS ("__delta_news_split_y5jsr7sbx5" "config"."__delta_news_split_y5jsr7sbx5"[]);

REVOKE ALL ON TYPE "config"."__judge_netted_split_atch6pel7a" FROM PUBLIC;

COMMENT ON TYPE "config"."__delta_news_adopted_5bvhafe4ng" IS 'delta of news of Adopted';

COMMENT ON TYPE "config"."__delta_news_bought_3ifvmj6ix6" IS 'delta of news of Bought';

COMMENT ON TYPE "config"."__delta_news_claim_qa223jhkvi" IS 'delta of news of Claim';

COMMENT ON TYPE "config"."__delta_news_client_secret_onjt6xsbsz" IS 'delta of news of ClientSecret';

COMMENT ON TYPE "config"."__delta_news_event_esraf3tjss" IS 'delta of news of Event';

COMMENT ON TYPE "config"."__delta_olds_grant_cf3afkufjn" IS 'delta of olds of Grant';

COMMENT ON TYPE "config"."__delta_news_granted_scope_66ky244fh2" IS 'delta of news of GrantedScope';

COMMENT ON TYPE "config"."__delta_news_relief_cy3eovs6kk" IS 'delta of news of Relief';

COMMENT ON TYPE "config"."__delta_news_sold_e46itmljwx" IS 'delta of news of Sold';

COMMENT ON TYPE "config"."__delta_news_split_y5jsr7sbx5" IS 'delta of news of Split';

COMMENT ON TYPE "config"."__judge_netted_adopted_c44ruyornq" IS 'the netted deltas of Adopted its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_bought_mwudtzcno7" IS 'the netted deltas of Bought its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_claim_snl3lc46ok" IS 'the netted deltas of Claim its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_event_rmyk7iz4uj" IS 'the netted deltas of Event its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_relief_f6cey42egy" IS 'the netted deltas of Relief its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_sold_cm4opylq57" IS 'the netted deltas of Sold its netting returns to the one rule judge part that reads them';

COMMENT ON TYPE "config"."__judge_netted_split_atch6pel7a" IS 'the netted deltas of Split its netting returns to the one rule judge part that reads them';
