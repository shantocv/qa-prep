# JMeter Advanced Features

---

## Timers — Simulating Real User Behavior

Real users do not click instantly between pages. They read content, fill forms, and think. Timers add realistic delays between requests.

### Why Timers Matter

Without timers:
```
User sends Request 1 → instantly → Request 2 → instantly → Request 3
```

This is unrealistic and generates more load than real users would. It is like testing a restaurant by having people order, eat, and leave in 10 seconds.

With timers:
```
User sends Request 1 → waits 2s → Request 2 → waits 3s → Request 3
```

This simulates real behavior where users spend time reading and interacting.

### Constant Timer

Adds a **fixed delay** between requests.

**How to add:**
1. Right-click Thread Group > Add > Timer > Constant Timer
2. Set Thread Delay: 2000 (2 seconds)

All requests will wait 2 seconds before executing.

### Gaussian Random Timer

Adds a **variable delay** with a bell curve distribution (most delays are near the average, some are shorter or longer).

**How to add:**
1. Right-click Thread Group > Add > Timer > Gaussian Random Timer
2. Set:
   - Deviation: 1000 (ms)
   - Constant Delay Offset: 2000 (ms)

This creates delays between 1000ms and 3000ms, centered around 2000ms. This is the most realistic timer.

### Uniform Random Timer

Adds a **random delay** between a minimum and maximum value (all values equally likely).

**Settings:**
- Random Delay Maximum: 3000 (ms)
- Constant Delay Offset: 1000 (ms)

Creates delays between 1000ms and 4000ms.

### Timer Placement

| Placement | Effect |
|---|---|
| Inside Thread Group (general) | Applies to all requests in the group |
| Inside a specific HTTP Request | Applies only to that request |
| Inside a Transaction Controller | Applies to all requests in the transaction |

```recall
Q: Why are timers important in JMeter and which timer is most realistic?
A: Timers add **think time** (delays) between requests to simulate real user behavior. Without timers, JMeter sends requests as fast as possible, generating unrealistic load. The **Gaussian Random Timer** is the most realistic because it creates variable delays centered around an average (bell curve distribution), mimicking how real users spend different amounts of time between actions.
```

---

## CSV Data Set Config — Parameterization

Parameterization lets you use different data for each virtual user or iteration, instead of everyone doing the same thing.

### Why Parameterize?

Without parameterization:
- All 100 users log in as "user1"
- All 100 users search for "laptop"
- All 100 users view product ID 1

This is unrealistic and may not test caching, database queries, or user isolation properly.

With parameterization:
- User 1 logs in as "user1", User 2 as "user2", etc.
- Each user searches for different terms
- Each user views different products

### Creating a CSV Data File

Create `test-data.csv`:

```csv
username,password,search_term
user1,pass123,laptop
user2,pass456,phone
user3,pass789,tablet
user4,pass012,headphones
user5,pass345,keyboard
```

### Adding CSV Data Set Config

1. Right-click Thread Group > Add > Config Element > **CSV Data Set Config**
2. Configure:

| Setting | Value | Meaning |
|---|---|---|
| Filename | test-data.csv | Path to the CSV file |
| Variable Names | username,password,search_term | Column headers |
| Delimiter | , | Column separator |
| Recycle on EOF | True | Start over when file ends |
| Stop thread on EOF | False | Do not stop if file ends |
| Sharing Mode | All threads | All users share the file |

### Using CSV Variables in Requests

In any HTTP Request, use `${variable_name}`:

Login request body:
```json
{
  "username": "${username}",
  "password": "${password}"
}
```

Search request URL:
```
/api/products?search=${search_term}
```

### Sharing Modes

| Mode | Behavior |
|---|---|
| **All threads** | All users read from the same file sequentially |
| **Current thread group** | Each thread group gets its own copy |
| **Current thread** | Each user gets its own copy |

```recall
Q: What is parameterization in JMeter and how do you implement it?
A: Parameterization uses **different data for each virtual user** instead of hardcoded values. Implement it with **CSV Data Set Config**: create a CSV file with test data, add a CSV Data Set Config element to your Thread Group, specify the filename and variable names, then reference variables in requests using `${variable_name}`. Example: each user logs in with a different username from the CSV.
```

---

## Regular Expression Extractor — Correlation

Correlation means extracting values from one response and using them in subsequent requests. This is essential when:

- A login returns a token that must be used in later requests
- A search returns product IDs that you then view
- A CSRF token must be included in form submissions

### How It Works

```
Request 1: Login → Response: {"token": "abc123"}
                    ↓ Extract "abc123"
Request 2: GET /profile → Header: Authorization: Bearer abc123
```

### Adding a Regular Expression Extractor

1. Right-click the HTTP Request (whose response you want to extract from) > Add > Post Processors > **Regular Expression Extractor**
2. Configure:

| Setting | Value | Meaning |
|---|---|---|
| Reference Name | auth_token | Variable name to store result |
| Regular Expression | "token":"(.+?)" | Pattern to match |
| Template | $1$ | Use the first captured group |
| Match No. | 1 | Use the first match |
| Default Value | NOT_FOUND | Value if no match |

### Using JSON Extractor (Easier for JSON)

For JSON responses, use the **JSON Extractor** instead:

1. Right-click HTTP Request > Add > Post Processors > **JSON Extractor**
2. Configure:

| Setting | Value |
|---|---|
| Variable Names | auth_token |
| JSON Path Expressions | $.token |
| Default Values | NOT_FOUND |

### Using the Extracted Value

In subsequent requests, use `${auth_token}`:

```
Header: Authorization: Bearer ${auth_token}
```

Or in the URL:
```
/api/users/${user_id}
```

---

## Running JMeter from CLI (Non-GUI Mode)

This is **critical** for real performance tests. The JMeter GUI consumes too much memory to run actual load tests.

### Why CLI Mode?

| GUI Mode | CLI Mode |
|---|---|
| For creating and debugging tests | For running actual load tests |
| Uses lots of memory (GUI overhead) | Uses minimal memory |
| Cannot handle many threads | Can handle thousands of threads |
| Shows results in real-time | Generates reports after completion |

### Basic CLI Command

```bash
# Basic run
jmeter -n -t test-plan.jmx -l results.jtl

# Explanation:
# -n = non-GUI mode
# -t = test plan file
# -l = results output file (JTL format)
```

### CLI with HTML Report

```bash
# Run and generate HTML report
jmeter -n -t test-plan.jmx -l results.jtl -e -o html-report/

# Explanation:
# -e = generate report dashboard after test
# -o = output folder for the HTML report
```

### CLI with Properties

```bash
# Override Thread Group settings from CLI
jmeter -n -t test-plan.jmx -l results.jtl \
  -Jusers=500 \
  -Jrampup=60 \
  -Jduration=300

# In the test plan, use: ${__P(users,100)} as Number of Threads
# 100 is the default if -Jusers is not specified
```

### Opening the HTML Report

After the test completes:

```bash
# Open the report in a browser
open html-report/index.html  # Mac
# or
xdg-open html-report/index.html  # Linux
```

The HTML report includes:
- **Dashboard**: Summary statistics, response time distribution
- **Charts**: Response time over time, throughput, active threads
- **Statistics table**: Per-request breakdown
- **Error table**: All errors with details
- **Top 5 errors by sampler**: Quick error diagnosis

```recall
Q: Why should you run JMeter in non-GUI (CLI) mode for actual load tests?
A: The JMeter **GUI consumes significant memory** for rendering results in real-time, which limits the number of virtual users you can simulate. **CLI mode** (`jmeter -n -t test.jmx -l results.jtl`) uses minimal resources, allowing you to simulate **thousands of users**. The GUI should only be used for **creating and debugging** test plans. Use `-e -o report/` to generate HTML reports after the test.
```

---

## JMeter HTML Report Sections

The generated HTML report has several sections:

### Dashboard

| Metric | Description |
|---|---|
| Start/End Time | When the test ran |
| Duration | Total test duration |
| Throughput | Requests per second |
| Error % | Overall error rate |
| APDEX (Application Performance Index) | Satisfaction score (0-1) based on response time thresholds |

### Over Time Charts

- **Response Times Over Time**: Line graph showing how response times change during the test
- **Active Threads Over Time**: How many virtual users were active at each point
- **Bytes Throughput Over Time**: Data transfer rate
- **Latencies Over Time**: Connection latency trends

### Response Time Distribution

- **Response Time Percentiles Over Time**: P50, P90, P95, P99 trends
- **Response Time Distribution**: Histogram of response times
- **Response Time Overview**: Pie chart of time buckets

---

## JMeter Best Practices

### Test Design

| Practice | Reason |
|---|---|
| Always use CLI mode for real tests | GUI wastes resources |
| Add think time (timers) | Simulate real user behavior |
| Use CSV for test data | Realistic, varied inputs |
| Start with small user counts | Verify scripts work first |
| Gradually increase load | Identify the exact tipping point |
| Use assertions sparingly in load tests | Assertions consume memory |
| Disable View Results Tree in load tests | Saves massive amounts of memory |

### Infrastructure

| Practice | Reason |
|---|---|
| Test in production-like environment | Results are only valid in similar conditions |
| Monitor server resources during test | CPU, memory, disk I/O, network |
| Run JMeter on a separate machine | JMeter itself should not compete for resources |
| Use distributed testing for very high loads | Multiple JMeter machines generating load |

### Results Analysis

| Practice | Reason |
|---|---|
| Compare against SLAs | Pass/fail determination |
| Look at percentiles, not just averages | Averages hide outliers |
| Run the same test multiple times | Ensure consistent results |
| Check error rate first | Failures invalidate response time data |
| Look for trends over time | Degradation patterns |

### Common Mistakes to Avoid

| Mistake | Why It Is Wrong |
|---|---|
| Running load tests from GUI | Cannot generate enough load, wastes memory |
| Not using think time | Generates unrealistic load |
| Testing from the same machine as the server | JMeter and the server compete for resources |
| Only looking at average response time | Hides the worst user experiences |
| Not warming up the application | First requests are always slower (cold cache) |
| Hardcoding test data | Same data for all users is unrealistic |

```recall
Q: Name 5 JMeter best practices for performance testing.
A: 1. **Always use CLI mode** for actual load tests (GUI wastes memory)
2. **Add think time** with Gaussian Random Timer for realistic user behavior
3. **Parameterize with CSV** files for varied, realistic test data
4. **Disable View Results Tree** during load tests (saves memory)
5. **Monitor server resources** (CPU, memory, disk) during the test — not just JMeter results
```

---

## Distributed Testing (Brief Overview)

When one JMeter machine cannot generate enough load, use multiple machines:

```
Controller (Master)
├── JMeter Slave 1 → 500 users
├── JMeter Slave 2 → 500 users
└── JMeter Slave 3 → 500 users
= 1,500 total users
```

**How it works:**
1. Master sends the test plan to all slaves
2. Slaves execute the test simultaneously
3. Slaves send results back to the master
4. Master aggregates all results into one report

---

## Common Interview Questions

### Q: How do you parameterize data in JMeter?
**A:** I use the CSV Data Set Config element. I create a CSV file with test data (usernames, passwords, search terms), add a CSV Data Set Config to the Thread Group, map the CSV columns to variable names, and reference them in requests using `${variable_name}`. This ensures each virtual user uses different data.

### Q: What is correlation in JMeter?
**A:** Correlation is extracting dynamic values from one response and using them in subsequent requests. For example, extracting a session token from a login response and using it in the Authorization header of all following requests. I use the Regular Expression Extractor or JSON Extractor as a Post Processor to capture values into variables.

### Q: How would you run a load test of 10,000 users?
**A:** For 10,000 users: (1) Create the test plan with CSV parameterization and think time, (2) Run in non-GUI mode (`jmeter -n -t plan.jmx -l results.jtl`), (3) Use distributed testing with multiple JMeter slaves if one machine cannot handle it, (4) Monitor server resources during the test, (5) Generate an HTML report (`-e -o report/`), (6) Analyze P90/P95/P99 response times, throughput, and error rate against SLAs.

---

## Key Takeaways

1. **Timers are mandatory** for realistic performance tests
2. **CSV Data Set Config** enables parameterization with different data per user
3. **Correlation** (extracting and reusing response data) is essential for dynamic apps
4. **Always run in CLI mode** for actual load tests: `jmeter -n -t plan.jmx -l results.jtl`
5. **Generate HTML reports** with `-e -o report/` for comprehensive analysis
6. **Distributed testing** scales JMeter across multiple machines for high loads
7. **Monitor the server** during tests, not just JMeter results
8. **JMeter .jmx files are XML** — store them in version control (Git)
