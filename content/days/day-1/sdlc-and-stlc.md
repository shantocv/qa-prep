# SDLC and STLC

**Main:** true

Understanding the Software Development Life Cycle (SDLC) and the Software Testing Life Cycle (STLC) is absolutely essential for any tester. These frameworks define **how software is built** and **how testing fits into that process**. Every interview will touch on this topic.

---

## What is SDLC?

The **Software Development Life Cycle (SDLC)** is a structured process that defines the phases involved in developing software from initial idea to final deployment and maintenance.

Think of SDLC like building a house:
- First, you figure out what the homeowner wants (requirements)
- Then, an architect draws blueprints (design)
- Builders construct the house (development)
- Inspectors check everything works (testing)
- The family moves in (deployment)
- You fix things that break over time (maintenance)

### Why SDLC Matters for Testers

As a tester, you need to understand SDLC because:
1. Your work **maps to specific SDLC phases**
2. Different SDLC models affect **when and how** you test
3. Interviewers expect you to know where testing fits in the bigger picture
4. It helps you communicate with developers, PMs, and stakeholders

---

## SDLC Phases

### Phase 1: Requirements Gathering and Analysis

**What happens:** Business analysts, product owners, and stakeholders define what the software should do. They document functional and non-functional requirements.

**Key documents produced:**
- Business Requirements Document (BRD)
- Functional Requirements Specification (FRS)
- Software Requirements Specification (SRS)

**Tester's role:** Review requirements for completeness, clarity, and testability. Ask questions like:
- "What should happen if the user enters invalid data?"
- "What are the performance expectations?"
- "Are there any edge cases not covered?"

**Example:** For a login feature, requirements might say "User can log in with email and password." A good tester asks: "What happens with wrong password? How many attempts before lockout? Is there a 'forgot password' option?"

### Phase 2: System Design

**What happens:** Architects and senior developers design the system architecture, database schema, UI wireframes, and API contracts.

**Key documents produced:**
- High-Level Design (HLD) — overall architecture, technology stack, system components
- Low-Level Design (LLD) — detailed component design, class diagrams, database tables

**Tester's role:** Review design documents for:
- Consistency with requirements
- Potential design flaws
- Testability of the proposed architecture

### Phase 3: Implementation (Coding)

**What happens:** Developers write the actual code based on the design documents.

**Tester's role:**
- Prepare test cases and test data
- Set up test environments
- Write automation scripts (if applicable)
- Participate in code reviews (in some teams)

### Phase 4: Testing

**What happens:** The developed software is tested against the requirements using various testing techniques and levels (unit, integration, system, acceptance).

**Key activities:**
- Execute test cases
- Report defects
- Retest fixed defects
- Regression testing
- Sign-off on test completion

### Phase 5: Deployment

**What happens:** The tested software is released to the production environment where end users can access it.

**Types of deployment:**
- **Big Bang** — Everything deployed at once
- **Phased/Rolling** — Deployed to groups of users gradually
- **Blue-Green** — Two identical environments; switch traffic between them
- **Canary** — Deploy to a small percentage of users first

**Tester's role:** Smoke testing in production, monitoring for issues

### Phase 6: Maintenance

**What happens:** After deployment, bugs are fixed, features are enhanced, and the system is updated to adapt to changing needs.

**Types of maintenance:**
- **Corrective** — Fixing bugs found in production
- **Adaptive** — Updating for new environments (new OS, new browser)
- **Perfective** — Enhancing performance or adding features
- **Preventive** — Refactoring to prevent future problems

```recall
Q: What are the 6 phases of SDLC?
A: 1. **Requirements Gathering and Analysis** — Define what the software should do. 2. **System Design** — Architect the solution (HLD and LLD). 3. **Implementation/Coding** — Developers write the code. 4. **Testing** — Verify and validate the software. 5. **Deployment** — Release to production. 6. **Maintenance** — Fix bugs, enhance features, adapt to changes.
```

---

## SDLC Models

Different teams follow different SDLC models. Here are the most important ones:

### 1. Waterfall Model

The original, sequential model. Each phase must be completed before the next begins.

```
Requirements → Design → Coding → Testing → Deployment → Maintenance
```

| Pros | Cons |
|---|---|
| Simple to understand | No going back to previous phases |
| Well-documented | Testing happens late |
| Clear milestones | Not suitable for changing requirements |
| Good for small, well-defined projects | High risk — issues found late |

**When used:** Government projects, projects with very clear and fixed requirements.

### 2. V-Model (Verification and Validation Model)

An extension of Waterfall where each development phase has a corresponding testing phase.

```
Requirements Analysis    ←→    Acceptance Testing
  System Design          ←→    System Testing
    Architecture Design  ←→    Integration Testing
      Module Design      ←→    Unit Testing
        Coding
```

| Pros | Cons |
|---|---|
| Testing planned from the start | Still sequential |
| Each dev phase has a test phase | No working software until coding is done |
| Defects found earlier than Waterfall | Not flexible for changing requirements |

**Key insight for interviews:** The V-Model shows that test planning should happen **in parallel with development**, not after it.

### 3. Agile Model

Iterative and incremental. Software is developed in small chunks (sprints/iterations), with testing happening in every iteration.

```
Sprint 1: [Plan → Design → Code → Test → Review]
Sprint 2: [Plan → Design → Code → Test → Review]
Sprint 3: [Plan → Design → Code → Test → Review]
...
```

| Pros | Cons |
|---|---|
| Flexible to changing requirements | Requires experienced team |
| Continuous feedback | Less documentation |
| Testing integrated throughout | Scope can creep |
| Working software delivered frequently | Can be chaotic without discipline |

**When used:** Most modern software companies. (We cover Agile in depth on Day 6.)

### 4. Iterative Model

Similar to Agile but with larger iterations. Each iteration produces a version of the software with increasing features.

### 5. Spiral Model

Combines iterative development with risk analysis. Each loop of the spiral adds more features while addressing identified risks.

**When used:** Large, complex, high-risk projects (defense, healthcare).

```recall
Q: What is the V-Model and how does it differ from Waterfall?
A: The **V-Model** is an extension of Waterfall where each development phase on the left side has a corresponding **testing phase on the right side** (Requirements ↔ Acceptance Testing, System Design ↔ System Testing, etc.). Unlike Waterfall where testing is a single phase at the end, the V-Model ensures **test planning starts early** alongside each development phase.
```

---

## What is STLC?

The **Software Testing Life Cycle (STLC)** is a sequence of specific activities performed during the testing process to ensure software quality. It runs **within and alongside** the SDLC.

Key point: STLC is not just "run tests and report bugs." It is a structured, systematic process with defined phases, entry criteria, exit criteria, and deliverables.

---

## STLC Phases — In Detail

### Phase 1: Requirements Analysis

**What happens:** Testers study the requirements (SRS, BRD, FRS) to understand what needs to be tested and identify testable requirements.

**Activities:**
- Review requirements documents
- Identify types of testing to be performed
- Identify testable and non-testable requirements
- Clarify ambiguous requirements with BA/PO
- Create Requirements Traceability Matrix (RTM) — maps requirements to test cases

**Entry Criteria:**
- Requirements documents are available
- Acceptance criteria are defined

**Exit Criteria:**
- RTM is created
- Automation feasibility analysis is done
- All queries on requirements are resolved

**Deliverables:**
- RTM (initial version)
- Automation feasibility report
- List of questions/clarifications

### Phase 2: Test Planning

**What happens:** The Test Lead or Test Manager creates a test plan that defines the scope, approach, resources, schedule, and risks for testing.

**Activities:**
- Define test scope (what to test and what NOT to test)
- Choose testing types and techniques
- Estimate effort and schedule
- Identify resources (people, tools, environments)
- Identify risks and mitigation plans
- Define entry and exit criteria for testing

**Entry Criteria:**
- Requirements are analyzed
- RTM is available

**Exit Criteria:**
- Test plan document is approved

**Deliverables:**
- Test Plan document
- Effort estimation document

### Phase 3: Test Case Development

**What happens:** Testers write detailed test cases and prepare test data based on the requirements and test plan.

**Activities:**
- Write test cases (step-by-step instructions to verify requirements)
- Write test scenarios (high-level descriptions of what to test)
- Create test data
- Review and finalize test cases
- Create automation scripts (if applicable)

**Entry Criteria:**
- Requirements are clear
- Test plan is approved

**Exit Criteria:**
- Test cases are written, reviewed, and approved
- Test data is prepared
- Automation scripts are ready (if applicable)

**Deliverables:**
- Test cases document
- Test data
- Automation scripts

### Phase 4: Test Environment Setup

**What happens:** The test environment (hardware, software, network, test data) is configured to replicate the production environment as closely as possible.

**Activities:**
- Set up test servers and databases
- Install required software and tools
- Configure test environments
- Perform smoke testing to ensure the environment works
- Prepare test data in the environment

**Entry Criteria:**
- System design and architecture documents are available
- Environment setup plan is ready

**Exit Criteria:**
- Test environment is up and running
- Smoke test of the environment passes

**Deliverables:**
- Test environment setup
- Smoke test results

**Common interview question:** "What challenges have you faced with test environments?"
Good answers include: environment instability, data refresh issues, environment not matching production, resource contention with other teams.

### Phase 5: Test Execution

**What happens:** Testers execute test cases in the prepared environment, compare actual results with expected results, and report defects.

**Activities:**
- Execute test cases (manual and/or automated)
- Log results (Pass/Fail/Block/Skip)
- Report defects in the bug tracking tool
- Retest fixed defects
- Perform regression testing
- Update test cases if needed

**Entry Criteria:**
- Test plan and test cases are approved
- Test environment is ready
- Build is deployed and smoke test passes

**Exit Criteria:**
- All planned test cases are executed
- All critical/high defects are fixed and retested
- Test summary report is prepared

**Deliverables:**
- Test execution results
- Defect reports
- Updated RTM

### Phase 6: Test Closure

**What happens:** Testing is complete. The team evaluates the testing process, documents lessons learned, and prepares final reports.

**Activities:**
- Evaluate exit criteria — are we done?
- Prepare test summary report
- Collect and archive test artifacts (test cases, defect reports, logs)
- Conduct retrospective — what went well, what can improve
- Calculate test metrics (pass rate, defect density, etc.)

**Entry Criteria:**
- Test execution is complete
- All critical defects are resolved

**Exit Criteria:**
- Test closure report is signed off
- All artifacts are archived

**Deliverables:**
- Test Summary Report
- Test Closure Report
- Lessons learned document
- Test metrics

```recall
Q: What are the 6 phases of STLC?
A: 1. **Requirements Analysis** — Study requirements, identify testable items, create RTM. 2. **Test Planning** — Define scope, approach, resources, schedule, risks. 3. **Test Case Development** — Write test cases, prepare test data. 4. **Test Environment Setup** — Configure hardware, software, and test data. 5. **Test Execution** — Run tests, report defects, retest, regression test. 6. **Test Closure** — Evaluate completion, document lessons learned, archive artifacts.
```

---

## How SDLC and STLC Map to Each Other

This is a critical interview topic. Here is how the phases align:

| SDLC Phase | STLC Phase | Tester Activities |
|---|---|---|
| Requirements Gathering | Requirements Analysis | Review requirements, create RTM, identify testable items |
| System Design | Test Planning | Create test plan, define test strategy, estimate effort |
| Implementation (Coding) | Test Case Development + Environment Setup | Write test cases, prepare data, set up environments |
| Testing | Test Execution | Execute tests, report bugs, retest, regression test |
| Deployment | Test Execution (Production) | Smoke test in production, sanity checks |
| Maintenance | Test Closure + Ongoing Testing | Regression testing for patches, test closure reports |

### Key Insight

Testing is NOT a single phase that happens after coding. In modern teams:
- Test **planning** starts during requirements
- Test **design** starts during system design
- Test **environment** setup happens during coding
- Test **execution** starts as soon as builds are available
- Test **closure** continues even after deployment

This concept of starting testing activities early is called **"Shift Left"** testing.

```recall
Q: What is "Shift Left" testing?
A: Shift Left testing means **starting testing activities as early as possible** in the SDLC, rather than waiting until after coding is complete. For example: reviewing requirements during the requirements phase, creating test plans during design, and writing test cases during development. This catches defects earlier when they are **cheaper to fix**.
```

---

## Entry Criteria and Exit Criteria

Every STLC phase has **entry criteria** (conditions that must be met to start the phase) and **exit criteria** (conditions that must be met to complete the phase).

### Why This Matters

- Entry criteria prevent you from starting work that is doomed to fail (e.g., writing test cases when requirements are unclear)
- Exit criteria prevent you from moving on when important work is incomplete (e.g., starting execution when test cases have not been reviewed)

### Example: Entry and Exit Criteria for Test Execution

**Entry Criteria:**
- Test plan is signed off
- Test cases are reviewed and approved
- Test environment is ready
- Test data is prepared
- Build is deployed and smoke test passes
- All blocker/critical defects from previous build are fixed

**Exit Criteria:**
- All test cases are executed
- Defect summary report is generated
- All critical and high-severity defects are closed
- Test coverage meets the minimum threshold (e.g., 95%)
- Test execution report is signed off

---

## Test Deliverables / Test Artifacts

Throughout the STLC, testers produce various documents and artifacts:

| Phase | Deliverables |
|---|---|
| Requirements Analysis | RTM, Automation Feasibility Report |
| Test Planning | Test Plan, Test Strategy, Effort Estimation |
| Test Case Development | Test Cases, Test Scenarios, Test Data, Automation Scripts |
| Environment Setup | Environment Configuration, Smoke Test Results |
| Test Execution | Test Execution Report, Defect Reports, Updated RTM |
| Test Closure | Test Summary Report, Test Closure Report, Metrics, Lessons Learned |

---

## Common Interview Questions — SDLC & STLC

**Q: What is the difference between SDLC and STLC?**
> SDLC is the overall process for developing software (from requirements to maintenance). STLC is specifically the process for testing software. STLC runs within and alongside SDLC — it covers how testing activities are organized and executed.

**Q: When does testing start in SDLC?**
> Testing activities start as early as the requirements phase. Requirements review is a form of testing (verification). In modern Agile teams, testing is continuous throughout the entire SDLC, not just a phase at the end.

**Q: What is an RTM and why is it important?**
> RTM stands for Requirements Traceability Matrix. It maps each requirement to its corresponding test cases. It ensures complete test coverage (every requirement has tests) and helps track the impact when requirements change.

**Q: What happens if you skip Test Planning?**
> Without test planning, testing becomes unstructured and chaotic. You may miss critical areas, waste time on low-priority tests, run out of time, miss deadlines, and deliver poor quality. The test plan defines what to test, how to test, when to test, and with what resources.

**Q: What is the difference between a Test Plan and a Test Strategy?**
> A Test Plan is project-specific and details what to test, how, when, and by whom. A Test Strategy is organization-level and defines the overall testing approach, tools, and standards used across all projects. Test Strategy is usually created once; Test Plans are created per project.

---

## Key Takeaways

1. **SDLC** defines how software is built; **STLC** defines how testing is organized within that process
2. STLC has 6 phases: Requirements Analysis, Test Planning, Test Case Development, Environment Setup, Test Execution, Test Closure
3. Each STLC phase has **entry criteria**, **exit criteria**, and **deliverables**
4. Testing is NOT a single phase — it spans the entire SDLC (**Shift Left**)
5. The **V-Model** clearly shows the relationship between development and testing phases
6. **RTM** ensures every requirement has corresponding test cases

```recall
Q: What is a Requirements Traceability Matrix (RTM)?
A: An RTM is a document that **maps each requirement to its corresponding test cases**. It ensures that every requirement is covered by at least one test case (complete coverage) and helps assess the impact of requirement changes on testing. It is created during the Requirements Analysis phase of STLC and updated throughout the project.
```
