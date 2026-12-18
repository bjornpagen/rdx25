CREATE ROLE "l__rdx25_next__refresh" LOGIN NOINHERIT NOBYPASSRLS CONNECTION LIMIT 2;
ALTER ROLE "l__rdx25_next__refresh" SET plan_cache_mode = force_generic_plan;
ALTER ROLE "l__rdx25_next__refresh" SET default_transaction_isolation = 'read committed';
ALTER ROLE "l__rdx25_next__refresh" SET TimeZone = 'UTC';
ALTER ROLE "l__rdx25_next__refresh" SET DateStyle = 'ISO, YMD';
ALTER ROLE "l__rdx25_next__refresh" SET IntervalStyle = 'postgres';
ALTER ROLE "l__rdx25_next__refresh" SET extra_float_digits = 1;
ALTER ROLE "l__rdx25_next__refresh" SET idle_session_timeout = 30000;
ALTER ROLE "l__rdx25_next__refresh" SET idle_in_transaction_session_timeout = 30000;
