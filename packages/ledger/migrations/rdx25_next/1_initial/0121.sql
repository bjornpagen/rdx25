CREATE DOMAIN "rdx25_next"."OutcomeKind" AS int2 NOT NULL CONSTRAINT "live__check" CHECK (VALUE = ANY (ARRAY[0, 1, 2]::int2[]));
