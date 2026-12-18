CREATE DOMAIN "rdx25_account"."Instant" AS int8 NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE >= 0::int8);
