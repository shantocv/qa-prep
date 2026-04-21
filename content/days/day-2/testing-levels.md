# Testing Levels

**Main:** true

Testing levels define **when** in the development process testing happens and **what scope** each test covers. There are four standard testing levels, and they form a pyramid — from the smallest, fastest tests at the bottom to the broadest, slowest tests at the top.

---

## The Testing Pyramid

```
         /  Acceptance  \        ← Fewest tests, slowest, most expensive
        /    Testing      \
       /                    \
      /   System Testing     \
     /                        \
    /  Integration Testing     \
   /                            \
  /    Unit Testing              \   ← Most tests, fastest, cheapest
 /________________________________\
```

The pyramid tells us:
- **More tests at the bottom** (unit tests) — fast, cheap, many
- **Fewer tests at the top** (acceptance tests) — slow, expensive, few
- Each level catches different types of defects

---

## Level 1: Unit Testing

### What It Is

Unit testing tests the **smallest testable parts** of an application — individual functions, methods, or classes — in isolation from the rest of the system.

### Who Does It

Primarily **developers**. In many teams, testers are not directly involved in unit testing, but you should understand it for interviews.

### When It Happens

During the **coding phase**. Developers write unit tests as they write code (or even before, in Test-Driven Development).

### What It Looks Like

Imagine a simple function that calculates a discount:

```python
def calculate_discount(price, discount_percent):
    if price <= 0:
        raise ValueError("Price must be positive")
    if discount_percent < 0 or discount_percent > 100:
        raise ValueError("Discount must be between 0 and 100")
    return price - (price * discount_percent / 100)
```

Unit tests for this function:

```python
# Test normal discount
def test_normal_discount():
    assert calculate_discount(100, 10) == 90.0

# Test zero discount
def test_zero_discount():
    assert calculate_discount(100, 0) == 100.0

# Test full discount
def test_full_discount():
    assert calculate_discount(100, 100) == 0.0

# Test negative price
def test_negative_price():
    with pytest.raises(ValueError):
        calculate_discount(-50, 10)

# Test discount over 100%
def test_invalid_discount():
    with pytest.raises(ValueError):
        calculate_discount(100, 150)
```

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Scope** | Single function, method, or class |
| **Speed** | Very fast (milliseconds per test) |
| **Dependencies** | Mocked/stubbed (no real database, API, etc.) |
| **Written by** | Developers |
| **Tools** | JUnit (Java), pytest (Python), Jest (JavaScript), NUnit (.NET) |
| **Quantity** | Hundreds to thousands of tests |

### What Unit Tests Catch

- Logic errors in calculations
- Off-by-one errors
- Null/empty input handling
- Edge cases in individual functions
- Type errors

```recall
Q: What is Unit Testing and who typically performs it?
A: Unit Testing tests the **smallest testable parts** of an application — individual functions, methods, or classes — **in isolation**. It is primarily performed by **developers** during the coding phase. Dependencies like databases and APIs are **mocked**. Unit tests are the **fastest and cheapest** tests, and a project should have the most of them. Tools include JUnit, pytest, and Jest.
```

---

## Level 2: Integration Testing

### What It Is

Integration testing tests how **different modules or components work together**. After individual units pass their tests, integration testing checks that they communicate and interact correctly.

### Why It Is Needed

Two modules can each work perfectly on their own but fail when combined. Common integration issues:
- Data format mismatches between modules
- Incorrect API calls
- Database connection issues
- Authentication token passing failures
- Timing issues between components

### Real-World Analogy

Imagine a restaurant kitchen. Each station (grill, salad, dessert) works perfectly alone. But integration testing checks: Does the order system correctly send orders to the right station? Does the grill notify the plating station when the steak is done? Does the bill reflect what was actually served?

### Approaches to Integration Testing

#### 1. Big Bang Integration
All modules are combined at once and tested together.

| Pros | Cons |
|---|---|
| Simple approach | Hard to isolate which integration caused the failure |
| Everything tested at once | All modules must be ready |
| | Debugging is difficult |

#### 2. Top-Down Integration
Testing starts from the top-level modules and works downward. Lower modules are replaced with **stubs** (simplified versions).

```
Module A (real)
├── Module B (real)
│   ├── Module D (stub)
│   └── Module E (stub)
└── Module C (real)
    └── Module F (stub)
```

#### 3. Bottom-Up Integration
Testing starts from the lowest-level modules and works upward. Higher modules are replaced with **drivers** (simplified callers).

```
Module D (real) → called by Driver B
Module E (real) → called by Driver B
Module F (real) → called by Driver C
```

#### 4. Sandwich/Hybrid Integration
Combination of top-down and bottom-up.

### Integration Testing Example

Consider an e-commerce system with three modules:
- **User Service** — handles authentication
- **Product Service** — manages product catalog
- **Order Service** — processes orders

Integration tests might check:
- When Order Service calls User Service, does it correctly validate the auth token?
- When Order Service calls Product Service, does it correctly check product availability?
- When a product price changes in Product Service, does Order Service use the updated price?
- What happens when Product Service is down but Order Service tries to place an order?

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Scope** | Interaction between 2 or more modules |
| **Speed** | Slower than unit tests (may involve real databases, APIs) |
| **Dependencies** | Some real, some mocked |
| **Written by** | Developers or testers |
| **Focus** | Interface and data flow between modules |

```recall
Q: What is Integration Testing and why is it needed?
A: Integration Testing tests how **different modules or components work together**. It is needed because two modules can each work perfectly in isolation but fail when combined (data format mismatches, incorrect API calls, timing issues). Approaches include **Big Bang** (all at once), **Top-Down** (with stubs), **Bottom-Up** (with drivers), and **Sandwich/Hybrid**.
```

---

## Level 3: System Testing

### What It Is

System testing tests the **complete, integrated system** as a whole. It verifies that the entire application meets the specified requirements — both functional and non-functional.

### Who Does It

The **QA/Testing team**. This is typically where testers are most active.

### When It Happens

After integration testing is complete and the full system is assembled.

### What Makes It Different

- **Unit testing** tests a function
- **Integration testing** tests two modules talking to each other
- **System testing** tests the entire application end-to-end

### System Testing Example

For an e-commerce website, system tests might include:

**Functional system tests:**
1. User registers → confirms email → logs in → searches for a product → adds to cart → checks out → pays → receives confirmation email → order appears in order history
2. Admin logs in → adds a new product → sets price and inventory → product appears on the storefront → user can purchase it

**Non-functional system tests:**
1. The entire checkout flow completes in under 5 seconds
2. The system handles 5,000 concurrent shoppers
3. The site works correctly on Chrome, Firefox, and Safari

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Scope** | Complete system end-to-end |
| **Environment** | Should closely mirror production |
| **Testing types** | Both functional and non-functional |
| **Written by** | QA/Testing team |
| **Speed** | Slowest (real environment, real data flows) |
| **Tools** | Selenium, Cypress, Playwright (for web); Appium (for mobile) |

### What System Testing Catches

- End-to-end workflow failures
- Environment-specific issues
- Performance bottlenecks under realistic conditions
- Security vulnerabilities
- Compatibility issues
- Data integrity issues across the full flow

---

## Level 4: Acceptance Testing

### What It Is

Acceptance testing determines whether the software is **acceptable for delivery**. It validates that the system meets business requirements and is ready for real users.

### Types of Acceptance Testing

#### 1. User Acceptance Testing (UAT)

Performed by **actual users or business representatives** (not the QA team). They test the software from their perspective to confirm it meets their needs.

**Example:** Before launching a hospital management system, doctors and nurses use it for a trial period to verify it supports their workflows.

#### 2. Business Acceptance Testing (BAT)

Performed by business stakeholders to verify the software meets business objectives and ROI expectations.

#### 3. Contract Acceptance Testing

Performed to verify the software meets the criteria specified in a contract (common in outsourced projects).

#### 4. Regulatory/Compliance Acceptance Testing

Performed to verify the software meets industry regulations (HIPAA for healthcare, PCI DSS for payments, GDPR for data privacy).

#### 5. Alpha Testing

Performed by **internal testers** at the developer's site before releasing to external users. It is a form of acceptance testing done in-house.

#### 6. Beta Testing

Performed by a **limited group of external users** in their own environment before the public release. Users provide feedback on usability, bugs, and missing features.

### UAT Example

A company builds a new payroll system. Before go-live:

1. **HR managers** test that they can add/remove employees, set salaries, and generate reports
2. **Accountants** test that tax calculations are correct and financial reports balance
3. **Employees** test that they can view their payslips, request time off, and update their information
4. Each group signs off that the system is acceptable from their perspective

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Scope** | Business workflows and user needs |
| **Performed by** | Users, business stakeholders, or their representatives |
| **Environment** | Close to or identical to production |
| **Purpose** | Confirm the system is ready for release |
| **Output** | Sign-off / Go or No-Go decision |

```recall
Q: What are the four testing levels and how do they differ?
A: 1. **Unit Testing** — tests individual functions/methods in isolation (by developers, fastest). 2. **Integration Testing** — tests interaction between modules (checks data flow and communication). 3. **System Testing** — tests the complete system end-to-end against requirements (by QA team). 4. **Acceptance Testing** — tests from the user/business perspective to determine if the system is ready for release (by users/stakeholders, final sign-off).
```

---

## Comparison Table

| Aspect | Unit | Integration | System | Acceptance |
|---|---|---|---|---|
| **Scope** | Single function/method | Module interactions | Complete system | Business workflows |
| **Done by** | Developers | Developers/Testers | QA Team | Users/Stakeholders |
| **Environment** | Developer's machine | Test environment | Staging/Pre-prod | Production-like |
| **Speed** | Milliseconds | Seconds | Minutes | Hours |
| **Quantity** | Thousands | Hundreds | Tens to hundreds | Tens |
| **Dependencies** | All mocked | Some real, some mocked | All real | All real |
| **Catches** | Logic errors | Interface issues | End-to-end failures | Business gaps |
| **When** | During coding | After unit testing | After integration | Before release |

---

## The Testing Pyramid in Practice

### Why a Pyramid?

- **Unit tests** are fast, cheap, and give precise feedback → write many
- **Integration tests** are slower but catch different bugs → write a moderate amount
- **System/E2E tests** are slow and expensive but catch realistic issues → write fewer, focused ones
- **Acceptance tests** are the most expensive → only the most critical scenarios

### Anti-Pattern: The Ice Cream Cone

Some teams have the pyramid inverted:
- Very few unit tests
- Few integration tests
- Tons of manual system tests
- Lots of manual acceptance tests

This is expensive, slow, and fragile. Tests take hours to run, are hard to maintain, and provide slow feedback.

### Industry Recommendation (Google's Split)

Google recommends:
- **70%** Unit tests
- **20%** Integration tests
- **10%** System/E2E tests

This is a guideline, not a hard rule. The right split depends on your context (Testing Principle 6!).

```recall
Q: What is the Testing Pyramid and what is the recommended test distribution?
A: The Testing Pyramid recommends having **more tests at the bottom (unit) and fewer at the top (E2E/acceptance)**. Google's recommended split: **70% unit tests, 20% integration tests, 10% E2E/system tests**. The rationale: unit tests are fast, cheap, and precise; E2E tests are slow, expensive, and brittle. The anti-pattern (inverted pyramid / "ice cream cone") with mostly manual E2E tests is costly and slow.
```

---

## Common Interview Questions

**Q: What is the difference between System Testing and Acceptance Testing?**
> System Testing is done by the QA team to verify the system meets technical and functional requirements. Acceptance Testing is done by users or business stakeholders to verify the system meets their business needs and is acceptable for release. System testing is "does it work per the spec?" while acceptance testing is "does it solve our problem?"

**Q: Who performs UAT?**
> UAT is performed by actual end users or their business representatives — NOT the QA team. Testers may help set up the UAT environment and assist users, but the testing and sign-off must come from the business side.

**Q: Can you skip integration testing and go straight from unit to system testing?**
> Technically you could, but it is risky. Unit tests verify individual components work, and system tests verify the whole thing works. Without integration testing, when a system test fails, you will not know which specific interaction between modules caused the failure. Integration testing provides that middle layer of confidence.

---

## Key Takeaways

1. Four testing levels: **Unit → Integration → System → Acceptance**
2. Each level tests a **different scope** and catches **different defects**
3. The **Testing Pyramid** recommends more unit tests, fewer E2E tests
4. **Unit tests** are fast and cheap; **Acceptance tests** are slow and expensive
5. **System testing** is done by QA; **Acceptance testing** is done by users
6. Skipping any level creates risk — each level catches unique defects
