# Data Types and Operators

Understanding MySQL data types is important for testers because it helps you understand how data is stored, what values are valid, and what errors might occur. This topic also covers operators, NULL handling, and DISTINCT — all common in SQL interview questions.

---

## MySQL Data Types

### Numeric Types

| Type | Description | Range | Example Use |
|---|---|---|---|
| **TINYINT** | Very small integer | -128 to 127 (or 0 to 255 unsigned) | Boolean flags (0 or 1) |
| **SMALLINT** | Small integer | -32,768 to 32,767 | Small counts |
| **INT** | Standard integer | -2.1 billion to 2.1 billion | User IDs, counts |
| **BIGINT** | Large integer | -9.2 quintillion to 9.2 quintillion | Large IDs, timestamps |
| **DECIMAL(M,D)** | Exact decimal | Configurable | Money: `DECIMAL(10,2)` = up to 99,999,999.99 |
| **FLOAT** | Approximate decimal (4 bytes) | ~7 digits precision | Scientific data |
| **DOUBLE** | Approximate decimal (8 bytes) | ~15 digits precision | Scientific data |

### Key Insight for Testers

**Never use FLOAT or DOUBLE for money!** Use DECIMAL. Floating-point math can produce rounding errors:

```sql
-- FLOAT problem
SELECT 0.1 + 0.2;  -- Might return 0.30000000000000004

-- DECIMAL is exact
SELECT CAST(0.1 AS DECIMAL(10,2)) + CAST(0.2 AS DECIMAL(10,2));  -- Returns 0.30
```

This is a real source of bugs. If you see money stored as FLOAT, that is a defect worth reporting.

### String Types

| Type | Description | Max Length | Example Use |
|---|---|---|---|
| **CHAR(N)** | Fixed-length string | 255 characters | Country codes: `CHAR(2)` |
| **VARCHAR(N)** | Variable-length string | 65,535 characters | Names, emails, titles |
| **TEXT** | Long text | 65,535 characters | Comments, descriptions |
| **MEDIUMTEXT** | Medium-long text | 16 MB | Blog posts, articles |
| **LONGTEXT** | Very long text | 4 GB | Large documents |
| **ENUM** | One value from a list | N/A | Status: `ENUM('active','inactive')` |

### CHAR vs VARCHAR

| Aspect | CHAR(10) | VARCHAR(10) |
|---|---|---|
| **Storage** | Always uses 10 bytes | Uses only what is needed + 1-2 bytes overhead |
| **"Hi" stored as** | "Hi        " (padded with spaces) | "Hi" (no padding) |
| **Best for** | Fixed-length data (country codes, zip codes) | Variable-length data (names, emails) |
| **Performance** | Slightly faster for fixed-length | More space-efficient |

### Date and Time Types

| Type | Format | Example | Use |
|---|---|---|---|
| **DATE** | YYYY-MM-DD | '2026-04-21' | Birthdates, order dates |
| **TIME** | HH:MM:SS | '14:30:00' | Durations, schedules |
| **DATETIME** | YYYY-MM-DD HH:MM:SS | '2026-04-21 14:30:00' | Timestamps with date + time |
| **TIMESTAMP** | YYYY-MM-DD HH:MM:SS | '2026-04-21 14:30:00' | Auto-updated timestamps |
| **YEAR** | YYYY | '2026' | Year-only data |

### DATETIME vs TIMESTAMP

| Aspect | DATETIME | TIMESTAMP |
|---|---|---|
| **Range** | 1000-01-01 to 9999-12-31 | 1970-01-01 to 2038-01-19 |
| **Storage** | 8 bytes | 4 bytes |
| **Timezone** | Stored as-is (no conversion) | Stored as UTC, converted to local on retrieval |
| **Auto-update** | No (unless configured) | Can auto-update on row modification |
| **Best for** | Birth dates, historical dates | created_at, updated_at columns |

### Boolean Type

MySQL does not have a native BOOLEAN. It uses **TINYINT(1)** where:
- **0** = FALSE
- **1** = TRUE

```sql
-- These are equivalent in MySQL
CREATE TABLE settings (is_active BOOLEAN DEFAULT TRUE);
CREATE TABLE settings (is_active TINYINT(1) DEFAULT 1);
```

```recall
Q: Why should you never use FLOAT for money in MySQL?
A: FLOAT and DOUBLE are **approximate** decimal types that can produce **rounding errors** (e.g., 0.1 + 0.2 = 0.30000000000000004). For money, always use **DECIMAL(M,D)** which stores exact values. `DECIMAL(10,2)` stores up to 99,999,999.99 with **exact precision**. If you see money stored as FLOAT in a database, report it as a defect.
```

---

## Operators

### Arithmetic Operators

| Operator | Description | Example | Result |
|---|---|---|---|
| `+` | Addition | `SELECT 10 + 5;` | 15 |
| `-` | Subtraction | `SELECT 10 - 5;` | 5 |
| `*` | Multiplication | `SELECT 10 * 5;` | 50 |
| `/` | Division | `SELECT 10 / 3;` | 3.3333 |
| `%` or `MOD` | Modulus (remainder) | `SELECT 10 % 3;` | 1 |
| `DIV` | Integer division | `SELECT 10 DIV 3;` | 3 |

### Using Arithmetic in Queries

```sql
-- Calculate order total with tax
SELECT id, total_amount, total_amount * 1.08 AS total_with_tax
FROM orders;

-- Calculate discount
SELECT id, price, price * 0.9 AS discounted_price
FROM products;

-- Calculate age from birth date
SELECT name, TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) AS age
FROM users;
```

### Comparison Operators

| Operator | Meaning | Example |
|---|---|---|
| `=` | Equal | `WHERE status = 'active'` |
| `!=` or `<>` | Not equal | `WHERE status != 'inactive'` |
| `>` | Greater than | `WHERE price > 100` |
| `<` | Less than | `WHERE age < 18` |
| `>=` | Greater than or equal | `WHERE rating >= 4.0` |
| `<=` | Less than or equal | `WHERE stock <= 10` |

### Logical Operators

| Operator | Description | Example |
|---|---|---|
| `AND` | Both true | `WHERE age > 18 AND status = 'active'` |
| `OR` | At least one true | `WHERE role = 'admin' OR role = 'super_admin'` |
| `NOT` | Reverses condition | `WHERE NOT status = 'inactive'` |
| `IN` | Matches any in a list | `WHERE status IN ('active', 'pending')` |
| `BETWEEN` | Within a range | `WHERE age BETWEEN 18 AND 65` |
| `LIKE` | Pattern matching | `WHERE name LIKE 'J%'` |
| `IS NULL` | Checks for NULL | `WHERE deleted_at IS NULL` |
| `IS NOT NULL` | Checks for non-NULL | `WHERE email IS NOT NULL` |
| `EXISTS` | Subquery returns rows | `WHERE EXISTS (SELECT ...)` |

---

## NULL Handling

NULL is one of the most misunderstood concepts in SQL. NULL means **"unknown" or "missing"** — it is NOT the same as zero, empty string, or false.

### NULL Rules

1. **NULL is not equal to anything**, not even itself
2. **Any operation with NULL returns NULL**: `5 + NULL = NULL`
3. **NULL comparisons use IS NULL / IS NOT NULL**, not = or !=

### Common Mistakes

```sql
-- WRONG: This will NOT find NULLs
SELECT * FROM users WHERE phone = NULL;      -- Returns nothing!
SELECT * FROM users WHERE phone != NULL;     -- Returns nothing!

-- CORRECT: Use IS NULL / IS NOT NULL
SELECT * FROM users WHERE phone IS NULL;     -- Finds rows where phone is missing
SELECT * FROM users WHERE phone IS NOT NULL; -- Finds rows where phone has a value
```

### NULL in Comparisons

```sql
-- NULL = NULL → NULL (not true!)
SELECT NULL = NULL;      -- Returns NULL
SELECT NULL != NULL;     -- Returns NULL

-- IS NULL works correctly
SELECT NULL IS NULL;     -- Returns 1 (TRUE)
```

### NULL in Aggregate Functions

```sql
-- COUNT(*) counts all rows including NULLs
-- COUNT(column) ignores NULLs
SELECT COUNT(*) FROM users;          -- Counts all rows (e.g., 100)
SELECT COUNT(phone) FROM users;      -- Counts rows where phone is NOT NULL (e.g., 75)

-- SUM, AVG, MAX, MIN all ignore NULLs
SELECT AVG(age) FROM users;          -- Average of non-NULL ages only
```

### COALESCE — Replace NULL with a Default

```sql
-- If phone is NULL, show 'Not provided'
SELECT name, COALESCE(phone, 'Not provided') AS phone FROM users;

-- If discount is NULL, use 0
SELECT product_name, price * (1 - COALESCE(discount, 0) / 100) AS final_price
FROM products;
```

### IFNULL (MySQL-specific)

```sql
-- Similar to COALESCE but for two values
SELECT name, IFNULL(phone, 'N/A') AS phone FROM users;
```

```recall
Q: How do you check for NULL values in SQL? Why can't you use = NULL?
A: Use **IS NULL** and **IS NOT NULL** — never use `= NULL` or `!= NULL`. This is because NULL represents "unknown," and comparing anything to unknown yields unknown (NULL), not TRUE or FALSE. `WHERE phone = NULL` returns **no rows**. `WHERE phone IS NULL` correctly returns rows where phone is missing. Use **COALESCE(column, default)** to replace NULL with a value.
```

---

## DISTINCT — Removing Duplicates

DISTINCT returns only unique values from a query result.

### Syntax

```sql
SELECT DISTINCT column_name FROM table_name;
```

### Examples

```sql
-- List all unique statuses
SELECT DISTINCT status FROM users;
-- Result: active, inactive, suspended

-- List all unique cities
SELECT DISTINCT city FROM users;

-- Count unique statuses
SELECT COUNT(DISTINCT status) FROM users;
-- Result: 3

-- Distinct combination of columns
SELECT DISTINCT city, status FROM users;
-- Returns unique city+status pairs
```

### DISTINCT for Testing

```sql
-- Check if there are unexpected status values
SELECT DISTINCT status FROM orders;
-- Expected: pending, confirmed, shipped, delivered, cancelled
-- If you see 'PENDING' or 'Pending' — data inconsistency bug!

-- Check for unexpected user roles
SELECT DISTINCT role FROM users;

-- Find all unique error codes in logs
SELECT DISTINCT error_code FROM error_logs WHERE created_at >= CURDATE();
```

```recall
Q: What does DISTINCT do in SQL and when would a tester use it?
A: DISTINCT removes **duplicate values** from query results. `SELECT DISTINCT status FROM users;` returns each status only once. Testers use it to: check for **unexpected values** (data inconsistency), verify **allowed values** in enum-like columns, count **unique entries** (`COUNT(DISTINCT column)`), and find **data quality issues** (e.g., 'Active' vs 'active' vs 'ACTIVE').
```

---

## String Functions

Useful for data validation and test queries:

| Function | Purpose | Example | Result |
|---|---|---|---|
| `UPPER()` | Convert to uppercase | `SELECT UPPER('hello');` | 'HELLO' |
| `LOWER()` | Convert to lowercase | `SELECT LOWER('Hello');` | 'hello' |
| `LENGTH()` | String length | `SELECT LENGTH('hello');` | 5 |
| `TRIM()` | Remove leading/trailing spaces | `SELECT TRIM('  hi  ');` | 'hi' |
| `SUBSTRING()` | Extract part of string | `SELECT SUBSTRING('hello', 1, 3);` | 'hel' |
| `CONCAT()` | Join strings | `SELECT CONCAT('John', ' ', 'Doe');` | 'John Doe' |
| `REPLACE()` | Replace text | `SELECT REPLACE('hello', 'l', 'r');` | 'herro' |
| `LEFT()` | First N characters | `SELECT LEFT('hello', 3);` | 'hel' |
| `RIGHT()` | Last N characters | `SELECT RIGHT('hello', 3);` | 'llo' |

### Testing Use Cases

```sql
-- Find emails with leading/trailing spaces (data quality issue)
SELECT * FROM users WHERE email != TRIM(email);

-- Find names that are stored inconsistently
SELECT DISTINCT LOWER(status) as normalized_status
FROM users;

-- Check for very long inputs (potential injection attempts)
SELECT * FROM users WHERE LENGTH(name) > 200;
```

---

## Date Functions

| Function | Purpose | Example | Result |
|---|---|---|---|
| `NOW()` | Current date and time | `SELECT NOW();` | '2026-04-21 14:30:00' |
| `CURDATE()` | Current date | `SELECT CURDATE();` | '2026-04-21' |
| `CURTIME()` | Current time | `SELECT CURTIME();` | '14:30:00' |
| `DATE()` | Extract date part | `SELECT DATE(NOW());` | '2026-04-21' |
| `YEAR()` | Extract year | `SELECT YEAR(NOW());` | 2026 |
| `MONTH()` | Extract month | `SELECT MONTH(NOW());` | 4 |
| `DAY()` | Extract day | `SELECT DAY(NOW());` | 21 |
| `DATEDIFF()` | Days between dates | `SELECT DATEDIFF('2026-04-21', '2026-04-01');` | 20 |
| `DATE_ADD()` | Add interval | `SELECT DATE_ADD(NOW(), INTERVAL 7 DAY);` | 7 days from now |
| `DATE_SUB()` | Subtract interval | `SELECT DATE_SUB(NOW(), INTERVAL 1 MONTH);` | 1 month ago |

### Testing Use Cases

```sql
-- Find records created today
SELECT * FROM orders WHERE DATE(created_at) = CURDATE();

-- Find subscriptions expiring in the next 7 days
SELECT * FROM subscriptions
WHERE end_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY);

-- Calculate how many days an order has been pending
SELECT id, DATEDIFF(CURDATE(), order_date) AS days_pending
FROM orders
WHERE status = 'pending';

-- Find users who haven't logged in for 90 days
SELECT * FROM users
WHERE last_login < DATE_SUB(CURDATE(), INTERVAL 90 DAY);
```

---

## Type Casting

Convert between data types:

```sql
-- String to integer
SELECT CAST('42' AS UNSIGNED);

-- String to date
SELECT CAST('2026-04-21' AS DATE);

-- Number to string
SELECT CAST(42 AS CHAR);

-- Decimal precision
SELECT CAST(3.14159 AS DECIMAL(5,2));  -- Returns 3.14
```

---

## Common Interview Questions

**Q: What is the difference between CHAR and VARCHAR?**
> CHAR is fixed-length — CHAR(10) always uses 10 bytes, padding shorter strings with spaces. VARCHAR is variable-length — it uses only the space needed plus 1-2 bytes overhead. Use CHAR for fixed-length data like country codes (CHAR(2)). Use VARCHAR for variable-length data like names and emails.

**Q: What is NULL in SQL? Is NULL equal to 0 or empty string?**
> NULL means "unknown" or "missing data." It is NOT the same as 0, empty string, or false. NULL is not equal to anything, not even itself (NULL = NULL is NULL, not TRUE). Use IS NULL and IS NOT NULL to check for NULL values.

**Q: What is the difference between COUNT(*) and COUNT(column)?**
> COUNT(*) counts all rows including rows with NULLs. COUNT(column) counts only rows where that specific column is NOT NULL. If a table has 100 rows but 20 have NULL emails, COUNT(*) returns 100 but COUNT(email) returns 80.

**Q: What data type would you use for storing prices?**
> DECIMAL(10,2) — never FLOAT or DOUBLE. DECIMAL stores exact values while FLOAT/DOUBLE can produce rounding errors. DECIMAL(10,2) stores up to 99,999,999.99 with exact precision.

**Q: How do you find records with trailing spaces in a column?**
> `SELECT * FROM users WHERE name != TRIM(name);` — This compares the original value with the trimmed version. If they differ, there are leading or trailing spaces.

---

## Key Takeaways

1. Use **DECIMAL for money** — never FLOAT/DOUBLE
2. **NULL means unknown** — use IS NULL / IS NOT NULL, never `= NULL`
3. **CHAR** is fixed-length; **VARCHAR** is variable-length
4. **DATETIME** stores date+time; **TIMESTAMP** auto-converts timezones
5. **DISTINCT** removes duplicates — useful for finding data inconsistencies
6. **COALESCE** replaces NULL with a default value
7. String and date functions are essential for data validation queries

```recall
Q: What is the difference between DATETIME and TIMESTAMP in MySQL?
A: **DATETIME** stores date+time as-is (no timezone conversion), has a wide range (1000-9999), uses 8 bytes. **TIMESTAMP** stores in UTC and converts to local timezone on retrieval, has a limited range (1970-2038), uses 4 bytes, and can auto-update. Use TIMESTAMP for **created_at/updated_at** columns; use DATETIME for **birth dates and historical dates**.
```
