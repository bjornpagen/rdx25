CREATE DOMAIN "rdx25_next"."SaleReason" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1]::int2[]));
