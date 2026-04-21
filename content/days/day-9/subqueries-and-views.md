# Subqueries, Views, and Common Table Expressions (CTEs)

**Main:** true

Now that you know the basics of subqueries, let's go deeper. We'll cover correlated subqueries (the tricky ones), Views (saved queries), and CTEs (the modern way to write complex queries). These are intermediate-to-advanced SQL skills that interviewers love to test.

---

## Quick Recap: Non-Correlated Subqueries

A **non-correlated subquery** is independent — it runs once, produces a result, and the outer query uses that result.

```sql
-- "Find employees earning above average"
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

The inner query runs once, returns 68333.33, and the outer query uses it. Simple.

---

## Correlated Subqueries — The Tricky Ones

A **correlated subquery** references a column from the outer query. This means it runs **once for each row** in the outer query. Think of it like a nested loop — for every row the outer query processes, the inner query runs again with that row's data.

### Example: Employees Who Earn More Than Their Department Average

```sql
SELECT e.name, e.salary, e.department_id
FROM employees e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM employees e2
    WHERE e2.department_id = e.department_id  -- References outer query!
);
```

**How it works step by step:**
1. Outer query picks Alice (department_id = 101, salary = 70000)
2. Inner query calculates: AVG salary where department_id = 101 → (70000 + 80000 + 68000) / 3 = 72666.67
3. Is 70000 > 72666.67? No. Alice is excluded.
4. Outer query picks Bob (department_id = 102, salary = 65000)
5. Inner query calculates: AVG salary where department_id = 102 → 65000 / 1 = 65000
6. Is 65000 > 65000? No. Bob is excluded.
7. Outer query picks Charlie (department_id = 101, salary = 80000)
8. Inner query calculates: AVG where dept 101 → 72666.67
9. Is 80000 > 72666.67? Yes! Charlie is included.
10. ...and so on for every row.

### Performance Warning

Correlated subqueries can be **slow** because they run the inner query for every single row. On a table with 100,000 rows, the inner query runs 100,000 times. Often, a JOIN or CTE can solve the same problem more efficiently.

```recall
Q: What is the difference between a correlated and non-correlated subquery?
A: - **Non-correlated subquery:** Runs **once**, independently of the outer query. The inner query doesn't reference any outer query columns.
- **Correlated subquery:** Runs **once per row** of the outer query. It references columns from the outer query, making it depend on each row being processed.

Correlated subqueries are slower because they execute repeatedly but can solve problems that non-correlated subqueries cannot.
```

### EXISTS with Correlated Subqueries

EXISTS is almost always used with correlated subqueries:

```sql
-- Find departments that have at least one highly paid employee (salary > 75000)
SELECT d.dept_name
FROM departments d
WHERE EXISTS (
    SELECT 1
    FROM employees e
    WHERE e.department_id = d.dept_id  -- Correlated!
    AND e.salary > 75000
);
-- Result: Engineering (Charlie earns 80000)
```

### NOT EXISTS — Finding Missing Data

```sql
-- Find departments with NO employees
SELECT d.dept_name
FROM departments d
WHERE NOT EXISTS (
    SELECT 1
    FROM employees e
    WHERE e.department_id = d.dept_id
);
-- Result: HR
```

This is functionally similar to the LEFT JOIN + IS NULL pattern, but some databases optimize EXISTS differently.

---

## Scalar, Row, and Table Subqueries

### Scalar Subquery (Returns One Value)

```sql
-- Used wherever a single value is expected
SELECT name, salary,
    salary - (SELECT AVG(salary) FROM employees) AS diff_from_avg
FROM employees;
```

If a scalar subquery returns more than one value, you'll get an error.

### Row Subquery (Returns One Row)

```sql
-- Find the employee with the highest salary
SELECT name, salary
FROM employees
WHERE (salary) = (SELECT MAX(salary) FROM employees);

-- Or compare multiple columns at once
SELECT *
FROM employees
WHERE (department_id, salary) = (
    SELECT department_id, MAX(salary)
    FROM employees
    WHERE department_id = 101
    GROUP BY department_id
);
```

### Table Subquery (Returns Multiple Rows and Columns)

Used in FROM clause as a derived table, or with IN/EXISTS in WHERE clause:

```sql
-- Derived table in FROM
SELECT dept_summary.department_id, dept_summary.total_salary
FROM (
    SELECT department_id, SUM(salary) AS total_salary
    FROM employees
    GROUP BY department_id
) AS dept_summary
WHERE dept_summary.total_salary > 100000;
```

---

## Views — Saved Queries

A **View** is a saved SQL query that acts like a virtual table. It doesn't store data — it stores the query definition and runs it every time you access the view.

### Why Use Views?

1. **Simplify complex queries** — write a complicated JOIN once, then SELECT from the view
2. **Security** — give users access to a view without exposing the underlying tables
3. **Consistency** — everyone uses the same query logic
4. **Abstraction** — if the table structure changes, update the view, not every query

### Creating a View

```sql
CREATE VIEW employee_details AS
SELECT 
    e.emp_id,
    e.name,
    e.salary,
    d.dept_name,
    d.location
FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id;
```

### Using a View

Once created, use it exactly like a table:

```sql
-- Simple query on the view
SELECT * FROM employee_details;

-- Filter, sort, everything works
SELECT name, dept_name 
FROM employee_details 
WHERE salary > 70000
ORDER BY name;

-- Join views with other tables or views
SELECT ed.name, ed.dept_name, p.project_name
FROM employee_details ed
JOIN projects p ON ed.emp_id = p.assigned_to;
```

### Modifying and Dropping Views

```sql
-- Update a view's definition
CREATE OR REPLACE VIEW employee_details AS
SELECT 
    e.emp_id,
    e.name,
    e.salary,
    e.hire_date,        -- Added new column
    d.dept_name,
    d.location
FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id;

-- Remove a view
DROP VIEW employee_details;

-- Remove only if it exists (no error if it doesn't)
DROP VIEW IF EXISTS employee_details;
```

```recall
Q: What is a SQL View? How does it differ from a table?
A: A **View** is a saved SQL query that acts like a virtual table. Key differences:
- A **table** stores actual data on disk
- A **view** stores only the query definition — it runs the query every time you access it
- Views simplify complex queries, enforce security (hide columns/tables), and ensure consistency
- Views can be queried just like tables: `SELECT * FROM my_view WHERE ...`
```

### Updatable Views

Some simple views allow INSERT, UPDATE, and DELETE operations that pass through to the underlying table:

```sql
-- This simple view is updatable
CREATE VIEW engineering_employees AS
SELECT emp_id, name, salary
FROM employees
WHERE department_id = 101;

-- You can update through it
UPDATE engineering_employees SET salary = 85000 WHERE name = 'Charlie';
-- This actually updates the employees table!
```

**Rules for updatable views (vary by database):**
- Based on a single table
- No aggregate functions, DISTINCT, GROUP BY, HAVING
- No subqueries in the SELECT
- All NOT NULL columns of the base table must be included

### Materialized Views (Bonus Knowledge)

Some databases (PostgreSQL, Oracle) support **materialized views** — views that store the result physically. They're faster to query but need to be refreshed when underlying data changes.

```sql
-- PostgreSQL syntax
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT 
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS total
FROM orders
GROUP BY DATE_TRUNC('month', order_date);

-- Must refresh manually or on a schedule
REFRESH MATERIALIZED VIEW monthly_sales;
```

---

## Common Table Expressions (CTEs) — The WITH Clause

CTEs are the modern, readable way to write complex queries. They let you define temporary named result sets that you can reference within the main query.

### Basic CTE Syntax

```sql
WITH cte_name AS (
    SELECT ...
)
SELECT * FROM cte_name;
```

### Example: Department Statistics

```sql
WITH dept_stats AS (
    SELECT 
        department_id,
        COUNT(*) AS headcount,
        AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department_id
)
SELECT 
    d.dept_name,
    ds.headcount,
    ds.avg_salary
FROM dept_stats ds
JOIN departments d ON ds.department_id = d.dept_id
WHERE ds.headcount > 1;
```

### Multiple CTEs

You can chain multiple CTEs separated by commas:

```sql
WITH 
dept_stats AS (
    SELECT department_id, AVG(salary) AS dept_avg
    FROM employees
    GROUP BY department_id
),
company_avg AS (
    SELECT AVG(salary) AS overall_avg
    FROM employees
)
SELECT 
    e.name,
    e.salary,
    ds.dept_avg,
    ca.overall_avg,
    e.salary - ds.dept_avg AS diff_from_dept,
    e.salary - ca.overall_avg AS diff_from_company
FROM employees e
JOIN dept_stats ds ON e.department_id = ds.department_id
CROSS JOIN company_avg ca
ORDER BY e.salary DESC;
```

This query shows each employee with their salary compared to both their department average and the company average — very useful for reporting.

```recall
Q: What is a CTE (Common Table Expression)? Write the basic syntax.
A: A CTE is a temporary, named result set defined using the **WITH** clause. It exists only for the duration of the query and makes complex queries more readable.

```sql
WITH cte_name AS (
    SELECT column1, column2
    FROM some_table
    WHERE condition
)
SELECT * FROM cte_name WHERE ...;
```

Multiple CTEs are comma-separated. CTEs can reference each other (later ones can use earlier ones).
```

### CTE vs Subquery — Which Is Better?

```sql
-- SUBQUERY approach (harder to read)
SELECT name, salary
FROM employees
WHERE department_id IN (
    SELECT department_id
    FROM (
        SELECT department_id, AVG(salary) AS avg_sal
        FROM employees
        GROUP BY department_id
    ) AS dept_avgs
    WHERE avg_sal > 70000
);

-- CTE approach (much clearer)
WITH high_paying_depts AS (
    SELECT department_id
    FROM employees
    GROUP BY department_id
    HAVING AVG(salary) > 70000
)
SELECT name, salary
FROM employees
WHERE department_id IN (SELECT department_id FROM high_paying_depts);
```

**Benefits of CTEs over subqueries:**
- More readable — each step has a name
- Can be reused multiple times in the same query
- Easier to debug — test each CTE independently
- Some databases optimize them differently

### Recursive CTEs (Advanced — Know It Exists)

Recursive CTEs can reference themselves, making them perfect for hierarchical data:

```sql
-- Build an org chart showing the management chain
WITH RECURSIVE org_chart AS (
    -- Base case: top-level managers (no manager)
    SELECT emp_id, name, manager_id, 1 AS level
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive case: find employees who report to the previous level
    SELECT e.emp_id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    INNER JOIN org_chart oc ON e.manager_id = oc.emp_id
)
SELECT * FROM org_chart ORDER BY level, name;
```

You probably won't be asked to write recursive CTEs in interviews, but knowing they exist shows advanced knowledge.

---

## CTE vs View — When to Use Each

| Feature | CTE | View |
|---------|-----|------|
| Scope | Single query only | Persists until dropped |
| Reusability | Within one query | Across all queries |
| Storage | None (temporary) | Query definition stored |
| Can be recursive | Yes | No |
| Best for | Complex one-off queries | Frequently reused query logic |
| Access control | N/A | Can grant/revoke permissions |

**Rule of thumb:**
- Use a **CTE** when you need it for just one query
- Create a **View** when multiple queries or users need the same logic

```recall
Q: Compare CTEs, Views, and Subqueries — when would you use each?
A: - **Subquery**: Quick, inline nested query for simple cases. Can become hard to read when deeply nested.
- **CTE (WITH clause)**: Named temporary result set for one query. Best for complex multi-step queries. More readable than nested subqueries. Can be recursive.
- **View**: Permanently saved query definition. Best when the same query logic is reused across multiple queries or by multiple users. Can have access permissions.
```

---

## Common Interview Questions

### Q1: "What is a correlated subquery? Give an example."

**Answer:** A correlated subquery references columns from the outer query, so it runs once per row of the outer query. Example: finding employees who earn more than their department's average:

```sql
SELECT name, salary FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees e2 WHERE e2.department_id = e.department_id);
```

### Q2: "What is a View? When would you use one?"

**Answer:** A View is a saved SQL query that acts like a virtual table. I'd use one to simplify complex joins that are needed frequently, to enforce security by hiding certain columns, or to provide a consistent interface even if the underlying table structure changes.

### Q3: "What is a CTE and why would you use it?"

**Answer:** A CTE (Common Table Expression) uses the WITH clause to create a named temporary result set within a query. It makes complex queries more readable by breaking them into named steps, and can be referenced multiple times in the same query.

### Q4: "What's the difference between EXISTS and IN?"

**Answer:** IN compares a value against a list from the subquery. EXISTS checks if the subquery returns any rows at all. EXISTS is often faster for large datasets because it stops as soon as it finds a match, while IN must evaluate the entire list.

---

## Key Takeaways for Interviews

1. **Correlated subqueries** reference the outer query and run once per row — powerful but slow
2. **EXISTS/NOT EXISTS** are the standard way to check for the presence/absence of related rows
3. **Views** are saved queries that act as virtual tables — great for reuse and security
4. **CTEs** (WITH clause) make complex queries readable by naming intermediate steps
5. CTEs exist only for one query; Views persist until dropped
6. When asked "subquery or JOIN?" — say JOINs are usually faster, subqueries can be more readable, use EXPLAIN to compare
7. Recursive CTEs handle hierarchical data (org charts, categories) — know they exist
