# Error Guessing and Exploratory Testing Techniques

While Equivalence Partitioning, BVA, Decision Tables, and State Transition Testing are **formal, specification-based techniques**, Error Guessing and Exploratory Testing are **experience-based techniques**. They rely on the tester's knowledge, intuition, and creativity to find defects that formal techniques miss.

---

## Error Guessing

### What It Is

Error guessing is a technique where a tester uses their **experience, intuition, and knowledge of common mistakes** to guess where defects might hide. There is no formal process — it is based on what the tester has seen go wrong in the past.

### Why It Works

Experienced testers have seen thousands of bugs. Over time, they develop a "sixth sense" for where bugs hide. Error guessing leverages that experience.

### Common Error Guessing Categories

#### 1. Null and Empty Inputs

Always test what happens when inputs are empty or null:

| Input | What to Test |
|---|---|
| Text fields | Empty string, spaces only, null |
| Dropdown | No selection made |
| File upload | No file selected, 0-byte file |
| Date fields | Empty, null |
| Numeric fields | Empty, null, 0 |

#### 2. Boundary-Adjacent Values

Beyond formal BVA, think about:

| Scenario | Example |
|---|---|
| Zero | Quantity = 0, Price = 0, Discount = 0% |
| Negative numbers | -1 items, -$5 price |
| Very large numbers | 999999999, MAX_INT |
| Decimal precision | $9.999, 0.001 |
| Division by zero | 100 / 0 |

#### 3. Special Characters

| Character Set | Test Input |
|---|---|
| SQL Injection | `' OR 1=1 --`, `'; DROP TABLE users;` |
| XSS | `<script>alert('XSS')</script>` |
| HTML | `<b>bold</b>`, `<img src=x onerror=alert(1)>` |
| Unicode | Emojis, Chinese characters, Arabic text |
| Special chars | `@#$%^&*()`, `\n\t\r`, backslash, quotes |

#### 4. Date and Time Issues

| Scenario | What Could Go Wrong |
|---|---|
| Feb 29 (leap year) | System crashes or rejects valid date |
| Dec 31 → Jan 1 | Year rollover, timezone issues |
| Daylight Saving Time | Clocks spring forward/fall back — scheduling bugs |
| Timezone differences | UTC vs local time, international users |
| Past dates | Booking in the past, expired dates |
| Far future dates | Year 2099, system limits |

#### 5. Concurrency and Timing

| Scenario | Example |
|---|---|
| Double submit | User clicks "Pay" twice rapidly |
| Simultaneous edit | Two users edit the same record |
| Race condition | Two requests hit the server at the same time |
| Timeout | Long operation with slow network |
| Back button | User hits browser back during checkout |

#### 6. State-Related Errors

| Scenario | Example |
|---|---|
| Expired session | User leaves tab open for hours, then tries to submit |
| Logged out in another tab | User is active in one tab but logs out in another |
| Stale data | User views a product page, but the price changed while they were reading |
| Interrupted operation | Network drops during file upload |

### Error Guessing Checklist

Here is a checklist you can use for any feature:

- [ ] What if all fields are empty?
- [ ] What if inputs contain special characters?
- [ ] What if the user double-clicks/submits?
- [ ] What if the network is slow or drops?
- [ ] What if the user navigates away and comes back?
- [ ] What if the user uses the browser back button?
- [ ] What if two users do the same thing simultaneously?
- [ ] What if the session expires during the operation?
- [ ] What if the input is extremely long?
- [ ] What if the user copy-pastes from a spreadsheet (leading/trailing spaces)?
- [ ] What if the user has special permissions or no permissions?
- [ ] What if the database has no records (empty state)?
- [ ] What if the database has millions of records?

```recall
Q: What is Error Guessing and what are common areas to check?
A: Error Guessing uses a tester's **experience and intuition** to predict where defects might hide. Common areas: **null/empty inputs**, **special characters** (SQL injection, XSS), **boundary-adjacent values** (zero, negative, very large), **date/time issues** (leap year, timezone, DST), **concurrency** (double-submit, race conditions), and **state issues** (expired session, stale data, back button).
```

---

## Exploratory Testing — Deep Dive

### What It Is (Revisited)

Exploratory testing is simultaneous **learning, test design, and execution**. The tester explores the application, asks questions, forms hypotheses, and tests them — all in real time.

### The Session-Based Approach (SBTM)

The most professional way to do exploratory testing is **Session-Based Test Management (SBTM)**:

1. **Charter** — A mission statement for the session
2. **Time Box** — Fixed duration (usually 60-90 minutes)
3. **Session Notes** — Document what you did, found, and want to explore further
4. **Debrief** — Review findings with the team

### Writing Good Charters

A charter gives your exploration direction without being too restrictive.

**Good charters:**
- "Explore the checkout flow focusing on edge cases with discount codes"
- "Explore the search feature to find issues with special characters and empty results"
- "Explore the admin panel to find authorization bypass issues"
- "Explore the mobile version of the homepage to find responsive design issues"

**Bad charters:**
- "Test everything" (too broad)
- "Click on the login button, enter email, enter password, click submit" (too scripted)
- "Find bugs" (not specific enough)

### Exploratory Testing Heuristics

Heuristics are "rules of thumb" that guide exploration:

#### SFDPOT Heuristic (San Francisco Depot)

| Letter | Category | What to Explore |
|---|---|---|
| **S** | Structure | What is the product made of? Menus, pages, components |
| **F** | Function | What does it do? Core features, workflows |
| **D** | Data | What data does it process? Inputs, outputs, stored data |
| **P** | Platform | Where does it run? Browsers, OS, devices, network |
| **O** | Operations | How is it used? Installation, update, config, maintenance |
| **T** | Time | How does time affect it? Timeouts, scheduling, load over time |

#### CRUD Heuristic

For any data entity, test:
- **C**reate — Can you create it? With valid/invalid data?
- **R**ead — Can you view it? All fields displayed? Correct data?
- **U**pdate — Can you edit it? Partial edits? Invalid edits?
- **D**elete — Can you delete it? What happens to related data?

#### Goldilocks Heuristic

Test with values that are:
- **Too small** — minimum, zero, negative
- **Just right** — typical valid values
- **Too large** — maximum, overflow, very long strings

#### RCRCRC Heuristic

| Letter | Test Area |
|---|---|
| **R**ecent | What was recently changed or fixed? |
| **C**ore | What are the core features users depend on? |
| **R**isky | What areas are complex or have had bugs before? |
| **C**onfiguration | Does it work with different settings/environments? |
| **R**epaired | Were recent bug fixes actually fixed? Any side effects? |
| **C**hronic | What areas have persistent, recurring problems? |

```recall
Q: What is the SBTM approach to Exploratory Testing?
A: **Session-Based Test Management (SBTM)** structures exploratory testing with: 1. A **Charter** — a mission statement for the session (e.g., "Explore checkout with discount edge cases"). 2. A **Time Box** — fixed duration, usually 60-90 minutes. 3. **Session Notes** — documenting what was tested, found, and needs further exploration. 4. A **Debrief** — reviewing findings with the team.
```

---

### Exploratory Testing Session Example

**Charter:** "Explore the user profile editing feature to find data validation and security issues."
**Time Box:** 60 minutes

**Session Notes:**

```
SETUP: Logged in as regular user "testuser1"

EXPLORATION:
1. Navigated to Profile → Edit
   - All fields pre-populated correctly ✓

2. Tried changing name to empty string
   - BUG: System accepted empty name, profile shows blank ✗
   - Expected: Validation error "Name is required"

3. Tried special characters in name: <script>alert(1)</script>
   - Name was saved with HTML tags stripped ✓ (XSS prevented)

4. Tried changing email to another user's email
   - BUG: No duplicate check! Accepted duplicate email ✗
   - Expected: "Email already in use" error

5. Tried uploading profile picture > 5MB
   - Got error message "File too large" ✓

6. Tried uploading a .exe file as profile picture
   - BUG: System accepted .exe file as profile picture ✗
   - Expected: "Only image files are allowed"

7. Changed profile and hit Back button before saving
   - Changes were lost (expected) ✓
   - No "unsaved changes" warning (minor usability issue)

8. Opened profile edit in two tabs, made different changes, saved both
   - Second save overwrote first save without warning
   - QUESTION: Is this acceptable? Discuss with PO.

BUGS FOUND: 3
QUESTIONS: 1
TIME SPENT: 55 minutes
AREAS TO EXPLORE NEXT: Profile picture upload edge cases, account deletion flow
```

---

## Error Guessing vs Exploratory Testing

| Aspect | Error Guessing | Exploratory Testing |
|---|---|---|
| **Approach** | Predict specific errors | Explore broadly and deeply |
| **Structure** | Checklist of common errors | Charter + time box + notes |
| **When** | During test case design | During test execution |
| **Focus** | Known error patterns | Unknown unknowns |
| **Output** | Additional test cases | Session notes + bugs |
| **Best for** | Supplementing formal tests | Learning new features, finding unexpected bugs |

Both are **experience-based** and complement formal techniques.

---

## When to Use Which Technique — Summary

| Technique | Best For | Input Type |
|---|---|---|
| **Equivalence Partitioning** | Single input fields with ranges | Numeric, text lengths |
| **Boundary Value Analysis** | Finding off-by-one errors at edges | Numeric ranges |
| **Decision Tables** | Multiple conditions affecting outcome | Business rules |
| **State Transition** | Systems that change state | Workflows, lifecycles |
| **Error Guessing** | Predicting common errors | Any — based on experience |
| **Exploratory Testing** | Finding unexpected issues | Any — based on exploration |

### Best Practice: Layer the Techniques

1. Start with **EP and BVA** for input fields
2. Use **Decision Tables** for complex business rules
3. Use **State Transition** for workflows and stateful features
4. Add **Error Guessing** test cases for common pitfalls
5. Do **Exploratory Testing** to find what all the above missed

---

## Common Interview Questions

**Q: How do you decide which test design technique to use?**
> I start by analyzing the requirement. If it involves ranges or input fields, I use EP and BVA. If multiple conditions combine to determine the outcome, I use Decision Tables. If the system has states and transitions, I use State Transition Testing. I always supplement with Error Guessing based on my experience, and I allocate time for Exploratory Testing to catch what formal methods miss.

**Q: What is the value of Exploratory Testing when you already have formal test cases?**
> Formal test cases only test what we thought to test. Exploratory testing finds issues we did not think of — unusual user behaviors, unexpected interactions, edge cases not covered in requirements. Studies show that exploratory testing finds approximately 30-50% of bugs that scripted testing misses.

**Q: Give an example of a bug you might find through Error Guessing but not through EP/BVA.**
> A double-submit bug: the user clicks the "Place Order" button twice quickly, resulting in two orders being placed. EP and BVA test input values, not user behaviors. Error Guessing specifically looks for these interaction-based errors.

---

## Key Takeaways

1. **Error Guessing** uses experience to predict where bugs hide — keep a personal checklist
2. **Exploratory Testing** is structured exploration, NOT random clicking
3. Use **SBTM** (charter + time box + notes) for professional exploratory testing
4. Heuristics like **SFDPOT**, **CRUD**, and **RCRCRC** guide effective exploration
5. Layer all techniques together: EP/BVA + Decision Tables + State Transition + Error Guessing + Exploratory
6. Both Error Guessing and Exploratory Testing become more powerful with experience

```recall
Q: Name 3 heuristics used in Exploratory Testing and what they stand for.
A: 1. **SFDPOT** (San Francisco Depot) — Structure, Function, Data, Platform, Operations, Time — categories of things to explore. 2. **CRUD** — Create, Read, Update, Delete — test all data operations. 3. **RCRCRC** — Recent, Core, Risky, Configuration, Repaired, Chronic — prioritize what to explore based on risk and history.
```
