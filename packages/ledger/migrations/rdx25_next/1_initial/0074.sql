CREATE DOMAIN "rdx25_config"."EditionNo" AS int8 NOT NULL CONSTRAINT "natural__check" CHECK (VALUE >= 0);
