ALTER TABLE "__grizzle__rdx25_next".migration_history ADD CONSTRAINT migration_history__folder__fkey FOREIGN KEY (folder) REFERENCES "__grizzle__rdx25_next".generation (folder);
