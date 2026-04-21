# Decision Table Testing and State Transition Testing

These two techniques handle scenarios that Equivalence Partitioning and BVA cannot address well: **complex business rules with multiple conditions** and **systems that change state over time**.

---

## Decision Table Testing

### What It Is

Decision Table Testing is used when the outcome depends on **combinations of conditions**. It organizes all possible combinations of inputs (conditions) and their corresponding outputs (actions) into a table.

### When to Use

- When multiple conditions affect the outcome
- When business rules involve IF-THEN logic
- When combinations of inputs produce different results
- Examples: discount calculations, access control rules, approval workflows

### How to Build a Decision Table

**Step 1:** Identify all conditions (inputs)
**Step 2:** Identify all actions (outputs)
**Step 3:** Calculate the number of rules: 2^n (where n = number of conditions)
**Step 4:** Fill in all possible combinations
**Step 5:** Determine the action for each combination
**Step 6:** Simplify by removing impossible or redundant combinations

### Example 1: Free Shipping Rule

**Business Rule:**
- If the order total is above $50 AND the customer is a member → Free shipping
- If the order total is above $50 AND the customer is NOT a member → 50% off shipping
- If the order total is $50 or less AND the customer is a member → 50% off shipping
- If the order total is $50 or less AND the customer is NOT a member → Full shipping price

**Conditions:** 2 (order above $50, is member)
**Rules:** 2^2 = 4 combinations

| | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
|---|---|---|---|---|
| **Conditions** | | | | |
| Order > $50? | Yes | Yes | No | No |
| Member? | Yes | No | Yes | No |
| **Actions** | | | | |
| Free Shipping | X | | | |
| 50% Off Shipping | | X | X | |
| Full Shipping | | | | X |

Each column is a **test case**:
- **TC1:** Member orders $80 → Free shipping
- **TC2:** Non-member orders $80 → 50% off shipping
- **TC3:** Member orders $30 → 50% off shipping
- **TC4:** Non-member orders $30 → Full shipping

### Example 2: Login System with Account Status

**Business Rules:**
- Correct credentials + Active account → Login success
- Correct credentials + Locked account → "Account locked" message
- Correct credentials + Deactivated account → "Account deactivated" message
- Wrong credentials + Any status → "Invalid credentials" (plus increment attempt counter)

**Conditions:** 3 (correct username, correct password, account status)

Since account status has 3 states (Active, Locked, Deactivated), this is not purely binary. We adapt:

| | Rule 1 | Rule 2 | Rule 3 | Rule 4 | Rule 5 |
|---|---|---|---|---|---|
| **Conditions** | | | | | |
| Correct Username? | Yes | Yes | Yes | No | Yes |
| Correct Password? | Yes | Yes | Yes | - | No |
| Account Status | Active | Locked | Deactivated | - | - |
| **Actions** | | | | | |
| Login Success | X | | | | |
| "Account Locked" | | X | | | |
| "Account Deactivated" | | | X | | |
| "Invalid Credentials" | | | | X | X |
| Increment Attempt | | | | X | X |

("-" means the value does not matter for that rule)

```recall
Q: What is Decision Table Testing and when should you use it?
A: Decision Table Testing organizes **all combinations of input conditions** and their **corresponding actions/outputs** into a table. Each column becomes a test case. Use it when the outcome depends on **multiple conditions combined** — such as discount rules, access control, or approval workflows. For n binary conditions, there are **2^n possible combinations** (rules).
```

---

### Example 3: Loan Approval System (More Complex)

**Business Rules:**
- If credit score is Good AND income is High AND existing loans is Low → Approved, Low rate
- If credit score is Good AND income is High AND existing loans is High → Approved, Medium rate
- If credit score is Good AND income is Low AND existing loans is Low → Approved, Medium rate
- If credit score is Good AND income is Low AND existing loans is High → Rejected
- If credit score is Bad AND income is High AND existing loans is Low → Approved, High rate
- If credit score is Bad AND any other combination → Rejected

| | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| **Conditions** | | | | | | | | |
| Credit Score | Good | Good | Good | Good | Bad | Bad | Bad | Bad |
| Income | High | High | Low | Low | High | High | Low | Low |
| Existing Loans | Low | High | Low | High | Low | High | Low | High |
| **Actions** | | | | | | | | |
| Approved | X | X | X | | X | | | |
| Rejected | | | | X | | X | X | X |
| Low Rate | X | | | | | | | |
| Medium Rate | | X | X | | | | | |
| High Rate | | | | | X | | | |

**8 test cases** cover all possible combinations (2^3 = 8).

### Tips for Decision Tables

1. Keep conditions **binary** (Yes/No) when possible — it makes the table cleaner
2. For non-binary conditions (e.g., Low/Medium/High), list all values explicitly
3. Look for rules that can be **collapsed** — if the action is the same regardless of one condition, you can simplify
4. Always check for **impossible combinations** and mark them as N/A
5. Each rule (column) becomes **one test case**

---

## State Transition Testing

### What It Is

State Transition Testing is used for systems that have **different states** and change behavior based on **events or inputs**. It tests whether the system correctly transitions from one state to another.

### When to Use

- Login systems (locked/unlocked/suspended)
- Order processing (new/processing/shipped/delivered/returned)
- ATM machines (idle/card inserted/PIN entered/transaction)
- Traffic lights (red/yellow/green)
- Any system where behavior depends on current state + input

### Key Concepts

| Term | Definition | Example |
|---|---|---|
| **State** | A condition the system is in | Account is "Active" |
| **Transition** | Moving from one state to another | Active → Locked |
| **Event** | Something that triggers a transition | User enters wrong password 3 times |
| **Action** | What the system does during a transition | Display "Account locked" message |
| **Guard** | A condition that must be true for the transition | Only if attempt count >= 3 |

### Example 1: Account Login (State Transition Diagram)

**States:** Active, Locked, Deactivated
**Events:** Correct login, Wrong password, Admin locks, Admin unlocks, User deactivates

```
                    Correct Login
         Active ─────────────────→ Logged In
           │                           │
           │ Wrong password (3x)       │ Logout
           ▼                           ▼
         Locked ◄────────────── Logged Out / Active
           │
           │ Admin Unlocks
           ▼
         Active
```

### State Transition Table

A more formal representation:

| Current State | Event | Next State | Action |
|---|---|---|---|
| Active | Correct login | Logged In | Display dashboard |
| Active | Wrong password (attempt 1) | Active | Show error, attempts = 1 |
| Active | Wrong password (attempt 2) | Active | Show error, attempts = 2 |
| Active | Wrong password (attempt 3) | Locked | Show "Account locked", send email |
| Locked | Correct login | Locked | Show "Account locked" |
| Locked | Wrong password | Locked | Show "Account locked" |
| Locked | Admin unlocks | Active | Reset attempt counter |
| Logged In | Logout | Active | Redirect to login page |
| Logged In | Session timeout | Active | Redirect to login, show "Session expired" |
| Active | User deactivates | Deactivated | Show "Account deactivated" |
| Deactivated | Any login attempt | Deactivated | Show "Contact support" |

Each row in this table is a **test case**.

```recall
Q: What is State Transition Testing and when should you use it?
A: State Transition Testing is used for systems that have **different states** and change behavior based on events. It tests that the system **correctly transitions between states**. Use it for login systems (active/locked), order processing (new/shipped/delivered), ATMs, and any system where behavior depends on **current state + input**. Each row in the state transition table becomes a test case.
```

---

### Example 2: E-Commerce Order Lifecycle

**States:** New, Confirmed, Processing, Shipped, Delivered, Cancelled, Returned

```
New → (Payment received) → Confirmed
Confirmed → (Warehouse picks) → Processing
Processing → (Courier picks up) → Shipped
Shipped → (Customer receives) → Delivered
Delivered → (Customer returns within 30 days) → Returned

New → (Customer cancels) → Cancelled
Confirmed → (Customer cancels) → Cancelled
Processing → (Customer cancels) → Cancelled (with restocking)
Shipped → (Cannot cancel) → Shipped
```

**State Transition Table:**

| Current State | Event | Next State | Action |
|---|---|---|---|
| New | Payment received | Confirmed | Send confirmation email |
| New | Customer cancels | Cancelled | Refund payment |
| New | 24 hours pass, no payment | Cancelled | Auto-cancel order |
| Confirmed | Warehouse picks | Processing | Update tracking |
| Confirmed | Customer cancels | Cancelled | Full refund |
| Processing | Courier picks up | Shipped | Send tracking email |
| Processing | Customer cancels | Cancelled | Refund - restocking fee |
| Shipped | Customer receives | Delivered | Ask for review |
| Shipped | Customer cancels | Shipped | Cannot cancel — already shipped |
| Delivered | Customer returns (< 30 days) | Returned | Process refund |
| Delivered | Customer returns (> 30 days) | Delivered | Reject return |
| Returned | Warehouse receives item | Cancelled | Issue refund |

### What to Test: Valid and Invalid Transitions

**Valid transitions** (positive tests):
- New → Confirmed (payment received) — should work
- Confirmed → Processing (warehouse picks) — should work

**Invalid transitions** (negative tests):
- New → Shipped (should not be possible — must go through Confirmed first)
- Cancelled → Confirmed (should not be possible — cancelled is a terminal state)
- Delivered → Processing (should not be possible — cannot go backwards)

Testing invalid transitions is crucial — they verify that the system prevents illegal state changes.

```recall
Q: What are valid and invalid transitions in State Transition Testing?
A: **Valid transitions** are the allowed paths between states (e.g., Order "New" → "Confirmed" when payment is received). **Invalid transitions** are paths that should NOT be possible (e.g., "Cancelled" → "Confirmed" or "New" → "Shipped"). Testing invalid transitions is critical — it verifies the system **prevents illegal state changes**.
```

---

### Example 3: ATM Machine

**States:** Idle, Card Inserted, PIN Verified, Transaction Mode, Card Ejected

| Current State | Event | Next State | Action |
|---|---|---|---|
| Idle | Card inserted | Card Inserted | Display "Enter PIN" |
| Card Inserted | Correct PIN | PIN Verified | Display menu |
| Card Inserted | Wrong PIN (attempt 1) | Card Inserted | "Wrong PIN, try again" |
| Card Inserted | Wrong PIN (attempt 2) | Card Inserted | "Wrong PIN, last attempt" |
| Card Inserted | Wrong PIN (attempt 3) | Card Ejected | Eject card, retain card |
| Card Inserted | Cancel | Card Ejected | Eject card |
| PIN Verified | Select withdrawal | Transaction Mode | "Enter amount" |
| PIN Verified | Select balance | PIN Verified | Display balance |
| PIN Verified | Cancel | Card Ejected | Eject card |
| Transaction Mode | Enter valid amount | Card Ejected | Dispense cash, eject card |
| Transaction Mode | Enter amount > balance | Transaction Mode | "Insufficient funds" |
| Transaction Mode | Cancel | Card Ejected | Eject card |
| Card Ejected | Card removed | Idle | Display welcome screen |

---

## Combining Decision Tables and State Transition

For complex systems, you might need both:

- Use **State Transition** to model the overall flow (what states exist, how to move between them)
- Use **Decision Tables** within a state to determine which transition to take (when multiple conditions affect the outcome)

**Example:** In the ATM, the "Card Inserted" state uses a decision table to determine the next state:

| | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| **Conditions** | | | | |
| PIN Correct? | Yes | No | No | No |
| Attempt # | Any | 1 | 2 | 3 |
| **Actions** | | | | |
| Go to PIN Verified | X | | | |
| Show "Try again" | | X | X | |
| Retain card | | | | X |

---

## Common Interview Questions

**Q: When would you use a Decision Table over Equivalence Partitioning?**
> Decision Tables are used when multiple conditions COMBINE to determine the outcome. EP is for single input fields. For example, a discount that depends on order amount AND membership AND coupon code — that is a Decision Table problem with 2^3 = 8 combinations.

**Q: How do you determine the number of test cases for a Decision Table?**
> For n binary conditions, you need 2^n rules (test cases). For 3 conditions: 8 rules, for 4 conditions: 16 rules. You can reduce this by simplifying rules where one condition does not affect the outcome.

**Q: Draw a state transition diagram for [a vending machine / traffic light / login system].**
> Identify the states, events, transitions, and actions. Draw states as circles, transitions as arrows labeled with the event and action. Then create a state transition table where each row is a test case.

**Q: What is the difference between a State Transition Diagram and a State Transition Table?**
> The diagram is a visual representation (circles and arrows) that shows states and transitions. The table is a tabular representation (current state, event, next state, action) that is easier to convert into test cases. Both represent the same information in different formats.

---

## Key Takeaways

1. **Decision Tables** are for testing combinations of conditions → 2^n test cases
2. **State Transition Testing** is for systems that change state based on events
3. Test both **valid transitions** (happy paths) and **invalid transitions** (should be blocked)
4. State Transition Tables directly translate to test cases — one row = one test
5. Complex systems often need **both techniques combined**
6. These techniques complement EP and BVA — use them together for comprehensive coverage

```recall
Q: How do you calculate the number of rules in a Decision Table?
A: For **n binary (Yes/No) conditions**, the number of rules is **2^n**. For example: 2 conditions = 4 rules, 3 conditions = 8 rules, 4 conditions = 16 rules. Each rule becomes one test case. You can reduce this by **simplifying** rules where a condition does not affect the outcome (mark it as "don't care" with a dash).
```
