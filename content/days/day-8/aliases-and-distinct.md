# Aliases, DISTINCT, and Introduction to Subqueries

Aliases make your queries readable. DISTINCT removes duplicates. Subqueries let you nest one query inside another. These are everyday tools that show up in almost every real SQL query you'll write or read.

---

## Table Aliases

A table alias gives a table a short nickname that you use throughout the query. You've already seen this in our JOIN examples.

### Why Use Table Aliases?

1. **Shorter queries** — instead of typing `employees.name`, you write `e.name`
2. **Required for Self JOINs** — you can't join a table to itself without aliases
3. **Clarity in complex queries** — when joining 3-4 tables, aliases prevent confusion

### Syntax

```sql
-- Using AS keyword (explicit)
SELECT e.name, e.salary
FROM employees AS e;

-- Without AS keyword (implicit — equally valid)
SELECT e.name, e.salary
FROM employees e;
```

Both are identical. Most developers skip the `AS` for table aliases (but keep it for column aliases for clarity).

### Multi-Table Example

```sql
SELECT 
    e.name AS employee_name,
    d.dept_name AS department,
    m.name AS manager_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id
LEFT JOIN employees m ON e.manager_id = m.emp_id;
```

Without aliases, this would be:

```sql
SELECT 
    employees.name AS employee_name,
    departments.dept_name AS department,
    managers.name AS manager_name    -- can't do this without alias!
FROM employees
LEFT JOIN departments ON employees.department_id = departments.dept_id
LEFT JOIN employees AS managers ON employees.manager_id = managers.emp_id;
```

The aliased version is much cleaner.

### Common Alias Conventions

| Table Name     | Common Alias |
|---------------|-------------|
| employees      | e           |
| departments    | d, dept     |
| orders         | o, ord      |
| customers      | c, cust     |
| products       | p, prod     |
| order_items    | oi          |

**Tip:** Use meaningful single letters or short abbreviations. Avoid confusing aliases like `x`, `y`, `z` unless the query is very simple.

---

## Column Aliases

Column aliases rename the columns in your result set. They're especially important when using expressions or aggregate functions.

### Syntax

```sql
-- With AS keyword (recommended for column aliases)
SELECT name AS employee_name, salary AS annual_salary
FROM employees;

-- Without AS (works, but less readable for columns)
SELECT name employee_name, salary annual_salary
FROM employees;
```

### When Column Aliases Are Essential

**1. Calculated columns:**

```sql
SELECT 
    name,
    salary AS annual_salary,
    salary / 12 AS monthly_salary,
    salary * 1.1 AS salary_after_raise
FROM employees;
```

Without aliases, the calculated columns would show up as `salary / 12` and `salary * 1.1` — ugly and confusing.

**2. Aggregate functions:**

```sql
SELECT 
    department_id,
    COUNT(*) AS headcount,           -- Without alias: "count"
    AVG(salary) AS average_salary    -- Without alias: "avg"
FROM employees
GROUP BY department_id;
```

**3. Making results self-documenting:**

```sql
SELECT 
    CONCAT(first_name, ' ', last_name) AS full_name,
    DATEDIFF(CURDATE(), hire_date) AS days_employed,
    CASE 
        WHEN salary > 75000 THEN 'Senior'
        WHEN salary > 60000 THEN 'Mid'
        ELSE 'Junior'
    END AS salary_band
FROM employees;
```

```recall
Q: What are table aliases and column aliases in SQL? Why are they useful?
A: **Table aliases** give tables short nicknames (e.g., `FROM employees e`) to make queries shorter and are required for Self JOINs.

**Column aliases** rename output columns (e.g., `salary / 12 AS monthly_salary`) to make results readable, especially for calculated fields and aggregates.

Both use the `AS` keyword, though it's optional. Convention: skip `AS` for table aliases, keep it for column aliases.
```

---

## DISTINCT — Removing Duplicates

DISTINCT removes duplicate rows from your result set. It's like saying "show me each unique value only once."

### Basic Usage

```sql
-- All department_id values (with duplicates)
SELECT department_id FROM employees;
-- Result: 101, 102, 101, 103, NULL, 101

-- Unique department_id values only
SELECT DISTINCT department_id FROM employees;
-- Result: 101, 102, 103, NULL
```

### DISTINCT on Multiple Columns

When you use DISTINCT with multiple columns, it removes rows where the **combination** of all selected columns is duplicated.

```sql
-- Unique combinations of department and salary band
SELECT DISTINCT department_id, 
    CASE WHEN salary > 70000 THEN 'High' ELSE 'Normal' END AS band
FROM employees;
```

### DISTINCT vs GROUP BY

They can sometimes produce similar results:

```sql
-- These two queries give the same result:
SELECT DISTINCT department_id FROM employees;

SELECT department_id FROM employees GROUP BY department_id;
```

**When to use which?**
- Use **DISTINCT** when you just want unique values without any calculations
- Use **GROUP BY** when you need aggregate functions (COUNT, SUM, AVG, etc.)

### COUNT with DISTINCT

```sql
-- How many unique departments have employees?
SELECT COUNT(DISTINCT department_id) AS unique_departments
FROM employees;
-- Result: 3
```

### Common Pitfalls

**1. DISTINCT applies to the entire row, not just the first column:**

```sql
-- This does NOT give distinct names with any salary
-- It gives rows where the (name, salary) COMBINATION is unique
SELECT DISTINCT name, salary FROM employees;
```

**2. Performance concern:**

DISTINCT requires the database to sort and compare all rows. On large tables with millions of rows, it can be slow. Use it when needed, but don't sprinkle it everywhere "just in case."

```recall
Q: What does DISTINCT do, and how does it differ from GROUP BY?
A: **DISTINCT** removes duplicate rows from the result set. It works on the full row (all selected columns together).

**GROUP BY** also removes duplicates but is designed for use with aggregate functions (COUNT, SUM, etc.).

Use DISTINCT for simple deduplication. Use GROUP BY when you need calculations per group.
```

---

## Introduction to Subqueries

A subquery (also called an **inner query** or **nested query**) is a query inside another query. Think of it as asking SQL a question within a question.

### Why Subqueries?

Sometimes you need the result of one query to run another query. For example:
- "Show me employees who earn more than the **average salary**" — you need to calculate the average first
- "Find the department with the **most employees**" — you need to count per department first

### Subquery in WHERE Clause (Most Common)

```sql
-- Find employees who earn more than the average salary
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

**How it works:**
1. The inner query `(SELECT AVG(salary) FROM employees)` runs first → returns 68333.33
2. The outer query becomes: `WHERE salary > 68333.33`
3. Result: Alice (70000), Charlie (80000), Diana (72000)

### Subquery with IN

```sql
-- Find employees in departments located in Building A
SELECT name, department_id
FROM employees
WHERE department_id IN (
    SELECT dept_id 
    FROM departments 
    WHERE location = 'Building A'
);
```

**How it works:**
1. Inner query returns dept_ids in Building A → (101, 105)
2. Outer query finds employees with department_id IN (101, 105)
3. Result: Alice, Charlie, Frank (all in dept 101)

### Subquery in SELECT Clause

```sql
-- Show each employee with the company average for comparison
SELECT 
    name,
    salary,
    (SELECT AVG(salary) FROM employees) AS company_avg,
    salary - (SELECT AVG(salary) FROM employees) AS diff_from_avg
FROM employees;
```

| name    | salary | company_avg | diff_from_avg |
|---------|--------|-------------|---------------|
| Alice   | 70000  | 68333.33    | 1666.67       |
| Bob     | 65000  | 68333.33    | -3333.33      |
| Charlie | 80000  | 68333.33    | 11666.67      |
| ...     | ...    | ...         | ...           |

### Subquery in FROM Clause (Derived Table)

```sql
-- Find the department with the highest average salary
SELECT dept_stats.department_id, dept_stats.avg_salary
FROM (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
) AS dept_stats
ORDER BY dept_stats.avg_salary DESC
LIMIT 1;
```

The subquery creates a temporary "table" (`dept_stats`) that the outer query can reference.

### Types of Subqueries

| Type | Returns | Example |
|------|---------|---------|
| **Scalar** | Single value | `(SELECT AVG(salary) FROM employees)` |
| **Row** | Single row | `(SELECT name, salary FROM employees WHERE emp_id = 1)` |
| **Table** | Multiple rows/columns | `(SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id)` |

```recall
Q: What is a subquery? List the three places you can use one.
A: A **subquery** is a query nested inside another query. It runs first, and its result is used by the outer query.

Three places to use subqueries:
1. **WHERE clause** — `WHERE salary > (SELECT AVG(salary) FROM employees)`
2. **SELECT clause** — `SELECT name, (SELECT COUNT(*) FROM orders WHERE ...) AS order_count`
3. **FROM clause** — `FROM (SELECT ... GROUP BY ...) AS derived_table`
```

---

## Subquery vs JOIN — When to Use Which

Sometimes a subquery and a JOIN can solve the same problem. Here's the same question solved both ways:

**"Find employees in the Engineering department"**

```sql
-- Using a subquery
SELECT name FROM employees
WHERE department_id = (
    SELECT dept_id FROM departments WHERE dept_name = 'Engineering'
);

-- Using a JOIN
SELECT e.name 
FROM employees e
JOIN departments d ON e.department_id = d.dept_id
WHERE d.dept_name = 'Engineering';
```

### General Guidelines

| Use Subquery When | Use JOIN When |
|-------------------|---------------|
| You only need data from one table in the result | You need columns from multiple tables |
| The subquery runs once (non-correlated) | You need to combine large datasets |
| The logic is more readable as a subquery | Performance matters (JOINs are often faster) |

**Interview tip:** If asked "subquery or JOIN?" say: "It depends on the situation. JOINs are generally faster for large datasets because the optimizer handles them better. Subqueries can be more readable for simple lookups. I'd use EXPLAIN to compare both approaches."

---

## EXISTS — A Special Subquery Operator

`EXISTS` checks if a subquery returns **any rows at all**. It doesn't care about the values — only whether rows exist.

```sql
-- Find departments that have at least one employee
SELECT dept_name
FROM departments d
WHERE EXISTS (
    SELECT 1 FROM employees e WHERE e.department_id = d.dept_id
);
```

This is often faster than `IN` for large datasets because EXISTS stops as soon as it finds one match.

```recall
Q: What is the difference between using IN and EXISTS with a subquery?
A: - **IN** compares a value against a list returned by the subquery. It gets the full list first, then checks each value.
- **EXISTS** checks if the subquery returns **any rows at all**. It stops searching as soon as it finds one match.

**EXISTS** is generally faster for large datasets because it short-circuits. Use **IN** when the subquery returns a small list of values.
```

---

## Common Interview Questions

### Q1: "What is a subquery?"
**Answer:** A query nested inside another query. The inner query runs first, and its result is used by the outer query. Subqueries can appear in WHERE, SELECT, FROM, and HAVING clauses.

### Q2: "When would you use DISTINCT?"
**Answer:** When I need to eliminate duplicate rows from the result set. For example, to find all unique department IDs: `SELECT DISTINCT department_id FROM employees`. But I'd prefer GROUP BY if I also need aggregate calculations.

### Q3: "Why use aliases?"
**Answer:** Table aliases make queries shorter and more readable, especially with JOINs. Column aliases give meaningful names to calculated fields and aggregates. Table aliases are required for Self JOINs.

---

## Key Takeaways for Interviews

1. **Table aliases** — short nicknames for tables; required for Self JOINs
2. **Column aliases** — rename output columns; use `AS` for clarity
3. **DISTINCT** removes duplicate rows; applies to the full row, not just one column
4. **Subqueries** can go in WHERE, SELECT, or FROM clauses
5. Three subquery types: **scalar** (one value), **row** (one row), **table** (multiple rows)
6. **EXISTS** is often faster than IN for large subqueries
7. JOINs are generally preferred over subqueries for performance, but subqueries can be more readable
