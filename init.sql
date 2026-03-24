CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER NOT NULL
);

INSERT INTO products (name, price, stock)
VALUES ('Keyboard', 500000, 10);