# Testing in Agile

Understanding how testing works specifically in an Agile environment is crucial. Interviewers often ask about User Stories, Acceptance Criteria, Definition of Done, and how QA fits into sprints. This topic bridges Agile theory with day-to-day testing practice.

---

## The QA Role in Agile — A Fundamental Shift

### Old Model (Waterfall QA)

```
Developers build → Throw over the wall → Testers test → Throw over the wall → Release
```

QA was a **gatekeeper** — a separate team that received the product at the end and found all the bugs.

### Agile Model

```
[Planning → Development + Testing → Review] — every sprint
```

QA is a **team member** — embedded in the team, collaborating daily, preventing defects rather than just finding them.

### What Changed

| Aspect | Waterfall QA | Agile QA |
|---|---|---|
| **When testing happens** | After development is "done" | Throughout the sprint |
| **Tester's seat** | Separate QA department | Sitting with the dev team |
| **Relationship with devs** | Adversarial ("here are your bugs") | Collaborative ("let's fix this together") |
| **Focus** | Finding defects | Preventing defects |
| **Documentation** | Heavy test plans, thousands of test cases | Lightweight, focused on current sprint |
| **Feedback loop** | Weeks or months | Hours or days |
| **Quality ownership** | QA team's responsibility | Whole team's responsibility |

---

## User Stories

### What They Are

A User Story is a **short, simple description of a feature** told from the user's perspective. It is the primary way requirements are expressed in Agile.

### Format

```
As a [type of user],
I want [some goal],
So that [some reason/benefit].
```

### Examples

```
As a registered user,
I want to reset my password via email,
So that I can regain access to my account if I forget my password.
```

```
As a store manager,
I want to view daily sales reports,
So that I can track revenue and make business decisions.
```

```
As a mobile user,
I want to log in using my fingerprint,
So that I can access the app quickly without typing my password.
```

### INVEST Criteria for Good User Stories

| Letter | Criterion | Meaning |
|---|---|---|
| **I** | Independent | Can be developed and tested independently |
| **N** | Negotiable | Details can be discussed and refined |
| **V** | Valuable | Delivers value to the user |
| **E** | Estimable | Team can estimate the effort |
| **S** | Small | Can be completed in one sprint |
| **T** | Testable | Can be verified with clear acceptance criteria |

**For testers:** The "T" (Testable) is your domain. If a story is not testable, speak up during refinement: "How will we verify this works?"

```recall
Q: What is a User Story and what format does it follow?
A: A User Story is a short description of a feature from the user's perspective, following the format: **"As a [user type], I want [goal], so that [benefit]."** Good stories follow the INVEST criteria: **Independent, Negotiable, Valuable, Estimable, Small, Testable**. Example: "As a registered user, I want to reset my password via email, so that I can regain access if I forget it."
```

---

## Acceptance Criteria

### What They Are

Acceptance Criteria are **specific, testable conditions** that a User Story must satisfy to be considered complete. They are the contract between the PO and the team — "If these criteria are met, the story is done."

### Format (Given-When-Then)

The most popular format uses the Gherkin syntax:

```
Given [some context/precondition],
When [some action is performed],
Then [expected result].
```

### Example: Password Reset Story

**User Story:**
```
As a registered user,
I want to reset my password via email,
So that I can regain access to my account if I forget my password.
```

**Acceptance Criteria:**

```
AC1: Successful password reset
  Given I am on the login page,
  When I click "Forgot Password" and enter my registered email,
  Then I receive a password reset email within 2 minutes.

AC2: Reset link works
  Given I received a password reset email,
  When I click the reset link within 24 hours,
  Then I am taken to a "Set New Password" page.

AC3: New password requirements
  Given I am on the "Set New Password" page,
  When I enter a new password that is at least 8 characters with one uppercase,
    one lowercase, and one number,
  Then my password is updated and I am redirected to the login page.

AC4: Expired link
  Given I received a password reset email more than 24 hours ago,
  When I click the reset link,
  Then I see a message "This link has expired. Please request a new one."

AC5: Unregistered email
  Given I am on the Forgot Password page,
  When I enter an email that is not registered,
  Then I see a generic message "If an account exists, you will receive an email."
  (Note: Do not reveal whether the email exists — security requirement)

AC6: Reuse prevention
  Given I have reset my password,
  When I try to use the same reset link again,
  Then I see a message "This link has already been used."
```

### Acceptance Criteria as the Foundation for Test Cases

Each Acceptance Criterion maps directly to one or more test cases:

| AC | Test Cases |
|---|---|
| AC1 | TC1: Request reset with valid email — email received. TC2: Check email arrives within 2 min. |
| AC2 | TC3: Click valid link — reset page loads. |
| AC3 | TC4: Valid new password — success. TC5: Weak password — rejected. |
| AC4 | TC6: Click expired link — error shown. |
| AC5 | TC7: Unregistered email — generic message (no info leak). |
| AC6 | TC8: Reuse link — error shown. |

**For testers:** If Acceptance Criteria are unclear, ask the PO before writing test cases. If they are missing, raise it during refinement.

```recall
Q: What are Acceptance Criteria and how are they related to test cases?
A: Acceptance Criteria are **specific, testable conditions** a User Story must satisfy to be considered done. They use the **Given-When-Then** format: "Given [context], When [action], Then [result]." Each AC maps directly to one or more **test cases**. If AC says "Given an expired link, When user clicks it, Then show error" — that becomes a test case. ACs are the bridge between requirements and testing.
```

---

## Definition of Done (DoD)

### What It Is

The Definition of Done is a **shared checklist** of criteria that EVERY story must meet before it is considered complete. It ensures consistent quality across all stories.

### Example DoD

A story is "Done" when:

- [ ] Code is written and follows coding standards
- [ ] Code is peer-reviewed (at least 1 reviewer)
- [ ] Unit tests are written and passing (>80% coverage)
- [ ] All Acceptance Criteria are met
- [ ] Functional testing is complete (manual or automated)
- [ ] No open Critical or High bugs
- [ ] Regression tests pass
- [ ] Code is deployed to the staging environment
- [ ] PO has accepted the story in Sprint Review
- [ ] Documentation is updated (if needed)
- [ ] Performance is acceptable (page load < 3 seconds)

### DoD vs Acceptance Criteria

| Aspect | Definition of Done | Acceptance Criteria |
|---|---|---|
| **Scope** | Applies to ALL stories | Specific to ONE story |
| **Content** | Quality standards and process steps | Functional requirements |
| **Example** | "Code reviewed, unit tests pass, no critical bugs" | "User can reset password via email within 2 min" |
| **Who defines** | Team (agreed upon once) | PO (per story) |
| **Changes** | Rarely — updated in retrospectives | Every story has different AC |

**Simple analogy:**
- **DoD** = Restaurant's hygiene standards (applies to every dish: clean plates, correct temperature, proper portions)
- **AC** = Recipe for a specific dish (this burger needs lettuce, tomato, cheese, medium-rare patty)

---

## Sprint Testing Strategy

### How Testing Fits Into a 2-Week Sprint

**Week 1: Preparation + Early Testing**

| Day | Developer Activity | Tester Activity |
|---|---|---|
| Mon | Sprint Planning | Sprint Planning: clarify stories, estimate testing effort |
| Tue | Start development | Write test cases for Sprint stories, prepare test data |
| Wed | Continue development | Continue test case writing, review with PO |
| Thu | First stories ready for testing | Start testing completed stories |
| Fri | Continue development | Test + report bugs on completed stories |

**Week 2: Testing + Closure**

| Day | Developer Activity | Tester Activity |
|---|---|---|
| Mon | Fix bugs, continue development | Continue testing, retest fixed bugs |
| Tue | More stories ready | Test new stories + regression |
| Wed | Bug fixes, final stories | Full testing, regression testing |
| Thu | Final bug fixes | Final regression, exploratory testing |
| Fri | Sprint Review prep | Sprint Review + Retrospective |

### Testing Within a Sprint — The Flow

```
Story enters sprint
     │
     ▼
Tester reviews AC and writes test cases
     │
     ▼
Developer completes the story
     │
     ▼
Smoke test (basic check — does it work at all?)
     │
     ▼
Execute test cases (functional testing)
     │
     ├── Bugs found → Report → Developer fixes → Retest
     │
     ▼
Regression testing (did this change break other things?)
     │
     ▼
Exploratory testing (find what scripted tests missed)
     │
     ▼
Story meets Definition of Done → DONE
```

---

## Backlog Refinement (Grooming)

### What It Is

Backlog Refinement is an ongoing activity where the team reviews upcoming Product Backlog items to:
- Add detail and clarity
- Break large stories into smaller ones
- Estimate effort (story points)
- Identify dependencies and risks

### When

Usually a dedicated 1-hour meeting mid-sprint, plus ongoing informal discussions.

### Tester's Role in Refinement

This is one of the most valuable things a tester can do:

1. **Ask clarifying questions:** "What happens when...?"
2. **Identify edge cases:** "What if the user has no items in the cart?"
3. **Suggest acceptance criteria:** "Should we add an AC for the error case?"
4. **Raise testability concerns:** "How will we test this without access to the payment sandbox?"
5. **Estimate testing effort:** "This story needs 3 days of testing"

---

## Test Automation in Agile

### Why Automation is Essential in Agile

With 2-week sprints, there is not enough time to manually regression test everything every sprint. Automation is not optional — it is essential.

### The Automation Pyramid in Agile

```
         /   E2E Tests   \        ← Few, slow, high maintenance
        /  (Selenium/Cypress)\
       /                      \
      /   API/Integration      \   ← Moderate, faster, more stable
     /   (Postman/RestAssured)  \
    /                            \
   /    Unit Tests                \  ← Many, fast, stable
  /  (JUnit/pytest/Jest)          \
 /____________________________________\
```

### What to Automate First

1. **Regression tests** — run every sprint, highest ROI for automation
2. **Smoke tests** — quick validation of every build
3. **Data-driven tests** — same test with many different data sets
4. **Stable features** — features that do not change often

### What NOT to Automate

1. **Exploratory testing** — by definition, this is creative and human-driven
2. **Frequently changing features** — automation scripts break with every change
3. **One-time tests** — not worth the automation investment
4. **Usability testing** — requires human judgment

```recall
Q: What should be automated in Agile and what should not?
A: **Automate:** Regression tests (highest ROI — run every sprint), smoke tests (build verification), data-driven tests, and tests for stable features. **Do NOT automate:** Exploratory testing (requires creativity), frequently changing features (scripts break), one-time tests (low ROI), and usability testing (requires human judgment). The goal is to automate the repetitive so testers can focus on the creative.
```

---

## Shift Left and Shift Right Testing

### Shift Left

"Shift Left" means moving testing activities **earlier** in the process:
- Review requirements and write test cases during planning
- Developers write unit tests alongside code (TDD)
- Test environments are set up before development starts
- Automation starts from sprint 1

### Shift Right

"Shift Right" means extending testing **into production**:
- Monitoring and alerting in production
- A/B testing with real users
- Canary deployments (release to small % of users first)
- Chaos engineering (deliberately break things to test resilience)

**Best practice:** Do BOTH. Shift Left to prevent defects. Shift Right to catch what prevention missed.

---

## Common Interview Questions

**Q: How do you handle testing in a 2-week sprint?**
> During sprint planning, I clarify stories and estimate testing effort. In the first few days, I write test cases while developers code. As stories are completed, I test them immediately — I do not wait for all stories to be done. I report bugs quickly so developers can fix them while the context is fresh. In the last days, I focus on regression and exploratory testing. This way, testing is continuous throughout the sprint, not crammed at the end.

**Q: What is your Definition of Done?**
> Our DoD includes: code is reviewed, unit tests pass, all acceptance criteria are met, functional testing is complete, no open critical/high bugs, regression tests pass, code is deployed to staging, and the PO has accepted the story. Every story must meet all these criteria before it moves to Done.

**Q: How do you handle changing requirements mid-sprint?**
> In general, Scrum discourages mid-sprint scope changes. But if the PO determines a change is essential, I update the affected test cases, reassess the testing effort, and communicate any impact to the sprint commitment. I keep my test suite modular so changes are easier to accommodate.

**Q: How do you ensure quality when there is not enough time for testing?**
> I prioritize using risk-based testing — focus on the highest-risk, highest-impact areas first. I automate regression tests so they run without manual effort. I use exploratory testing for efficient coverage of new features. And I raise the time concern early in the sprint so the team can adjust the scope or timeline.

---

## Key Takeaways

1. In Agile, QA is a **team member**, not a separate department
2. **User Stories** follow "As a... I want... So that..." format
3. **Acceptance Criteria** (Given-When-Then) are the bridge between requirements and test cases
4. **Definition of Done** is a universal quality checklist for every story
5. Testing in Agile is **continuous** — start as soon as stories are ready
6. **Automation is essential** — manual regression does not scale in 2-week sprints
7. **Shift Left** (test early) + **Shift Right** (test in production) = comprehensive quality

```recall
Q: What is the Definition of Done and how does it differ from Acceptance Criteria?
A: **Definition of Done (DoD)** is a shared checklist that applies to **ALL stories** — process and quality standards like "code reviewed, unit tests pass, no critical bugs." **Acceptance Criteria (AC)** are specific to **ONE story** — functional requirements like "user can reset password within 2 minutes." DoD = universal quality bar. AC = specific feature requirements.
```
