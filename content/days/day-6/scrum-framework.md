# Scrum Framework

**Main:** true

Scrum is the most widely used Agile framework. If your interviewer asks about Agile, they are usually asking about Scrum. This topic covers Scrum's roles, ceremonies (events), and artifacts in complete detail.

---

## What is Scrum?

Scrum is a **lightweight framework** for developing, delivering, and sustaining complex products. It uses fixed-length iterations called **sprints** (usually 2 weeks) during which a cross-functional team builds a potentially shippable product increment.

Scrum is founded on three pillars:

| Pillar | Meaning | How |
|---|---|---|
| **Transparency** | Everyone can see what is happening | Visible boards, open communication, shared artifacts |
| **Inspection** | Regularly check progress and artifacts | Daily standup, sprint review, retrospective |
| **Adaptation** | Adjust when something is not working | Change plans based on inspection findings |

---

## Scrum Roles

### 1. Product Owner (PO)

The Product Owner is the **voice of the customer**. They decide WHAT gets built.

**Responsibilities:**
- Own and prioritize the Product Backlog
- Write and refine User Stories
- Define Acceptance Criteria
- Make decisions about scope and priority
- Accept or reject completed work
- Communicate the product vision

**Key characteristic:** The PO makes the final call on what the team works on. They are ONE person, not a committee.

**For testers:** The PO is your primary source for understanding requirements. When requirements are ambiguous, ask the PO. When you are unsure if something is a bug or a feature, the PO decides.

### 2. Scrum Master (SM)

The Scrum Master is a **servant-leader** who ensures the team follows Scrum practices and removes obstacles.

**Responsibilities:**
- Facilitate Scrum ceremonies
- Remove impediments (blockers) for the team
- Coach the team on Scrum practices
- Shield the team from external distractions
- Help the PO manage the backlog
- Foster a culture of continuous improvement

**Key characteristic:** The SM does NOT manage the team. They serve the team. They are not the boss — they are the facilitator and coach.

**For testers:** If your test environment is down, the SM helps get it fixed. If you need access to a system, the SM helps remove that blocker.

### 3. Development Team (includes QA)

The Development Team is a **cross-functional, self-organizing group** that does the actual work. This includes developers, testers, designers, and anyone else needed to deliver the increment.

**Characteristics:**
- **Cross-functional:** The team has all skills needed to deliver (dev, test, design)
- **Self-organizing:** The team decides HOW to do the work
- **No sub-teams:** No separate "dev team" and "test team"
- **Size:** 3-9 members (ideal: 5-7)
- **Collectively accountable:** The whole team owns quality, not just testers

**For testers:** You are a full member of the team, not a separate entity. You participate in planning, estimation, development discussions, and retrospectives. Quality is everyone's job, and you are the quality advocate.

```recall
Q: What are the 3 Scrum roles and their primary responsibilities?
A: 1. **Product Owner** — decides WHAT to build, owns the Product Backlog, defines priorities and acceptance criteria. 2. **Scrum Master** — facilitates Scrum ceremonies, removes impediments, coaches the team on Scrum practices. 3. **Development Team** (includes QA) — a cross-functional, self-organizing group that does the actual work (design, develop, test, deliver). The PO decides what; the team decides how.
```

---

## Scrum Ceremonies (Events)

### 1. Sprint Planning

**When:** Beginning of every sprint
**Duration:** Up to 4 hours for a 2-week sprint
**Who:** PO, SM, Development Team

**What happens:**
1. **PO presents** the highest-priority backlog items
2. **Team discusses** each item — asks questions, clarifies requirements
3. **Team selects** which items they can commit to completing in the sprint
4. **Team breaks items down** into tasks and estimates effort
5. The result is the **Sprint Backlog** — the list of items the team commits to delivering

**Tester's role in Sprint Planning:**
- Ask questions about testability: "How will I verify this?"
- Identify testing tasks: test case writing, test data preparation, automation
- Estimate testing effort for each story
- Raise concerns about risks or dependencies
- Help the team understand the full Definition of Done (including testing)

**Example:**
> PO: "This sprint I'd like us to build the password reset feature."
> Developer: "I estimate 5 story points for development."
> **Tester: "I'll need 2 days for test case design, 1 day for test data setup, and 2 days for execution. Also, should we test with email services that have slow delivery? What about accounts with 2FA?"**

### 2. Daily Standup (Daily Scrum)

**When:** Every day, same time
**Duration:** 15 minutes maximum
**Who:** Development Team (SM facilitates, PO may attend)

**What happens:** Each team member answers three questions:
1. **What did I do yesterday?**
2. **What will I do today?**
3. **Are there any blockers?**

**Tester's standup examples:**

> "Yesterday I wrote test cases for the password reset feature — 15 cases covering happy path and edge cases. Today I will start executing them on the latest build. No blockers."

> "Yesterday I found a critical bug in the checkout flow — the discount is applied twice. I reported it in JIRA-4523. Today I will continue testing the payment module. Blocker: the staging environment has been down since yesterday afternoon."

**Rules:**
- Stand up (creates urgency to keep it short)
- 15 minutes maximum — no problem-solving during standup
- If a discussion is needed, take it offline ("parking lot")
- Be specific, not vague ("I tested some stuff" is not helpful)

### 3. Sprint Review (Demo)

**When:** End of every sprint
**Duration:** Up to 2 hours for a 2-week sprint
**Who:** PO, SM, Development Team, stakeholders, customers

**What happens:**
1. Team **demonstrates** the working software built during the sprint
2. Stakeholders **provide feedback**
3. PO **accepts or rejects** completed items
4. Team discusses what was not completed and why
5. Backlog is updated based on feedback

**Tester's role:**
- May demo features from a testing perspective
- Highlight quality metrics (bugs found, pass rate, coverage)
- Present any risks or concerns
- Listen to stakeholder feedback (may generate new test scenarios)

### 4. Sprint Retrospective (Retro)

**When:** End of every sprint (after the Sprint Review)
**Duration:** Up to 1.5 hours for a 2-week sprint
**Who:** SM, Development Team (PO may attend)

**What happens:** The team reflects on the sprint:
1. **What went well?** (Keep doing)
2. **What did not go well?** (Stop doing)
3. **What can we improve?** (Action items)

**Tester's retrospective examples:**

| Category | Example |
|---|---|
| **Went well** | "Automation caught 3 regression bugs before anyone noticed" |
| **Did not go well** | "Test environment was down for 2 days, delaying execution" |
| **Improvement** | "Let's add environment health checks to our morning routine" |
| **Went well** | "Early involvement in sprint planning helped us catch ambiguous requirements" |
| **Did not go well** | "We received the final build on Thursday with testing due Friday — too little time" |
| **Improvement** | "Developers should deploy builds by Wednesday at the latest" |

**Key insight:** Retrospectives are how Agile teams **continuously improve**. Without them, you repeat the same mistakes sprint after sprint.

```recall
Q: What are the 4 Scrum ceremonies and their purposes?
A: 1. **Sprint Planning** — team selects and plans work for the sprint (what + how). 2. **Daily Standup** — 15-minute daily sync (yesterday, today, blockers). 3. **Sprint Review** — demo working software to stakeholders, get feedback. 4. **Sprint Retrospective** — team reflects on the sprint (what went well, what did not, how to improve). Each ceremony supports Scrum's pillars of transparency, inspection, and adaptation.
```

---

## Scrum Artifacts

### 1. Product Backlog

**What:** An ordered list of everything that might be needed in the product. It is the single source of requirements.

**Characteristics:**
- Owned by the **Product Owner**
- Ordered by **priority** (highest value first)
- **Dynamic** — items are added, removed, and re-prioritized constantly
- Contains **User Stories**, bugs, technical debt, spikes (research tasks)
- Higher items are more detailed; lower items are less detailed

### 2. Sprint Backlog

**What:** The set of Product Backlog items selected for the sprint, plus the team's plan for delivering them.

**Characteristics:**
- Owned by the **Development Team**
- Created during **Sprint Planning**
- Updated daily as work progresses
- Only the team can add items during the sprint
- Visible on the **Scrum/Kanban board**

### Sprint Board Example

| To Do | In Progress | In Review | Testing | Done |
|---|---|---|---|---|
| Story 5 | Story 3 (Dev: Bob) | Story 2 (Review: Alice) | Story 1 (QA: Charlie) | Story 4 |
| Bug #123 | | | | Bug #120 |

### 3. Product Increment

**What:** The sum of all completed Product Backlog items at the end of a sprint. It must be in a **usable, potentially shippable** condition.

**Characteristics:**
- Must meet the **Definition of Done**
- Adds to all previous increments
- Must be working software (not partially done)
- The PO decides whether to actually release it

---

## Sprint Mechanics

### Sprint Duration

- Typically **2 weeks** (most common)
- Can be 1, 3, or 4 weeks
- Must be **consistent** — do not change duration sprint-to-sprint
- Short enough to limit risk, long enough to deliver value

### Sprint Timeline (2-week Sprint Example)

| Day | Activity |
|---|---|
| **Day 1 (Mon)** | Sprint Planning (morning). Start development. |
| **Day 2-3** | Development continues. Testers write/update test cases. |
| **Day 4-5** | Development continues. Testers start testing completed stories. |
| **Day 6-7** | Development wraps up. Full testing cycle. |
| **Day 8** | Bug fixes. Retesting. Regression testing begins. |
| **Day 9** | Regression testing. Final fixes. |
| **Day 10 (Fri)** | Sprint Review (demo). Sprint Retrospective. |

### What Happens When Work Is Not Done

If a story is not completed by the end of the sprint:
1. It is **NOT** carried forward automatically
2. It goes back to the Product Backlog
3. The PO re-prioritizes it for the next sprint
4. Partially done work should not be released

---

## Story Points and Estimation

### What Are Story Points?

Story points are a **relative measure of effort** for completing a User Story. They are not hours or days — they are a comparison of complexity.

### Fibonacci Sequence

Most teams use the Fibonacci sequence for pointing: **1, 2, 3, 5, 8, 13, 21**

| Points | Meaning | Example |
|---|---|---|
| 1 | Trivial, minimal effort | Change a button label |
| 2 | Small, straightforward | Add a simple validation |
| 3 | Medium, well-understood | Add a new form field with validation |
| 5 | Moderately complex | Build a complete search feature |
| 8 | Complex, some unknowns | Build a payment integration |
| 13 | Very complex, many unknowns | Build a reporting dashboard |
| 21 | Epic-level, should be broken down | Build an entire user management module |

### Planning Poker

The team estimates stories together using a technique called Planning Poker:
1. PO presents a story
2. Everyone privately selects a card (story points)
3. All reveal simultaneously
4. Discuss differences (especially between high and low estimates)
5. Re-estimate if needed
6. Agree on a final estimate

**Testers should participate** — they often identify complexity that developers miss (edge cases, test data needs, environment dependencies).

```recall
Q: What are the 3 Scrum artifacts?
A: 1. **Product Backlog** — an ordered list of everything needed in the product (owned by PO, constantly updated). 2. **Sprint Backlog** — items selected for the current sprint plus the plan for delivering them (owned by the team). 3. **Product Increment** — the working, potentially shippable software delivered at the end of the sprint (must meet Definition of Done).
```

---

## Velocity

**Velocity** is the average number of story points a team completes per sprint. It helps with planning future sprints.

**Example:**
- Sprint 1: 30 points completed
- Sprint 2: 35 points completed
- Sprint 3: 28 points completed
- Average velocity: (30 + 35 + 28) / 3 = **31 points per sprint**

Next sprint, the team should plan for approximately 31 points of work.

**Important:** Velocity is for the TEAM, not for individuals. Do not compare individuals by story points.

---

## Common Interview Questions

**Q: What is your role as a tester in Scrum?**
> I am a full member of the cross-functional team. During Sprint Planning, I help estimate testing effort and clarify requirements. During the sprint, I write and execute test cases, report bugs, and collaborate with developers on fixes. I participate in Daily Standups, attend Sprint Reviews, and contribute to Retrospectives to improve our process. I am the quality advocate within the team.

**Q: What happens if a bug is found during a sprint?**
> If it is related to a current sprint story, the developer fixes it within the sprint and I retest. If it is a regression bug in existing functionality, I log it in JIRA and the PO decides its priority — it may be fixed this sprint if critical, or added to the backlog for prioritization.

**Q: What is your experience with Sprint Planning?**
> I actively participate in Sprint Planning by asking questions about testability, identifying edge cases the team might miss, estimating testing effort for each story, and raising concerns about test environment needs or data dependencies. My input helps the team make realistic commitments.

---

## Key Takeaways

1. Scrum has 3 roles: **PO** (what to build), **SM** (facilitate), **Team** (how to build)
2. Scrum has 4 ceremonies: **Planning, Standup, Review, Retrospective**
3. Scrum has 3 artifacts: **Product Backlog, Sprint Backlog, Increment**
4. Sprints are **fixed-length** (usually 2 weeks) with a **potentially shippable increment**
5. Testers are **full team members** in Scrum, not a separate group
6. **Velocity** measures team capacity for planning; **Story Points** measure relative effort
