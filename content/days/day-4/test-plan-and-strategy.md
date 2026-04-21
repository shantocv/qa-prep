# Test Plan and Test Strategy

**Main:** true

A Test Plan is the **most important document** a QA team produces. It is the blueprint for all testing activities — what to test, how to test, who will test, when, and with what resources. Knowing how to create and explain a test plan is critical for interviews.

---

## What is a Test Plan?

A Test Plan is a **document that describes the scope, approach, resources, schedule, and activities** of intended testing activities. It answers the fundamental questions:

- **What** are we testing? (Scope)
- **How** are we testing? (Approach/Strategy)
- **Who** is testing? (Resources)
- **When** are we testing? (Schedule)
- **What** do we need? (Environment, tools, data)
- **What** are the risks? (Risk analysis)
- **When** are we done? (Exit criteria)

### Think of It Like a Battle Plan

Before soldiers go into battle, generals create a plan: objectives, resources, strategies, contingencies. A Test Plan does the same thing for testing.

Without a plan, testing is chaotic — testers duplicate effort, miss critical areas, waste time on low-priority features, and run out of time before testing the important things.

---

## IEEE 829 Test Plan Template

The IEEE 829 standard defines the structure of a test plan. Most companies do not follow it exactly, but knowing the standard shows your professionalism in interviews.

### Section 1: Test Plan Identifier

A unique ID for the document (e.g., "TP-ECOM-2026-001").

### Section 2: Introduction

- Purpose of the test plan
- Project overview
- Reference documents (requirements, design docs)

### Section 3: Test Items

What software/features will be tested:
- Application name and version
- Modules/features in scope
- Build/release number

**Example:**
> "This test plan covers the E-Commerce Platform v2.5, including: User Registration, Product Search, Shopping Cart, Checkout, and Payment Processing modules."

### Section 4: Features to be Tested

Specific features included in testing:
- User registration with email verification
- Product search with filters
- Add to cart and quantity management
- Checkout flow (guest and registered)
- Payment via credit card and PayPal
- Order confirmation email

### Section 5: Features NOT to be Tested

Equally important — what is OUT of scope:
- Admin panel (tested separately)
- Third-party payment gateway internals (Razorpay's own processing)
- Legacy features being deprecated
- Mobile app (separate test plan)

**Why this matters:** Clearly stating what is not tested prevents misunderstandings and sets expectations.

### Section 6: Approach / Test Strategy

How testing will be performed:
- Types of testing (functional, regression, performance, security)
- Test design techniques to use (EP, BVA, Decision Tables)
- Manual vs automated testing split
- Test environment details
- Test data approach

### Section 7: Pass/Fail Criteria (Entry and Exit Criteria)

**Entry Criteria** (when to start testing):
- Requirements are signed off
- Test environment is ready
- Build is deployed and smoke-tested
- Test data is prepared

**Exit Criteria** (when testing is done):
- 100% of critical test cases executed
- 95% overall test case execution
- Zero open Critical/High severity defects
- All regression tests pass
- Test summary report is generated

### Section 8: Suspension and Resumption Criteria

**Suspension Criteria** (when to stop testing):
- Build has critical blocking defects
- Test environment is down
- Major requirement changes

**Resumption Criteria** (when to restart):
- Blocking defects are fixed
- Environment is restored
- New build is available

### Section 9: Test Deliverables

Documents produced during testing:
- Test Plan (this document)
- Test Cases
- Test Execution Report
- Defect Reports
- Test Summary Report
- RTM (Requirements Traceability Matrix)

### Section 10: Testing Tasks

A breakdown of testing activities with timeline:
- Test case design: Week 1-2
- Test environment setup: Week 2
- Test execution (Cycle 1): Week 3-4
- Defect fix and retest: Week 4-5
- Regression testing: Week 5
- Test closure: Week 6

### Section 11: Environmental Needs

- Hardware: Servers, devices, network configuration
- Software: OS, browsers, databases, tools
- Test tools: JIRA (defect tracking), Selenium (automation), JMeter (performance)
- Test data: Sample users, products, orders

### Section 12: Responsibilities

| Role | Person | Responsibilities |
|---|---|---|
| Test Manager | Jane Smith | Overall test planning, reporting, risk management |
| Senior Tester | John Doe | Test case design, automation framework |
| Tester 1 | Alice | Functional testing — Registration, Search |
| Tester 2 | Bob | Functional testing — Cart, Checkout, Payment |
| Performance Tester | Charlie | Load and stress testing |

### Section 13: Staffing and Training Needs

- New testers need training on Selenium WebDriver
- All testers need access to JIRA and test environment
- Performance tester needs JMeter training

### Section 14: Schedule

| Activity | Start | End | Owner |
|---|---|---|---|
| Test Planning | Mar 1 | Mar 7 | Test Manager |
| Test Case Development | Mar 8 | Mar 21 | All Testers |
| Environment Setup | Mar 15 | Mar 21 | DevOps + QA |
| Test Execution Cycle 1 | Mar 22 | Apr 4 | All Testers |
| Regression Testing | Apr 5 | Apr 11 | All Testers |
| Test Closure | Apr 12 | Apr 14 | Test Manager |

### Section 15: Risks and Mitigation

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Test environment instability | High | Medium | Have backup environment, daily smoke tests |
| Requirement changes mid-sprint | High | High | Buffer time in schedule, change control process |
| Key tester leaves the team | Medium | Low | Cross-training, documentation |
| Third-party API downtime | Medium | Medium | Mock services for independent testing |

### Section 16: Approvals

Sign-off from:
- Test Manager
- Project Manager
- Development Lead
- Product Owner

```recall
Q: What are the key sections of a Test Plan (IEEE 829)?
A: Key sections include: **Test Items** (what to test), **Features to Test / Not to Test** (scope), **Approach** (how to test), **Entry/Exit Criteria** (when to start/stop), **Test Deliverables** (documents produced), **Environmental Needs** (hardware, software, tools), **Responsibilities** (who does what), **Schedule** (timeline), and **Risks and Mitigation**. The plan answers What, How, Who, When, and What-if.
```

---

## Test Plan vs Test Strategy

This is a **top interview question**. Many candidates confuse these two documents.

| Aspect | Test Plan | Test Strategy |
|---|---|---|
| **Scope** | Project-specific | Organization-wide |
| **Created by** | Test Manager / Test Lead | QA Manager / QA Director |
| **Created when** | At the beginning of each project | Once, updated rarely |
| **Focus** | What, how, when for THIS project | Overall approach and standards for ALL projects |
| **Content** | Detailed schedule, resources, test cases | Testing standards, tools, processes |
| **Changes** | Updated frequently as project evolves | Rarely changes |
| **Approval** | Project stakeholders | Senior management |
| **Example** | "For Project X, we will use Selenium for automation and run 500 test cases over 3 weeks with 4 testers." | "All projects in our organization will use JIRA for defect tracking, follow ISTQB standards, and maintain at least 80% test coverage." |

### Test Strategy Contents

A Test Strategy typically includes:
- Testing objectives and scope (organization-wide)
- Test levels to be performed (unit, integration, system, acceptance)
- Testing types (functional, performance, security)
- Tools and infrastructure standards
- Defect management process
- Test metrics and reporting standards
- Entry and exit criteria templates
- Roles and responsibilities framework

### Simple Analogy

- **Test Strategy** = The company's general playbook (like a sports team's philosophy — "we play aggressive defense")
- **Test Plan** = The game plan for a specific match (like the plan for Sunday's game — specific plays, formations, substitutions)

```recall
Q: What is the difference between a Test Plan and a Test Strategy?
A: A **Test Plan** is **project-specific** — it details what, how, when, and who for a particular project. Created by the Test Lead for each project. A **Test Strategy** is **organization-wide** — it defines overall testing standards, tools, and processes used across all projects. Created once by QA leadership and rarely updated. The strategy is the general playbook; the plan is the specific game plan.
```

---

## Estimation Techniques

Interviewers sometimes ask how you estimate testing effort. Here are the common techniques:

### 1. Work Breakdown Structure (WBS)

Break testing into tasks, estimate each:
- Test case writing: 15 min per test case x 200 = 50 hours
- Test execution: 10 min per test case x 200 = 33 hours
- Bug reporting and retest: 20% overhead = 17 hours
- **Total: 100 hours (2.5 weeks with 1 tester)**

### 2. Three-Point Estimation

For each task, estimate:
- **Optimistic (O):** Best case
- **Most Likely (M):** Normal case
- **Pessimistic (P):** Worst case

**Formula:** Estimate = (O + 4M + P) / 6

**Example:** Test execution phase
- O = 3 days, M = 5 days, P = 10 days
- Estimate = (3 + 20 + 10) / 6 = **5.5 days**

### 3. Historical Data

Use data from similar past projects to estimate.

---

## Writing a Test Plan in Agile

In Agile, formal IEEE 829 test plans are often considered too heavyweight. Instead, Agile teams use lighter approaches:

### Agile Test Plan (Lightweight)

A one-page document covering:
1. **Scope:** What user stories are being tested this sprint
2. **Approach:** Manual + automated, focus areas
3. **Risks:** Known risks for this sprint
4. **Environment:** Where testing happens
5. **Schedule:** Testing timeline within the sprint
6. **Exit Criteria:** Definition of Done for testing

### Test Plan as a Living Document

In Agile, the test plan is **updated every sprint**, not set in stone at the beginning of the project.

---

## Common Interview Questions

**Q: Have you written a Test Plan? Walk me through it.**
> Yes. I start by reviewing the requirements to understand the scope. Then I define what is in scope and out of scope. I outline the testing approach — which testing types we will use, manual vs automated split. I identify entry and exit criteria, list the resources and tools needed, create a schedule, and document risks with mitigation plans. Finally, I get the plan approved by the project manager and development lead.

**Q: What do you do if the test plan needs to change mid-project?**
> Test plans are living documents. When requirements change, I update the scope, adjust test cases, revise the schedule, and communicate changes to stakeholders. In Agile, this happens naturally every sprint during sprint planning.

**Q: What is the most important section of a Test Plan?**
> Risk analysis and mitigation. Without understanding risks, you might allocate effort to the wrong areas. Entry and exit criteria are a close second — they define when testing starts and when you can confidently say it is done.

---

## Key Takeaways

1. A Test Plan is the **blueprint** for all testing activities — what, how, who, when
2. IEEE 829 is the standard template — know its key sections
3. **Test Plan** is project-specific; **Test Strategy** is organization-wide
4. Always define **entry/exit criteria** — they prevent premature starts and unclear endings
5. Include **risk analysis** — it shows maturity and planning ability
6. In Agile, test plans are **lightweight and updated every sprint**

```recall
Q: What are Entry and Exit Criteria in a Test Plan? Give examples.
A: **Entry Criteria** define when testing can start: requirements signed off, test environment ready, build deployed, smoke test passed. **Exit Criteria** define when testing is complete: all critical test cases executed, zero open Critical/High defects, 95%+ test execution rate, regression tests passed. They prevent starting too early and ensure testing is truly complete.
```
