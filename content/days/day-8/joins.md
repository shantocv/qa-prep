# SQL JOINs — Combining Data from Multiple Tables

**Main:** true

JOINs are the bread and butter of SQL. In the real world, data lives in separate tables, and JOINs let you pull it all together into one result. If you only learn one thing about SQL for interviews, make it JOINs.

---

## Why Do We Need JOINs?

Imagine you work at a company. There's an **employees** table and a **departments** table. The employees table has a `department_id` column that tells you which department each employee belongs to — but it doesn't have the department *name*. That name lives in the departments table.

Without JOINs, you'd have to:
1. Look up the employee's `department_id`
2. Go to the departments table
3. Find the matching row
4. Manually combine the information

JOINs do all of this in a single query.

---

## Our Example Database

Throughout this lesson, we'll use these two tables. Memorize this setup — interviewers love it.

### employees table

| emp_id | name       | department_id | salary | hire_date  |
|--------|------------|---------------|--------|------------|
| 1      | Alice      | 101           | 70000  | 2022-01-15 |
| 2      | Bob        | 102           | 65000  | 2021-06-20 |
| 3      | Charlie    | 101           | 80000  | 2020-03-10 |
| 4      | Diana      | 103           | 72000  | 2023-02-01 |
| 5      | Eve        | NULL          | 55000  | 2023-08-15 |
| 6      | Frank      | 104           | 68000  | 2022-11-30 |

### departments table

| dept_id | dept_name    | location    |
|---------|-------------|-------------|
| 101     | Engineering | Building A  |
| 102     | Marketing   | Building B  |
| 103     | Sales       | Building C  |
| 105     | HR          | Building A  |

**Notice these important details:**
- Eve (emp_id 5) has `NULL` for department_id — she's not assigned to any department
- Frank (emp_id 6) has department_id 104, but there's **no department 104** in the departments table
- Department 105 (HR) exists, but **no employee** belongs to it

These mismatches are intentional — they show exactly how different JOINs behave.

---

## INNER JOIN

**What it does:** Returns only the rows where there's a match in **both** tables.

**Think of it as:** "Give me only the data where both sides have something in common."

### Text Venn Diagram

```
  employees        departments
  ┌─────────┐     ┌─────────┐
  │         ┌┼─────┼┐        │
  │  Eve    ││Match││  HR    │
  │  Frank  ││     ││        │
  │         └┼─────┼┘        │
  └─────────┘     └─────────┘
              ▲
              │
        INNER JOIN returns
        only this overlap
```

### Syntax

```sql
SELECT e.name, e.salary, d.dept_name, d.location
FROM employees e
INNER JOIN departments d ON e.department_id = d.dept_id;
```

### Result

| name    | salary | dept_name   | location   |
|---------|--------|-------------|------------|
| Alice   | 70000  | Engineering | Building A |
| Bob     | 65000  | Marketing   | Building B |
| Charlie | 80000  | Engineering | Building A |
| Diana   | 72000  | Sales       | Building C |

**Who's missing?**
- **Eve** — her department_id is NULL, so nothing to match
- **Frank** — his department_id is 104, which doesn't exist in departments
- **HR department** — no employee has department_id 105

**Interview tip:** INNER JOIN is the **default** JOIN. Writing `JOIN` without specifying a type gives you an INNER JOIN.

```recall
Q: What does INNER JOIN return?
A: Only the rows where there is a **matching value in both tables**. Rows from either table that don't have a corresponding match are excluded from the result.
```

---

## LEFT JOIN (LEFT OUTER JOIN)

**What it does:** Returns **all rows from the left table**, plus matching rows from the right table. If there's no match, the right side gets NULL.

**Think of it as:** "Give me everyone from the left table, even if they don't match anything on the right."

### Text Venn Diagram

```
  employees        departments
  ┌─────────┐     ┌─────────┐
  │■■■■■■■■■┼─────┼┐        │
  │■■■■■■■■■│Match││  HR    │
  │■■■■■■■■■│     ││        │
  │■■■■■■■■■┼─────┼┘        │
  └─────────┘     └─────────┘
   ▲
   │
   LEFT JOIN returns
   all of this (shaded area)
```

### Syntax

```sql
SELECT e.name, e.salary, d.dept_name, d.location
FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id;
```

### Result

| name    | salary | dept_name   | location   |
|---------|--------|-------------|------------|
| Alice   | 70000  | Engineering | Building A |
| Bob     | 65000  | Marketing   | Building B |
| Charlie | 80000  | Engineering | Building A |
| Diana   | 72000  | Sales       | Building C |
| Eve     | 55000  | NULL        | NULL       |
| Frank   | 68000  | NULL        | NULL       |

**What happened?**
- Eve and Frank now appear, but their department info shows NULL
- HR department is still missing (it's on the right side)

### When to Use LEFT JOIN

This is the **most commonly used JOIN** in real-world testing. Use it when you want:
- All records from the "main" table even if related data is missing
- To find orphan records (rows with no match)

### Finding Orphan Records (Very Common Interview Question!)

```sql
-- Find employees who aren't assigned to any valid department
SELECT e.name, e.department_id
FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id
WHERE d.dept_id IS NULL;
```

| name  | department_id |
|-------|---------------|
| Eve   | NULL          |
| Frank | 104           |

This is a **classic test scenario** — finding data integrity issues.

```recall
Q: How do you find "orphan records" using a JOIN? Give an example.
A: Use a **LEFT JOIN** followed by **WHERE right_table.key IS NULL**. Example:
```sql
SELECT e.name FROM employees e
LEFT JOIN departments d ON e.department_id = d.dept_id
WHERE d.dept_id IS NULL;
```
This finds employees not linked to any existing department.
```

---

## RIGHT JOIN (RIGHT OUTER JOIN)

**What it does:** Returns **all rows from the right table**, plus matching rows from the left table. If there's no match, the left side gets NULL.

**Think of it as:** The mirror image of LEFT JOIN.

### Text Venn Diagram

```
  employees        departments
  ┌─────────┐     ┌─────────┐
  │         ┌┼─────┼■■■■■■■■■│
  │  Eve    ││Match│■■■■■■■■■│
  │  Frank  ││     │■■■■■■■■■│
  │         └┼─────┼■■■■■■■■■│
  └─────────┘     └─────────┘
                   ▲
                   │
              RIGHT JOIN returns
              all of this (shaded area)
```

### Syntax

```sql
SELECT e.name, e.salary, d.dept_name, d.location
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.dept_id;
```

### Result

| name    | salary | dept_name   | location   |
|---------|--------|-------------|------------|
| Alice   | 70000  | Engineering | Building A |
| Bob     | 65000  | Marketing   | Building B |
| Charlie | 80000  | Engineering | Building A |
| Diana   | 72000  | Sales       | Building C |
| NULL    | NULL   | HR          | Building A |

**What happened?**
- HR department now appears with NULL employee data
- Eve and Frank are gone (they're on the left side with no right-side match)

**Practical tip:** RIGHT JOIN is rarely used in practice. You can always rewrite a RIGHT JOIN as a LEFT JOIN by swapping the table order. Most teams prefer LEFT JOIN for consistency.

```sql
-- This RIGHT JOIN:
SELECT * FROM employees e RIGHT JOIN departments d ON e.department_id = d.dept_id;

-- Is identical to this LEFT JOIN (tables swapped):
SELECT * FROM departments d LEFT JOIN employees e ON e.department_id = d.dept_id;
```

---

## FULL OUTER JOIN

**What it does:** Returns **all rows from both tables**. Where there's no match, the missing side gets NULL.

**Think of it as:** "Give me everything from both tables, matched where possible, NULLs where not."

### Text Venn Diagram

```
  employees        departments
  ┌─────────┐     ┌─────────┐
  │■■■■■■■■■┼─────┼■■■■■■■■■│
  │■■■■■■■■■│Match│■■■■■■■■■│
  │■■■■■■■■■│     │■■■■■■■■■│
  │■■■■■■■■■┼─────┼■■■■■■■■■│
  └─────────┘     └─────────┘
   ▲                        ▲
   │                        │
   FULL OUTER JOIN returns
   everything (all shaded)
```

### Syntax

```sql
SELECT e.name, e.salary, d.dept_name, d.location
FROM employees e
FULL OUTER JOIN departments d ON e.department_id = d.dept_id;
```

### Result

| name    | salary | dept_name   | location   |
|---------|--------|-------------|------------|
| Alice   | 70000  | Engineering | Building A |
| Bob     | 65000  | Marketing   | Building B |
| Charlie | 80000  | Engineering | Building A |
| Diana   | 72000  | Sales       | Building C |
| Eve     | 55000  | NULL        | NULL       |
| Frank   | 68000  | NULL        | NULL       |
| NULL    | NULL   | HR          | Building A |

Everyone is included. Eve, Frank, and the HR department all appear.

**Note:** MySQL does not support FULL OUTER JOIN directly. You can simulate it with UNION:

```sql
SELECT e.name, d.dept_name
FROM employees e LEFT JOIN departments d ON e.department_id = d.dept_id
UNION
SELECT e.name, d.dept_name
FROM employees e RIGHT JOIN departments d ON e.department_id = d.dept_id;
```

```recall
Q: Name all types of SQL JOINs and what each returns.
A: 1. **INNER JOIN** — only matching rows from both tables
2. **LEFT JOIN** — all rows from left table + matches from right (NULLs where no match)
3. **RIGHT JOIN** — all rows from right table + matches from left (NULLs where no match)
4. **FULL OUTER JOIN** — all rows from both tables (NULLs where no match on either side)
5. **CROSS JOIN** — every combination of rows (Cartesian product)
6. **Self JOIN** — a table joined to itself
```

---

## CROSS JOIN

**What it does:** Produces the **Cartesian product** — every row from the first table paired with every row from the second table.

**Think of it as:** "Combine everything with everything."

### Syntax

```sql
SELECT e.name, d.dept_name
FROM employees e
CROSS JOIN departments d;
```

If employees has 6 rows and departments has 4 rows, the result has **6 x 4 = 24 rows**.

### When is CROSS JOIN Actually Useful?

It seems crazy, but CROSS JOIN has real uses:

1. **Generating test data** — combine all possible parameter values
2. **Scheduling** — pair all employees with all possible shift slots
3. **Test coverage matrices** — combine browsers x OS versions

```sql
-- Example: Generate a test matrix
-- browsers table: Chrome, Firefox, Safari
-- os_versions table: Windows 11, macOS, Linux

SELECT b.browser_name, o.os_name
FROM browsers b
CROSS JOIN os_versions o;
```

This gives you all 9 combinations — perfect for test planning!

**Warning:** CROSS JOIN can produce enormous result sets. With 1,000 rows x 1,000 rows, you get 1,000,000 rows. Use it carefully.

---

## Self JOIN

**What it does:** Joins a table to **itself**. Used when rows in a table have relationships with other rows in the **same** table.

**Classic example:** An employees table where each employee has a `manager_id` that points to another employee.

### Example Table

| emp_id | name    | manager_id |
|--------|---------|------------|
| 1      | Alice   | NULL       |
| 2      | Bob     | 1          |
| 3      | Charlie | 1          |
| 4      | Diana   | 2          |
| 5      | Eve     | 2          |

Alice is the boss (no manager). Bob and Charlie report to Alice. Diana and Eve report to Bob.

### Self JOIN Query

```sql
SELECT 
    e.name AS employee,
    m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;
```

### Result

| employee | manager |
|----------|---------|
| Alice    | NULL    |
| Bob      | Alice   |
| Charlie  | Alice   |
| Diana    | Bob     |
| Eve      | Bob     |

**Key points:**
- We use the **same table twice** with different aliases (`e` for employee, `m` for manager)
- LEFT JOIN ensures Alice appears even though she has no manager
- This is very common in hierarchical data (employees, categories, menu items)

```recall
Q: What is a Self JOIN? Give a practical example.
A: A Self JOIN joins a table to **itself**. It's used when rows reference other rows in the same table. Classic example: an employees table where `manager_id` references another employee's `emp_id`:
```sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;
```
```

---

## JOIN Comparison Summary

| JOIN Type       | Left Table Rows | Right Table Rows | Unmatched Left | Unmatched Right |
|-----------------|-----------------|------------------|----------------|-----------------|
| INNER JOIN      | Matched only    | Matched only     | Excluded       | Excluded        |
| LEFT JOIN       | All             | Matched only     | Included (NULL)| Excluded        |
| RIGHT JOIN      | Matched only    | All              | Excluded       | Included (NULL) |
| FULL OUTER JOIN | All             | All              | Included (NULL)| Included (NULL) |
| CROSS JOIN      | All             | All              | N/A (paired with all) | N/A       |

---

## Joining More Than Two Tables

In real projects, you'll often join 3 or more tables. Just chain the JOINs:

```sql
-- Get employee name, department, and project assignments
SELECT 
    e.name,
    d.dept_name,
    p.project_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.dept_id
INNER JOIN projects p ON e.emp_id = p.assigned_to;
```

**Order matters for LEFT JOINs.** Each JOIN operates on the result of the previous one.

---

## Multiple JOIN Conditions

You can join on more than one condition using AND:

```sql
SELECT *
FROM orders o
INNER JOIN products p 
    ON o.product_id = p.product_id 
    AND o.warehouse_id = p.warehouse_id;
```

---

## Common Interview Questions on JOINs

### Q1: "What is the difference between INNER JOIN and LEFT JOIN?"

**Answer:** INNER JOIN returns only rows with matches in both tables. LEFT JOIN returns all rows from the left table, even if there's no match in the right table — unmatched rows get NULL for the right table's columns.

### Q2: "How do you find records in Table A that don't have a match in Table B?"

**Answer:** Use a LEFT JOIN with a WHERE clause checking for NULLs:

```sql
SELECT a.*
FROM table_a a
LEFT JOIN table_b b ON a.id = b.a_id
WHERE b.a_id IS NULL;
```

### Q3: "Can you join more than two tables?"

**Answer:** Yes. You can chain multiple JOIN clauses. Each JOIN adds a new table to the result:

```sql
SELECT * FROM A
JOIN B ON A.id = B.a_id
JOIN C ON B.id = C.b_id;
```

### Q4: "What happens if you forget the ON clause in a JOIN?"

**Answer:** Without an ON clause, most databases will either throw an error or produce a CROSS JOIN (Cartesian product), which is almost never what you want.

### Q5: "Why would you use a Self JOIN?"

**Answer:** When a table has a hierarchical relationship with itself — for example, an employees table where each row has a `manager_id` that references another employee's `emp_id`.

```recall
Q: Write a query to find all departments that have NO employees.
A: ```sql
SELECT d.dept_name
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.department_id
WHERE e.emp_id IS NULL;
```
This uses a LEFT JOIN from departments (to keep all departments) and filters for those with no matching employee.
```

---

## Practice Exercises

1. Write a query to show each employee's name alongside their department name. Include employees without departments.
2. Find departments with no employees assigned.
3. Show each employee alongside their manager's name. Show "No Manager" for top-level employees.
4. Write a query that produces a cross join between employees and departments, then count the total rows.
5. Combine employees, departments, and a hypothetical `projects` table in a single query.

---

## Key Takeaways for Interviews

1. **INNER JOIN** is the default and most restrictive — only matching rows
2. **LEFT JOIN** is the most commonly used in practice — all left rows plus matches
3. **RIGHT JOIN** is rarely used — just swap tables and use LEFT JOIN
4. **FULL OUTER JOIN** gives you everything — great for data reconciliation
5. **CROSS JOIN** creates all combinations — useful for test matrices
6. **Self JOIN** handles hierarchical data — same table, different aliases
7. Always use **table aliases** to keep JOIN queries readable
8. The LEFT JOIN + WHERE NULL pattern for finding orphan records is a **top interview question**
