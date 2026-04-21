# CRUD Operations

**Main:** true

CRUD stands for **Create, Read, Update, Delete** — the four fundamental operations you can perform on data. As a tester, you will use these operations daily to set up test data, modify records for testing, clean up after tests, and verify database behavior.

---

## Overview

| Operation | SQL Command | Purpose |
|---|---|---|
| **C**reate | INSERT INTO | Add new rows to a table |
| **R**ead | SELECT | Retrieve data from a table |
| **U**pdate | UPDATE | Modify existing rows |
| **D**elete | DELETE | Remove rows from a table |

We covered SELECT (Read) in the previous topic. Now we focus on the other three, plus table management commands.

---

## INSERT INTO — Creating Data

### Basic Syntax

```sql
INSERT INTO table_name (column1, column2, column3)
VALUES (value1, value2, value3);
```

### Example: Insert a Test User

```sql
INSERT INTO users (name, email, age, status, created_at)
VALUES ('Test User', 'testuser@test.com', 25, 'active', NOW());
```

### Insert Multiple Rows

```sql
INSERT INTO users (name, email, age, status, created_at)
VALUES
  ('Test User 1', 'test1@test.com', 25, 'active', NOW()),
  ('Test User 2', 'test2@test.com', 30, 'active', NOW()),
  ('Test User 3', 'test3@test.com', 35, 'inactive', NOW());
```

### Insert with Default Values

If a column has a default value, you can omit it:

```sql
-- Assuming 'status' defaults to 'active' and 'created_at' defaults to NOW()
INSERT INTO users (name, email, age)
VALUES ('Test User', 'testuser@test.com', 25);
```

### Insert from Another Table

```sql
-- Copy all active users to an archive table
INSERT INTO users_archive (name, email, age, status)
SELECT name, email, age, status
FROM users
WHERE status = 'active';
```

### Common INSERT Errors

| Error | Cause | Fix |
|---|---|---|
| Duplicate entry for key | Primary key or unique constraint violation | Use a different value or check existing data |
| Column count doesn't match | Number of columns and values differ | Match columns to values |
| Data too long for column | String exceeds column length | Shorten the value or increase column size |
| Cannot be null | Required column missing | Provide a value for the NOT NULL column |

```recall
Q: How do you insert data into a table in SQL?
A: Use **INSERT INTO table_name (columns) VALUES (values);** Example: `INSERT INTO users (name, email, age) VALUES ('John', 'john@test.com', 25);` For multiple rows, separate value sets with commas. You can also insert from another table: `INSERT INTO archive SELECT * FROM users WHERE status = 'inactive';`
```

---

## UPDATE — Modifying Data

### Basic Syntax

```sql
UPDATE table_name
SET column1 = value1, column2 = value2
WHERE condition;
```

### CRITICAL WARNING

**Always use a WHERE clause with UPDATE!** Without it, you update EVERY row in the table.

```sql
-- DANGEROUS: Updates ALL users to inactive!
UPDATE users SET status = 'inactive';

-- SAFE: Updates only one specific user
UPDATE users SET status = 'inactive' WHERE id = 42;
```

### Examples

```sql
-- Update a user's email
UPDATE users
SET email = 'newemail@test.com'
WHERE id = 1;

-- Update multiple columns
UPDATE users
SET name = 'John Updated', age = 29, status = 'active'
WHERE id = 1;

-- Increment a value
UPDATE products
SET stock_quantity = stock_quantity - 1
WHERE id = 101;

-- Update based on a condition
UPDATE users
SET status = 'inactive'
WHERE last_login < '2025-01-01';

-- Update with LIMIT (MySQL-specific)
UPDATE users
SET status = 'flagged'
WHERE status = 'active'
ORDER BY created_at ASC
LIMIT 10;
```

### Tester's Use Cases for UPDATE

| Scenario | Query |
|---|---|
| Reset a test user's password | `UPDATE users SET password_hash = 'newhash' WHERE email = 'test@test.com';` |
| Activate a deactivated account | `UPDATE users SET status = 'active' WHERE id = 5;` |
| Set up an expired subscription | `UPDATE subscriptions SET end_date = '2025-01-01' WHERE user_id = 5;` |
| Prepare test data for edge cases | `UPDATE products SET stock_quantity = 0 WHERE id = 101;` |

### Best Practice: Preview Before Updating

Always run a SELECT with the same WHERE clause first to see which rows will be affected:

```sql
-- Step 1: Preview
SELECT * FROM users WHERE last_login < '2025-01-01';
-- (Check: are these the right rows?)

-- Step 2: Update
UPDATE users SET status = 'inactive' WHERE last_login < '2025-01-01';
```

```recall
Q: Why should you always use WHERE with UPDATE and DELETE?
A: Without WHERE, the command affects **every row in the table**. `UPDATE users SET status = 'inactive'` without WHERE would deactivate ALL users. `DELETE FROM users` without WHERE would delete ALL users. **Best practice:** Always run a SELECT with the same WHERE clause first to preview which rows will be affected before modifying them.
```

---

## DELETE — Removing Data

### Basic Syntax

```sql
DELETE FROM table_name
WHERE condition;
```

### CRITICAL WARNING

Same as UPDATE — **always use WHERE** with DELETE.

```sql
-- DANGEROUS: Deletes ALL rows!
DELETE FROM users;

-- SAFE: Deletes one specific row
DELETE FROM users WHERE id = 42;
```

### Examples

```sql
-- Delete a specific test user
DELETE FROM users WHERE email = 'testuser@test.com';

-- Delete inactive users
DELETE FROM users WHERE status = 'inactive';

-- Delete orders older than 1 year
DELETE FROM orders WHERE order_date < DATE_SUB(NOW(), INTERVAL 1 YEAR);

-- Delete with LIMIT (MySQL-specific)
DELETE FROM logs ORDER BY created_at ASC LIMIT 1000;
```

### DELETE vs TRUNCATE vs DROP

| Command | What It Does | WHERE? | Rollback? | Speed |
|---|---|---|---|---|
| **DELETE** | Removes specific rows | Yes | Yes (within transaction) | Slower |
| **TRUNCATE** | Removes ALL rows, resets auto-increment | No | No | Faster |
| **DROP** | Removes the entire table (structure + data) | No | No | Instant |

```sql
-- Delete specific rows
DELETE FROM users WHERE status = 'inactive';

-- Remove all rows but keep the table structure
TRUNCATE TABLE temp_users;

-- Remove the entire table
DROP TABLE temp_users;
```

**For testers:** Use DELETE to clean up specific test data. Use TRUNCATE to reset a test table. Never use DROP unless you really want to remove the table entirely.

---

## CREATE TABLE — Building Tables

### Basic Syntax

```sql
CREATE TABLE table_name (
  column1 datatype constraints,
  column2 datatype constraints,
  ...
);
```

### Example: Create a Users Table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT,
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Example: Create an Orders Table with Foreign Key

```sql
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  order_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Common Constraints

| Constraint | Meaning | Example |
|---|---|---|
| **PRIMARY KEY** | Unique identifier for each row | `id INT PRIMARY KEY` |
| **NOT NULL** | Column cannot be empty | `name VARCHAR(100) NOT NULL` |
| **UNIQUE** | All values must be different | `email VARCHAR(255) UNIQUE` |
| **DEFAULT** | Default value if none provided | `status VARCHAR(20) DEFAULT 'active'` |
| **FOREIGN KEY** | Links to another table | `FOREIGN KEY (user_id) REFERENCES users(id)` |
| **AUTO_INCREMENT** | Automatically increases by 1 | `id INT AUTO_INCREMENT` |
| **CHECK** | Validates a condition | `CHECK (age >= 0)` |

```recall
Q: What are the main SQL constraints and what do they enforce?
A: **PRIMARY KEY** — unique identifier for each row (no duplicates, not null). **NOT NULL** — column must have a value. **UNIQUE** — all values must be different. **DEFAULT** — provides a value when none is specified. **FOREIGN KEY** — links to a row in another table (referential integrity). **AUTO_INCREMENT** — automatically assigns incrementing numbers. **CHECK** — validates a custom condition.
```

---

## ALTER TABLE — Modifying Tables

### Add a Column

```sql
ALTER TABLE users ADD COLUMN phone VARCHAR(20);
```

### Remove a Column

```sql
ALTER TABLE users DROP COLUMN phone;
```

### Modify a Column's Data Type

```sql
ALTER TABLE users MODIFY COLUMN name VARCHAR(200);
```

### Rename a Column

```sql
ALTER TABLE users CHANGE COLUMN name full_name VARCHAR(200);
```

### Add a Constraint

```sql
-- Add a unique constraint
ALTER TABLE users ADD CONSTRAINT unique_email UNIQUE (email);

-- Add a foreign key
ALTER TABLE orders ADD CONSTRAINT fk_user
FOREIGN KEY (user_id) REFERENCES users(id);
```

### Rename a Table

```sql
ALTER TABLE users RENAME TO app_users;
```

---

## DROP TABLE — Removing Tables

```sql
-- Remove a table (error if it doesn't exist)
DROP TABLE temp_data;

-- Remove a table only if it exists (no error)
DROP TABLE IF EXISTS temp_data;
```

**Warning:** DROP TABLE is irreversible. The table and all its data are permanently deleted.

---

## Practical Test Data Management

### Setting Up Test Data for a Test Suite

```sql
-- Step 1: Create test users
INSERT INTO users (name, email, age, status)
VALUES
  ('Admin User', 'admin@test.com', 30, 'active'),
  ('Regular User', 'user@test.com', 25, 'active'),
  ('Inactive User', 'inactive@test.com', 40, 'inactive');

-- Step 2: Create test products
INSERT INTO products (name, price, stock_quantity, category)
VALUES
  ('Laptop', 999.99, 50, 'Electronics'),
  ('Mouse', 29.99, 200, 'Electronics'),
  ('T-Shirt', 19.99, 100, 'Clothing'),
  ('Out of Stock Item', 49.99, 0, 'Electronics');

-- Step 3: Create test orders
INSERT INTO orders (user_id, total_amount, status, order_date)
VALUES
  (1, 1029.98, 'completed', '2026-04-15'),
  (2, 19.99, 'pending', '2026-04-20');
```

### Cleaning Up After Tests

```sql
-- Remove test data (in reverse order of dependencies)
DELETE FROM orders WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%@test.com');
DELETE FROM users WHERE email LIKE '%@test.com';
```

### Resetting a Table for Testing

```sql
-- Nuclear option: remove all data and reset auto-increment
TRUNCATE TABLE test_orders;
```

---

## Transactions — Safety Net

Transactions let you group multiple SQL statements so they either ALL succeed or ALL fail.

```sql
-- Start a transaction
START TRANSACTION;

-- Make changes
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

-- If everything looks good
COMMIT;

-- If something went wrong
ROLLBACK;
```

**For testers:** Wrap your data setup in a transaction. If something goes wrong, you can ROLLBACK to undo everything cleanly.

---

## Common Interview Questions

**Q: What is the difference between DELETE, TRUNCATE, and DROP?**
> DELETE removes specific rows (uses WHERE, can be rolled back, slower). TRUNCATE removes all rows and resets auto-increment (no WHERE, cannot be rolled back, faster). DROP removes the entire table structure and data (irreversible).

**Q: What is a Primary Key?**
> A Primary Key is a column (or combination of columns) that uniquely identifies each row in a table. It must be unique and cannot be NULL. Example: the `id` column in a users table.

**Q: What is a Foreign Key?**
> A Foreign Key is a column that creates a link between two tables. It references the Primary Key of another table. Example: `user_id` in the orders table references `id` in the users table. This ensures referential integrity — you cannot create an order for a user that does not exist.

**Q: Write a query to create a table for storing products.**
> ```sql
> CREATE TABLE products (
>   id INT AUTO_INCREMENT PRIMARY KEY,
>   name VARCHAR(200) NOT NULL,
>   price DECIMAL(10, 2) NOT NULL,
>   stock_quantity INT DEFAULT 0,
>   category VARCHAR(100),
>   created_at DATETIME DEFAULT CURRENT_TIMESTAMP
> );
> ```

---

## Key Takeaways

1. **CRUD = Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE)**
2. **Always use WHERE** with UPDATE and DELETE — preview with SELECT first
3. **Constraints** enforce data integrity: PRIMARY KEY, NOT NULL, UNIQUE, FOREIGN KEY
4. **CREATE TABLE** defines structure; **ALTER TABLE** modifies it; **DROP TABLE** removes it
5. **DELETE** removes rows; **TRUNCATE** empties tables; **DROP** removes tables entirely
6. Use **transactions** (START TRANSACTION / COMMIT / ROLLBACK) as a safety net

```recall
Q: What is the difference between PRIMARY KEY and FOREIGN KEY?
A: A **Primary Key** uniquely identifies each row in its own table — it must be unique and not null (e.g., `users.id`). A **Foreign Key** is a column that **references the Primary Key of another table** — it creates a link between tables (e.g., `orders.user_id` references `users.id`). Foreign keys enforce **referential integrity** — you cannot reference a row that does not exist.
```
