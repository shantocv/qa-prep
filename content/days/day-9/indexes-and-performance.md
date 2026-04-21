# Indexes and Query Performance

**Main:** true

Imagine a textbook with no table of contents and no index at the back. To find a topic, you'd have to read every single page from start to finish. That's what a database does without indexes — it scans every row. Indexes are the "table of contents" that make lookups fast. As a tester, understanding indexes helps you write efficient test queries and validate database performance.

---

## What Is an Index?

An index is a **separate data structure** that the database maintains alongside your table. It contains a sorted copy of one or more columns along with pointers back to the actual rows in the table.

### Without an Index (Full Table Scan)

```sql
SELECT * FROM employees WHERE name = 'Charlie';
```

Without an index on `name`, the database reads every single row:
- Row 1: Alice — nope
- Row 2: Bob — nope
- Row 3: Charlie — found it! But keeps going...
- Row 4: Diana — nope
- Row 5: Eve — nope
- Row 6: Frank — nope

For 6 rows this is fine. For 10 million rows? That's painfully slow.

### With an Index

The database looks up "Charlie" in the index (like looking in alphabetical order), immediately finds the pointer to row 3, and goes directly there. Done in microseconds.

---

## How Indexes Work: The B-Tree

Most database indexes use a **B-tree** (Balanced Tree) data structure. You don't need to implement one, but understanding the concept is important.

### B-Tree Visualization

```
                    [Johnson]
                   /         \
          [Davis]             [Smith]
         /       \           /       \
    [Adams]  [Garcia]   [Miller]  [Wilson]
    [Brown]  [Harris]   [Parker]  [Young]
    [Clark]  [Jones]    [Roberts]
```

**How a B-tree lookup works (finding "Harris"):**
1. Start at the root: "Harris" < "Johnson" → go left
2. At "Davis": "Harris" > "Davis" → go right
3. At the leaf: scan to find "Harris" → found!

**Only 3 steps** instead of scanning through all rows. This is why indexes are fast — they have **logarithmic** lookup time. For 1 million rows, a B-tree needs about 20 steps instead of 1 million.

### Index Performance Comparison

| Table Size | Full Table Scan | B-Tree Index Lookup |
|-----------|----------------|-------------------|
| 100 rows | 100 reads | ~7 reads |
| 10,000 rows | 10,000 reads | ~14 reads |
| 1,000,000 rows | 1,000,000 reads | ~20 reads |
| 100,000,000 rows | 100,000,000 reads | ~27 reads |

The difference is enormous for large tables.

```recall
Q: What is a database index and how does a B-tree index work?
A: An **index** is a separate sorted data structure that stores column values with pointers to table rows, enabling fast lookups instead of full table scans.

A **B-tree** (Balanced Tree) organizes data in a hierarchical structure where each lookup narrows the search by half at each level. For 1 million rows, only ~20 comparisons are needed instead of scanning all 1 million rows. This gives **logarithmic O(log n)** performance.
```

---

## Creating Indexes

### Basic Index

```sql
-- Single column index
CREATE INDEX idx_employees_name ON employees(name);

-- Now this query is fast:
SELECT * FROM employees WHERE name = 'Charlie';
```

### Unique Index

Ensures all values in the indexed column(s) are unique:

```sql
-- No two employees can have the same email
CREATE UNIQUE INDEX idx_employees_email ON employees(email);
```

### Composite (Multi-Column) Index

```sql
-- Index on both department_id and salary
CREATE INDEX idx_emp_dept_salary ON employees(department_id, salary);

-- These queries benefit from this index:
SELECT * FROM employees WHERE department_id = 101;                    -- Yes
SELECT * FROM employees WHERE department_id = 101 AND salary > 70000; -- Yes
SELECT * FROM employees WHERE salary > 70000;                         -- NO! (see below)
```

### The Leftmost Prefix Rule

A composite index on `(A, B, C)` can be used for queries filtering on:
- A alone
- A and B
- A, B, and C

But **NOT** for:
- B alone
- C alone
- B and C (without A)

**Think of it like a phone book** — it's sorted by last name, then first name. You can look up "Smith" quickly, or "Smith, John" quickly, but you can't quickly find everyone named "John" regardless of last name.

```recall
Q: What is the "leftmost prefix rule" for composite indexes?
A: A composite index on columns **(A, B, C)** can efficiently serve queries that filter on:
- **A** alone
- **A and B** together
- **A, B, and C** together

It **cannot** help queries that skip the leftmost column(s) — filtering on B alone or C alone won't use the index. Think of it like a phone book sorted by last name then first name.
```

---

## When to Create Indexes

### Good Candidates for Indexes

| Scenario | Example |
|----------|---------|
| Primary key columns | `emp_id` (auto-indexed) |
| Foreign key columns | `department_id` in employees |
| Frequently used in WHERE | `email`, `status`, `created_at` |
| Used in JOIN conditions | `e.department_id = d.dept_id` |
| Used in ORDER BY | `ORDER BY created_at DESC` |
| Columns with high cardinality | email (mostly unique values) |

### Bad Candidates for Indexes

| Scenario | Why |
|----------|-----|
| Small tables (< 1000 rows) | Full scan is fast enough |
| Low cardinality columns | `gender` (only M/F) — index doesn't help much |
| Frequently updated columns | Index must be rebuilt on every update |
| Tables with heavy INSERT/UPDATE | Indexes slow down writes |
| Columns rarely used in queries | Wasted storage and maintenance cost |

### The Trade-Off

Indexes are **NOT free**:
- **Storage:** Each index takes disk space (can be significant)
- **Write performance:** Every INSERT, UPDATE, DELETE must also update the index
- **Maintenance:** Indexes can become fragmented over time

**Rule of thumb:** Index columns you query often, but don't index everything.

---

## Dropping and Listing Indexes

```sql
-- Drop an index
DROP INDEX idx_employees_name ON employees;  -- MySQL syntax
DROP INDEX idx_employees_name;                -- PostgreSQL syntax

-- List indexes on a table
SHOW INDEX FROM employees;           -- MySQL
\d employees                         -- PostgreSQL (shows indexes at the bottom)
```

---

## EXPLAIN — Understanding Query Performance

EXPLAIN is your **X-ray machine** for SQL queries. It shows you exactly how the database plans to execute a query — whether it uses an index, does a full table scan, how many rows it expects to examine, etc.

### Basic Usage

```sql
EXPLAIN SELECT * FROM employees WHERE name = 'Charlie';
```

### Reading EXPLAIN Output (MySQL Example)

```
+----+-------------+-----------+------+---------------+------+---------+------+------+-------------+
| id | select_type | table     | type | possible_keys | key  | key_len | ref  | rows | Extra       |
+----+-------------+-----------+------+---------------+------+---------+------+------+-------------+
|  1 | SIMPLE      | employees | ALL  | NULL          | NULL | NULL    | NULL |    6 | Using where |
+----+-------------+-----------+------+---------------+------+---------+------+------+-------------+
```

### Key EXPLAIN Columns

| Column | What It Means | What to Look For |
|--------|--------------|-----------------|
| **type** | Access method | See table below |
| **possible_keys** | Indexes that could be used | NULL = no useful indexes |
| **key** | Index actually used | NULL = full table scan |
| **rows** | Estimated rows to examine | Lower is better |
| **Extra** | Additional info | "Using index" is great; "Using filesort" may be slow |

### EXPLAIN type Values (Best to Worst)

| Type | Meaning | Performance |
|------|---------|-------------|
| `system` | Table has exactly one row | Best |
| `const` | Match on primary key or unique index | Excellent |
| `eq_ref` | One matching row per joined row | Very Good |
| `ref` | Multiple matching rows via index | Good |
| `range` | Index range scan (BETWEEN, >, <) | Fair |
| `index` | Full index scan (reads entire index) | Mediocre |
| `ALL` | Full table scan (no index used) | Worst |

**Red flags in EXPLAIN:**
- `type = ALL` — full table scan, consider adding an index
- `rows` is very large — query is examining too many rows
- `Extra: Using temporary` — creates a temporary table (potentially slow)
- `Extra: Using filesort` — sorts results without an index (potentially slow)

```recall
Q: What does EXPLAIN do and what are the key things to look for in its output?
A: **EXPLAIN** shows the database's execution plan for a query — how it plans to find the data.

Key things to look for:
- **type:** `ALL` (full table scan — bad) vs `ref`/`const` (index used — good)
- **key:** Which index is being used (NULL = no index)
- **rows:** Estimated rows to examine (lower = better)
- **Extra:** "Using index" (good), "Using filesort" or "Using temporary" (potentially slow)
```

### EXPLAIN Before and After Adding an Index

```sql
-- Before: No index on name
EXPLAIN SELECT * FROM employees WHERE name = 'Charlie';
-- type: ALL, key: NULL, rows: 6 (full scan)

-- Add index
CREATE INDEX idx_employees_name ON employees(name);

-- After: Index exists
EXPLAIN SELECT * FROM employees WHERE name = 'Charlie';
-- type: ref, key: idx_employees_name, rows: 1 (direct lookup)
```

---

## Query Optimization Basics

### 1. Use Indexes on WHERE and JOIN Columns

```sql
-- Slow (if no index on department_id)
SELECT * FROM employees WHERE department_id = 101;

-- Add the index
CREATE INDEX idx_emp_dept ON employees(department_id);
-- Now it's fast
```

### 2. Avoid SELECT * in Production

```sql
-- Bad: fetches all columns, even unused ones
SELECT * FROM employees WHERE department_id = 101;

-- Better: only fetch what you need
SELECT name, salary FROM employees WHERE department_id = 101;
```

### 3. Avoid Functions on Indexed Columns

```sql
-- Bad: the function prevents index usage
SELECT * FROM employees WHERE YEAR(hire_date) = 2022;

-- Better: use a range instead
SELECT * FROM employees 
WHERE hire_date >= '2022-01-01' AND hire_date < '2023-01-01';
```

### 4. Use LIMIT for Large Results

```sql
-- May return millions of rows
SELECT * FROM orders WHERE status = 'pending';

-- Better: paginate
SELECT * FROM orders WHERE status = 'pending'
ORDER BY created_at DESC
LIMIT 50 OFFSET 0;
```

### 5. Avoid LIKE with Leading Wildcards

```sql
-- Bad: can't use index (starts with %)
SELECT * FROM employees WHERE name LIKE '%arlie';

-- Better: can use index (doesn't start with %)
SELECT * FROM employees WHERE name LIKE 'Char%';
```

### 6. Be Careful with OR

```sql
-- Can be slow (may not use index efficiently)
SELECT * FROM employees WHERE department_id = 101 OR salary > 70000;

-- Sometimes faster: use UNION
SELECT * FROM employees WHERE department_id = 101
UNION
SELECT * FROM employees WHERE salary > 70000;
```

---

## Types of Indexes (Bonus Knowledge)

| Index Type | Description | Use Case |
|-----------|------------|----------|
| **B-Tree** | Default balanced tree | Most queries (=, <, >, BETWEEN) |
| **Hash** | Direct value lookup | Exact match (=) only, not range queries |
| **Full-Text** | Text search index | Searching within document content |
| **GiST/GIN** | Generalized indexes | Geospatial data, JSON, arrays (PostgreSQL) |
| **Bitmap** | Bit-based index | Low cardinality columns (Oracle) |

---

## Common Interview Questions

### Q1: "What is an index and when would you create one?"

**Answer:** An index is a data structure that speeds up data retrieval by providing sorted access to table data. I'd create one on columns frequently used in WHERE clauses, JOIN conditions, and ORDER BY clauses — especially on large tables. But I'd avoid over-indexing because each index slows down writes and takes storage space.

### Q2: "How would you optimize a slow query?"

**Answer:** First, I'd run EXPLAIN to see the execution plan. I'd look for full table scans (type = ALL) and missing indexes. Then I'd check if I can add an index, rewrite the query to be more selective, avoid SELECT *, avoid functions on indexed columns, and add appropriate LIMIT clauses.

### Q3: "Does adding more indexes always make queries faster?"

**Answer:** No. Indexes speed up reads but slow down writes because the database must update every index on INSERT, UPDATE, and DELETE. Also, the query optimizer might not use the index if it estimates a full scan would be faster (e.g., when most rows match the condition). It's a balance.

### Q4: "What is a covering index?"

**Answer:** A covering index includes all the columns needed by a query, so the database can answer the query entirely from the index without reading the actual table rows. This is very fast. In EXPLAIN, it shows as "Using index" in the Extra column.

```recall
Q: Name three things that make a query slow and how to fix each.
A: 1. **Full table scan** (no index on WHERE column) → Create an appropriate index
2. **Function on indexed column** (`WHERE YEAR(date) = 2022`) → Rewrite as range query (`WHERE date >= '2022-01-01' AND date < '2023-01-01'`)
3. **SELECT *** (fetching all columns) → Select only needed columns (`SELECT name, salary`)

Always use **EXPLAIN** to diagnose before optimizing.
```

---

## Key Takeaways for Interviews

1. Indexes are **sorted data structures** that make lookups fast (B-tree = logarithmic time)
2. Always index **foreign keys**, frequently queried columns, and JOIN conditions
3. **Composite indexes** follow the leftmost prefix rule
4. Indexes have a **cost** — they slow writes and consume storage
5. **EXPLAIN** is your diagnostic tool — look at type, key, rows, and Extra
6. `type = ALL` is a red flag; `type = ref/const` means an index is being used
7. Don't use functions on indexed columns — it prevents index usage
8. **Covering indexes** are the fastest because they don't need to read the table at all
