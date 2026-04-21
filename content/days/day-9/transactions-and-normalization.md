# Transactions, ACID Properties, and Normalization

Transactions keep your data safe when things go wrong. Normalization keeps your database design clean and efficient. Both are fundamental concepts that every tester should understand — they show up in interviews and help you write better test cases for data integrity.

---

## What Is a Transaction?

A transaction is a **group of SQL operations** that are treated as a single unit of work. Either **all of them succeed** or **none of them do**.

### The Classic Example: Bank Transfer

Imagine transferring $500 from Account A to Account B:

```sql
-- Step 1: Subtract $500 from Account A
UPDATE accounts SET balance = balance - 500 WHERE account_id = 'A';

-- Step 2: Add $500 to Account B
UPDATE accounts SET balance = balance + 500 WHERE account_id = 'B';
```

**What if the system crashes between Step 1 and Step 2?**
- Account A lost $500
- Account B never received it
- $500 has vanished!

Transactions prevent this disaster.

---

## Using Transactions: BEGIN, COMMIT, ROLLBACK

```sql
-- Start a transaction
BEGIN;  -- or START TRANSACTION; (MySQL)

-- Do your operations
UPDATE accounts SET balance = balance - 500 WHERE account_id = 'A';
UPDATE accounts SET balance = balance + 500 WHERE account_id = 'B';

-- If everything is good, make it permanent
COMMIT;

-- If something went wrong, undo everything
-- ROLLBACK;
```

### How It Works

| Command | What It Does |
|---------|-------------|
| `BEGIN` / `START TRANSACTION` | Starts a new transaction |
| `COMMIT` | Makes all changes permanent |
| `ROLLBACK` | Undoes all changes since BEGIN |

### Practical Example with Error Handling

```sql
BEGIN;

UPDATE inventory SET quantity = quantity - 1 WHERE product_id = 101;

-- Check if we went below zero
SELECT quantity FROM inventory WHERE product_id = 101;
-- If quantity < 0, something's wrong

ROLLBACK;  -- Undo the decrement

-- Or if everything is fine:
-- COMMIT;
```

### SAVEPOINT — Partial Rollback

```sql
BEGIN;

INSERT INTO orders (customer_id, total) VALUES (1, 100);
SAVEPOINT after_order;

INSERT INTO order_items (order_id, product_id, qty) VALUES (1, 101, 2);
-- Oops, wrong product! Roll back just this part
ROLLBACK TO after_order;

-- Fix and retry
INSERT INTO order_items (order_id, product_id, qty) VALUES (1, 102, 2);

COMMIT;  -- The order and the corrected item are saved
```

```recall
Q: What are BEGIN, COMMIT, and ROLLBACK? Give a practical example.
A: - **BEGIN** starts a transaction (groups multiple SQL operations together)
- **COMMIT** makes all changes in the transaction permanent
- **ROLLBACK** undoes all changes since the last BEGIN

Example (bank transfer):
```sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE account_id = 'A';
UPDATE accounts SET balance = balance + 500 WHERE account_id = 'B';
COMMIT; -- Both changes happen together, or neither does
```
```

---

## ACID Properties

ACID is a set of four properties that guarantee database transactions are reliable. This is a **very common interview question**.

### A — Atomicity

**"All or nothing."**

A transaction is a single, indivisible unit. Either all operations in the transaction succeed and are committed, or if any one fails, all are rolled back. There's no "half done" state.

**Real-world analogy:** Ordering food at a restaurant. You either get the full meal, or if the kitchen can't make one item, you get nothing and your money back.

**Testing implication:** If you're testing a feature that involves multiple database operations (like "create order + update inventory + send email"), verify that if one step fails, all previous steps are reversed.

### C — Consistency

**"Data always follows the rules."**

A transaction takes the database from one valid state to another valid state. All constraints (foreign keys, unique constraints, check constraints) must be satisfied after the transaction completes.

**Real-world analogy:** A bank's total money must be the same before and after a transfer. If Account A loses $500, Account B must gain $500.

**Testing implication:** After any transaction, verify that all database constraints are still satisfied. No orphaned records, no negative balances where they shouldn't be.

### I — Isolation

**"Transactions don't interfere with each other."**

Multiple transactions running at the same time behave as if they're running one after another. One transaction's intermediate (uncommitted) state is not visible to other transactions.

**Real-world analogy:** Two ATMs accessing the same account simultaneously. Each should see a consistent balance, not a half-updated one.

**Isolation levels (from least to most strict):**

| Level | Dirty Read | Non-Repeatable Read | Phantom Read |
|-------|-----------|-------------------|-------------|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | Prevented | Possible | Possible |
| REPEATABLE READ | Prevented | Prevented | Possible |
| SERIALIZABLE | Prevented | Prevented | Prevented |

Most databases default to READ COMMITTED or REPEATABLE READ.

### D — Durability

**"Once committed, it's permanent."**

Once a transaction is committed, the changes survive any subsequent failure — power outage, crash, etc. The data is safely written to disk (or equivalent permanent storage).

**Real-world analogy:** Once the bank confirms your transfer, it stays transferred even if their computers crash.

**Testing implication:** After committing data, restart the application/database and verify the data is still there.

```recall
Q: What are the ACID properties? Explain each in one sentence.
A: - **Atomicity:** All operations in a transaction succeed together or fail together — no partial execution.
- **Consistency:** Every transaction takes the database from one valid state to another, maintaining all constraints.
- **Isolation:** Concurrent transactions don't see each other's uncommitted changes.
- **Durability:** Once committed, changes are permanent and survive system failures.
```

---

## Database Normalization

Normalization is the process of **organizing your database tables** to reduce redundancy (duplicate data) and improve data integrity. It follows a set of "normal forms" — rules for structuring tables.

### Why Normalize?

Consider this denormalized (messy) table:

| order_id | customer_name | customer_email    | product    | price | quantity |
|----------|--------------|-------------------|------------|-------|----------|
| 1        | John Smith   | john@email.com    | Laptop     | 1000  | 1        |
| 2        | John Smith   | john@email.com    | Mouse      | 25    | 2        |
| 3        | Jane Doe     | jane@email.com    | Laptop     | 1000  | 1        |
| 4        | John Smith   | john.new@email.com| Keyboard   | 75    | 1        |

**Problems:**
1. **Redundancy:** "John Smith" and his email are repeated multiple times
2. **Update anomaly:** John's email changed — now row 4 has a different email than rows 1-2. Which is correct?
3. **Insert anomaly:** Can't add a new customer unless they have an order
4. **Delete anomaly:** If we delete order 3, we lose all info about Jane Doe

Normalization fixes all of these.

---

## First Normal Form (1NF)

**Rule:** Each cell must contain a **single value** (no lists, no repeating groups), and each row must be unique.

### Violates 1NF

| student_id | name  | courses              |
|-----------|-------|----------------------|
| 1         | Alice | Math, English, Science |
| 2         | Bob   | Math, History        |

The `courses` column has multiple values — this breaks 1NF.

### Fixed (1NF Compliant)

| student_id | name  | course  |
|-----------|-------|---------|
| 1         | Alice | Math    |
| 1         | Alice | English |
| 1         | Alice | Science |
| 2         | Bob   | Math    |
| 2         | Bob   | History |

Each cell has a single value. Now we can query, filter, and sort by course.

```recall
Q: What is First Normal Form (1NF)?
A: A table is in **1NF** when:
1. Each column contains only **atomic (single) values** — no lists or sets
2. Each row is **unique** (has a primary key)
3. No repeating groups of columns

Example violation: A `courses` column containing "Math, English, Science". Fix: create separate rows for each course.
```

---

## Second Normal Form (2NF)

**Rule:** Must be in 1NF, PLUS every non-key column must depend on the **entire** primary key (not just part of it).

2NF only matters when you have a **composite primary key** (a primary key made of multiple columns).

### Violates 2NF

Primary key: (student_id, course_id)

| student_id | course_id | student_name | course_name | grade |
|-----------|----------|-------------|------------|-------|
| 1         | 101      | Alice       | Math       | A     |
| 1         | 102      | Alice       | English    | B     |
| 2         | 101      | Bob         | Math       | C     |

- `student_name` depends only on `student_id` (not on course_id) — **partial dependency**
- `course_name` depends only on `course_id` (not on student_id) — **partial dependency**
- `grade` depends on both `student_id` AND `course_id` — this is fine

### Fixed (2NF Compliant)

**students table:**
| student_id | student_name |
|-----------|-------------|
| 1         | Alice       |
| 2         | Bob         |

**courses table:**
| course_id | course_name |
|----------|------------|
| 101      | Math       |
| 102      | English    |

**enrollments table:**
| student_id | course_id | grade |
|-----------|----------|-------|
| 1         | 101      | A     |
| 1         | 102      | B     |
| 2         | 101      | C     |

Now each non-key column depends on the entire primary key of its table.

---

## Third Normal Form (3NF)

**Rule:** Must be in 2NF, PLUS no non-key column should depend on another non-key column (no **transitive dependencies**).

### Violates 3NF

| emp_id | name    | department_id | dept_name   | dept_location |
|--------|---------|---------------|-------------|---------------|
| 1      | Alice   | 101           | Engineering | Building A    |
| 2      | Bob     | 102           | Marketing   | Building B    |

- `dept_name` depends on `department_id`, NOT on `emp_id`
- `dept_location` depends on `department_id` (through `dept_name`)
- These are **transitive dependencies**: emp_id → department_id → dept_name/dept_location

### Fixed (3NF Compliant)

**employees table:**
| emp_id | name  | department_id |
|--------|-------|---------------|
| 1      | Alice | 101           |
| 2      | Bob   | 102           |

**departments table:**
| department_id | dept_name   | dept_location |
|---------------|-------------|---------------|
| 101           | Engineering | Building A    |
| 102           | Marketing   | Building B    |

Now each non-key column in each table depends **only** on the primary key of that table.

```recall
Q: Explain 1NF, 2NF, and 3NF with a simple example each.
A: - **1NF:** No multi-valued columns. Fix: split "Math, English" into separate rows.
- **2NF:** (For composite keys) No partial dependencies. Fix: if `student_name` depends only on `student_id` (not on the full key `student_id + course_id`), move it to a separate `students` table.
- **3NF:** No transitive dependencies. Fix: if `dept_name` depends on `department_id` (not directly on `emp_id`), move department info to a separate `departments` table.
```

---

## Normalization Summary

| Normal Form | Rule | What It Eliminates |
|-------------|------|--------------------|
| 1NF | Atomic values, unique rows | Repeating groups, multi-valued cells |
| 2NF | 1NF + no partial dependencies | Columns depending on part of a composite key |
| 3NF | 2NF + no transitive dependencies | Non-key columns depending on other non-key columns |

### When to Denormalize

Sometimes you **intentionally** break normalization for performance:
- **Reporting tables:** Pre-join data for faster reads
- **Caching tables:** Store calculated values to avoid repeated computation
- **Read-heavy systems:** When query speed matters more than storage efficiency

This is called **denormalization** — it's a conscious design choice, not a mistake.

---

## Stored Procedures — Introduction

A stored procedure is a **saved set of SQL statements** that you can execute by calling its name. Think of it as a function or method, but for SQL.

### Why Stored Procedures?

1. **Reusability** — write once, call many times
2. **Security** — grant permission to execute a procedure without exposing tables
3. **Performance** — the database pre-compiles the execution plan
4. **Consistency** — ensure business logic is executed the same way every time

### Basic Syntax (MySQL)

```sql
-- Create a stored procedure
DELIMITER //
CREATE PROCEDURE GetEmployeesByDepartment(IN dept_id INT)
BEGIN
    SELECT name, salary
    FROM employees
    WHERE department_id = dept_id
    ORDER BY salary DESC;
END //
DELIMITER ;

-- Call the stored procedure
CALL GetEmployeesByDepartment(101);
```

### Stored Procedure with Output

```sql
DELIMITER //
CREATE PROCEDURE GetDepartmentStats(
    IN dept_id INT,
    OUT emp_count INT,
    OUT avg_salary DECIMAL(10,2)
)
BEGIN
    SELECT COUNT(*), AVG(salary)
    INTO emp_count, avg_salary
    FROM employees
    WHERE department_id = dept_id;
END //
DELIMITER ;

-- Call it
CALL GetDepartmentStats(101, @count, @avg);
SELECT @count, @avg;
```

### Why Testers Should Know About Stored Procedures

- **Data setup:** Stored procedures can create test data quickly
- **Validation:** You might need to verify that a stored procedure produces correct results
- **Bug investigation:** Some business logic lives in stored procedures, not application code
- **Performance testing:** Stored procedures can be benchmarked independently

```recall
Q: What is a stored procedure and why is it useful?
A: A **stored procedure** is a named, saved set of SQL statements that can be executed by calling its name (like a function). Benefits:
1. **Reusability** — define once, call many times with different parameters
2. **Security** — users can execute procedures without direct table access
3. **Performance** — database pre-compiles the execution plan
4. **Consistency** — business logic runs the same way every time
```

---

## Common Interview Questions

### Q1: "What are ACID properties?"

**Answer:** ACID stands for Atomicity (all or nothing), Consistency (data follows rules), Isolation (transactions don't interfere), Durability (committed changes are permanent). They guarantee reliable database transactions.

### Q2: "What is normalization and why is it important?"

**Answer:** Normalization is the process of organizing database tables to reduce redundancy and prevent data anomalies. It follows normal forms (1NF, 2NF, 3NF) that progressively eliminate different types of data dependencies. It's important because it prevents update, insert, and delete anomalies.

### Q3: "What is the difference between 2NF and 3NF?"

**Answer:** 2NF eliminates partial dependencies — where a column depends on only part of a composite primary key. 3NF eliminates transitive dependencies — where a non-key column depends on another non-key column rather than directly on the primary key.

### Q4: "When would you use a transaction?"

**Answer:** Whenever multiple related database operations must succeed or fail together. Classic example: transferring money between accounts — the debit and credit must both happen or neither should. Also for order processing, batch updates, and any operation where partial completion would leave data in an inconsistent state.

---

## Key Takeaways for Interviews

1. **Transactions** group operations into all-or-nothing units using BEGIN/COMMIT/ROLLBACK
2. **ACID** = Atomicity, Consistency, Isolation, Durability — memorize this
3. **1NF** = atomic values, no repeating groups
4. **2NF** = no partial dependencies on composite keys
5. **3NF** = no transitive dependencies (non-key depending on non-key)
6. Normalization prevents anomalies; denormalization improves read performance
7. **Stored procedures** are saved SQL functions — know they exist and why they're useful
8. Testers should understand transactions to write data integrity test cases
