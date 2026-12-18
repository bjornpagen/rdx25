CREATE ROLE "l__rdx25_next__bot" LOGIN NOINHERIT NOBYPASSRLS CONNECTION LIMIT 6;
ALTER ROLE "l__rdx25_next__bot" SET plan_cache_mode = force_generic_plan;
ALTER ROLE "l__rdx25_next__bot" SET default_transaction_isolation = 'read committed';
ALTER ROLE "l__rdx25_next__bot" SET TimeZone = 'UTC';
ALTER ROLE "l__rdx25_next__bot" SET DateStyle = 'ISO, YMD';
ALTER ROLE "l__rdx25_next__bot" SET IntervalStyle = 'postgres';
ALTER ROLE "l__rdx25_next__bot" SET extra_float_digits = 1;
ALTER ROLE "l__rdx25_next__bot" SET idle_session_timeout = 30000;
ALTER ROLE "l__rdx25_next__bot" SET idle_in_transaction_session_timeout = 30000;
