CREATE DOMAIN "rdx25_next"."Server" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0]::int2[]));
