# Bug Lifecycle (Defect Lifecycle)

**Main:** true

The bug lifecycle describes the **journey of a defect from its discovery to its final resolution**. Every defect goes through a series of states, and understanding this lifecycle is essential for managing defects effectively. This is a guaranteed interview topic.

---

## What is the Bug Lifecycle?

The bug lifecycle (also called defect lifecycle) is the set of **states** a bug passes through during its lifetime. Each state represents a stage in the process of identifying, fixing, verifying, and closing a defect.

Think of it like a package delivery:
- Order Placed (New) → Picked Up (Assigned) → In Transit (Open/In Progress) → Delivered (Fixed) → Verified by Recipient (Verified) → Complete (Closed)
- Or: Returned (Rejected), Rescheduled (Deferred)

---

## Bug Lifecycle States

### Primary States (Happy Path)

| State | Who Acts | What Happens |
|---|---|---|
| **New** | Tester | Bug is reported and logged in the tracking system |
| **Assigned** | Test Lead / Manager | Bug is reviewed and assigned to a developer |
| **Open** | Developer | Developer accepts the bug and starts investigating |
| **Fixed** | Developer | Developer has fixed the code and marks it as fixed |
| **Retest** | Tester | Tester verifies the fix in the test environment |
| **Verified** | Tester | Tester confirms the fix works correctly |
| **Closed** | Tester / Lead | Bug is officially closed after successful verification |

### Secondary States (Alternate Paths)

| State | Who Acts | What Happens |
|---|---|---|
| **Rejected** | Developer | Developer determines it is not a bug (works as designed, cannot reproduce, invalid) |
| **Deferred** | Manager / PO | Bug is valid but will be fixed in a future release |
| **Duplicate** | Test Lead | The same bug was already reported by someone else |
| **Reopened** | Tester | The fix did not work — the bug still exists after retest |
| **Not Reproducible** | Developer | Developer cannot reproduce the bug in their environment |

---

## Bug Lifecycle Flowchart

```
                    Tester finds bug
                         │
                         ▼
                      ┌──────┐
                      │  New │
                      └──┬───┘
                         │
                    Lead reviews
                         │
              ┌──────────┼──────────────┐
              │          │              │
              ▼          ▼              ▼
         ┌─────────┐ ┌──────────┐ ┌───────────┐
         │Duplicate│ │ Assigned │ │ Rejected  │
         └─────────┘ └────┬─────┘ └───────────┘
                          │
                     Dev accepts
                          │
                          ▼
                     ┌─────────┐
                     │  Open   │
                     └────┬────┘
                          │
              ┌───────────┼───────────┐
              │           │           │
              ▼           ▼           ▼
         ┌─────────┐ ┌─────────┐ ┌────────────────┐
         │Deferred │ │  Fixed  │ │Not Reproducible│
         └─────────┘ └────┬────┘ └────────────────┘
                          │
                    Tester retests
                          │
                          ▼
                     ┌─────────┐
                     │ Retest  │
                     └────┬────┘
                          │
                ┌─────────┴──────────┐
                │                    │
                ▼                    ▼
           ┌──────────┐        ┌──────────┐
           │ Verified │        │ Reopened │
           └────┬─────┘        └────┬─────┘
                │                   │
                ▼                   │
           ┌──────────┐            │
           │  Closed  │       (back to Open)
           └──────────┘
```

```recall
Q: What are the main states in the bug lifecycle (happy path)?
A: **New** (bug reported) → **Assigned** (given to a developer) → **Open** (developer investigating) → **Fixed** (developer completed the fix) → **Retest** (tester verifying) → **Verified** (fix confirmed working) → **Closed** (bug officially resolved). Alternate paths include **Rejected**, **Deferred**, **Duplicate**, **Reopened**, and **Not Reproducible**.
```

---

## Detailed Explanation of Each State

### New

- **Who:** Tester
- **What:** The tester has found a bug and logged it in the defect tracking tool (JIRA, Azure DevOps, etc.)
- **Next:** Test Lead reviews the bug and assigns it to a developer
- **What makes a bug stay in New:** Poorly written report, missing information, unclear steps

### Assigned

- **Who:** Test Lead or Manager
- **What:** The bug is reviewed, validated, and assigned to the appropriate developer
- **Activities:**
  - Verify the bug is not a duplicate
  - Confirm it is a valid issue (not user error)
  - Determine which developer or team should fix it
  - Set initial priority
- **Next:** Developer opens and investigates

### Open / In Progress

- **Who:** Developer
- **What:** The developer has accepted the bug and is actively working on it
- **Activities:**
  - Reproduce the bug locally
  - Investigate root cause
  - Write the fix
  - Write unit tests for the fix
  - Code review the fix
- **Possible outcomes:**
  - **Fixed** — developer has completed the fix
  - **Deferred** — discussion with PO/Manager, fix postponed
  - **Not Reproducible** — cannot recreate the issue

### Fixed

- **Who:** Developer
- **What:** The developer has made code changes to fix the bug and deployed to the test environment
- **Important:** "Fixed" does NOT mean "Closed." The tester must verify the fix.
- **Next:** Tester retests in the test environment

### Retest

- **Who:** Tester
- **What:** The tester executes the exact same steps that originally found the bug to verify it is actually fixed
- **Activities:**
  - Run the original test case
  - Try related scenarios
  - Check for side effects (basic regression)
- **Possible outcomes:**
  - **Verified** — the fix works correctly
  - **Reopened** — the fix did not work, or the bug reappears

### Verified

- **Who:** Tester
- **What:** The tester has confirmed that the fix resolves the bug and no new issues were introduced
- **Next:** Bug moves to Closed (sometimes automatically, sometimes requires sign-off)

### Closed

- **Who:** Tester or Test Lead
- **What:** The bug is officially resolved and closed. No further action is needed.
- **When:** After verification passes and regression testing confirms no side effects

### Rejected (Not a Bug)

- **Who:** Developer or Test Lead
- **What:** After review, the reported issue is determined to not be a bug
- **Common reasons:**
  - Works as designed (the behavior matches requirements)
  - User error (tester misunderstood the feature)
  - Environment-specific issue (not reproducible in standard environment)
  - Invalid test data
- **What happens:** Tester reviews the rejection. If they disagree, they discuss with the team or escalate to the PO.

### Deferred

- **Who:** Product Owner or Manager
- **What:** The bug is valid but will NOT be fixed in the current release. It is scheduled for a future release.
- **Common reasons:**
  - Low priority compared to other work
  - Fix requires significant effort
  - Feature is being redesigned
  - Release deadline is too close
- **Important:** Deferred is NOT rejected. The bug is acknowledged but postponed.

### Duplicate

- **Who:** Test Lead
- **What:** The same bug has already been reported. The duplicate is linked to the original and closed.
- **Best practice:** Always search for existing bugs before reporting a new one.

### Reopened

- **Who:** Tester
- **What:** During retest, the tester found that the fix did not actually resolve the bug. The bug is reopened and goes back to the developer.
- **Common reasons:**
  - Fix was incomplete
  - Fix resolved one scenario but broke another
  - Fix was for a different root cause
  - Bug is intermittent and the fix did not address the true cause

```recall
Q: What is the difference between Rejected and Deferred bug states?
A: **Rejected** means the reported issue is **not a bug** — it works as designed, cannot be reproduced, or is a misunderstanding. **Deferred** means the bug is **valid but will not be fixed now** — it is postponed to a future release due to low priority, time constraints, or upcoming redesign. Rejected = not a real issue. Deferred = real issue, fix it later.
```

---

## State Transitions — Who Can Change What

Not everyone can change a bug's state. There are rules:

| Transition | Who Can Do It | When |
|---|---|---|
| New → Assigned | Test Lead / Manager | After reviewing the bug report |
| Assigned → Open | Developer | When they start working on it |
| Open → Fixed | Developer | When the fix is deployed to test |
| Fixed → Retest | Automatic / Tester | When tester begins verification |
| Retest → Verified | Tester | When the fix is confirmed working |
| Retest → Reopened | Tester | When the fix does not work |
| Verified → Closed | Tester / Lead | After verification and regression |
| Any → Rejected | Developer / Lead | When it is not a valid bug |
| Any → Deferred | Manager / PO | When fix is postponed |
| Any → Duplicate | Test Lead | When an identical bug already exists |
| Closed → Reopened | Tester | When the bug reappears later |

---

## Real-World Bug Lifecycle Example

**Scenario:** E-commerce app — discount calculation bug

1. **New:** Tester Alice reports "Cart total does not apply 10% member discount"
2. **Assigned:** Test Lead reviews, confirms it is not a duplicate, assigns to Developer Bob
3. **Open:** Bob investigates, finds the discount logic has an off-by-one error
4. **Fixed:** Bob fixes the code, writes a unit test, deploys to test environment
5. **Retest:** Alice retests — applies discount code, verifies total is correct
6. **Reopened:** The fix works for 10% discount, but 20% discount still calculates wrong. Alice reopens.
7. **Open (again):** Bob investigates, finds a second related bug in the same function
8. **Fixed (again):** Bob fixes the broader issue, adds more unit tests
9. **Retest (again):** Alice tests all discount scenarios (10%, 20%, 50%, expired codes)
10. **Verified:** All scenarios work correctly
11. **Closed:** Bug is officially closed

---

## Bug Lifecycle Metrics

Track these to measure your process health:

| Metric | What It Measures | Healthy Range |
|---|---|---|
| **Average Time to Fix** | How long bugs stay open | 1-3 days (sprint work) |
| **Reopen Rate** | % of bugs reopened after "Fixed" | Below 10% |
| **Rejection Rate** | % of bugs rejected as "Not a bug" | Below 15% |
| **Duplicate Rate** | % of bugs that are duplicates | Below 10% |
| **Aging Bugs** | Bugs open for more than 30 days | As few as possible |

A high reopen rate means developers are not fixing bugs properly. A high rejection rate means testers are not validating bugs before reporting.

```recall
Q: What does a high bug reopen rate indicate?
A: A high reopen rate (above 10%) indicates that **developers are not fixing bugs properly** — fixes are incomplete, address the wrong root cause, or introduce new issues. It could also indicate **poor communication** between testers and developers about the exact reproduction steps. The target reopen rate should be **below 10%**.
```

---

## Common Interview Questions

**Q: Walk me through the bug lifecycle.**
> A bug starts as New when the tester reports it. The lead reviews and Assigns it to a developer. The developer Opens it, investigates, and marks it Fixed. The tester Retests the fix. If the fix works, the bug is Verified and then Closed. If the fix does not work, the bug is Reopened and goes back to the developer. Bugs can also be Rejected (not a bug), Deferred (fix later), or marked as Duplicate.

**Q: What happens when a developer says "Not Reproducible"?**
> I would provide more detailed reproduction steps, share a screen recording, check if the developer is using the same environment and data, and try to reproduce it on their machine. If I can reliably reproduce it but they cannot, the issue might be environment-specific — I would document the exact environment details.

**Q: What is the difference between Verified and Closed?**
> Verified means the tester has confirmed the fix works correctly. Closed means the bug is officially resolved after verification and any necessary regression testing. In some tools, Verified automatically transitions to Closed. In others, there is a separate sign-off step.

**Q: Can a Closed bug be reopened?**
> Yes. If the same issue reappears in a later build or release (maybe due to a code merge that reverted the fix), the tester can reopen the original bug rather than creating a new one. This maintains the history and context.

---

## Key Takeaways

1. The happy path: **New → Assigned → Open → Fixed → Retest → Verified → Closed**
2. Alternate paths: **Rejected, Deferred, Duplicate, Reopened, Not Reproducible**
3. **Fixed does NOT mean Closed** — testers must verify before closing
4. Track lifecycle metrics: **reopen rate, rejection rate, time to fix**
5. A high reopen rate signals developer quality issues; high rejection rate signals tester quality issues
6. Each state has a clear **owner** — testers, developers, or leads

```recall
Q: Draw the happy path of the bug lifecycle.
A: **New** (tester reports) → **Assigned** (lead assigns to developer) → **Open** (developer investigates) → **Fixed** (developer deploys fix) → **Retest** (tester verifies) → **Verified** (fix confirmed) → **Closed** (officially resolved). Key: "Fixed" is NOT the end — the tester must verify before closing.
```
