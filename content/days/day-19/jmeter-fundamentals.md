# JMeter Fundamentals

**Main:** true

---

## What is JMeter?

Apache JMeter is a **free, open-source performance testing tool** written in Java. It simulates multiple users sending requests to a server and measures how the server responds.

Think of JMeter as a **crowd simulator**: you tell it "pretend to be 1,000 people all visiting this website at the same time" and it does exactly that, recording how fast the website responds to each person.

### Key Facts About JMeter

| Fact | Detail |
|---|---|
| **Created by** | Apache Software Foundation |
| **Language** | Java (cross-platform) |
| **Cost** | Free and open-source |
| **GUI** | Yes (for creating tests) |
| **CLI** | Yes (for running tests — recommended) |
| **Protocols** | HTTP, HTTPS, FTP, JDBC, SOAP, REST, JMS, and more |
| **Plugins** | Large ecosystem of plugins |

### JMeter vs Other Performance Tools

| Feature | JMeter | Gatling | k6 | LoadRunner |
|---|---|---|---|---|
| **Cost** | Free | Free (OSS) | Free (OSS) | Very Expensive |
| **Language** | Java/XML | Scala | JavaScript | C/VBScript |
| **GUI** | Yes | No | No | Yes |
| **Learning Curve** | Moderate | Steep | Easy | Steep |
| **Resource Usage** | Heavy (Java) | Light | Very Light | Heavy |
| **Community** | Huge | Growing | Growing | Established |
| **Best For** | General purpose | Developer teams | Cloud native | Enterprise |

---

## Installing JMeter

### Prerequisites

JMeter requires Java (JDK 8 or higher):

```bash
# Check if Java is installed
java -version
# Should show: java version "17.x.x" or similar
```

### Installation Steps

1. Go to [jmeter.apache.org](https://jmeter.apache.org)
2. Download the latest binary (.zip or .tgz)
3. Extract to a folder (e.g., `C:\JMeter` or `~/JMeter`)
4. Navigate to the `bin` folder

### Starting JMeter

```bash
# On Mac/Linux
cd ~/JMeter/bin
./jmeter.sh

# On Windows
cd C:\JMeter\bin
jmeter.bat
```

The JMeter GUI opens. You will see a mostly empty window with "Test Plan" in the left panel.

```recall
Q: What is Apache JMeter and what is it used for?
A: JMeter is a **free, open-source performance testing tool** from Apache. It simulates multiple concurrent users sending requests to a server to measure response times, throughput, and error rates. It supports HTTP, HTTPS, FTP, databases (JDBC), and many other protocols. It has both a **GUI** (for creating tests) and **CLI** (for running tests in production).
```

---

## JMeter GUI Overview

The JMeter GUI has these main areas:

### The Test Plan Tree (Left Panel)

This is where you build your test structure:

```
Test Plan
├── Thread Group (simulates users)
│   ├── HTTP Request Sampler
│   ├── HTTP Request Sampler
│   ├── Assertions
│   └── Timer
├── Listeners (view results)
│   ├── View Results Tree
│   ├── Summary Report
│   └── Graph Results
└── Config Elements
    ├── HTTP Header Manager
    └── CSV Data Set Config
```

### Key JMeter Components

| Component | Purpose | Analogy |
|---|---|---|
| **Test Plan** | The entire test project | The master blueprint |
| **Thread Group** | Simulates a group of users | The crowd of people |
| **Sampler** | A single request (HTTP, JDBC, etc.) | One action a person performs |
| **Listener** | Collects and displays results | The scoreboard |
| **Timer** | Adds delays between requests | Think time (users do not click instantly) |
| **Assertion** | Verifies the response is correct | Quality check |
| **Config Element** | Shared settings (headers, variables) | Default settings for all users |
| **Pre-processor** | Runs before a sampler | Setup step |
| **Post-processor** | Runs after a sampler | Extract data from response |

---

## Thread Groups — Simulating Users

The Thread Group is the most important element. It controls:

- **Number of Threads (Users)**: How many virtual users to simulate
- **Ramp-Up Period**: How long to take to start all users
- **Loop Count**: How many times each user runs the test

### Understanding Ramp-Up

| Setting | What Happens |
|---|---|
| 100 users, 0s ramp-up | All 100 users start at once (spike) |
| 100 users, 10s ramp-up | 10 users start per second (gradual) |
| 100 users, 100s ramp-up | 1 user starts per second (very gradual) |

**Formula:** `Users per second = Number of Threads / Ramp-Up Period`

### Creating a Thread Group

1. Right-click **Test Plan** > Add > Threads > **Thread Group**
2. Configure:
   - **Number of Threads**: 100
   - **Ramp-Up Period**: 10 (seconds)
   - **Loop Count**: 5 (each user repeats 5 times)

This means: 100 users will start over 10 seconds, and each user will run the test 5 times.

### Thread Group Settings Explained

| Setting | Purpose | Example |
|---|---|---|
| **Number of Threads** | Virtual users | 100 |
| **Ramp-Up Period** | Time to start all users (seconds) | 10 |
| **Loop Count** | Iterations per user | 5 |
| **Duration** | Max test duration (seconds) | 300 (5 min) |
| **Startup Delay** | Wait before starting (seconds) | 0 |

```recall
Q: What is a Thread Group in JMeter and what are its 3 main settings?
A: A Thread Group simulates a group of virtual users. Its 3 main settings are:
1. **Number of Threads** — how many virtual users to simulate (e.g., 100)
2. **Ramp-Up Period** — how many seconds to take to start all users (e.g., 10 seconds = 10 users/second)
3. **Loop Count** — how many times each user repeats the test scenario (e.g., 5)
```

---

## HTTP Request Sampler

The HTTP Request Sampler sends an actual HTTP request to your server.

### Creating an HTTP Request

1. Right-click **Thread Group** > Add > Sampler > **HTTP Request**
2. Configure:

| Field | Value | Purpose |
|---|---|---|
| **Protocol** | https | HTTP or HTTPS |
| **Server Name** | api.example.com | The hostname (no protocol) |
| **Port** | 443 | Port number |
| **Method** | GET | HTTP method |
| **Path** | /api/users | The URL path |

### Adding Request Body (POST/PUT)

For POST requests:
1. Set Method to **POST**
2. In the **Body Data** tab, enter your JSON:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Adding Headers

1. Right-click the HTTP Request > Add > Config Element > **HTTP Header Manager**
2. Add headers:

| Name | Value |
|---|---|
| Content-Type | application/json |
| Authorization | Bearer {{token}} |

---

## Building Your First Test Plan

Let us build a complete test plan step by step.

### Goal: Load test a REST API with 50 users

**Step 1: Create Thread Group**
- Right-click Test Plan > Add > Threads > Thread Group
- Number of Threads: 50
- Ramp-Up Period: 10
- Loop Count: 10

**Step 2: Add HTTP Request Defaults (optional but recommended)**
- Right-click Thread Group > Add > Config Element > HTTP Request Defaults
- Server Name: `jsonplaceholder.typicode.com`
- Protocol: `https`

**Step 3: Add HTTP Requests**

Request 1: Get Users
- Right-click Thread Group > Add > Sampler > HTTP Request
- Name: "Get All Users"
- Method: GET
- Path: /users

Request 2: Get Single User
- Add another HTTP Request
- Name: "Get User by ID"
- Method: GET
- Path: /users/1

Request 3: Create User
- Add another HTTP Request
- Name: "Create User"
- Method: POST
- Path: /users
- Body Data tab:
```json
{"name": "Test User", "email": "test@example.com"}
```

**Step 4: Add Listeners (see results)**
- Right-click Thread Group > Add > Listener > View Results Tree
- Right-click Thread Group > Add > Listener > Summary Report
- Right-click Thread Group > Add > Listener > Graph Results

**Step 5: Save and Run**
- File > Save (save as .jmx file)
- Click the green **Play** button

---

## Listeners — Viewing Results

Listeners collect data from the test and display it.

### View Results Tree

Shows **detailed information** about each individual request:

- Request URL, headers, and body
- Response status, headers, and body
- Response time
- Pass/fail status (green/red)

**Use for:** Debugging individual requests. **Warning:** Consumes a lot of memory with many users; disable during actual load tests.

### Summary Report

Shows **aggregate statistics** in a table:

| Column | Meaning |
|---|---|
| Label | Request name |
| # Samples | Total number of requests sent |
| Average | Average response time (ms) |
| Min | Fastest response (ms) |
| Max | Slowest response (ms) |
| Std. Dev. | Standard deviation (consistency) |
| Error % | Percentage of failed requests |
| Throughput | Requests per second |
| Received KB/sec | Data received per second |
| Avg. Bytes | Average response size |

**Use for:** Quick overview of performance across all requests.

### Graph Results

Shows a **visual graph** of:
- Average response time over time
- Median response time
- Throughput
- Deviation

**Use for:** Seeing trends and patterns over the test duration.

### Aggregate Report

Similar to Summary Report but with additional percentile data (90%, 95%, 99%).

```recall
Q: Name 3 JMeter listeners and what each is used for.
A: 1. **View Results Tree** — shows detailed request/response data for each individual request (for debugging, not production load tests)
2. **Summary Report** — shows aggregate statistics in a table (average, min, max, error rate, throughput)
3. **Graph Results** — visualizes response times and throughput over time as a chart
```

---

## Assertions — Verifying Responses

Assertions verify that responses are correct during performance tests.

### Response Assertion

Check that the response meets criteria:

1. Right-click HTTP Request > Add > Assertions > **Response Assertion**
2. Configure:

| Field | Value |
|---|---|
| Apply to | Main sample only |
| Response Field to Test | Response Code |
| Pattern Matching Rules | Equals |
| Patterns to Test | 200 |

### Duration Assertion

Check that response time is within limits:

1. Right-click HTTP Request > Add > Assertions > **Duration Assertion**
2. Duration in milliseconds: 2000 (response must be under 2 seconds)

### JSON Assertion

Check JSON response content:

1. Right-click HTTP Request > Add > Assertions > **JSON Assertion**
2. JSON Path: `$.name`
3. Expected Value: `John Doe`

### Size Assertion

Check response size:

1. Right-click HTTP Request > Add > Assertions > **Size Assertion**
2. Size in bytes: 10240 (response must be under 10 KB)

---

## Complete Test Plan Structure

Here is the full structure of a well-organized JMeter test plan:

```
Test Plan
├── HTTP Header Manager (Content-Type, Authorization)
├── HTTP Request Defaults (base URL)
├── User Defined Variables (base_url, auth_token)
│
├── Thread Group (50 users, 10s ramp-up, 10 loops)
│   ├── HTTP Request: Login
│   │   ├── Response Assertion (status 200)
│   │   └── JSON Extractor (extract token)
│   │
│   ├── HTTP Request: Get Users
│   │   ├── Response Assertion (status 200)
│   │   └── Duration Assertion (< 2000ms)
│   │
│   ├── HTTP Request: Create User
│   │   ├── Response Assertion (status 201)
│   │   └── JSON Assertion (check name)
│   │
│   ├── Constant Timer (1000ms between requests)
│   │
│   ├── View Results Tree
│   ├── Summary Report
│   └── Aggregate Report
│
└── Graph Results
```

---

## Common Interview Questions

### Q: How do you create a basic performance test in JMeter?
**A:** (1) Create a Test Plan, (2) Add a Thread Group to define the number of virtual users, ramp-up time, and iterations, (3) Add HTTP Request Samplers for each API endpoint, (4) Configure headers with HTTP Header Manager, (5) Add Assertions to verify responses, (6) Add Listeners (Summary Report, View Results Tree) to capture results, (7) Run the test and analyze the metrics.

### Q: What is the difference between Thread Group settings of 100 users with 0 ramp-up vs 10s ramp-up?
**A:** With 0-second ramp-up, all 100 users start simultaneously (simulating a spike). With 10-second ramp-up, JMeter starts 10 users per second over 10 seconds (simulating gradual traffic increase). The 0-ramp-up is for spike testing; the 10-second ramp-up is for realistic load testing.

### Q: Why should you not use View Results Tree in actual load tests?
**A:** View Results Tree stores the full request and response for every single request, consuming massive amounts of memory. With 100 users and 1,000 requests each, that is 100,000 full response bodies stored in memory. Use Summary Report or Aggregate Report for actual load tests, and only use View Results Tree during debugging with a few users.

---

## Key Takeaways

1. **JMeter is free** and the most widely used performance testing tool
2. **Thread Groups** define the load: users, ramp-up, iterations
3. **HTTP Request Samplers** send the actual requests
4. **Listeners** display results: Summary Report for numbers, Graph for trends
5. **Assertions** verify correctness during performance tests
6. **Ramp-up time** is critical: 0 = spike, gradual = realistic load
7. **View Results Tree is for debugging only** — disable during real load tests
8. **Save as .jmx files** — these are your reusable test plans
