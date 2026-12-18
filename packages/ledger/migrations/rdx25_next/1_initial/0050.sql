CREATE DOMAIN "rdx25_account"."Price" AS numeric(18, 6) NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE > 0::numeric(18, 6));
