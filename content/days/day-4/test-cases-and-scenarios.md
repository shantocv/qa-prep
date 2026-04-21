# Test Cases and Test Scenarios

**Main:** true

Writing good test cases is the bread and butter of a tester's job. This topic covers how to write effective test cases, the difference between test cases and test scenarios, and how to maintain traceability with an RTM.

---

## Key Terminology

Before diving in, let us clarify terms that interviewers frequently ask about:

| Term | Definition | Example |
|---|---|---|
| **Test Scenario** | A high-level description of WHAT to test | "Verify that a user can log in" |
| **Test Case** | A detailed, step-by-step description of HOW to test | Steps 1-5 with specific inputs and expected outputs |
| **Test Suite** | A collection of related test cases | "Login Module Test Suite" (contains 20 test cases) |
| **Test Data** | The specific data used during test execution | Username: "john@test.com", Password: "Pass@123" |
| **Test Script** | An automated version of a test case | Selenium code that automates the login test |
| **Test Run** | A single execution of a test case or suite | "Sprint 5 Regression Run — March 15, 2026" |

```recall
Q: What is the difference between Test Scenario, Test Case, and Test Suite?
A: A **Test Scenario** is a high-level "what to test" (e.g., "Verify user login"). A **Test Case** is a detailed "how to test" with specific steps, inputs, and expected results. A **Test Suite** is a **collection of related test cases** grouped together (e.g., "Login Module Test Suite" containing all login-related test cases).
```

---

## Test Scenarios

### What They Are

Test Scenarios are **high-level descriptions** of what needs to be tested. They describe the "what" without the "how." Each scenario can map to multiple test cases.

### Example: Login Feature Scenarios

| Scenario ID | Test Scenario |
|---|---|
| TS_LOGIN_001 | Verify that a registered user can log in with valid credentials |
| TS_LOGIN_002 | Verify that login fails with invalid password |
| TS_LOGIN_003 | Verify that login fails with unregistered email |
| TS_LOGIN_004 | Verify account lockout after multiple failed attempts |
| TS_LOGIN_005 | Verify the "Forgot Password" functionality |
| TS_LOGIN_006 | Verify that a user can log in using social login (Google) |
| TS_LOGIN_007 | Verify the "Remember Me" functionality |
| TS_LOGIN_008 | Verify session timeout after inactivity |
| TS_LOGIN_009 | Verify that a deactivated account cannot log in |
| TS_LOGIN_010 | Verify login from multiple devices simultaneously |

### When to Write Scenarios

- During **requirements analysis** — to understand what needs testing
- During **sprint planning** — to estimate effort
- For **coverage review** — to ensure nothing is missed
- As a **communication tool** — stakeholders understand scenarios more easily than detailed test cases

---

## Test Cases — The Detailed Level

### Anatomy of a Test Case

A well-written test case has these fields:

| Field | Description | Example |
|---|---|---|
| **Test Case ID** | Unique identifier | TC_LOGIN_001 |
| **Test Scenario** | Related scenario | TS_LOGIN_001 |
| **Test Case Title** | Brief description | Valid login with correct credentials |
| **Preconditions** | What must be true before starting | User account exists, user is on login page |
| **Test Steps** | Step-by-step instructions | 1. Enter email... 2. Enter password... |
| **Test Data** | Specific data to use | Email: john@test.com, Password: Pass@123 |
| **Expected Result** | What should happen | User redirected to dashboard, welcome message shown |
| **Actual Result** | What actually happened (filled during execution) | (filled during test run) |
| **Status** | Pass/Fail/Blocked/Skipped | (filled during test run) |
| **Priority** | How important | High |
| **Module** | Feature area | Authentication |
| **Created By** | Author | Alice |
| **Created Date** | When written | 2026-03-15 |

### Example: Complete Test Case

```
Test Case ID: TC_LOGIN_001
Title: Valid login with correct email and password
Module: Authentication
Priority: High
Preconditions:
  - User account "john@test.com" exists with password "Pass@123"
  - User is not currently logged in
  - Login page is loaded

Test Steps:
  Step 1: Enter "john@test.com" in the Email field
  Step 2: Enter "Pass@123" in the Password field
  Step 3: Click the "Sign In" button

Expected Result:
  - User is redirected to the Dashboard page
  - Welcome message "Hello, John" is displayed
  - User's name appears in the top-right corner
  - Session cookie is created

Test Data:
  - Email: john@test.com
  - Password: Pass@123
```

### Example: Negative Test Case

```
Test Case ID: TC_LOGIN_005
Title: Login with incorrect password
Module: Authentication
Priority: High
Preconditions:
  - User account "john@test.com" exists with password "Pass@123"
  - User is on the login page
  - Account is not locked

Test Steps:
  Step 1: Enter "john@test.com" in the Email field
  Step 2: Enter "WrongPassword" in the Password field
  Step 3: Click the "Sign In" button

Expected Result:
  - User stays on the login page
  - Error message "Invalid email or password" is displayed
  - Password field is cleared
  - Failed attempt counter increments by 1
  - No session cookie is created
```

```recall
Q: What fields should a well-written test case contain?
A: A test case should have: **Test Case ID** (unique identifier), **Title** (brief description), **Preconditions** (setup needed), **Test Steps** (step-by-step instructions), **Test Data** (specific inputs), **Expected Result** (what should happen), **Actual Result** (filled during execution), **Status** (Pass/Fail/Blocked), **Priority** (High/Medium/Low), and **Module** (feature area).
```

---

## Best Practices for Writing Test Cases

### 1. One Test Case = One Thing

Each test case should verify **one specific thing**. Do not combine multiple verifications into one test case.

**Bad:** "Verify login, then search for a product, then add to cart, then checkout"
**Good:** Four separate test cases, one for each action

### 2. Be Specific and Unambiguous

Anyone should be able to execute your test case and get the same result.

**Bad Step:** "Enter valid credentials and log in"
**Good Step:** "Enter 'john@test.com' in the Email field and 'Pass@123' in the Password field. Click 'Sign In'."

### 3. Include Preconditions

State everything that must be true before the test starts.

**Bad:** No preconditions listed
**Good:** "User account 'john@test.com' exists with password 'Pass@123'. User is on the login page. Account is in 'Active' status."

### 4. Expected Results Must Be Measurable

**Bad:** "Login should work"
**Good:** "User is redirected to '/dashboard'. Welcome message 'Hello, John' is visible. Session cookie 'auth_token' is set."

### 5. Include Both Positive and Negative Test Cases

- **Positive:** Valid inputs that should succeed
- **Negative:** Invalid inputs that should fail gracefully

Aim for roughly **60-70% positive** and **30-40% negative** test cases.

### 6. Make Test Cases Independent

Each test case should be executable on its own, without depending on the result of another test case.

**Bad:** TC_003 depends on TC_002 passing (creates dependency chains)
**Good:** TC_003 has its own preconditions to set up whatever TC_002 would have created

### 7. Use Consistent Naming

Follow a naming convention:
- `TC_MODULE_NNN` — e.g., TC_LOGIN_001, TC_CART_015, TC_PAYMENT_003
- Names should be descriptive: "Login with valid credentials" not "Test 1"

---

## Test Cases vs Test Scenarios — Comparison

| Aspect | Test Scenario | Test Case |
|---|---|---|
| **Level** | High-level | Detailed |
| **Describes** | What to test | How to test |
| **Steps** | None | Step-by-step instructions |
| **Test data** | Not specified | Specific values |
| **Written by** | Senior testers, BA, PO | Testers |
| **Example** | "Verify user registration" | "Enter 'john@test.com' in email field..." |
| **1 scenario maps to** | Multiple test cases | One specific verification |

### One Scenario, Multiple Test Cases

**Scenario:** "Verify that a user can register"

This generates multiple test cases:
| TC ID | Test Case |
|---|---|
| TC_REG_001 | Register with all valid fields |
| TC_REG_002 | Register with existing email (should fail) |
| TC_REG_003 | Register with invalid email format |
| TC_REG_004 | Register with password less than 8 chars |
| TC_REG_005 | Register with mismatched password/confirm |
| TC_REG_006 | Register with empty required fields |
| TC_REG_007 | Register with name containing special chars |
| TC_REG_008 | Verify confirmation email is sent |

---

## Requirements Traceability Matrix (RTM)

### What It Is

An RTM is a table that **maps each requirement to its corresponding test cases**. It ensures every requirement is tested (complete coverage) and every test case traces back to a requirement (no wasted tests).

### Why It Matters

- **Forward Traceability:** Requirement → Test Case (ensures every requirement is tested)
- **Backward Traceability:** Test Case → Requirement (ensures every test has a purpose)
- **Bidirectional Traceability:** Both directions (the gold standard)

### RTM Example

| Req ID | Requirement | Test Scenario | Test Cases | Status |
|---|---|---|---|---|
| REQ-001 | User can register with email | TS_REG_001 | TC_REG_001, TC_REG_002, TC_REG_003 | Covered |
| REQ-002 | User can log in | TS_LOGIN_001 | TC_LOGIN_001 - TC_LOGIN_010 | Covered |
| REQ-003 | User can search products | TS_SEARCH_001 | TC_SEARCH_001 - TC_SEARCH_008 | Covered |
| REQ-004 | User can add to cart | TS_CART_001 | TC_CART_001 - TC_CART_006 | Covered |
| REQ-005 | User can checkout | TS_CHECKOUT_001 | TC_CHECKOUT_001 - TC_CHECKOUT_012 | Covered |
| REQ-006 | Admin can manage users | TS_ADMIN_001 | Not yet written | **Gap!** |

The RTM immediately shows that REQ-006 has no test cases — a coverage gap that needs to be addressed.

### Benefits of RTM

1. **Complete coverage** — no requirement goes untested
2. **Impact analysis** — when a requirement changes, you know exactly which test cases to update
3. **Progress tracking** — shows testing progress per requirement
4. **Audit compliance** — required in regulated industries (healthcare, finance)

```recall
Q: What is an RTM and what are its two directions?
A: An RTM (Requirements Traceability Matrix) **maps requirements to test cases**. **Forward Traceability** (Requirement → Test Cases) ensures every requirement is tested. **Backward Traceability** (Test Case → Requirement) ensures every test has a purpose. **Bidirectional Traceability** (both directions) is the gold standard. It helps find coverage gaps and assess change impact.
```

---

## Test Data Management

### What Is Test Data?

Test data is the specific input values used during test execution. Good test data is as important as good test cases.

### Types of Test Data

| Type | Description | Example |
|---|---|---|
| **Valid data** | Correct inputs that should be accepted | "john@test.com", age: 25 |
| **Invalid data** | Incorrect inputs that should be rejected | "not-an-email", age: -5 |
| **Boundary data** | Values at the edges of valid ranges | age: 17, 18, 65, 66 |
| **Production-like data** | Data that mimics real-world patterns | Real names, realistic addresses |
| **Masked data** | Production data with sensitive info removed | Real structure, fake values |

### Test Data Best Practices

1. **Never use real production data** with personal information (GDPR, HIPAA)
2. **Create reusable data sets** that multiple test cases can share
3. **Include edge cases** in your data (empty, very long, special characters)
4. **Document your data** — other testers need to know what data exists
5. **Reset data between test runs** — tests should not interfere with each other

---

## Common Interview Questions

**Q: How do you write a test case for a login page?**
> I would start by identifying the scenarios: valid login, wrong password, wrong email, empty fields, locked account, etc. For each scenario, I write a detailed test case with preconditions (account exists, page is loaded), specific steps (enter email, enter password, click Sign In), specific test data (john@test.com, Pass@123), and expected results (redirected to dashboard, welcome message shown). I cover both positive and negative cases.

**Q: What is an RTM and why is it important?**
> An RTM maps each requirement to its test cases and vice versa. It ensures complete coverage — every requirement has tests, and every test traces to a requirement. It also helps with impact analysis when requirements change — I can immediately see which test cases are affected.

**Q: How many test cases should a feature have?**
> It depends on the feature's complexity and risk. A simple "About Us" page might need 5-10 test cases. A login feature might need 20-30. A checkout flow might need 50+. I use test design techniques (EP, BVA, Decision Tables) to determine the right number — enough to provide confidence without wasting effort.

**Q: What makes a bad test case?**
> Vague steps ("enter valid data"), missing preconditions, combining multiple verifications in one case, missing negative cases, unclear expected results ("it should work"), and test data that is not specified. A bad test case gives different results when different people run it.

---

## Key Takeaways

1. **Test Scenarios** are high-level (what); **Test Cases** are detailed (how)
2. One scenario maps to **multiple test cases**
3. Good test cases are **specific, independent, and have clear expected results**
4. The **RTM** ensures every requirement is tested — no gaps
5. Include both **positive and negative** test cases (60/40 split)
6. **Test data** is as important as test steps — be specific

```recall
Q: How do you ensure complete test coverage for a feature?
A: 1. Map all requirements to test scenarios using an **RTM**. 2. For each scenario, write detailed test cases using **EP, BVA, and Decision Tables**. 3. Include both **positive and negative** test cases. 4. Add **error guessing** test cases for common pitfalls. 5. Review the RTM for gaps — any requirement without test cases is a risk. 6. Use **exploratory testing** to find issues not covered by formal test cases.
```
