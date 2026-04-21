# Agile Methodology

**Main:** true

Agile is the dominant software development methodology in the industry today. The vast majority of companies — from startups to enterprises — use some form of Agile. Understanding Agile is not optional for a QA engineer; it is a prerequisite.

---

## The Problem Agile Solved

Before Agile, most teams used the **Waterfall model**: gather all requirements → design everything → build everything → test everything → deploy. This process took months or years, and problems included:

1. **Requirements changed** by the time the software was built
2. **Feedback came too late** — users saw the product only after it was "done"
3. **Testing was squeezed** — when development ran late, testing time was cut
4. **High failure rate** — projects were often delivered late, over budget, or not what users wanted
5. **Big risks** — if something was wrong, you discovered it after investing months of effort

### The Standish Group CHAOS Report

Studies showed that traditional (Waterfall) projects had a **~30% success rate**. Agile projects improved this to **~42%** — still not perfect, but a significant improvement.

---

## The Agile Manifesto (2001)

In 2001, 17 software practitioners gathered in Utah and created the **Agile Manifesto** — a set of values and principles for better software development.

### The 4 Values

The Manifesto states:

> We are uncovering better ways of developing software by doing it and helping others do it. Through this work we have come to value:

| We Value This More | Over This |
|---|---|
| **Individuals and interactions** | Processes and tools |
| **Working software** | Comprehensive documentation |
| **Customer collaboration** | Contract negotiation |
| **Responding to change** | Following a plan |

> That is, while there is value in the items on the right, we value the items on the left more.

### What Each Value Means

**1. Individuals and Interactions over Processes and Tools**

People and communication matter more than rigid processes or fancy tools. A great team using whiteboards outperforms a mediocre team using expensive project management software.

**For testers:** Talk to developers directly instead of relying only on formal bug reports. Sit with the developer to reproduce a bug. Have a quick conversation instead of writing a 3-page email.

**2. Working Software over Comprehensive Documentation**

A working product matters more than perfect documentation. This does NOT mean "no documentation" — it means documentation should serve the product, not the other way around.

**For testers:** Focus on actually testing the software rather than spending weeks writing perfect test plans that nobody reads. Lightweight documentation that gets used is better than heavy documentation that collects dust.

**3. Customer Collaboration over Contract Negotiation**

Work with the customer as a partner, not an adversary. Get continuous feedback rather than locking down requirements and refusing changes.

**For testers:** Understand the user's needs. Attend demos where users give feedback. Test from the user's perspective, not just the specification.

**4. Responding to Change over Following a Plan**

Welcome changing requirements, even late in development. Change is an opportunity to deliver more value, not a disruption.

**For testers:** Be flexible. If requirements change mid-sprint, update your test cases. Maintain your test suite so it is easy to adapt. Do not complain about changes — embrace them.

```recall
Q: What are the 4 values of the Agile Manifesto?
A: 1. **Individuals and interactions** over processes and tools. 2. **Working software** over comprehensive documentation. 3. **Customer collaboration** over contract negotiation. 4. **Responding to change** over following a plan. Note: The items on the right still have value — the items on the left are simply valued **more**.
```

---

## The 12 Agile Principles

Behind the 4 values are 12 principles:

| # | Principle | What It Means for Testers |
|---|---|---|
| 1 | Highest priority: satisfy the customer through early and continuous delivery | Ship working software often — test quickly so releases are not delayed |
| 2 | Welcome changing requirements, even late | Update test cases when requirements change — do not resist change |
| 3 | Deliver working software frequently (weeks, not months) | Testing must fit within short iterations — automate to keep up |
| 4 | Business people and developers work together daily | Testers should attend all meetings and collaborate with PO and devs |
| 5 | Build projects around motivated individuals, give them support and trust | Testers are trusted team members, not gatekeepers or adversaries |
| 6 | Face-to-face conversation is the most effective communication | Talk to developers in person (or on call) rather than lengthy tickets |
| 7 | Working software is the primary measure of progress | The measure of testing success is quality software, not number of test cases |
| 8 | Sustainable pace — avoid burnout | Do not crunch testing into the last day of the sprint |
| 9 | Continuous attention to technical excellence and good design | Advocate for quality at every stage, not just during "testing phase" |
| 10 | Simplicity — maximize the amount of work NOT done | Focus testing on what matters most — risk-based testing |
| 11 | Self-organizing teams produce the best results | Testers should take initiative, not wait to be told what to test |
| 12 | Regularly reflect and adjust (retrospectives) | Improve your testing process every sprint |

---

## Agile vs Waterfall — Comparison

| Aspect | Waterfall | Agile |
|---|---|---|
| **Approach** | Sequential (one phase at a time) | Iterative and incremental |
| **Requirements** | Fixed upfront, changes are expensive | Evolving, changes are welcomed |
| **Delivery** | Single delivery at the end | Frequent deliveries every 1-4 weeks |
| **Testing** | One phase after development | Continuous throughout every sprint |
| **Feedback** | Late (after the product is built) | Continuous (every sprint review) |
| **Documentation** | Heavy, comprehensive | Lightweight, sufficient |
| **Risk** | High (discover problems late) | Lower (discover problems early) |
| **Customer Involvement** | Mostly at start and end | Continuous collaboration |
| **Team Structure** | Separate teams (dev team, test team) | Cross-functional team (devs + testers + PO) |
| **Flexibility** | Rigid, hard to change | Highly flexible |
| **Best for** | Stable requirements, regulated industries | Evolving requirements, innovative products |

### When Waterfall Is Still Used

- Government and defense projects with strict regulations
- Projects with very stable, well-known requirements
- Hardware-dependent projects where changes are expensive
- Compliance-heavy industries (sometimes)

### When Agile Is Better

- Almost everything else, especially:
- Web and mobile applications
- Products with evolving requirements
- Startups and innovative products
- Projects where user feedback is critical

```recall
Q: What are 3 key differences between Agile and Waterfall?
A: 1. **Delivery**: Waterfall delivers once at the end; Agile delivers every 1-4 weeks. 2. **Requirements**: Waterfall fixes requirements upfront; Agile welcomes changes throughout. 3. **Testing**: Waterfall has a separate testing phase at the end; Agile integrates testing **continuously throughout every sprint**. Agile reduces risk by getting feedback early and often.
```

---

## Agile Frameworks

Agile is a **philosophy**, not a specific process. Several frameworks implement Agile principles:

| Framework | Description | Best For |
|---|---|---|
| **Scrum** | Most popular. Sprints, roles, ceremonies. | Most software teams |
| **Kanban** | Visual flow-based, no fixed iterations. | Support teams, continuous delivery |
| **Extreme Programming (XP)** | Engineering practices: TDD, pair programming, CI. | Developer-heavy teams |
| **SAFe** | Scaled Agile Framework for large organizations. | Enterprises with 50+ teams |
| **Lean** | Eliminate waste, optimize flow. | Efficiency-focused organizations |

### Scrum vs Kanban

| Aspect | Scrum | Kanban |
|---|---|---|
| **Iterations** | Fixed sprints (1-4 weeks) | No fixed iterations |
| **Roles** | PO, SM, Dev Team | No prescribed roles |
| **Planning** | Sprint planning every sprint | Continuous, pull-based |
| **Board** | Reset after each sprint | Continuous flow |
| **Changes** | Generally not during sprint | Anytime |
| **Best for** | Product development | Support/maintenance, continuous delivery |

Most teams use **Scrum** or a **Scrum-Kanban hybrid**. We will focus on Scrum in the next topic.

---

## Why Agile Matters for QA

### The Old Way (Waterfall QA)

1. Developers code for 6 months
2. Testers get the "finished" product
3. Find 500 bugs
4. Developers are frustrated — "Why are you finding bugs now?"
5. Release is delayed
6. Testing time is cut because the deadline did not move
7. Poor quality software is released

### The Agile Way

1. Sprint 1: Developers build Feature A. Testers test Feature A. 5 bugs found and fixed.
2. Sprint 2: Developers build Feature B. Testers test Feature B + regression on A. 3 bugs found and fixed.
3. Sprint 3: Developers build Feature C. Testers test C + regression on A and B. 4 bugs found and fixed.
4. After 3 sprints: All features are built AND tested. Quality is high throughout.

**The key insight:** In Agile, testing is not a phase — it is a **continuous activity** integrated into every sprint.

---

## Common Interview Questions

**Q: What is Agile?**
> Agile is a software development methodology based on iterative and incremental development. It emphasizes delivering working software frequently, collaborating with customers, and responding to change. It is guided by the Agile Manifesto's 4 values and 12 principles.

**Q: Why do you prefer Agile over Waterfall?**
> Agile reduces risk by delivering frequently and getting feedback early. Testing is integrated throughout, not squeezed at the end. Requirements can evolve based on feedback. And the team collaborates closely, reducing miscommunication. However, Waterfall can still be appropriate for projects with very stable requirements.

**Q: How does Agile affect the QA role?**
> In Agile, testers are part of the cross-functional team from day one. We participate in sprint planning, provide estimates, collaborate with developers daily, test incrementally within each sprint, and continuously improve through retrospectives. Testing is not a separate phase — it is everyone's responsibility, with QA as the quality advocate.

---

## Key Takeaways

1. Agile is an **iterative, incremental** approach guided by the **Agile Manifesto**
2. The 4 values prioritize people, working software, collaboration, and flexibility
3. Agile is not "no documentation" — it is "just enough documentation"
4. Testing in Agile is **continuous**, not a phase at the end
5. **Scrum** is the most popular Agile framework
6. Agile significantly changed the QA role — from gatekeeper to team collaborator

```recall
Q: How does testing differ in Agile vs Waterfall?
A: In **Waterfall**, testing is a **separate phase at the end** — testers get the "finished" product and find hundreds of bugs late. In **Agile**, testing is **continuous throughout every sprint** — testers test features as they are built, bugs are found early and fixed immediately, and quality is maintained throughout. Agile testers are part of the cross-functional team, not a separate department.
```
