# Bug Report Writing

Writing clear, actionable bug reports is one of the most important skills a tester can have. A good bug report helps developers fix the issue quickly. A bad bug report wastes everyone's time with back-and-forth questions.

---

## What is a Bug Report?

A bug report (also called defect report) is a **formal document that describes a problem found in the software**. It provides all the information a developer needs to understand, reproduce, and fix the issue.

### Why Good Bug Reports Matter

- **Clear reports** get fixed faster — developers understand the problem immediately
- **Vague reports** waste time — developers ask follow-up questions, try to reproduce, get frustrated
- **Good bug reports** build your reputation as a professional tester
- In interviews, demonstrating bug reporting skills shows attention to detail and communication ability

---

## Anatomy of a Bug Report

### Essential Fields

| Field | Description | Example |
|---|---|---|
| **Bug ID** | Unique identifier (usually auto-generated) | BUG-2024-0573 |
| **Title/Summary** | Brief, descriptive one-line summary | "Login button unresponsive on Safari 17 when password contains @ symbol" |
| **Description** | Detailed explanation of the issue | See template below |
| **Steps to Reproduce** | Exact steps to recreate the bug | Step-by-step instructions |
| **Expected Result** | What should happen | "User should be logged in" |
| **Actual Result** | What actually happens | "Page refreshes, login fails silently" |
| **Environment** | OS, browser, device, app version | "macOS 14.2, Safari 17.2, App v2.5.1" |
| **Severity** | Technical impact (Critical/High/Medium/Low) | High |
| **Priority** | Business urgency (P1/P2/P3/P4) | P2 |
| **Status** | Current state | New |
| **Assigned To** | Developer responsible | (assigned by lead) |
| **Reporter** | Who found it | Alice (QA) |
| **Attachments** | Screenshots, videos, logs | screenshot.png, error.log |
| **Build/Version** | Software version where found | v2.5.1, Build #4521 |

---

## Writing Good Bug Titles

The title is the first thing everyone reads. Make it count.

### Formula for Good Titles

**[Where] + [What happens] + [Under what condition]**

### Examples

| Bad Title | Good Title |
|---|---|
| "Login doesn't work" | "Login fails silently on Safari when password contains @ symbol" |
| "Bug in cart" | "Cart total shows $0 when adding item with active discount code" |
| "Page crash" | "Product page returns 500 error when product has no images" |
| "Search broken" | "Search returns no results for queries containing apostrophes (e.g., 'O'Brien')" |
| "Error message" | "Registration shows 'Server Error' instead of specific validation message for duplicate email" |

### Title Rules

1. **Be specific** — which page, which feature, which condition
2. **Include the symptom** — what goes wrong (crashes, wrong data, no response)
3. **Keep it under 80 characters** — concise but descriptive
4. **No vague words** — avoid "doesn't work," "broken," "bug," "issue"

```recall
Q: What makes a good bug report title?
A: Follow the formula: **[Where] + [What happens] + [Under what condition]**. Be specific, include the symptom, and keep it under 80 characters. **Bad:** "Login doesn't work." **Good:** "Login fails silently on Safari when password contains @ symbol." Avoid vague words like "broken," "bug," or "doesn't work."
```

---

## Steps to Reproduce — The Most Important Section

If a developer cannot reproduce the bug, they cannot fix it. Clear, specific steps to reproduce are the single most important part of a bug report.

### Template

```
Steps to Reproduce:
1. Navigate to https://app.example.com/login
2. Enter email: "john@test.com"
3. Enter password: "P@ss123!"
4. Click the "Sign In" button
5. Observe the result

Expected Result:
  User is logged in and redirected to the dashboard.

Actual Result:
  The page refreshes. The login form is reset to empty.
  No error message is displayed. User remains on the login page.
  Console shows: "TypeError: Cannot read property 'token' of undefined"
```

### Rules for Steps to Reproduce

1. **Start from a known state** — "Navigate to the login page" not "From wherever you are"
2. **Use exact values** — "Enter 'john@test.com'" not "Enter an email"
3. **Number each step** — makes it easy to follow
4. **One action per step** — "Click Sign In" is one step, not "Enter email and password and click Sign In"
5. **Include specific data** — the exact input that causes the bug
6. **Note the environment** — browser, OS, device, screen size if relevant

---

## Severity vs Priority

This is one of the **most frequently asked interview questions** in QA. Severity and Priority are related but different concepts.

### Severity

**Severity** measures the **technical impact** of the bug on the system. It is assigned by the **tester** based on how badly the bug affects functionality.

| Level | Definition | Example |
|---|---|---|
| **Critical** | System crashes, data loss, security breach, no workaround | Application crashes when any user tries to pay |
| **High** | Major feature broken, workaround exists but is difficult | Users cannot reset password, must contact support |
| **Medium** | Feature partially broken, easy workaround available | Search filters do not work, but users can scroll to find items |
| **Low** | Minor issue, cosmetic, barely noticeable | A button label has a typo: "Procees" instead of "Proceed" |

### Priority

**Priority** measures the **business urgency** — how quickly the bug should be fixed. It is assigned by the **product owner or project manager** based on business impact.

| Level | Definition | Example |
|---|---|---|
| **P1 (Urgent)** | Fix immediately, stop other work | Production is down |
| **P2 (High)** | Fix in the current sprint/cycle | Major feature broken for many users |
| **P3 (Medium)** | Fix in the next sprint/cycle | Feature works but is inconvenient |
| **P4 (Low)** | Fix when time permits | Cosmetic issue on rarely used page |

### The Key Insight: Severity and Priority Do NOT Always Match

This is the critical point interviewers want to hear:

| Scenario | Severity | Priority | Example |
|---|---|---|---|
| **High Severity, High Priority** | Critical | P1 | Payment processing crashes for all users |
| **High Severity, Low Priority** | Critical | P4 | App crashes on a page that is being deprecated next month |
| **Low Severity, High Priority** | Low | P1 | Company logo is wrong on the homepage (CEO noticed) |
| **Low Severity, Low Priority** | Low | P4 | Typo on the FAQ page |

### The Famous Interview Example

**"The company logo on the homepage is displayed upside down."**

- **Severity:** Low — it is just a cosmetic issue, no functionality is broken
- **Priority:** P1 (Urgent) — the homepage is seen by millions of users and an upside-down logo damages the brand's reputation. The CEO wants it fixed NOW.

**"The 'Export to PDF' feature crashes the application."**

- **Severity:** Critical — the app crashes, that is a severe technical issue
- **Priority:** P4 (Low) — only 3 users out of 50,000 use the PDF export, and they have a workaround (export to CSV and convert)

```recall
Q: What is the difference between Severity and Priority? Give an example where they differ.
A: **Severity** = technical impact on the system (assigned by **tester**): Critical, High, Medium, Low. **Priority** = business urgency to fix (assigned by **product owner/manager**): P1-P4. They do NOT always match. Example: **Low Severity + High Priority** — company logo is upside down on the homepage (cosmetic bug, but CEO wants it fixed immediately). **High Severity + Low Priority** — app crashes on a page being deprecated next month.
```

---

## Complete Bug Report Example

```
Bug ID: BUG-2026-0573
Title: Cart total shows $0.00 when applying expired discount code "WINTER24"
Module: Shopping Cart
Severity: High
Priority: P2
Status: New
Reporter: Alice (QA)
Assigned To: (Unassigned)
Build: v2.5.1 (Build #4521)
Environment: Windows 11, Chrome 121.0, 1920x1080

Description:
When a user applies the expired discount code "WINTER24" to their cart,
the system incorrectly sets the cart total to $0.00 instead of showing
an error message that the code has expired. The user can then proceed
to checkout with a $0.00 total.

Steps to Reproduce:
1. Log in as "testuser@test.com" / "TestPass123"
2. Add product "Wireless Mouse" ($29.99) to the cart
3. Navigate to the Cart page
4. Enter "WINTER24" in the Discount Code field
5. Click "Apply"
6. Observe the cart total

Expected Result:
- Error message: "This discount code has expired"
- Cart total remains $29.99
- Discount code field is cleared or highlighted in red

Actual Result:
- No error message is displayed
- Cart total changes to $0.00
- "Discount Applied" success message is shown
- User CAN proceed to checkout with $0.00 total

Additional Info:
- This ONLY happens with expired codes. Invalid codes correctly show an error.
- The issue appears to be in the discount validation logic — it checks if
  the code exists but does not check the expiration date.
- Console error: None
- Network: POST /api/cart/apply-discount returns 200 with discounted_total: 0

Attachments:
1. screenshot_cart_zero_total.png
2. network_response.json
3. screen_recording.mp4
```

---

## Bug Report Best Practices

### 1. Reproduce Before Reporting

Always reproduce the bug at least **twice** before reporting it. One-time flukes waste developer time.

### 2. One Bug Per Report

Do not combine multiple issues into one report. Each bug gets its own report for tracking purposes.

### 3. Include Visual Evidence

- **Screenshots** — annotated to highlight the issue
- **Screen recordings** — for complex or intermittent bugs
- **Console logs** — for JavaScript errors
- **Network logs** — for API-related issues

### 4. Avoid Opinions and Emotions

**Bad:** "This is the worst login page I have ever seen. It is obviously broken."
**Good:** "Login page returns a 500 error when the password contains special characters."

### 5. Test Across Environments

If the bug happens in Chrome, check if it also happens in Firefox and Safari. Mention this in the report.

### 6. Check if It Is Already Reported

Search existing bug reports before creating a new one. Duplicate reports waste time.

---

## Bug Tracking Tools

| Tool | Used By | Key Features |
|---|---|---|
| **JIRA** | Most companies | Full-featured, Agile boards, workflows, integrations |
| **Azure DevOps** | Microsoft shops | Integrated with Azure, Boards, Pipelines |
| **Bugzilla** | Open-source projects | Free, lightweight, customizable |
| **MantisBT** | Small teams | Free, simple, web-based |
| **GitHub Issues** | Dev-centric teams | Integrated with code, free for open source |
| **Trello** | Small/startup teams | Simple, visual, Kanban-style |
| **Linear** | Modern startups | Fast, keyboard-first, clean UI |

### JIRA Bug Workflow (Most Common)

```
New → Assigned → In Progress → Fixed → Ready for Retest → 
  → Retest Passed → Verified → Closed
  → Retest Failed → Reopened → In Progress → ...
```

---

## Common Interview Questions

**Q: How do you write a good bug report?**
> A good bug report has a clear title following [Where + What + Condition], detailed steps to reproduce with exact data, clear expected vs actual results, environment information, severity/priority assessment, and visual evidence (screenshots or recordings). I always reproduce the bug at least twice before reporting.

**Q: What do you do when a developer says "Cannot reproduce"?**
> I would first re-verify my steps to reproduce. Then I would check if the developer is using the same environment (browser, OS, build version). I would provide more detailed steps, share a screen recording, check if the bug is intermittent (happens only sometimes), and if possible, reproduce it on the developer's machine with them watching.

**Q: Who decides the priority of a bug?**
> Priority is a business decision, so it is typically decided by the Product Owner or Project Manager, sometimes in consultation with the development lead. Testers assign severity (technical impact), and the business side decides priority (how urgently it should be fixed).

**Q: What if you and the developer disagree about whether something is a bug?**
> I refer to the requirements or acceptance criteria. If the behavior contradicts the documented requirements, it is a bug. If requirements are ambiguous, I escalate to the Product Owner for clarification. I always keep the discussion professional and fact-based — "The requirement says X, but the system does Y."

---

## Key Takeaways

1. A good bug report is **clear, specific, and reproducible**
2. The title formula: **[Where] + [What happens] + [Under what condition]**
3. Steps to reproduce are the **most important section** — be exact
4. **Severity** (technical impact) differs from **Priority** (business urgency)
5. Severity and Priority **do NOT always match** — know examples
6. Always reproduce bugs **at least twice** before reporting
7. Include **visual evidence** — screenshots, recordings, logs

```recall
Q: What are the essential fields in a bug report?
A: **Title** (specific, descriptive), **Steps to Reproduce** (exact numbered steps), **Expected Result** (what should happen), **Actual Result** (what actually happens), **Severity** (technical impact), **Priority** (business urgency), **Environment** (OS, browser, version), **Build/Version** (where found), **Attachments** (screenshots, logs). Steps to Reproduce is the most critical field.
```
