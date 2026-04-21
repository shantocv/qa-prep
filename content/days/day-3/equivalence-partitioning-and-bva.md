# Equivalence Partitioning and Boundary Value Analysis

**Main:** true

These are the two most fundamental and widely used test case design techniques. They help you **reduce the number of test cases** while still maintaining excellent coverage. Every testing interview will ask about them.

---

## Why Do We Need Test Design Techniques?

Remember Principle 2: Exhaustive testing is impossible. If a field accepts numbers 1-100, you cannot test all 100 values. But which values should you test? Picking randomly is not efficient.

Test design techniques give you a **systematic, scientific method** for selecting the right test cases — ones that are most likely to find bugs with the least effort.

---

## Equivalence Partitioning (EP)

### What It Is

Equivalence Partitioning divides input data into **groups (partitions)** where all values in a group are expected to behave the same way. You then test **one value from each partition**, because if one value works, all values in that partition should work.

### The Logic

If the system treats all values in a range the same way, testing just one value from that range is sufficient. Testing 50 values from the same partition wastes time — they all exercise the same code path.

### Step-by-Step Process

1. Identify the input field and its valid/invalid ranges
2. Divide inputs into partitions (equivalence classes)
3. Pick one representative value from each partition
4. Create a test case for each representative value

### Example 1: Age Field for Insurance Application

**Requirement:** "The application accepts ages between 18 and 65 (inclusive)."

**Step 1:** Identify the valid and invalid ranges:

| Partition | Range | Type |
|---|---|---|
| Partition 1 | Less than 18 (e.g., 0-17) | Invalid |
| Partition 2 | 18 to 65 | Valid |
| Partition 3 | Greater than 65 (e.g., 66+) | Invalid |

**Step 2:** Pick one value from each partition:

| Test Case | Input | Partition | Expected Result |
|---|---|---|---|
| TC1 | 10 | Invalid (below 18) | Error: "Age must be between 18 and 65" |
| TC2 | 35 | Valid (18-65) | Accepted |
| TC3 | 80 | Invalid (above 65) | Error: "Age must be between 18 and 65" |

With just **3 test cases**, we have covered all three partitions. Without EP, we might have tried dozens of random values.

### Example 2: Login Password Field

**Requirement:** "Password must be 8-20 characters long."

| Partition | Range | Type | Representative Value |
|---|---|---|---|
| P1 | 0-7 characters | Invalid (too short) | "abc" (3 chars) |
| P2 | 8-20 characters | Valid | "mypassword1" (11 chars) |
| P3 | 21+ characters | Invalid (too long) | "a" repeated 25 times |

### Example 3: Discount Code Field

**Requirement:** "Discount codes are alphanumeric, exactly 6 characters."

| Partition | Description | Type | Representative Value |
|---|---|---|---|
| P1 | Less than 6 characters | Invalid | "ABC" |
| P2 | Exactly 6 alphanumeric characters | Valid | "SAVE10" |
| P3 | More than 6 characters | Invalid | "DISCOUNT2024" |
| P4 | Contains special characters | Invalid | "SAV@#!" |
| P5 | Empty input | Invalid | "" |

Notice how we identified multiple invalid partitions — each represents a different way the input can be wrong.

```recall
Q: What is Equivalence Partitioning and how does it reduce test cases?
A: Equivalence Partitioning divides input data into **groups (partitions)** where all values in a group are expected to behave the same way. You test **one representative value per partition** instead of testing every possible value. This works because if one value from a partition passes, all values in that partition should pass. It dramatically reduces test cases while maintaining coverage.
```

---

## Boundary Value Analysis (BVA)

### What It Is

Boundary Value Analysis focuses on testing values at the **edges (boundaries)** of equivalence partitions. Bugs are most likely to occur at boundaries — where the behavior changes from valid to invalid.

### Why Boundaries Matter

Think about it: a developer writes an `if` statement like `if (age >= 18 && age <= 65)`. The most common coding mistakes at boundaries are:

- Using `>` instead of `>=` (off-by-one error)
- Using `<` instead of `<=`
- Miscalculating the boundary value
- Forgetting to handle the boundary itself

### BVA Values to Test

For a range of valid values [min, max], BVA says test:

| Value | Description | Why |
|---|---|---|
| min - 1 | Just below the lower boundary | Should be invalid — catches `>=` vs `>` errors |
| min | The lower boundary itself | Should be valid — catches `>` vs `>=` errors |
| min + 1 | Just above the lower boundary | Should be valid — confirms boundary behavior |
| max - 1 | Just below the upper boundary | Should be valid — confirms boundary behavior |
| max | The upper boundary itself | Should be valid — catches `<` vs `<=` errors |
| max + 1 | Just above the upper boundary | Should be invalid — catches `<=` vs `<` errors |

Some methodologies also test a **nominal value** (a value in the middle of the valid range).

### Example 1: Age Field (18-65)

| Test Case | Value | Expected | What It Checks |
|---|---|---|---|
| TC1 | 17 | Invalid | Just below minimum (boundary - 1) |
| TC2 | 18 | Valid | Lower boundary (minimum) |
| TC3 | 19 | Valid | Just above minimum (boundary + 1) |
| TC4 | 64 | Valid | Just below maximum (boundary - 1) |
| TC5 | 65 | Valid | Upper boundary (maximum) |
| TC6 | 66 | Invalid | Just above maximum (boundary + 1) |
| TC7 | 40 | Valid | Nominal value (middle) |

That is **7 test cases** that thoroughly test the boundaries.

### Example 2: Shopping Cart Quantity (1-99)

**Requirement:** "Users can add 1-99 items of any product."

| Test Case | Value | Expected | Boundary |
|---|---|---|---|
| TC1 | 0 | Invalid — "Minimum quantity is 1" | min - 1 |
| TC2 | 1 | Valid — item added | min |
| TC3 | 2 | Valid — items added | min + 1 |
| TC4 | 98 | Valid — items added | max - 1 |
| TC5 | 99 | Valid — items added | max |
| TC6 | 100 | Invalid — "Maximum quantity is 99" | max + 1 |

### Example 3: File Upload Size (Max 5MB)

**Requirement:** "Users can upload files up to 5MB."

| Test Case | File Size | Expected | Boundary |
|---|---|---|---|
| TC1 | 0 KB (empty file) | Invalid — "File cannot be empty" | Special boundary |
| TC2 | 1 KB | Valid — uploaded | min + 1 |
| TC3 | 4.99 MB | Valid — uploaded | max - 1 |
| TC4 | 5 MB | Valid — uploaded | max (exact boundary) |
| TC5 | 5.01 MB | Invalid — "File too large" | max + 1 |

```recall
Q: What is Boundary Value Analysis and why do bugs cluster at boundaries?
A: BVA tests values at the **edges of equivalence partitions** (min-1, min, min+1, max-1, max, max+1). Bugs cluster at boundaries because developers commonly make **off-by-one errors** — using `>` instead of `>=`, or `<` instead of `<=`. For a range [18, 65], BVA tests: **17, 18, 19, 64, 65, 66** plus a nominal value.
```

---

## EP + BVA Together

In practice, you combine both techniques for maximum coverage:

### Combined Example: Monthly Salary Field ($1,000 - $50,000)

**Requirement:** "Employee monthly salary must be between $1,000 and $50,000."

**Step 1: EP — Identify partitions:**

| Partition | Range | Type |
|---|---|---|
| P1 | Below $1,000 | Invalid |
| P2 | $1,000 - $50,000 | Valid |
| P3 | Above $50,000 | Invalid |
| P4 | Negative numbers | Invalid |
| P5 | Non-numeric input | Invalid |
| P6 | Empty/blank | Invalid |

**Step 2: BVA — Test boundary values:**

| Test Case | Input | Partition | BVA Point | Expected |
|---|---|---|---|---|
| TC1 | $999 | Invalid (P1) | min - 1 | Error |
| TC2 | $1,000 | Valid (P2) | min | Accepted |
| TC3 | $1,001 | Valid (P2) | min + 1 | Accepted |
| TC4 | $25,000 | Valid (P2) | nominal | Accepted |
| TC5 | $49,999 | Valid (P2) | max - 1 | Accepted |
| TC6 | $50,000 | Valid (P2) | max | Accepted |
| TC7 | $50,001 | Invalid (P3) | max + 1 | Error |
| TC8 | -$500 | Invalid (P4) | — | Error |
| TC9 | "abc" | Invalid (P5) | — | Error |
| TC10 | (empty) | Invalid (P6) | — | Error |

**10 test cases** provide excellent coverage using both EP and BVA.

```recall
Q: How do you combine Equivalence Partitioning and BVA together?
A: First, use **EP to identify all valid and invalid partitions** (including special cases like negative numbers, non-numeric input, empty values). Then, use **BVA to test the boundary values** of numeric/range partitions (min-1, min, min+1, max-1, max, max+1). Pick representative values from non-boundary partitions. This gives you a **comprehensive yet minimal test set**.
```

---

## Two-Value vs Three-Value BVA

### Two-Value BVA (ISTQB Standard)

Tests only the **boundary value and one adjacent value**:
- min, min - 1
- max, max + 1

For age 18-65: **17, 18, 65, 66** (4 test cases)

### Three-Value BVA (Extended)

Tests the **boundary and both adjacent values**:
- min - 1, min, min + 1
- max - 1, max, max + 1

For age 18-65: **17, 18, 19, 64, 65, 66** (6 test cases)

Most interviews expect three-value BVA. When in doubt, use three-value — it is more thorough.

---

## Practice Problem: Registration Form

Design test cases for this registration form:

**Requirements:**
- Username: 3-20 characters, alphanumeric only
- Age: 13-120
- Email: must contain @ and .
- Password: 8-30 characters, at least one uppercase, one lowercase, one number

### Username (EP + BVA)

**Partitions:**
| Partition | Description | Type |
|---|---|---|
| P1 | 0-2 characters | Invalid (too short) |
| P2 | 3-20 characters, alphanumeric | Valid |
| P3 | 21+ characters | Invalid (too long) |
| P4 | Contains special characters | Invalid |
| P5 | Empty | Invalid |

**BVA test cases:**
| Input | Length | Expected |
|---|---|---|
| "ab" | 2 (min-1) | Invalid |
| "abc" | 3 (min) | Valid |
| "abcd" | 4 (min+1) | Valid |
| 19 alphanumeric chars | 19 (max-1) | Valid |
| 20 alphanumeric chars | 20 (max) | Valid |
| 21 alphanumeric chars | 21 (max+1) | Invalid |
| "user@name" | Contains @ | Invalid |
| "" | 0 (empty) | Invalid |

### Age (BVA)

| Input | Expected |
|---|---|
| 12 | Invalid |
| 13 | Valid |
| 14 | Valid |
| 119 | Valid |
| 120 | Valid |
| 121 | Invalid |

---

## Common Interview Questions

**Q: What is Equivalence Partitioning? Give an example.**
> EP divides input data into partitions where all values behave the same. For a field accepting ages 18-65, I would create three partitions: below 18 (invalid), 18-65 (valid), above 65 (invalid). I test one value from each partition (e.g., 10, 35, 80) — reducing many possible tests to just three.

**Q: What is Boundary Value Analysis? Why is it important?**
> BVA tests values at the edges of partitions because bugs most commonly occur at boundaries due to off-by-one errors. For age 18-65, I would test 17, 18, 19, 64, 65, and 66. These boundary values are where developers most often make mistakes with comparison operators.

**Q: How many test cases would you need for a field that accepts 1-100?**
> Using EP: 3 test cases (one from each partition: invalid below, valid, invalid above). Using BVA: 7 test cases (0, 1, 2, 50, 99, 100, 101). Combining both: approximately 7-10 test cases including special cases like negative numbers and non-numeric input.

**Q: When would EP not be sufficient and you need BVA?**
> When the boundaries are critical for the business. For example, in a tax calculation system where the tax rate changes at specific income levels ($40,000, $80,000), BVA is essential to verify the correct rate applies at the exact boundary. EP alone would not test those critical boundary values.

---

## Key Takeaways

1. **EP** groups inputs into partitions; test one value per partition
2. **BVA** tests boundary values where bugs are most likely
3. Always combine EP + BVA for thorough coverage
4. Do not forget **invalid partitions** — they often have more than one
5. Include **special cases**: empty, null, negative, non-numeric, special characters
6. BVA catches **off-by-one errors**, the most common type of coding mistake

```recall
Q: For a field that accepts values 1-100, list the BVA test values.
A: Using three-value BVA: **0** (min-1, invalid), **1** (min, valid), **2** (min+1, valid), **50** (nominal, valid), **99** (max-1, valid), **100** (max, valid), **101** (max+1, invalid). That is **7 test cases** covering all critical boundaries.
```
