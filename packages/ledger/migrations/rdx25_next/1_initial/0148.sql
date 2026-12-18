CREATE DOMAIN "rdx25_next"."StandingKind" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1, 2]::int2[]));
