ALTER TABLE "rdx25_config"."Recipient" ADD CONSTRAINT "Sender_recipients_count" FOREIGN KEY ("edition") REFERENCES "rdx25_config"."Sender" ("edition");
