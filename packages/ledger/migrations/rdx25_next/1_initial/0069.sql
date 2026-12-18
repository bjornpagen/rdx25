CREATE DOMAIN "rdx25_config"."Count" AS int8 NOT NULL CONSTRAINT "predicate__check" CHECK (VALUE > 0::int8);
