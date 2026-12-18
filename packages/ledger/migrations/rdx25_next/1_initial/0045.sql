CREATE DOMAIN "rdx25_account"."Kind" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1, 2, 3]::int2[]));
