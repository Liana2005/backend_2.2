 --id — auto-incrementing primary key
-- title — text, cannot be empty
--author_id — integer, must refer to an existing author
--price — numeric with 2 decimal places, must be greater than 0
--in_stock — boolean, default true
--published_date — date
--created_at — timestamptz, default current time

INSERT INTO books (title, author_id, price, in_stock, published_date)
VALUES
('Anush', 1, 7.99, TRUE, '1908-01-01'),
('Gikor', 1, 12.50, TRUE, '1895-01-01'),
('Karmir Lurer Barekamic', 2, 55.00, TRUE, '1910-01-01'),
('Hayrenik', 2, 18.75, TRUE, '1946-01-01'),
('Biblical', 2, 65.90, FALSE, '1968-01-01');

UPDATE books
SET price = price * 1.10;


UPDATE books
SET in_stock = false
WHERE price > 50;

DELETE FROM books
WHERE title LIKE '%Harry%';
