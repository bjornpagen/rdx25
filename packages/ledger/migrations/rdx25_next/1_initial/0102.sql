CREATE DOMAIN "rdx25_config"."TaxYear" AS int4 NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE >= 2000::int4 AND VALUE <= 9999::int4);
