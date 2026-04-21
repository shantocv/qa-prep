# Functional vs Non-Functional Testing

**Main:** true

When someone asks "What kinds of testing are there?", the first and most fundamental division is between **functional** and **non-functional** testing. Every single test you ever run falls into one of these two categories.

---

## Functional Testing — Does It Work?

**Functional testing** verifies that each function of the software application works according to the requirements. You give it an input, it processes that input, and you check if the output is correct.

### What It Checks

- Does the login feature work?
- Can a user add items to their shopping cart?
- Does the search return correct results?
- Does the "forgot password" email get sent?
- Does the payment process correctly deduct the amount?

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Focus** | What the system does |
| **Based on** | Requirements, specifications, use cases |
| **Question** | "Does this feature work correctly?" |
| **Approach** | Usually Black Box (tester does not see internal code) |
| **Who performs** | Testers, QA team, sometimes developers |

### Types of Functional Testing

1. **Unit Testing** — Test individual functions/methods (usually by developers)
2. **Integration Testing** — Test how modules work together
3. **System Testing** — Test the complete system end-to-end
4. **Acceptance Testing** — Test from the user's perspective
5. **Regression Testing** — Re-test after changes to ensure nothing broke
6. **Smoke Testing** — Quick test to check if the build is stable
7. **Sanity Testing** — Focused test on a specific changed area

### Functional Testing Example: Login Feature

For a login feature, functional test cases might include:

| Test Case | Input | Expected Result |
|---|---|---|
| Valid login | Correct email + correct password | User is logged in, redirected to dashboard |
| Wrong password | Correct email + wrong password | Error message: "Invalid credentials" |
| Empty email | Empty email + any password | Validation error: "Email is required" |
| Unregistered email | Non-existent email + any password | Error message: "Account not found" |
| SQL injection | `' OR 1=1 --` in email field | Rejected, not logged in |
| Account lockout | 5 wrong passwords in a row | Account locked for 30 minutes |

Each test case checks: **does the feature behave correctly for this specific input?**

```recall
Q: What is functional testing?
A: Functional testing verifies that each **function of the software works according to its requirements**. It checks what the system does — given specific inputs, does it produce the correct outputs? It is typically **Black Box testing** based on specifications and use cases. Examples include testing login, search, payment processing, etc.
```

---

## Non-Functional Testing — How Well Does It Work?

**Non-functional testing** does not check whether the software works — it checks **how well** it works. It evaluates characteristics like speed, security, usability, and reliability.

### The Key Difference

Functional: "Can the user log in?" (Yes/No)
Non-functional: "How fast does the login take? Does it work under 10,000 simultaneous users? Is the password stored securely? Is the login form easy to use?"

### What It Checks

- How fast is the application? (Performance)
- Can it handle many users? (Scalability/Load)
- Is it secure? (Security)
- Is it easy to use? (Usability)
- Does it work on different platforms? (Compatibility)
- Can it recover from crashes? (Reliability)
- How easy is it to install? (Installability)

### Key Characteristics

| Aspect | Detail |
|---|---|
| **Focus** | How the system performs |
| **Based on** | Non-functional requirements, SLAs, standards |
| **Question** | "How well does this feature work?" |
| **Approach** | Often requires specialized tools |
| **Who performs** | Performance engineers, security testers, UX testers, QA team |

### Types of Non-Functional Testing

#### 1. Performance Testing
Tests how the system performs under various conditions.

- **Load Testing** — How does the system behave under expected user load? Example: Can the website handle 5,000 concurrent users during normal hours?
- **Stress Testing** — What happens when you push the system beyond its limits? Example: What happens at 50,000 concurrent users?
- **Spike Testing** — How does the system handle sudden traffic spikes? Example: Black Friday sale starts — traffic jumps from 1,000 to 100,000 users in 5 minutes
- **Endurance/Soak Testing** — Does the system remain stable over a long period? Example: Run the system at 70% capacity for 72 hours straight — does it develop memory leaks?
- **Volume Testing** — How does the system handle large volumes of data? Example: Can the database handle 100 million records without slowing down?

**Tools:** JMeter, LoadRunner, Gatling, k6, Locust

#### 2. Security Testing
Tests how well the system protects data and maintains functionality against attacks.

- **Vulnerability Scanning** — Automated scan for known vulnerabilities
- **Penetration Testing** — Simulated attacks by security experts
- **Authentication Testing** — Is the login mechanism secure?
- **Authorization Testing** — Can users access only what they should?
- **Data Encryption Testing** — Is sensitive data encrypted in transit and at rest?

**Tools:** OWASP ZAP, Burp Suite, Nessus, Metasploit

#### 3. Usability Testing
Tests how easy and intuitive the software is to use.

- Can users complete tasks without confusion?
- Is the navigation logical?
- Are error messages helpful?
- Is the design accessible (WCAG compliance)?

#### 4. Compatibility Testing
Tests whether the software works across different environments.

- **Browser Compatibility** — Chrome, Firefox, Safari, Edge
- **OS Compatibility** — Windows, macOS, Linux, iOS, Android
- **Device Compatibility** — Desktop, tablet, mobile
- **Resolution Compatibility** — Different screen sizes
- **Network Compatibility** — WiFi, 4G, 3G, slow connections

#### 5. Reliability Testing
Tests whether the system can consistently perform without failure.

- **Recovery Testing** — Can the system recover after a crash?
- **Failover Testing** — Does the backup system take over when the primary fails?
- **Mean Time Between Failures (MTBF)** — How long between failures?
- **Mean Time To Recovery (MTTR)** — How quickly does it recover?

#### 6. Scalability Testing
Tests the system's ability to handle increasing workload.

- Can it scale up (more resources on same machine)?
- Can it scale out (more machines)?
- At what point does adding users degrade performance?

```recall
Q: What is non-functional testing? Give 3 examples.
A: Non-functional testing evaluates **how well** the software works rather than whether it works. It covers quality attributes like speed, security, and usability. Examples: 1. **Performance Testing** — measuring response time under load. 2. **Security Testing** — checking for vulnerabilities and data protection. 3. **Usability Testing** — evaluating how intuitive and easy the software is to use.
```

---

## Side-by-Side Comparison

| Aspect | Functional Testing | Non-Functional Testing |
|---|---|---|
| **Tests** | What the system does | How well the system does it |
| **Based on** | Functional requirements | Non-functional requirements, SLAs |
| **Example** | "Can user log in?" | "How fast is the login? Is the password encrypted?" |
| **Approach** | Usually Black Box | May require specialized tools and techniques |
| **Automation** | Selenium, Cypress, Playwright | JMeter, LoadRunner, OWASP ZAP |
| **Done by** | Testers, QA team | Performance engineers, security testers, QA |
| **Priority** | Usually tested first | Tested after functional testing passes |
| **Measurable?** | Pass/Fail | Metrics (response time, throughput, error rate) |

### A Good Interview Analogy

Think of a car:
- **Functional Testing**: Does the engine start? Do the brakes work? Does the steering wheel turn the wheels? Do the headlights turn on?
- **Non-Functional Testing**: How fast can the car go? How much fuel does it use? How comfortable are the seats? How safe is it in a crash? How loud is the engine?

Both are essential. A car that starts but crashes at 30mph is useless. A car that is extremely safe but cannot start is also useless.

---

## Functional Requirements vs Non-Functional Requirements

Testing types flow from requirement types:

### Functional Requirement Examples
- "The system shall allow users to register with email and password"
- "The system shall send a confirmation email upon successful registration"
- "The system shall display search results sorted by relevance"

### Non-Functional Requirement Examples
- "The system shall load any page within 3 seconds"
- "The system shall support 10,000 concurrent users"
- "The system shall encrypt all passwords using bcrypt"
- "The system shall be available 99.9% of the time (SLA)"
- "The system shall work on Chrome, Firefox, and Safari"

```recall
Q: What is the difference between functional and non-functional testing?
A: **Functional testing** checks **what the system does** — whether features work correctly according to requirements (e.g., login, search, payment). **Non-functional testing** checks **how well the system does it** — quality attributes like performance, security, usability, and compatibility. Functional asks "Does it work?"; Non-functional asks "How well does it work?"
```

---

## Common Interview Questions

**Q: Give an example where non-functional testing is more important than functional testing.**
> For a live-streaming platform like Twitch, performance and scalability are arguably more important than minor functional issues. If the video lags or the server crashes during a popular stream, the platform fails — even if every button and feature works perfectly in isolation.

**Q: Can a feature pass functional testing but fail non-functional testing?**
> Absolutely. A search feature might return correct results (functional: pass) but take 30 seconds to return them (performance: fail). Or a login might work correctly (functional: pass) but store passwords in plain text (security: fail).

**Q: When should non-functional testing be done?**
> Non-functional testing typically happens after core functional testing is stable, because there is no point performance-testing a feature that does not work. However, non-functional REQUIREMENTS should be defined early, and non-functional testing should not be left to the very end.

---

## Key Takeaways

1. **Functional testing** = What the system does (feature correctness)
2. **Non-functional testing** = How well the system does it (quality attributes)
3. Both are equally important — a working but slow/insecure app still fails
4. Non-functional testing often requires **specialized tools** (JMeter, Burp Suite)
5. Non-functional testing produces **metrics** (response time, throughput) rather than just pass/fail
6. Both types of testing flow from their respective **requirement types**

```recall
Q: Can a feature pass functional testing but fail non-functional testing? Give an example.
A: Yes. A **search feature** might return correct results (functional: PASS) but take **30 seconds** to load (performance: FAIL). A **login feature** might work correctly (functional: PASS) but store passwords in **plain text** (security: FAIL). This shows why both functional and non-functional testing are essential.
```
