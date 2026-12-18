CREATE DOMAIN "rdx25_config"."Fraction" AS numeric(12, 10) NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE >= 0::numeric(12, 10) AND VALUE <= 1::numeric(12, 10));
