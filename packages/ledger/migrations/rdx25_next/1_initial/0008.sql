CREATE ROLE "l__rdx25_next__owner" LOGIN NOINHERIT NOBYPASSRLS CONNECTION LIMIT 4;
ALTER ROLE "l__rdx25_next__owner" SET plan_cache_mode = force_generic_plan;
ALTER ROLE "l__rdx25_next__owner" SET default_transaction_isolation = 'read committed';
ALTER ROLE "l__rdx25_next__owner" SET TimeZone = 'UTC';
ALTER ROLE "l__rdx25_next__owner" SET DateStyle = 'ISO, YMD';
ALTER ROLE "l__rdx25_next__owner" SET IntervalStyle = 'postgres';
ALTER ROLE "l__rdx25_next__owner" SET extra_float_digits = 1;
ALTER ROLE "l__rdx25_next__owner" SET idle_session_timeout = 30000;
ALTER ROLE "l__rdx25_next__owner" SET idle_in_transaction_session_timeout = 30000;
