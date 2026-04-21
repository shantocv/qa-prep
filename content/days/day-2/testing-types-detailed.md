# Testing Types Detailed

This topic covers the specific types of testing that come up constantly in interviews. Knowing when and why to use each type separates a good tester from a great one.

---

## Smoke Testing

### What It Is

Smoke testing is a **quick, shallow test** to check whether the most critical functions of an application work. It is the first test performed on a new build to decide whether it is stable enough for further testing.

The name comes from hardware testing: when you first power on a new circuit board, you check if smoke comes out. If it smokes, stop — the board is defective. If no smoke, proceed with detailed testing.

### When to Use

- After a **new build** is deployed to the test environment
- After a **major deployment** to production
- As a **gate** before investing time in detailed testing

### What It Covers

Only the most critical paths:
- Can users log in?
- Does the main page load?
- Can users perform the primary workflow (e.g., place an order)?
- Do critical integrations work (payment gateway, email)?

### Example: E-Commerce Smoke Test

| # | Test | Expected |
|---|---|---|
| 1 | Open the website | Homepage loads |
| 2 | Click "Sign In" | Login page loads |
| 3 | Log in with valid credentials | Dashboard loads |
| 4 | Search for a product | Results appear |
| 5 | Add item to cart | Item appears in cart |
| 6 | Proceed to checkout | Checkout page loads |

If any of these fail, the build is **rejected** — no point testing further.

### Key Characteristics

- Also called **Build Verification Testing (BVT)**
- Typically **5-15 test cases** (very few)
- Can be **automated** and run on every build (CI/CD)
- Should take **15-30 minutes** at most
- **Pass** = proceed to detailed testing; **Fail** = reject the build

```recall
Q: What is Smoke Testing and when is it performed?
A: Smoke Testing (also called **Build Verification Testing**) is a **quick, shallow test** of the most critical functions to check if a new build is stable enough for further testing. It is performed **after every new build** is deployed. It typically covers only 5-15 core test cases and takes 15-30 minutes. If it fails, the build is **rejected** — no further testing is done until the build is fixed.
```

---

## Sanity Testing

### What It Is

Sanity testing is a **focused, narrow test** to verify that a specific bug fix or new feature works correctly. Unlike smoke testing which is broad and shallow, sanity testing is **narrow and deep**.

### When to Use

- After a **specific bug is fixed** — test that specific area in depth
- After a **minor change** — verify the change works without testing the entire application
- When there is **limited time** — focus on the changed area

### Example

A bug was reported: "Discount code SAVE10 applies 20% instead of 10%." The developer fixes it. Sanity testing would:

1. Apply SAVE10 and verify it gives exactly 10% discount
2. Try SAVE10 with different product prices
3. Try SAVE10 with items already on sale
4. Try applying SAVE10 twice
5. Try expired or invalid codes to make sure they still fail

You would NOT test login, search, or other unrelated features — that is not the point of sanity testing.

---

## Smoke Testing vs Sanity Testing

This is one of the **most common interview questions**:

| Aspect | Smoke Testing | Sanity Testing |
|---|---|---|
| **Scope** | Broad and shallow | Narrow and deep |
| **Purpose** | Is the build stable enough to test? | Does this specific fix/change work? |
| **When** | After every new build | After a specific fix or change |
| **Covers** | All critical features briefly | Only the changed area in depth |
| **Performed by** | Testers or automated CI/CD | Usually testers |
| **Test cases** | 5-15 (scripted) | Focused set (may be unscripted) |
| **Also called** | Build Verification Test | Build Rationality Test |
| **If it fails** | Build rejected entirely | Feature/fix sent back to developer |

### Easy Way to Remember

- **Smoke** = "Is the building on fire?" (check everything at a high level)
- **Sanity** = "Is this specific room safe?" (check one area in detail)

```recall
Q: What is the difference between Smoke Testing and Sanity Testing?
A: **Smoke Testing** is **broad and shallow** — it quickly checks all critical features to see if the build is stable (build verification). **Sanity Testing** is **narrow and deep** — it focuses on a specific bug fix or change to verify it works correctly. Smoke is done after every new build; Sanity is done after a specific change.
```

---

## Regression Testing

### What It Is

Regression testing re-runs previously passing tests to ensure that **new changes have not broken existing functionality**. "Regression" means "going backwards" — you are checking that the software has not regressed.

### Why It Is Critical

When developers fix a bug or add a feature, they change code. That changed code might accidentally break something else. Regression testing catches these unintended side effects.

### When to Use

- After **bug fixes**
- After **new features** are added
- After **code refactoring**
- After **configuration changes**
- After **environment updates** (new OS, new browser version)
- Before every **release**

### How to Select Regression Test Cases

You cannot re-run all tests every time (too slow). Prioritize:

1. **Frequently failing areas** — historically buggy modules
2. **Core business workflows** — checkout, login, payment
3. **Areas related to the change** — code near the modified code
4. **Recently changed areas** — new features from this sprint
5. **Integration points** — where the changed module connects to others

### Regression Testing Example

A developer adds a "Wishlist" feature to an e-commerce app. Regression tests should include:

- Login still works
- Product search still works
- Add to cart still works (Wishlist might affect the cart code)
- Checkout still works
- Payment still works
- User profile still works
- The new Wishlist feature works

### Automation is Key

Regression testing is the **#1 candidate for test automation** because:
- It is repetitive — same tests run over and over
- It must be done frequently — every build, every sprint
- Manual regression is slow and error-prone
- Automated regression runs in minutes, not days

---

## Retesting

### What It Is

Retesting is running the **exact same test that originally found a defect** to verify that the defect has been fixed. That is it — nothing more.

### Retesting vs Regression Testing

Another **top interview question**:

| Aspect | Retesting | Regression Testing |
|---|---|---|
| **Purpose** | Verify a specific bug is fixed | Ensure changes did not break other things |
| **Scope** | Only the failed test case(s) | Previously passing test cases |
| **Trigger** | Bug is reported as "fixed" | Any code change |
| **Test cases** | Same test case that found the bug | Selected suite of existing tests |
| **Automation** | Usually manual (one-off) | Often automated |
| **Focus** | The defect itself | Side effects of changes |

### Example

1. **Tester finds bug:** "Login fails when password contains special character @"
2. **Developer fixes** the bug
3. **Retesting:** Tester logs in with a password containing @ — it works now (bug confirmed fixed)
4. **Regression testing:** Tester also runs all other login-related tests, registration tests, and password reset tests to make sure the fix did not break anything else

```recall
Q: What is the difference between Retesting and Regression Testing?
A: **Retesting** re-runs the **exact test that found a bug** to verify the bug is fixed. **Regression Testing** re-runs **previously passing tests** to ensure new changes did not break existing functionality. Retesting focuses on the defect itself; Regression focuses on unintended side effects. Both are needed — retesting confirms the fix; regression confirms no collateral damage.
```

---

## Exploratory Testing

### What It Is

Exploratory testing is a **simultaneous process** of learning about the software, designing tests, and executing tests — all at the same time. There are no pre-written test cases. The tester uses their knowledge, intuition, and creativity to explore the application and find defects.

### When to Use

- When **requirements are unclear** or incomplete
- When there is **limited time** for testing
- To **supplement scripted testing** — find bugs that formal test cases miss
- When testing a **new feature** for the first time
- When **learning a new application**

### How to Do It Well

1. **Set a time box** — "I will explore the checkout flow for 30 minutes"
2. **Have a charter** — "Explore discount codes to find edge cases"
3. **Take notes** — document what you tested, what you found, what you are curious about
4. **Use heuristics** — try empty inputs, very long inputs, special characters, going back/forward
5. **Think like a user** — what would a real person do?
6. **Think like an attacker** — what would a malicious user try?

### Exploratory vs Scripted Testing

| Aspect | Exploratory Testing | Scripted Testing |
|---|---|---|
| **Test cases** | None pre-written | Written in advance |
| **Structure** | Free-form with charter | Step-by-step instructions |
| **Creativity** | High | Low (follow the script) |
| **Reproducibility** | Lower (depends on notes) | High (same steps every time) |
| **Best for** | Finding unexpected bugs | Verifying known requirements |
| **Skill needed** | High (experience-based) | Lower (anyone can follow steps) |

### Exploratory Testing is NOT Random

A common misconception. Exploratory testing is structured — it uses charters, time boxes, and heuristics. It is "simultaneous learning, test design, and execution" — not "clicking around randomly."

---

## Ad-hoc Testing

### What It Is

Ad-hoc testing is **informal, unstructured testing** with no documentation, no plan, and no test cases. The tester simply uses the application and tries to break it.

### How It Differs from Exploratory

| Aspect | Ad-hoc Testing | Exploratory Testing |
|---|---|---|
| **Structure** | None | Charter + time box |
| **Documentation** | None | Session notes |
| **Approach** | Random | Structured exploration |
| **Skill needed** | Any level | Experienced testers |
| **Purpose** | Quick informal check | Systematic discovery |

Ad-hoc testing is "click around and see what breaks." Exploratory testing is "strategically explore this area to find hidden issues." Both have value, but exploratory is more professional and reliable.

---

## Alpha Testing

### What It Is

Alpha testing is performed **at the developer's site** by **internal employees** (usually testers and other team members) before the software is released to external users.

### Key Characteristics

- Done in a **controlled environment** (lab/office)
- Performed by **internal users** who are not the development team
- Both **white box and black box** techniques may be used
- Feedback goes directly to the development team
- Bugs are fixed before beta release

### Example

A gaming company develops a new mobile game. Before releasing it to the public, employees from marketing, HR, and support are asked to play the game and provide feedback. They find UI issues, confusing tutorials, and game-breaking bugs — all fixed before external release.

---

## Beta Testing

### What It Is

Beta testing is performed by a **limited group of real external users** in their **own environment** before the public release.

### Key Characteristics

- Done in the **real user environment** (their own devices, networks)
- Performed by **real external users** (not internal employees)
- Focuses on **usability, feedback, and real-world issues**
- Also called **field testing**
- Users report bugs and provide feedback
- Company may not be able to fix all issues before release

### Alpha vs Beta

| Aspect | Alpha Testing | Beta Testing |
|---|---|---|
| **Where** | Developer's site | User's environment |
| **Who** | Internal employees | External users |
| **Environment** | Controlled lab | Real-world conditions |
| **Focus** | Bugs and functionality | Usability and real-world feedback |
| **Phase** | Before beta | After alpha, before public release |

```recall
Q: What is the difference between Alpha and Beta testing?
A: **Alpha Testing** is done by **internal employees** at the **developer's site** in a controlled environment — focuses on finding bugs before external release. **Beta Testing** is done by a **limited group of external users** in their **own environment** — focuses on real-world usability and feedback. Alpha comes first; Beta comes after.
```

---

## User Acceptance Testing (UAT)

### What It Is

UAT is the **final level of testing** where actual users or their representatives test the software to determine if it is acceptable for delivery. It is the last checkpoint before the software goes live.

### Who Performs It

- Business users
- Subject matter experts
- Client representatives
- Product owners

**NOT** the QA team (although QA may facilitate and support).

### UAT Checklist

1. Does the software meet all business requirements?
2. Can users complete their daily workflows?
3. Is the software intuitive and usable?
4. Do reports and outputs meet business needs?
5. Is the data migration correct (if applicable)?
6. Is the software acceptable for go-live?

### UAT Process

1. **Prepare UAT plan** — define scope, schedule, participants
2. **Prepare UAT test cases** — based on business scenarios (often written by BA/PO)
3. **Set up UAT environment** — as close to production as possible
4. **Execute UAT** — users perform their real tasks
5. **Log issues** — users report anything that does not meet expectations
6. **Fix critical issues** — development team resolves blockers
7. **Sign-off** — users formally accept the software

### Pass/Fail Criteria

UAT is not about finding all bugs. It is about answering: "Is this software good enough for us to use in our daily work?" If the answer is yes, UAT passes.

---

## Summary Comparison Table

| Type | When | Who | Scope | Purpose |
|---|---|---|---|---|
| **Smoke** | After new build | Testers/CI | Broad, shallow | Build stable enough? |
| **Sanity** | After specific fix | Testers | Narrow, deep | Fix works correctly? |
| **Regression** | After any change | Testers/Automation | Selected suite | Nothing else broke? |
| **Retesting** | After bug fix | Testers | Exact failed test | Bug actually fixed? |
| **Exploratory** | Anytime | Experienced testers | Charter-based | Find unexpected bugs |
| **Ad-hoc** | Anytime | Anyone | Random | Informal quick check |
| **Alpha** | Before beta | Internal employees | Full application | Internal validation |
| **Beta** | After alpha | External users | Full application | Real-world feedback |
| **UAT** | Before go-live | Business users | Business workflows | Acceptable for release? |

```recall
Q: Compare Smoke, Sanity, Regression, and Retesting in one sentence each.
A: **Smoke** — Quick check if the build is stable (broad and shallow). **Sanity** — Focused check if a specific fix works (narrow and deep). **Regression** — Re-run existing tests to ensure changes did not break other things. **Retesting** — Re-run the exact test that found a bug to confirm it is fixed.
```

---

## Common Interview Questions

**Q: Your team has only 2 hours to test before a release. What testing do you do?**
> I would do smoke testing first (15 min) to ensure the build is stable. Then sanity testing on any specific changes in this release (30 min). Then regression testing on the most critical business flows (1 hour). Finally, a quick round of exploratory testing on high-risk areas (15 min).

**Q: When would you choose exploratory testing over scripted testing?**
> When requirements are unclear, when testing a brand new feature for the first time, when time is limited, or when we want to find bugs that scripted tests might miss. Exploratory testing complements scripted testing — it does not replace it.

**Q: What is the biggest mistake teams make with regression testing?**
> Running all regression tests manually. It takes too long, is error-prone, and discourages frequent regression testing. Regression testing should be automated as much as possible and integrated into the CI/CD pipeline so it runs on every build.

**Q: Explain the flow: new build arrives, what testing happens in what order?**
> 1. **Smoke Testing** — verify build stability. 2. **Retesting** — verify specific bug fixes from the previous cycle. 3. **New Feature Testing** — test new functionality. 4. **Regression Testing** — ensure existing features still work. 5. **Exploratory Testing** — find unexpected issues. 6. **Sanity Testing** — final focused check before sign-off.

---

## Key Takeaways

1. **Smoke Testing** is your gateway — if it fails, reject the build
2. **Sanity Testing** is focused verification of specific changes
3. **Regression Testing** is the safety net — automate it
4. **Retesting** verifies the fix; Regression verifies no side effects
5. **Exploratory Testing** finds what scripted tests miss — use it wisely
6. **Alpha** is internal; **Beta** is external; **UAT** is the final business sign-off
7. Know when and why to use each type — that is what interviewers care about

```recall
Q: In what order do you perform testing when a new build arrives?
A: 1. **Smoke Testing** — is the build stable? 2. **Retesting** — are previous bugs fixed? 3. **New Feature Testing** — does new functionality work? 4. **Regression Testing** — is existing functionality intact? 5. **Exploratory Testing** — any unexpected issues? 6. **Sanity Testing** — final focused check before sign-off.
```
