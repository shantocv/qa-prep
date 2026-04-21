# Severity vs Priority — Deep Dive

**Main:** true

We introduced Severity vs Priority on Day 4. Today we go much deeper with a comprehensive matrix and real examples for every combination. This is one of the top-5 most asked questions in QA interviews.

---

## Quick Recap

| | Severity | Priority |
|---|---|---|
| **Measures** | Technical impact on the system | Business urgency to fix |
| **Set by** | Tester | Product Owner / Manager |
| **Based on** | How badly the feature is broken | How urgently the business needs it fixed |
| **Levels** | Critical, High, Medium, Low | P1 (Urgent), P2 (High), P3 (Medium), P4 (Low) |

---

## Severity Levels — Detailed

### Critical Severity

The system is **completely unusable** or a major function is totally broken with no workaround. Data loss or security breach may occur.

**Examples:**
- Application crashes on launch
- All users cannot log in
- Payment processing fails for all transactions
- Database corruption causing data loss
- Security vulnerability exposing user passwords
- Production server is down

### High Severity

A major feature is **significantly broken**, but there is a workaround (even if it is difficult).

**Examples:**
- Users cannot reset their password (workaround: contact support)
- Report generation fails for files over 1MB (workaround: split into smaller files)
- Mobile app crashes when rotating screen (workaround: lock orientation)
- Search returns wrong results for certain queries

### Medium Severity

A feature is **partially broken** or behaves unexpectedly, but the core functionality still works. Easy workaround available.

**Examples:**
- Sorting by date does not work (user can manually scroll)
- Profile picture upload sometimes fails on first try (works on retry)
- Pagination shows wrong total count but navigation works
- Export to PDF has formatting issues but data is correct

### Low Severity

**Minor, cosmetic** issues that do not affect functionality.

**Examples:**
- Typo in a button label: "Procees" instead of "Proceed"
- Incorrect font used on one page
- Extra space between two buttons
- Color slightly different from the design mockup
- Tooltip text has a grammatical error

---

## Priority Levels — Detailed

### P1 — Urgent (Fix Immediately)

Drop everything and fix this NOW. Production may be impacted. Customer-facing issues.

### P2 — High (Fix This Sprint)

Must be fixed in the current sprint/cycle. Important for the release.

### P3 — Medium (Fix Next Sprint)

Should be fixed, but can wait for the next iteration.

### P4 — Low (Fix When Possible)

Nice to fix, but not urgent. Backlog item.

---

## The 4x4 Matrix — Every Combination Explained

This matrix is the heart of the interview answer. Memorize at least one example for each cell.

### High Severity + High Priority (The Emergency)

**Description:** A critical feature is broken AND the business needs it fixed immediately.

**Examples:**
| Example | Why High Severity | Why High Priority |
|---|---|---|
| Payment gateway returns errors for all users | System cannot process any payments (critical function broken) | Revenue is being lost every minute |
| Login is completely broken after a deployment | No user can access the system | All users are affected, business is stopped |
| Security breach — user data exposed | Data loss/exposure is the highest severity | Legal and reputational risk demands immediate action |
| E-commerce site shows wrong prices for all products | Core business function is incorrect | Customers are being overcharged/undercharged |

**Action:** All hands on deck. Fix immediately. Hotfix deployment.

### High Severity + Low Priority (The Hidden Bomb)

**Description:** A critical feature is broken, but few people are affected or the feature is not business-critical right now.

**Examples:**
| Example | Why High Severity | Why Low Priority |
|---|---|---|
| App crashes on a page being deprecated next month | Crash is technically critical | Page is being removed soon, few users visit it |
| Admin bulk-delete function corrupts data | Data corruption is severe | Only 2 admins use this feature, and they know the workaround |
| Export to CSV crashes for files > 10GB | Application crash is critical | Only 1 client has that much data, and they can export in chunks |
| Legacy API endpoint returns 500 errors | Server error is high severity | The endpoint is being replaced, no active users |

**Action:** Scheduled for a future sprint. Monitored but not an emergency.

### Low Severity + High Priority (The Political Bug)

**Description:** A minor/cosmetic issue that the business considers urgent.

**Examples:**
| Example | Why Low Severity | Why High Priority |
|---|---|---|
| Company name is misspelled on the homepage | Cosmetic — no functionality broken | Brand reputation, CEO noticed, millions of visitors |
| Wrong copyright year (2025 instead of 2026) on homepage | Cosmetic text issue | Legal compliance requirement, external audit next week |
| Competitor's logo accidentally shown on partner page | Visual only | Legal liability, competitor might sue |
| "Login" button says "Sign In" but marketing insists on "Login" | Just a label change | Product launch tomorrow, marketing has specific branding requirements |
| Welcome email has old pricing information | Minor text issue | Every new user sees wrong prices, confusing customers |

**Action:** Fix quickly despite low technical severity. Business impact drives urgency.

### Low Severity + Low Priority (The Backlog Bug)

**Description:** A minor issue that nobody is rushing to fix.

**Examples:**
| Example | Why Low Severity | Why Low Priority |
|---|---|---|
| Typo on the FAQ page | Cosmetic text issue | Few people visit the FAQ page |
| Tooltip overlaps slightly with a border | Minor visual issue | Barely noticeable, no user complaints |
| Admin page has inconsistent button sizes | Cosmetic inconsistency | Only internal users see it, they do not care |
| Date format shows MM/DD/YYYY instead of DD/MM/YYYY on an internal report | Minor formatting | Internal only, users understand both formats |

**Action:** Add to backlog. Fix during downtime or when touching that area for other reasons.

```recall
Q: Give an example of a Low Severity + High Priority bug.
A: **Company name is misspelled on the homepage.** Severity is Low (cosmetic issue, no functionality broken). Priority is P1/High because the homepage is seen by millions of users, damages brand reputation, and the CEO wants it fixed immediately. This shows that **business impact (priority) can override technical impact (severity)**.
```

---

## How to Determine Severity

Ask yourself these questions:

1. **Is the system completely unusable?** → Critical
2. **Is a major feature broken with difficult/no workaround?** → High
3. **Is a feature partially broken with easy workaround?** → Medium
4. **Is it a cosmetic/minor issue with no functional impact?** → Low

### Severity Decision Tree

```
Does the system crash or is it completely unusable?
├── Yes → CRITICAL
└── No → Is a major feature broken?
         ├── Yes → Is there a workaround?
         │        ├── No → CRITICAL
         │        └── Yes → HIGH
         └── No → Does it affect functionality at all?
                  ├── Yes → MEDIUM
                  └── No → LOW
```

---

## How to Determine Priority

Ask yourself these questions:

1. **How many users are affected?** More users = higher priority
2. **What is the business impact?** Revenue loss = higher priority
3. **Is there a deadline?** Upcoming release = higher priority
4. **What do stakeholders say?** CEO noticed = higher priority
5. **Is there a workaround?** No workaround = higher priority
6. **Is it visible to customers?** Customer-facing = higher priority

---

## Conflict Resolution

### What if the Tester and PM Disagree?

**Scenario:** Tester marks a bug as Critical severity. PM says it is P4 priority.

**Resolution:**
1. Tester explains the technical risk (data corruption, security hole)
2. PM explains the business context (feature is unused, being deprecated)
3. They document both perspectives
4. Final priority decision rests with the PM/PO (it is a business decision)
5. Tester should document their concern — if the bug causes issues later, the record shows it was flagged

### What if the Developer Disagrees with Severity?

**Scenario:** Tester says High severity. Developer says Medium.

**Resolution:**
1. Review the impact: how many users affected? What functionality is broken?
2. Refer to severity definitions agreed upon by the team
3. If still disagreeing, Test Lead or QA Manager mediates
4. The key question: "If a customer encounters this, how bad is it?"

---

## Severity/Priority in JIRA

In JIRA, the standard priority levels are:

| JIRA Priority | Icon | Meaning |
|---|---|---|
| Blocker | Red arrow up | Blocks development/testing entirely |
| Critical | Orange arrow up | Must be fixed immediately |
| Major | Yellow arrow up | Must be fixed before release |
| Minor | Blue arrow down | Should be fixed but not blocking |
| Trivial | White arrow down | Nice to fix when possible |

Some teams map severity separately using a custom field. Others combine severity and priority into one field.

```recall
Q: Who decides Severity and who decides Priority?
A: **Severity** is decided by the **tester** based on the technical impact of the bug (how badly functionality is broken). **Priority** is decided by the **Product Owner or Project Manager** based on business urgency (how quickly it needs to be fixed). They are independent assessments — a tester evaluates technical impact; the business evaluates business impact.
```

---

## Interview-Ready Summary Table

| Combination | Severity | Priority | Example | Action |
|---|---|---|---|---|
| **Emergency** | High/Critical | P1 | Payment gateway down for all users | Fix immediately, hotfix |
| **Hidden bomb** | High/Critical | P3/P4 | App crashes on deprecated page | Schedule for future sprint |
| **Political bug** | Low | P1/P2 | Company logo misspelled on homepage | Fix quickly despite low severity |
| **Backlog item** | Low | P4 | Typo on internal FAQ page | Fix when convenient |

---

## Common Interview Questions

**Q: Explain Severity vs Priority with examples.**
> Severity measures technical impact (set by tester) — how badly the feature is broken. Priority measures business urgency (set by PM/PO) — how quickly it needs fixing. They do not always align. Example: A company logo misspelled on the homepage is Low Severity (just text) but High Priority (brand reputation, CEO cares). Conversely, an app crash on a deprecated page is High Severity but Low Priority.

**Q: Can a bug have Critical severity but Low priority?**
> Yes. If the application crashes (Critical severity) on a page that is being removed next month and has very few visitors, the business may choose to defer the fix (Low priority) because the impact is limited and the page will not exist soon.

**Q: How would you handle a situation where you think a bug is Critical but the PM marks it as Low priority?**
> I would present my case with data: the technical risk, potential user impact, and any possible cascading effects. I would reference the severity criteria agreed upon by the team. Ultimately, priority is a business decision, so if the PM still says Low after understanding the risk, I document my concern in the bug report and respect the decision. If the bug causes problems later, the record shows the risk was identified.

---

## Key Takeaways

1. **Severity** = technical impact (tester decides); **Priority** = business urgency (PM decides)
2. They are **independent** — all 4 combinations (High/High, High/Low, Low/High, Low/Low) are valid
3. Memorize at least one example for each combination
4. The most commonly asked example: **Low Severity + High Priority** (logo misspelled on homepage)
5. When they conflict, **Priority wins** because it is a business decision — but document the risk
6. Severity is relatively objective; Priority is subjective and can change based on context

```recall
Q: Give examples for all 4 Severity-Priority combinations.
A: **High Sev + High Pri:** Payment gateway down for all users (critical function broken, revenue loss). **High Sev + Low Pri:** App crashes on a page being deprecated (severe technically, but few users affected). **Low Sev + High Pri:** Company logo misspelled on homepage (cosmetic issue, but brand reputation matters). **Low Sev + Low Pri:** Typo on internal FAQ page (minor, no urgency).
```
