# Top 50 QA Interview Questions

**Main:** true

---

## How to Use This Guide

These 50 questions cover every major topic from the 21-day program. For each question:
- Read the question and try to answer it from memory first
- Then read the answer to fill in any gaps
- Practice saying answers out loud (not just reading them)

---

## Section 1: Testing Fundamentals (Q1-Q10)

### Q1: What is software testing?

**A:** Software testing is the process of evaluating a software application to find differences between the expected behavior (requirements) and the actual behavior. It is not just about finding bugs — it also involves verifying that the software meets requirements, is reliable, performs well, and is usable. Testing builds confidence that the software is ready for release.

### Q2: What is the difference between Verification and Validation?

**A:** **Verification** asks "Are we building the product right?" — it checks that the product matches its specifications through reviews, inspections, and walkthroughs (no code execution). **Validation** asks "Are we building the right product?" — it checks that the product meets user needs through actual testing (executing code). Verification is static; validation is dynamic.

### Q3: Explain the Software Testing Life Cycle (STLC).

**A:** The STLC has 6 phases:
1. **Requirement Analysis** — Understand what to test, identify testable requirements
2. **Test Planning** — Define strategy, estimate effort, allocate resources, choose tools
3. **Test Case Design** — Write test cases, create test data, set up test environments
4. **Test Environment Setup** — Configure hardware, software, and tools
5. **Test Execution** — Run test cases, log results, report defects
6. **Test Closure** — Summarize results, collect metrics, document lessons learned

### Q4: What are the 7 Principles of Testing (ISTQB)?

**A:**
1. **Testing shows the presence of defects, not their absence** — You can find bugs, but you can never prove there are zero bugs
2. **Exhaustive testing is impossible** — You cannot test every possible combination; use risk-based approaches
3. **Early testing saves time and money** — Bugs found early are cheaper to fix
4. **Defects cluster together** — 80% of bugs are in 20% of modules (Pareto principle)
5. **Pesticide paradox** — Running the same tests repeatedly will not find new bugs; update tests regularly
6. **Testing is context-dependent** — A banking app needs different testing than a gaming app
7. **Absence of errors fallacy** — A bug-free app is useless if it does not meet user needs

### Q5: What is the difference between Severity and Priority?

**A:** **Severity** measures the technical impact of a bug on the system (how bad is it?). **Priority** measures how urgently it should be fixed (how soon?). A crash on login is high severity AND high priority. A typo on the About page is low severity but could be high priority if the CEO noticed it.

| Combination | Example |
|---|---|
| High Severity, High Priority | App crashes on login |
| High Severity, Low Priority | App crashes on a rarely-used admin page |
| Low Severity, High Priority | Company logo has wrong color on homepage |
| Low Severity, Low Priority | Typo in footer text |

### Q6: What is a Test Case and what should it contain?

**A:** A test case is a set of conditions and steps to verify a specific functionality. It should contain:
- **Test Case ID**: Unique identifier
- **Title**: Clear description of what is being tested
- **Preconditions**: Required setup before execution
- **Steps**: Numbered steps to perform
- **Expected Result**: What should happen
- **Actual Result**: What actually happened (filled during execution)
- **Status**: Pass/Fail/Blocked
- **Priority**: High/Medium/Low

### Q7: What is the difference between Smoke Testing and Sanity Testing?

**A:** **Smoke testing** is a broad, shallow test of major functionality to see if the build is stable enough to test further (like checking if a house's plumbing, electricity, and doors all work). **Sanity testing** is a narrow, deep test of a specific functionality after a bug fix or small change (like checking if a fixed plumbing pipe actually works now). Smoke = wide and shallow; Sanity = narrow and deep.

### Q8: Explain the Bug Life Cycle.

**A:** The standard bug life cycle:
1. **New** — Bug is reported by tester
2. **Assigned** — Bug is assigned to a developer
3. **Open** — Developer starts investigating
4. **Fixed** — Developer has fixed the bug
5. **Retest** — Tester verifies the fix
6. **Verified/Closed** — Fix confirmed, bug is closed
7. **Reopened** — If the fix did not work, bug goes back to the developer

Additional states: **Duplicate** (already reported), **Rejected** (not a bug), **Deferred** (fix postponed to next release).

### Q9: What is Regression Testing?

**A:** Regression testing is re-running existing test cases after a code change to ensure that the change did not break existing functionality. For example, if a developer fixes the login feature, regression testing verifies that dashboard, profile, and settings still work. It is typically automated because it involves running the same tests repeatedly.

### Q10: What is the difference between Black Box and White Box Testing?

**A:** **Black box testing** tests the application from the outside — the tester does not know the internal code. Tests are based on requirements and specifications (input/output behavior). **White box testing** tests the internal structure of the code — the tester has access to the source code and tests code paths, branches, and logic. Most QA testers do black box testing; developers typically do white box testing.

```recall
Q: What is the difference between Smoke Testing and Regression Testing?
A: **Smoke Testing** is a quick, broad check of major features to verify the build is stable enough to test (run at the start of a test cycle). **Regression Testing** is a thorough re-run of existing test cases after a code change to ensure nothing is broken (run after every change). Smoke = "Is this build worth testing?"; Regression = "Did the changes break anything?"
```

---

## Section 2: Testing Types & Techniques (Q11-Q20)

### Q11: What are the different levels of testing?

**A:** Four levels, from smallest to largest:
1. **Unit Testing** — Test individual functions/methods (done by developers)
2. **Integration Testing** — Test how modules work together (e.g., login connects to database)
3. **System Testing** — Test the complete application end-to-end
4. **Acceptance Testing** — Verify the system meets business requirements (UAT by users/stakeholders)

### Q12: What is Boundary Value Analysis (BVA)?

**A:** BVA tests the values at the edges of valid ranges, where bugs are most likely. For a field accepting ages 18-65:
- Test: 17 (just below), 18 (lower boundary), 19 (just above lower)
- Test: 64 (just below upper), 65 (upper boundary), 66 (just above)

### Q13: What is Equivalence Partitioning?

**A:** Equivalence partitioning divides input data into groups (partitions) where all values in a group are expected to behave the same way. You test one value from each partition instead of testing every possible value. For age 18-65: Partition 1 (invalid: <18), Partition 2 (valid: 18-65), Partition 3 (invalid: >65). Test one value from each: 10, 30, 70.

### Q14: What is the difference between Functional and Non-Functional Testing?

**A:** **Functional testing** verifies what the system does — does the login work? Does checkout calculate the right total? **Non-functional testing** verifies how well the system does it — is it fast enough (performance)? Is it secure? Is it usable? Is it compatible across browsers?

### Q15: What is Exploratory Testing?

**A:** Exploratory testing is a simultaneous approach to test design and test execution. The tester explores the application without predefined test cases, using their experience and intuition to find bugs. It is especially valuable for finding bugs that scripted tests miss. It is structured through session-based testing with time-boxed sessions and charters.

### Q16: What is a Test Plan?

**A:** A test plan is a document that describes the scope, approach, resources, and schedule for testing. It includes: objectives, scope (what to test and what not), test strategy, entry/exit criteria, resource requirements, schedule, risk assessment, and deliverables. It is the blueprint for the entire testing effort.

### Q17: What are Entry and Exit Criteria?

**A:** **Entry criteria** are conditions that must be met before testing begins (e.g., build is deployed, test environment is ready, test data is available). **Exit criteria** are conditions that must be met before testing ends (e.g., all critical test cases passed, no open critical bugs, 95% pass rate achieved).

### Q18: What is a Traceability Matrix?

**A:** A Requirements Traceability Matrix (RTM) maps requirements to test cases, ensuring every requirement has corresponding tests and every test covers a requirement. It helps identify untested requirements and unnecessary tests.

### Q19: What is the difference between Retesting and Regression Testing?

**A:** **Retesting** verifies that a specific bug fix works (testing the exact same scenario that failed before). **Regression testing** verifies that the bug fix did not break other functionality (testing related and unrelated areas). Retesting is targeted; regression is broad.

### Q20: What is Risk-Based Testing?

**A:** Risk-based testing prioritizes test cases based on the risk of failure and its impact. High-risk features (payment processing, authentication) get more testing than low-risk ones (about page, footer links). Risk = Probability of failure x Business impact.

```recall
Q: What is Boundary Value Analysis? Give an example.
A: BVA is a test technique that tests values at the **edges** of valid input ranges, where bugs are most likely. For a field accepting ages 18-65, test: **17** (below min), **18** (min boundary), **19** (above min), **64** (below max), **65** (max boundary), **66** (above max). These 6 values catch more bugs than testing random values in the middle.
```

---

## Section 3: Agile & SDLC (Q21-Q25)

### Q21: What is Agile methodology?

**A:** Agile is an iterative approach to software development where work is divided into short cycles called sprints (usually 2 weeks). Each sprint delivers a potentially shippable increment. Key principles: responding to change over following a plan, working software over documentation, collaboration over negotiation, individuals over processes.

### Q22: What is the role of a QA in Agile/Scrum?

**A:** In Agile, QA is involved from the start: participate in sprint planning (estimate test effort), write test cases during the sprint, test features as they are developed (not at the end), participate in daily standups, provide feedback in sprint reviews, and drive continuous improvement in retrospectives. Testers work alongside developers, not after them.

### Q23: What are Agile ceremonies and how does QA participate?

**A:**
- **Sprint Planning**: QA helps estimate testing effort, identifies risks, clarifies acceptance criteria
- **Daily Standup**: QA reports testing progress, blockers, and what they will test today
- **Sprint Review**: QA demonstrates tested features, shows test results
- **Retrospective**: QA suggests process improvements, highlights quality trends

### Q24: What is Definition of Done (DoD)?

**A:** DoD is a checklist of criteria that must be met before a user story is considered complete. For testing, it typically includes: all test cases passed, no open critical/major bugs, code reviewed, automated tests added, regression tests passed, documentation updated.

### Q25: What is Shift-Left Testing?

**A:** Shift-left testing means starting testing activities earlier in the development lifecycle. Instead of waiting until the code is complete, testers review requirements, participate in design discussions, write test cases before code is written, and collaborate with developers during development. This catches bugs earlier when they are cheaper to fix.

---

## Section 4: SQL for Testers (Q26-Q30)

### Q26: Why do testers need to know SQL?

**A:** Testers use SQL to: verify data was correctly saved to the database, create test data, validate backend processing, check data integrity after operations, investigate bugs by checking the actual database state, and verify that deleted data is actually removed.

### Q27: Write a SQL query to find all active users.

**A:**
```sql
SELECT id, name, email, created_at
FROM users
WHERE is_active = true
ORDER BY created_at DESC;
```

### Q28: What is a JOIN and name the types?

**A:** A JOIN combines rows from two tables based on a related column.
- **INNER JOIN**: Only matching rows from both tables
- **LEFT JOIN**: All rows from left table + matching from right (NULLs for non-matches)
- **RIGHT JOIN**: All rows from right table + matching from left
- **FULL OUTER JOIN**: All rows from both tables

### Q29: Write a query to find duplicate emails.

**A:**
```sql
SELECT email, COUNT(*) as count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

### Q30: What is the difference between WHERE and HAVING?

**A:** `WHERE` filters rows before grouping (works on individual rows). `HAVING` filters groups after `GROUP BY` (works on aggregated results). Example: `WHERE salary > 50000` filters individual employees; `HAVING COUNT(*) > 5` filters departments with more than 5 employees.

```recall
Q: Write a SQL query to find all users who registered in the last 30 days.
A: ```sql
SELECT id, name, email, created_at
FROM users
WHERE created_at >= NOW() - INTERVAL '30 days'
ORDER BY created_at DESC;
```
This uses `NOW()` for current timestamp and `INTERVAL` to subtract 30 days.
```

---

## Section 5: Selenium (Q31-Q35)

### Q31: What is Selenium and what are its components?

**A:** Selenium is an open-source web automation framework. Components:
- **Selenium WebDriver**: Core API for browser automation (most used)
- **Selenium IDE**: Browser extension for recording and playback
- **Selenium Grid**: Run tests in parallel across multiple machines and browsers

### Q32: What is the Page Object Model?

**A:** POM is a design pattern where each web page has a corresponding class containing all element locators and interaction methods. Benefits: reduces code duplication, improves maintainability (UI change = update one place), and makes tests more readable.

### Q33: What are Selenium locator strategies?

**A:** Selenium finds elements using: `id` (fastest), `name`, `className`, `tagName`, `linkText`, `partialLinkText`, `cssSelector` (most versatile), and `xpath` (most powerful but slowest). Best practice: prefer `id` > `css` > `xpath`.

### Q34: How do you handle waits in Selenium?

**A:** Three types:
- **Implicit Wait**: Global timeout for all element lookups (e.g., 10 seconds)
- **Explicit Wait**: Wait for a specific condition (e.g., element visible, clickable)
- **Fluent Wait**: Like explicit wait but with polling interval and exception handling

Never use `Thread.sleep()` — it wastes time on fast operations and may not wait long enough for slow ones.

### Q35: How do you handle dropdowns, alerts, and frames in Selenium?

**A:** **Dropdowns**: Use the `Select` class (`selectByVisibleText`, `selectByValue`, `selectByIndex`). **Alerts**: Use `driver.switchTo().alert()` then `.accept()`, `.dismiss()`, or `.sendKeys()`. **Frames**: Use `driver.switchTo().frame(nameOrId)` to enter and `driver.switchTo().defaultContent()` to exit.

---

## Section 6: Playwright (Q36-Q40)

### Q36: What is Playwright and how does it compare to Selenium?

**A:** Playwright is a modern E2E testing framework by Microsoft (2020). Compared to Selenium: built-in auto-waiting (no flaky tests), multi-browser support without drivers, faster parallel execution, built-in API testing and network mocking, trace viewer for debugging, and native TypeScript support.

### Q37: What are Playwright's recommended locator strategies?

**A:** In priority order: `getByRole()` (best — mimics user behavior), `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByTestId()`, CSS selectors, XPath (last resort). Playwright recommends user-facing locators because they are resilient to code changes.

### Q38: Explain Playwright's auto-waiting mechanism.

**A:** When you perform an action like `click()`, Playwright automatically waits for the element to be: attached to the DOM, visible, stable (not animating), enabled, and able to receive events. This eliminates the need for explicit waits and is the main reason Playwright tests are less flaky than Selenium tests.

### Q39: How do you handle API mocking in Playwright?

**A:** Use `page.route()` to intercept network requests. You can: return fake responses (`route.fulfill()`), modify real responses (`route.fetch()` then `route.fulfill()`), or block requests (`route.abort()`). This isolates frontend tests from backend dependencies.

### Q40: What is the Trace Viewer in Playwright?

**A:** The Trace Viewer is a debugging tool that records everything during a test: screenshots at every action, DOM snapshots, network requests, console logs, and an action timeline. Configure with `trace: 'on-first-retry'` in config, then view with `npx playwright show-trace`.

```recall
Q: Name 3 advantages of Playwright over Selenium.
A: 1. **Auto-waiting** — automatically waits for elements to be ready (no explicit waits needed)
2. **Multi-browser without drivers** — Chromium, Firefox, WebKit installed and managed by Playwright
3. **Built-in features** — API testing, network mocking, trace viewer, video recording, and parallel execution are all built-in without extra tools
```

---

## Section 7: API Testing (Q41-Q45)

### Q41: What is an API and what is REST?

**A:** An API (Application Programming Interface) is a way for two software systems to communicate. REST (Representational State Transfer) is an architectural style for APIs using standard HTTP methods, resource-based URLs, JSON format, and stateless communication.

### Q42: What are the HTTP status code categories?

**A:** 1xx (Informational), 2xx (Success — 200 OK, 201 Created, 204 No Content), 3xx (Redirection — 301 Moved, 304 Not Modified), 4xx (Client Error — 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found), 5xx (Server Error — 500 Internal Error, 502 Bad Gateway, 503 Service Unavailable).

### Q43: What is the difference between PUT and PATCH?

**A:** `PUT` replaces the entire resource (you must send all fields). `PATCH` updates only the specified fields (partial update). Example: PUT a user with only `name` would clear email; PATCH with only `name` would keep email unchanged.

### Q44: How do you test API authentication?

**A:** Test: valid token returns 200, missing token returns 401, expired token returns 401, invalid token returns 401, tampered JWT returns 401 (signature mismatch), wrong role returns 403. For OAuth2: test the complete flow, invalid client_id, expired auth codes, and token refresh.

### Q45: What is JWT?

**A:** JWT (JSON Web Token) has three Base64-encoded parts separated by dots: **Header** (algorithm and type), **Payload** (user claims — sub, name, role, exp), **Signature** (cryptographic hash verifying the token was not tampered with). The payload is readable (not encrypted), but the signature prevents modification.

---

## Section 8: Performance & CI/CD (Q46-Q50)

### Q46: What are the types of performance testing?

**A:** Load (expected traffic), Stress (beyond limits to find breaking point), Spike (sudden burst), Endurance/Soak (normal load for hours — finds memory leaks), Scalability (verify adding resources helps), Volume (large data sets).

### Q47: What is JMeter and how does a Thread Group work?

**A:** JMeter is a free performance testing tool from Apache. A Thread Group simulates users with 3 settings: Number of Threads (users), Ramp-Up Period (time to start all users), and Loop Count (iterations per user). Always run actual load tests in CLI mode (`jmeter -n -t plan.jmx`) because the GUI wastes memory.

### Q48: What is CI/CD and where do tests fit?

**A:** CI (Continuous Integration) automatically builds and tests code on every push. CD (Continuous Delivery) prepares releases for deployment. Tests run at multiple stages: unit tests first (fast), then API tests, then UI tests, then performance tests. The pipeline stops on failure, blocking bad code from deploying.

### Q49: How do you integrate test automation with CI/CD?

**A:** Store test scripts in Git, configure the CI tool (Jenkins/GitHub Actions) to run them after the build, configure for CI (headless mode, retries, fewer workers), generate reports (JUnit XML for CI, HTML for humans), upload artifacts (screenshots, traces), and send notifications on failure.

### Q50: What is the Testing Pyramid?

**A:** The testing pyramid recommends: many **unit tests** at the bottom (fastest, cheapest), moderate **API/integration tests** in the middle (good coverage, fast), few **UI/E2E tests** at the top (slowest, most expensive). This gives maximum coverage with minimum execution time. Anti-pattern: "ice cream cone" with many manual UI tests and few automated unit tests.

```recall
Q: What are the 5 HTTP status codes every QA engineer must know?
A: 1. **200 OK** — Request successful
2. **201 Created** — Resource created (POST success)
3. **400 Bad Request** — Invalid input from client
4. **401 Unauthorized** — Authentication missing or invalid
5. **404 Not Found** — Resource does not exist
Also important: 403 (Forbidden), 500 (Internal Server Error), 204 (No Content).
```

---

## Final Tips for Technical Questions

1. **Start with a definition** — Show you understand the concept
2. **Give a real example** — Proves practical experience
3. **Mention trade-offs** — Shows depth of understanding
4. **Keep answers concise** — 1-2 minutes per answer; do not ramble
5. **Say "I do not know" if you do not** — Honesty is better than guessing
6. **Relate to your experience** — "In my project, I used..." carries more weight
