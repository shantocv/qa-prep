# Performance Testing Concepts

**Main:** true

---

## What is Performance Testing?

Performance testing is checking how your application behaves **under pressure**. It answers questions like:

- How fast does the page load?
- Can the system handle 1,000 users at the same time?
- What happens when the server is overwhelmed?
- Does the system slow down over time?

### The Highway Analogy

Think of your application as a highway:

- **Functional testing** checks if the road goes from A to B (does it work?)
- **Performance testing** checks how many cars can travel at once, how fast they go, and whether the road cracks under heavy traffic

A road that works fine for 10 cars might completely jam up with 10,000 cars. Performance testing finds that limit.

### Why Performance Testing Matters

Real-world disasters caused by poor performance:

| Incident | What Happened |
|---|---|
| **Healthcare.gov launch (2013)** | Website crashed under high traffic, millions could not sign up for insurance |
| **Amazon Prime Day outages** | Sales lost during outages estimated at $72M per hour |
| **Ticketmaster/Taylor Swift (2022)** | System crashed under 14M users, massive public backlash |
| **Online banking failures** | Payday traffic spikes crash banking apps regularly |

**Key stat for interviews:** Amazon found that every 100ms of latency costs them 1% in sales. Google found a 0.5-second delay in search results dropped traffic by 20%.

```recall
Q: What is performance testing and why is it important?
A: Performance testing evaluates how an application behaves **under load** — measuring speed, stability, and scalability. It is important because:
1. **Slow apps lose users** (Amazon: 100ms delay = 1% sales loss)
2. **Crashes under traffic** cause massive revenue and reputation loss
3. **Performance bugs** are harder to find with functional testing
4. **SLAs** (Service Level Agreements) require meeting response time guarantees
```

---

## Types of Performance Testing

### 1. Load Testing

**What:** Test the system under **expected normal load**.

**Analogy:** Testing a bridge with the expected daily traffic of 10,000 cars.

**Example:** Your app normally has 500 concurrent users. Load test simulates 500 users doing typical actions (login, browse, search, checkout).

**Goal:** Verify the system meets performance requirements under normal conditions.

```
Users ▲
 500 ─|────────────────────────
      |
      |
    0 └───────────────────────→ Time
      Start  Sustain for 1hr  End
```

### 2. Stress Testing

**What:** Push the system **beyond its limits** to find the breaking point.

**Analogy:** Adding cars to the bridge until it collapses — how many cars can it hold?

**Example:** Your app is designed for 500 users. Stress test gradually increases to 1,000, 2,000, 5,000 users until the system fails.

**Goal:** Find the maximum capacity and understand how the system fails (gracefully or catastrophically).

```
Users ▲
5000 ─|                    ╱ ← System crashes here
3000 ─|              ╱────╱
1500 ─|        ╱────╱
 500 ─|  ╱────╱
    0 └───────────────────────→ Time
      Gradually increase users
```

### 3. Spike Testing

**What:** Hit the system with a **sudden burst** of users.

**Analogy:** A flash mob suddenly appearing in a small restaurant — can the kitchen handle it?

**Example:** During a flash sale or product launch, 10,000 users arrive within 30 seconds.

**Goal:** Check if the system can handle sudden spikes and recover afterward.

```
Users ▲
10000 |      ╱╲
      |     ╱  ╲
      |    ╱    ╲
  500 |───╱      ╲───────
    0 └───────────────────→ Time
     Normal  Spike  Recovery
```

### 4. Endurance Testing (Soak Testing)

**What:** Run the system under **normal load for a long time** (hours or days).

**Analogy:** Running your car engine for 24 hours straight — does it overheat? Does it leak oil?

**Example:** Run 500 concurrent users for 8 hours. Check for memory leaks, database connection pool exhaustion, disk space issues.

**Goal:** Find problems that only appear over time (memory leaks, resource exhaustion).

```
Users ▲
 500 ─|──────────────────────────────────────
      |
    0 └──────────────────────────────────────→ Time
      Start              8-24 hours         End
```

### 5. Scalability Testing

**What:** Test how well the system **scales up** when you add more resources (servers, memory).

**Example:** Start with 1 server handling 500 users. Add a second server — can it now handle 1,000?

**Goal:** Verify that adding infrastructure proportionally improves performance.

### 6. Volume Testing

**What:** Test with a **large volume of data** in the database.

**Example:** Your app works fine with 1,000 records. Test with 10 million records. Do queries slow down? Do reports time out?

**Goal:** Find performance issues related to data size, not user count.

### Summary Table

| Type | What | Duration | Users | Goal |
|---|---|---|---|---|
| **Load** | Expected traffic | Hours | Normal | Meet SLAs under normal load |
| **Stress** | Beyond limits | Until failure | Increasing | Find breaking point |
| **Spike** | Sudden burst | Minutes | Burst | Survive sudden traffic |
| **Endurance** | Normal load, long time | 8-24 hours | Normal | Find memory leaks, degradation |
| **Scalability** | Scale resources | Varies | Increasing | Verify scaling works |
| **Volume** | Large data | Varies | Normal | Data-related slowdowns |

```recall
Q: What is the difference between Load testing, Stress testing, and Spike testing?
A: **Load testing** = expected normal traffic (500 users) sustained over time — verifies SLAs are met.
**Stress testing** = gradually increasing traffic beyond limits (500 → 5000 users) — finds the breaking point.
**Spike testing** = sudden burst of traffic (0 → 10,000 in seconds) — checks if the system survives and recovers from sudden surges.
```

---

## Key Performance Metrics

### 1. Response Time

**What it measures:** How long it takes from when a user sends a request to when they receive a complete response.

**Components:**
```
Response Time = Network Latency + Server Processing Time + Network Latency (return)
```

**Common thresholds:**

| Response Time | User Perception |
|---|---|
| < 200ms | Instant (excellent) |
| 200ms - 1s | Noticeable but acceptable |
| 1s - 3s | Slow, user may wait |
| 3s - 10s | Frustrating, many users leave |
| > 10s | Unacceptable, most users abandon |

**Metrics to track:**
- **Average Response Time**: Mean of all response times
- **Median (P50)**: 50% of requests are faster than this
- **90th Percentile (P90)**: 90% of requests are faster than this
- **95th Percentile (P95)**: 95% of requests are faster than this
- **99th Percentile (P99)**: 99% of requests are faster than this

**Why percentiles matter:** If average response time is 200ms but P99 is 5 seconds, 1% of your users are having a terrible experience. Averages can hide outliers.

### 2. Throughput

**What it measures:** How many requests the system can handle per unit of time.

**Units:** Requests per second (RPS) or Transactions per second (TPS)

**Example:** If your server can handle 500 requests per second, that is your throughput.

**What to watch:** Throughput should remain stable under load. If it drops as users increase, the system is bottlenecking.

### 3. Error Rate

**What it measures:** The percentage of failed requests out of total requests.

**Formula:** `Error Rate = (Failed Requests / Total Requests) x 100`

**Acceptable threshold:** Usually < 1% for production systems.

**Example:** If 10 out of 1,000 requests fail, your error rate is 1%.

### 4. Concurrent Users

**What it measures:** How many users are actively using the system at the same time.

**Not the same as "registered users":** If you have 100,000 registered users but only 500 are online at any moment, your concurrent user count is 500.

### 5. Latency

**What it measures:** The time delay before the system starts processing the request.

**Different from response time:** Latency is just the initial delay; response time includes the full round trip.

### Metrics Summary Table

| Metric | What It Measures | Good Value | Bad Sign |
|---|---|---|---|
| **Response Time** | Time from request to response | < 1 second | > 3 seconds |
| **Throughput** | Requests per second | Stable under load | Drops as users increase |
| **Error Rate** | % of failed requests | < 1% | > 5% |
| **Concurrent Users** | Simultaneous active users | At or above target | System fails below target |
| **CPU Usage** | Server processor utilization | < 70% | > 90% |
| **Memory Usage** | Server RAM utilization | < 80% | Continuously growing (leak) |

```recall
Q: What are the 4 key metrics in performance testing?
A: 1. **Response Time** — how long a request takes (track P90/P95/P99 percentiles, not just average)
2. **Throughput** — requests per second the system handles (should stay stable under load)
3. **Error Rate** — percentage of failed requests (should be < 1%)
4. **Concurrent Users** — number of simultaneous active users the system supports
```

---

## When to Performance Test

### In the Development Lifecycle

| Phase | What to Do |
|---|---|
| **Requirements** | Define performance SLAs (e.g., "page loads in < 2 seconds for 1,000 users") |
| **Design** | Review architecture for scalability |
| **Development** | Developers run quick benchmarks |
| **Testing** | Full performance test suite (load, stress, endurance) |
| **Pre-Production** | Final performance validation in staging |
| **Production** | Continuous monitoring |

### Triggers for Performance Testing

- **Before a major release**: Will the new features slow things down?
- **After infrastructure changes**: New server, database migration, cloud move
- **Before expected traffic spikes**: Black Friday, product launch, marketing campaign
- **When users report slowness**: Reproduce and diagnose the issue
- **Periodically**: Monthly/quarterly to catch gradual degradation

---

## Real-World Performance Testing Scenarios

### Scenario 1: E-Commerce Website

```
Requirement: Support 10,000 concurrent users with < 3s page load
Load Test: 10,000 virtual users browsing, adding to cart, checking out
Stress Test: Gradually increase to 30,000 users — find breaking point
Spike Test: Simulate flash sale — 0 to 20,000 users in 2 minutes
Endurance Test: 10,000 users for 8 hours — check for memory leaks
```

### Scenario 2: Banking API

```
Requirement: Process 500 transactions per second with < 1s response
Load Test: 500 TPS for 1 hour
Stress Test: Increase to 2,000 TPS — find where errors start
Volume Test: Test with 50 million transaction records in the database
Endurance Test: 500 TPS for 24 hours — verify connection pool stability
```

### Scenario 3: Social Media Feed

```
Requirement: Feed loads in < 2 seconds for 50,000 concurrent users
Load Test: 50,000 users scrolling feeds
Spike Test: Viral event — 200,000 users in 5 minutes
Volume Test: Feed algorithm performance with 100M+ posts
```

```recall
Q: When should you perform performance testing in the SDLC?
A: Performance testing should happen: (1) **Requirements phase** — define SLAs and acceptance criteria, (2) **Before major releases** — ensure new features do not degrade performance, (3) **Before expected traffic spikes** — Black Friday, product launches, (4) **After infrastructure changes** — new servers, migrations, (5) **Periodically** — monthly/quarterly to catch gradual degradation.
```

---

## Performance Testing Process

1. **Identify requirements**: What are the SLAs? (e.g., < 2s response, 99.9% uptime)
2. **Identify critical scenarios**: Which user flows to test? (login, search, checkout)
3. **Design test plan**: How many users, how long, what type of test
4. **Set up environment**: Test in an environment similar to production
5. **Create test scripts**: Build in JMeter, Gatling, k6, etc.
6. **Execute tests**: Run and monitor
7. **Analyze results**: Compare against SLAs, find bottlenecks
8. **Report**: Share results with stakeholders
9. **Fix and retest**: Developers fix issues, rerun tests

---

## Common Interview Questions

### Q: What is the difference between performance testing and load testing?
**A:** Performance testing is the **umbrella term** that includes all types: load, stress, spike, endurance, etc. Load testing is a **specific type** of performance testing that simulates the expected normal traffic to verify the system meets its SLAs.

### Q: What is a memory leak and how do you detect it?
**A:** A memory leak occurs when the application allocates memory but never releases it. Over time, memory usage grows continuously until the system crashes. Detect it with **endurance testing** — run normal load for 8-24 hours and monitor memory usage. If it keeps increasing instead of staying flat, there is a memory leak.

### Q: What metrics would you report after a performance test?
**A:** I would report: (1) Average and percentile response times (P50, P90, P95, P99), (2) Throughput (requests per second), (3) Error rate, (4) Concurrent users achieved, (5) Server resource utilization (CPU, memory, disk I/O), (6) Comparison against SLAs (pass/fail), (7) Identified bottlenecks, (8) Recommendations.

---

## Key Takeaways

1. **Performance testing is not optional** — slow apps lose users and revenue
2. **6 types**: Load, Stress, Spike, Endurance, Scalability, Volume
3. **4 key metrics**: Response Time (use percentiles), Throughput, Error Rate, Concurrent Users
4. **P95/P99 matter more than average** — averages hide the worst experiences
5. **Endurance testing finds memory leaks** — run for hours, watch memory grow
6. **Stress testing finds breaking points** — increase load until failure
7. **Define SLAs first** — without targets, you cannot tell if tests pass or fail
8. **Test in a production-like environment** — results from a laptop are meaningless
