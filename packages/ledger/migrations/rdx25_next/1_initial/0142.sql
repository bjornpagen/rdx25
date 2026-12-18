CREATE DOMAIN "rdx25_next"."Stage" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1, 2, 3, 4, 5]::int2[]));
