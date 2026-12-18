ALTER TABLE "__grizzle__rdx25_next".accepted_contract ADD CONSTRAINT accepted_contract__contract__fkey FOREIGN KEY (contract) REFERENCES "__grizzle__rdx25_next".contract (id);
