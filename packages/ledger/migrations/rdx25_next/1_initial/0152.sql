CREATE DOMAIN "rdx25_next"."Streak" AS int8 NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE >= 1::int8);
