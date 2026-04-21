# Grouping and Aggregate Functions

**Main:** true

Aggregate functions and GROUP BY turn raw data into meaningful reports. As a tester, you'll use these constantly — to verify data counts, validate calculations, check business rules, and build test data reports.

---

## What Are Aggregate Functions?

Aggregate functions take **multiple rows** and produce a **single summary value**. Think of them as "number crunchers" that summarize your data.

### The Big Five Aggregate Functions

| Function | What It Does | Example Use |
|----------|-------------|-------------|
| `COUNT()` | Counts the number of rows | How many employees do we have? |
| `SUM()` | Adds up all values | What's the total salary budget? |
| `AVG()` | Calculates the average | What's the average salary? |
| `MIN()` | Finds the smallest value | What's the lowest salary? |
| `MAX()` | Finds the largest value | Who has the highest salary? |

---

## Our Example Data

We'll continue with our employees table:

| emp_id | name    | department_id | salary | hire_date  |
|--------|---------|---------------|--------|------------|
| 1      | Alice   | 101           | 70000  | 2022-01-15 |
| 2      | Bob     | 102           | 65000  | 2021-06-20 |
| 3      | Charlie | 101           | 80000  | 2020-03-10 |
| 4      | Diana   | 103           | 72000  | 2023-02-01 |
| 5      | Eve     | NULL          | 55000  | 2023-08-15 |
| 6      | Frank   | 101           | 68000  | 2022-11-30 |

---

## Using Aggregate Functions Without GROUP BY

When you use an aggregate function without GROUP BY, it operates on **the entire table**.

```sql
-- Count all employees
SELECT COUNT(*) AS total_employees FROM employees;
-- Result: 6

-- Total salary budget
SELECT SUM(salary) AS total_salary FROM employees;
-- Result: 410000

-- Average salary
SELECT AVG(salary) AS avg_salary FROM employees;
-- Result: 68333.33

-- Lowest and highest salary
SELECT MIN(salary) AS lowest, MAX(salary) AS highest FROM employees;
-- Result: 55000, 80000
```

### COUNT Variations — Important!

```sql
-- COUNT(*) counts ALL rows, including NULLs
SELECT COUNT(*) FROM employees;
-- Result: 6

-- COUNT(column) counts only NON-NULL values in that column
SELECT COUNT(department_id) FROM employees;
-- Result: 5 (Eve's NULL department_id is not counted)

-- COUNT(DISTINCT column) counts unique non-null values
SELECT COUNT(DISTINCT department_id) FROM employees;
-- Result: 3 (101, 102, 103 — three unique departments)
```

```recall
Q: What is the difference between COUNT(*), COUNT(column), and COUNT(DISTINCT column)?
A: - **COUNT(*)** — counts all rows, including those with NULL values
- **COUNT(column)** — counts only rows where that specific column is NOT NULL
- **COUNT(DISTINCT column)** — counts only unique, non-null values in that column

Example: If 6 rows have department_id values [101, 102, 101, 103, NULL, 101], then COUNT(*) = 6, COUNT(department_id) = 5, COUNT(DISTINCT department_id) = 3.
```

---

## GROUP BY — The Power of Categorization

GROUP BY splits your data into groups and applies aggregate functions to **each group separately**.

**Think of it like this:** Imagine sorting a deck of cards by suit (hearts, diamonds, clubs, spades), then counting how many cards are in each pile. GROUP BY sorts the data into piles, and the aggregate function counts (or sums, averages, etc.) each pile.

### Basic Syntax

```sql
SELECT column_to_group_by, AGGREGATE_FUNCTION(column)
FROM table
GROUP BY column_to_group_by;
```

### Example: Employees Per Department

```sql
SELECT department_id, COUNT(*) AS employee_count
FROM employees
GROUP BY department_id;
```

| department_id | employee_count |
|---------------|----------------|
| 101           | 3              |
| 102           | 1              |
| 103           | 1              |
| NULL          | 1              |

SQL grouped all employees by their department_id, then counted each group.

### Example: Average Salary Per Department

```sql
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id;
```

| department_id | avg_salary |
|---------------|------------|
| 101           | 72666.67   |
| 102           | 65000.00   |
| 103           | 72000.00   |
| NULL          | 55000.00   |

### Example: Salary Stats Per Department

```sql
SELECT 
    department_id,
    COUNT(*) AS headcount,
    SUM(salary) AS total_salary,
    AVG(salary) AS avg_salary,
    MIN(salary) AS min_salary,
    MAX(salary) AS max_salary
FROM employees
GROUP BY department_id;
```

This gives you a complete salary report for each department in one query!

```recall
Q: What does GROUP BY do, and what rule must you follow with SELECT columns?
A: **GROUP BY** divides rows into groups based on one or more columns, then applies aggregate functions to each group separately.

**Rule:** Every column in the SELECT clause must either be:
1. Listed in the GROUP BY clause, OR
2. Inside an aggregate function (COUNT, SUM, AVG, MIN, MAX)

You **cannot** SELECT a column that isn't grouped or aggregated — the database wouldn't know which row's value to show for the group.
```

---

## The Golden Rule of GROUP BY

**Every column in SELECT must either be in GROUP BY or inside an aggregate function.**

```sql
-- WRONG: name is not grouped or aggregated
SELECT department_id, name, COUNT(*)
FROM employees
GROUP BY department_id;
-- ERROR! Which "name" should SQL pick for a group of 3 people?

-- CORRECT: all non-aggregated columns are in GROUP BY
SELECT department_id, COUNT(*) AS count
FROM employees
GROUP BY department_id;
```

---

## GROUP BY with JOINs — Real-World Queries

This is where it gets powerful. Combine JOINs with GROUP BY for actual reports.

```sql
-- Department name with employee count (not just dept_id)
SELECT 
    d.dept_name,
    COUNT(e.emp_id) AS employee_count,
    AVG(e.salary) AS avg_salary
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.department_id
GROUP BY d.dept_name;
```

| dept_name   | employee_count | avg_salary |
|-------------|----------------|------------|
| Engineering | 3              | 72666.67   |
| Marketing   | 1              | 65000.00   |
| Sales       | 1              | 72000.00   |
| HR          | 0              | NULL       |

Notice we used LEFT JOIN so HR appears even with zero employees.

---

## HAVING — Filtering Groups

WHERE filters **individual rows** before grouping. HAVING filters **groups** after grouping.

**Think of it this way:**
- WHERE = "Only include these rows in the piles"
- HAVING = "Only show me piles that meet this condition"

### Syntax

```sql
SELECT column, AGGREGATE_FUNCTION(column)
FROM table
WHERE row_condition        -- filters rows BEFORE grouping
GROUP BY column
HAVING group_condition;    -- filters groups AFTER grouping
```

### Example: Departments with More Than 1 Employee

```sql
SELECT department_id, COUNT(*) AS headcount
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 1;
```

| department_id | headcount |
|---------------|-----------|
| 101           | 3         |

Only department 101 has more than 1 employee.

### Example: Departments Where Average Salary Exceeds 70K

```sql
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 70000;
```

| department_id | avg_salary |
|---------------|------------|
| 101           | 72666.67   |
| 103           | 72000.00   |

### WHERE vs HAVING — The Key Difference

```sql
-- WHERE filters rows BEFORE grouping
-- "Only count employees with salary > 60000"
SELECT department_id, COUNT(*) AS high_earners
FROM employees
WHERE salary > 60000
GROUP BY department_id;

-- HAVING filters groups AFTER grouping
-- "Show departments where the average salary > 60000"
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 60000;
```

```recall
Q: What is the difference between WHERE and HAVING?
A: - **WHERE** filters individual rows **before** grouping happens. It cannot use aggregate functions.
- **HAVING** filters groups **after** GROUP BY has been applied. It works with aggregate functions.

Example: `WHERE salary > 50000` removes low-salary rows before counting. `HAVING COUNT(*) > 2` removes groups with 2 or fewer members after counting.
```

---

## ORDER BY with GROUP BY

You can sort your grouped results using ORDER BY. It comes **after** HAVING.

```sql
-- Departments ordered by average salary (highest first)
SELECT 
    department_id,
    COUNT(*) AS headcount,
    AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING COUNT(*) >= 1
ORDER BY avg_salary DESC;
```

### Full Query Execution Order

This is a **very popular interview question**. SQL executes in this order (not the order you write it):

| Step | Clause   | What Happens |
|------|----------|-------------|
| 1    | FROM     | Choose the table(s) |
| 2    | JOIN     | Combine tables |
| 3    | WHERE    | Filter individual rows |
| 4    | GROUP BY | Group the remaining rows |
| 5    | HAVING   | Filter the groups |
| 6    | SELECT   | Choose which columns to display |
| 7    | DISTINCT | Remove duplicate rows |
| 8    | ORDER BY | Sort the results |
| 9    | LIMIT    | Restrict the number of rows returned |

**Why does this matter?** Because you can't use a column alias from SELECT in WHERE (SELECT hasn't happened yet), but you CAN use it in ORDER BY (it runs after SELECT).

```sql
-- This FAILS in most databases:
SELECT department_id, AVG(salary) AS avg_sal
FROM employees
GROUP BY department_id
WHERE avg_sal > 60000;  -- ERROR: avg_sal doesn't exist yet!

-- This WORKS:
SELECT department_id, AVG(salary) AS avg_sal
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 60000
ORDER BY avg_sal DESC;  -- OK: ORDER BY runs after SELECT
```

```recall
Q: In what order does SQL actually execute the clauses of a query?
A: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT

This is important because:
- You **cannot** use a SELECT alias in WHERE or HAVING (they run before SELECT)
- You **can** use a SELECT alias in ORDER BY (it runs after SELECT)
- WHERE cannot use aggregate functions (GROUP BY hasn't happened yet)
```

---

## GROUP BY Multiple Columns

You can group by more than one column. This creates sub-groups.

```sql
-- Count employees by department and hire year
SELECT 
    department_id,
    EXTRACT(YEAR FROM hire_date) AS hire_year,
    COUNT(*) AS count
FROM employees
GROUP BY department_id, EXTRACT(YEAR FROM hire_date)
ORDER BY department_id, hire_year;
```

| department_id | hire_year | count |
|---------------|-----------|-------|
| 101           | 2020      | 1     |
| 101           | 2022      | 2     |
| 102           | 2021      | 1     |
| 103           | 2023      | 1     |
| NULL          | 2023      | 1     |

---

## Real-World Reporting Queries

### Monthly Revenue Report

```sql
SELECT 
    EXTRACT(YEAR FROM order_date) AS year,
    EXTRACT(MONTH FROM order_date) AS month,
    COUNT(*) AS total_orders,
    SUM(amount) AS total_revenue,
    AVG(amount) AS avg_order_value
FROM orders
GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(MONTH FROM order_date)
ORDER BY year, month;
```

### Top 5 Products by Sales

```sql
SELECT 
    p.product_name,
    SUM(oi.quantity) AS total_sold,
    SUM(oi.quantity * oi.price) AS total_revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.id
GROUP BY p.product_name
ORDER BY total_revenue DESC
LIMIT 5;
```

### Finding Duplicate Records (Test Scenario!)

```sql
-- Find duplicate email addresses
SELECT email, COUNT(*) AS occurrences
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

This is a **critical test query** — finding duplicates is one of the most common data validation tasks.

### Validating Business Rules

```sql
-- Verify no customer has more than 3 active subscriptions
SELECT customer_id, COUNT(*) AS active_subs
FROM subscriptions
WHERE status = 'active'
GROUP BY customer_id
HAVING COUNT(*) > 3;
-- If this returns rows, the business rule is violated!
```

---

## Common Interview Questions

### Q1: "What are aggregate functions? Name them."

**Answer:** Aggregate functions perform calculations across multiple rows and return a single value. The five main ones are: COUNT (counts rows), SUM (totals values), AVG (averages values), MIN (finds smallest), MAX (finds largest).

### Q2: "Can you use WHERE with aggregate functions?"

**Answer:** No. WHERE filters rows before grouping, so aggregate functions don't exist yet. Use HAVING to filter based on aggregate results.

### Q3: "Write a query to find the department with the highest average salary."

```sql
SELECT department_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
ORDER BY avg_salary DESC
LIMIT 1;
```

### Q4: "How do you find duplicate records in a table?"

```sql
SELECT column_name, COUNT(*) AS cnt
FROM table_name
GROUP BY column_name
HAVING COUNT(*) > 1;
```

### Q5: "What's the difference between COUNT(*) and COUNT(column_name)?"

**Answer:** COUNT(*) counts all rows including those with NULLs. COUNT(column_name) counts only rows where that specific column is not NULL.

```recall
Q: Write a query to find duplicate email addresses in a users table.
A: ```sql
SELECT email, COUNT(*) AS occurrences
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```
GROUP BY groups rows by email, COUNT(*) counts each group, and HAVING filters to only show groups with more than 1 occurrence (i.e., duplicates).
```

---

## Key Takeaways for Interviews

1. **Five aggregate functions:** COUNT, SUM, AVG, MIN, MAX
2. **GROUP BY** splits data into groups for per-group calculations
3. **WHERE** filters rows before grouping; **HAVING** filters groups after
4. Every SELECT column must be either in GROUP BY or inside an aggregate
5. SQL execution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
6. COUNT(*) counts all rows; COUNT(column) skips NULLs
7. GROUP BY + HAVING COUNT(*) > 1 finds duplicates — a **classic interview question**
8. Combine JOINs with GROUP BY for powerful real-world reports
