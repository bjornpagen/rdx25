CREATE DOMAIN "rdx25_sec"."Taxonomy" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1, 2]::int2[]));
