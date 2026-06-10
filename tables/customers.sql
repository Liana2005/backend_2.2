 --id — auto-incrementing primary key
-- full_name — text, cannot be empty
--email — text, must be unique and cannot be empty
--phone — text, can be empty
--registered_at — timestamptz, default current time

INSERT INTO customers (full_name, email, phone)
VALUES
('Anna Hakobyan', 'anna@example.com', '+37491111111'),
('David Petrosyan', 'david@example.com', '+37492222222'),
('Mariam Sargsyan', 'mariam@example.com', '+37493333333');


UPDATE customers
SET phone = '+37499123456'
WHERE id = 1;

UPDATE customers
SET phone = '+37499123456'
WHERE email = 'mariam@example.com';
