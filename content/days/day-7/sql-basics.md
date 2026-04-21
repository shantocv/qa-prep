# SQL Basics

**Main:** true

SQL (Structured Query Language) is the language used to communicate with databases. As a QA engineer, you will use SQL daily to verify data, investigate bugs, set up test data, and validate backend behavior. SQL skills are tested in almost every QA interview.

---

## Why Testers Need SQL

### Real Scenarios Where Testers Use SQL

1. **Verify data after an action:** After a user registers on the website, query the database to confirm the record was created correctly
2. **Investigate bugs:** A user reports incorrect order total — query the database to check if the calculation is wrong in the UI or the database
3. **Set up test data:** Create test users, products, and orders directly in the database
4. **Validate backend logic:** The API returns a list of "active users" — verify with SQL that the query fetches the right users
5. **Check data integrity:** After a migration, verify that all records were transferred correctly

### Example: Verifying a Registration

A user registers with email "jane@test.com". You want to verify the database:

```sql
SELECT id, email, name, created_at, status
FROM users
WHERE email = 'jane@test.com';
```

Expected: One row with status = 'active' and today's date. If the row does not exist or has the wrong status, you found a bug.

---

## Database Fundamentals

### What is a Database?

A database is an **organized collection of data** stored electronically. Think of it as a digital filing cabinet.

### What is a Table?

A table is a collection of related data organized in **rows and columns**. Think of it as a spreadsheet.

**Example: `users` table**

| id | name | email | age | status | created_at |
|---|---|---|---|---|---|
| 1 | John Smith | john@test.com | 28 | active | 2026-01-15 |
| 2 | Jane Doe | jane@test.com | 34 | active | 2026-02-20 |
| 3 | Bob Wilson | bob@test.com | 45 | inactive | 2025-11-10 |
| 4 | Alice Brown | alice@test.com | 22 | active | 2026-03-05 |

### Key Terms

| Term | Definition | Example |
|---|---|---|
| **Database** | Collection of tables | `ecommerce_db` |
| **Table** | Collection of rows and columns | `users`, `orders`, `products` |
| **Row (Record)** | A single entry in a table | John Smith's user record |
| **Column (Field)** | A category of data | `name`, `email`, `age` |
| **Primary Key (PK)** | Unique identifier for each row | `id` column |
| **Foreign Key (FK)** | Links to a row in another table | `user_id` in orders table links to `users.id` |

---

## The SELECT Statement

SELECT is the most important SQL command for testers. It retrieves data from the database.

### Basic Syntax

```sql
SELECT column1, column2, ...
FROM table_name;
```

### Select All Columns

```sql
SELECT * FROM users;
```

The `*` means "all columns." This returns every column and every row.

### Select Specific Columns

```sql
SELECT name, email FROM users;
```

This returns only the name and email columns — useful when tables have many columns and you only need a few.

```recall
Q: What is the basic syntax of a SELECT statement?
A: **SELECT column1, column2 FROM table_name;** — retrieves specific columns from a table. Use **SELECT * FROM table_name;** to get all columns. SELECT is the most commonly used SQL command for testers — it reads data without modifying it.
```

---

## The WHERE Clause

WHERE filters rows based on a condition. Without WHERE, you get ALL rows.

### Syntax

```sql
SELECT column1, column2
FROM table_name
WHERE condition;
```

### Examples

```sql
-- Find a specific user
SELECT * FROM users WHERE email = 'john@test.com';

-- Find users older than 30
SELECT * FROM users WHERE age > 30;

-- Find active users
SELECT * FROM users WHERE status = 'active';

-- Find users created after a date
SELECT * FROM users WHERE created_at > '2026-01-01';
```

### Comparison Operators

| Operator | Meaning | Example |
|---|---|---|
| `=` | Equal to | `WHERE age = 25` |
| `!=` or `<>` | Not equal to | `WHERE status != 'inactive'` |
| `>` | Greater than | `WHERE age > 30` |
| `<` | Less than | `WHERE price < 100` |
| `>=` | Greater than or equal | `WHERE age >= 18` |
| `<=` | Less than or equal | `WHERE price <= 50.00` |

---

## AND, OR, NOT

Combine multiple conditions:

### AND — Both conditions must be true

```sql
-- Active users over 30
SELECT * FROM users
WHERE status = 'active' AND age > 30;
```

### OR — At least one condition must be true

```sql
-- Users who are either admin or manager
SELECT * FROM users
WHERE role = 'admin' OR role = 'manager';
```

### NOT — Reverses a condition

```sql
-- Users who are NOT inactive
SELECT * FROM users
WHERE NOT status = 'inactive';
```

### Combining AND, OR with Parentheses

```sql
-- Active users who are either admin or manager
SELECT * FROM users
WHERE status = 'active' AND (role = 'admin' OR role = 'manager');
```

**Parentheses matter!** Without them, the AND/OR precedence might give unexpected results.

```recall
Q: How do AND, OR, and NOT work in SQL WHERE clauses?
A: **AND** — both conditions must be true: `WHERE age > 18 AND status = 'active'`. **OR** — at least one must be true: `WHERE role = 'admin' OR role = 'manager'`. **NOT** — reverses a condition: `WHERE NOT status = 'inactive'`. Use **parentheses** to control precedence: `WHERE status = 'active' AND (role = 'admin' OR role = 'manager')`.
```

---

## LIKE — Pattern Matching

LIKE is used for searching text with patterns using wildcards:

| Wildcard | Meaning | Example |
|---|---|---|
| `%` | Any sequence of characters (including none) | `'%smith'` matches "John Smith", "Anna Smith" |
| `_` | Exactly one character | `'J_hn'` matches "John", "Jahn" |

### Examples

```sql
-- Names starting with 'J'
SELECT * FROM users WHERE name LIKE 'J%';

-- Names ending with 'son'
SELECT * FROM users WHERE name LIKE '%son';

-- Names containing 'an' anywhere
SELECT * FROM users WHERE name LIKE '%an%';

-- Emails from Gmail
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- Names that are exactly 4 characters
SELECT * FROM users WHERE name LIKE '____';

-- Names starting with 'J' and ending with 'n'
SELECT * FROM users WHERE name LIKE 'J%n';
```

### Case Sensitivity

In MySQL, LIKE is **case-insensitive** by default. `LIKE 'john'` matches "John", "JOHN", and "john". Use `LIKE BINARY` for case-sensitive matching.

---

## IN — Multiple Values

IN checks if a value matches any value in a list. It is a cleaner alternative to multiple OR conditions.

### Without IN (verbose)

```sql
SELECT * FROM users
WHERE role = 'admin' OR role = 'manager' OR role = 'editor';
```

### With IN (clean)

```sql
SELECT * FROM users
WHERE role IN ('admin', 'manager', 'editor');
```

### NOT IN

```sql
-- All users except admins and managers
SELECT * FROM users
WHERE role NOT IN ('admin', 'manager');
```

---

## BETWEEN — Range Queries

BETWEEN checks if a value falls within a range (inclusive on both ends).

```sql
-- Users aged 18 to 30 (inclusive)
SELECT * FROM users
WHERE age BETWEEN 18 AND 30;
```

This is equivalent to:
```sql
SELECT * FROM users
WHERE age >= 18 AND age <= 30;
```

### Date Ranges

```sql
-- Orders placed in January 2026
SELECT * FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31';
```

### NOT BETWEEN

```sql
-- Users NOT in the 18-30 age range
SELECT * FROM users
WHERE age NOT BETWEEN 18 AND 30;
```

```recall
Q: What is the difference between LIKE, IN, and BETWEEN in SQL?
A: **LIKE** — pattern matching with wildcards (`%` for any characters, `_` for one character): `WHERE name LIKE 'J%'`. **IN** — matches against a list of specific values: `WHERE role IN ('admin', 'manager')`. **BETWEEN** — matches within a range (inclusive): `WHERE age BETWEEN 18 AND 30`. Each solves a different filtering need.
```

---

## ORDER BY — Sorting Results

ORDER BY sorts the result set by one or more columns.

### Ascending (default)

```sql
-- Sort users by name A-Z
SELECT * FROM users ORDER BY name;

-- Explicitly ascending
SELECT * FROM users ORDER BY name ASC;
```

### Descending

```sql
-- Sort users by age, oldest first
SELECT * FROM users ORDER BY age DESC;
```

### Multiple Sort Columns

```sql
-- Sort by status (ascending), then by name (ascending) within each status
SELECT * FROM users ORDER BY status ASC, name ASC;
```

### Sort by Column Position

```sql
-- Sort by the 3rd column in the SELECT
SELECT name, email, age FROM users ORDER BY 3 DESC;
```

---

## LIMIT — Restricting Results

LIMIT restricts the number of rows returned. Essential for large tables.

```sql
-- Get the first 10 users
SELECT * FROM users LIMIT 10;

-- Get the 5 oldest users
SELECT * FROM users ORDER BY age DESC LIMIT 5;

-- Get users 11-20 (pagination: skip 10, take 10)
SELECT * FROM users LIMIT 10 OFFSET 10;
-- Or equivalently:
SELECT * FROM users LIMIT 10, 10;
```

### LIMIT for Testing

As a tester, LIMIT is invaluable:
- `LIMIT 1` — Quick check if data exists
- `LIMIT 100` — Sample data for testing
- `ORDER BY created_at DESC LIMIT 5` — See the 5 most recent records

---

## Aggregate Functions

Functions that operate on a set of rows and return a single value.

| Function | Purpose | Example |
|---|---|---|
| `COUNT()` | Count rows | `SELECT COUNT(*) FROM users;` |
| `SUM()` | Sum a column | `SELECT SUM(amount) FROM orders;` |
| `AVG()` | Average of a column | `SELECT AVG(age) FROM users;` |
| `MAX()` | Maximum value | `SELECT MAX(price) FROM products;` |
| `MIN()` | Minimum value | `SELECT MIN(created_at) FROM users;` |

### Examples for Testers

```sql
-- How many active users are there?
SELECT COUNT(*) FROM users WHERE status = 'active';

-- What is the total revenue from orders?
SELECT SUM(total_amount) FROM orders WHERE status = 'completed';

-- What is the average order value?
SELECT AVG(total_amount) FROM orders;

-- When was the last order placed?
SELECT MAX(order_date) FROM orders;

-- How many orders does each user have?
SELECT user_id, COUNT(*) as order_count
FROM orders
GROUP BY user_id;
```

### GROUP BY

GROUP BY groups rows that have the same values and is used with aggregate functions.

```sql
-- Count users by status
SELECT status, COUNT(*) as user_count
FROM users
GROUP BY status;
```

Result:

| status | user_count |
|---|---|
| active | 150 |
| inactive | 23 |
| suspended | 5 |

### HAVING — Filter Groups

HAVING is like WHERE, but for groups (used with GROUP BY).

```sql
-- Users who have placed more than 5 orders
SELECT user_id, COUNT(*) as order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5;
```

**Remember:** WHERE filters individual rows BEFORE grouping. HAVING filters groups AFTER grouping.

```recall
Q: What are the 5 main aggregate functions in SQL?
A: **COUNT()** — counts rows. **SUM()** — totals a numeric column. **AVG()** — calculates the average. **MAX()** — finds the maximum value. **MIN()** — finds the minimum value. Use with **GROUP BY** to aggregate per group: `SELECT status, COUNT(*) FROM users GROUP BY status;`. Use **HAVING** to filter groups: `HAVING COUNT(*) > 5`.
```

---

## Practical Testing Queries

Here are queries you would actually use as a tester:

### Verify a user was created after registration

```sql
SELECT id, email, name, status, created_at
FROM users
WHERE email = 'newuser@test.com'
AND created_at >= CURDATE();
```

### Check for duplicate emails (data integrity)

```sql
SELECT email, COUNT(*) as count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

### Find orders with incorrect totals

```sql
SELECT o.id, o.total_amount,
       SUM(oi.price * oi.quantity) as calculated_total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id
HAVING o.total_amount != SUM(oi.price * oi.quantity);
```

### Check for orphaned records

```sql
-- Orders where the user no longer exists
SELECT o.*
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
WHERE u.id IS NULL;
```

### Recent activity check

```sql
-- Last 10 orders placed today
SELECT * FROM orders
WHERE order_date = CURDATE()
ORDER BY created_at DESC
LIMIT 10;
```

---

## SQL Execution Order

SQL does not execute in the order you write it. The actual execution order is:

1. **FROM** — Which table(s)
2. **WHERE** — Filter rows
3. **GROUP BY** — Group rows
4. **HAVING** — Filter groups
5. **SELECT** — Choose columns
6. **ORDER BY** — Sort results
7. **LIMIT** — Restrict rows

This is why you cannot use a column alias (defined in SELECT) in the WHERE clause — WHERE executes before SELECT.

---

## Common Interview Questions

**Q: What is the difference between WHERE and HAVING?**
> WHERE filters individual rows before grouping. HAVING filters grouped results after aggregation. For example, `WHERE age > 25` filters users before any grouping. `HAVING COUNT(*) > 5` filters groups after counting.

**Q: Write a query to find the second highest salary.**
> `SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;`

**Q: What is the difference between DELETE and TRUNCATE?**
> DELETE removes specific rows and can use WHERE clause. It is logged and can be rolled back. TRUNCATE removes all rows from a table and cannot use WHERE. It is faster but cannot be rolled back.

**Q: How do you find duplicate records?**
> `SELECT column_name, COUNT(*) FROM table GROUP BY column_name HAVING COUNT(*) > 1;`

---

## Key Takeaways

1. **SELECT** is the most important SQL command for testers
2. **WHERE** filters rows; combine conditions with **AND, OR, NOT**
3. **LIKE** for patterns, **IN** for lists, **BETWEEN** for ranges
4. **ORDER BY** sorts results; **LIMIT** restricts row count
5. **Aggregate functions** (COUNT, SUM, AVG, MAX, MIN) with **GROUP BY** summarize data
6. SQL is a daily tool for testers — verifying data, investigating bugs, setting up test data

```recall
Q: Write a SQL query to find all active users whose name starts with 'J', ordered by age descending, showing only the first 5.
A: `SELECT * FROM users WHERE status = 'active' AND name LIKE 'J%' ORDER BY age DESC LIMIT 5;` — This combines WHERE (filter active + name pattern), ORDER BY (sort by age descending), and LIMIT (first 5 results).
```
