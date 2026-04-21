# Newman & API Test Automation

---

## What is Newman?

Newman is the **command-line companion** to Postman. It runs Postman collections from the terminal without opening the Postman GUI.

Think of it this way:
- **Postman** = a car with a steering wheel, dashboard, and GPS (visual, interactive)
- **Newman** = an autopilot that drives the car for you (automated, no GUI needed)

### Why Newman Matters

- **CI/CD integration**: Run API tests in Jenkins, GitHub Actions, GitLab CI
- **Automation**: Schedule tests to run at specific times
- **Reporting**: Generate HTML and JUnit reports
- **Headless**: No GUI needed, runs on servers without a display
- **Version control**: Collection and environment JSON files can be stored in Git

---

## Installing Newman

```bash
# Install Newman globally
npm install -g newman

# Verify installation
newman --version

# Install the HTML reporter (optional but recommended)
npm install -g newman-reporter-htmlextra
```

---

## Exporting from Postman

Before you can use Newman, you need to export your collection and environment from Postman.

### Export a Collection

1. In Postman, right-click your collection
2. Click **Export**
3. Select **Collection v2.1** format
4. Save as `my-api-tests.postman_collection.json`

### Export an Environment

1. Click **Environments** in the sidebar
2. Click the three dots next to your environment
3. Click **Export**
4. Save as `dev.postman_environment.json`

### File Structure

```
api-tests/
├── collections/
│   └── my-api-tests.postman_collection.json
├── environments/
│   ├── dev.postman_environment.json
│   ├── staging.postman_environment.json
│   └── production.postman_environment.json
├── data/
│   └── test-users.csv
├── reports/
│   └── (generated reports go here)
└── package.json
```

---

## Running Collections with Newman

### Basic Run

```bash
# Run a collection
newman run collections/my-api-tests.postman_collection.json

# Run with an environment
newman run collections/my-api-tests.postman_collection.json \
  -e environments/dev.postman_environment.json
```

### Sample Output

```
my-api-tests

→ Login
  POST https://api.example.com/auth/login [200 OK, 523B, 245ms]
  ✓ Status code is 200
  ✓ Response has access token

→ Get All Users
  GET https://api.example.com/users [200 OK, 2.1KB, 189ms]
  ✓ Status code is 200
  ✓ Response is an array
  ✓ Returns more than 0 users

→ Create User
  POST https://api.example.com/users [201 Created, 312B, 156ms]
  ✓ Status code is 201
  ✓ Response has user ID

┌─────────────────────────┬──────────┬──────────┐
│                         │ executed │   failed │
├─────────────────────────┼──────────┼──────────┤
│              iterations │        1 │        0 │
├─────────────────────────┼──────────┼──────────┤
│                requests │        3 │        0 │
├─────────────────────────┼──────────┼──────────┤
│            test-scripts │        3 │        0 │
├─────────────────────────┼──────────┼──────────┤
│              assertions │        7 │        0 │
├─────────────────────────┼──────────┼──────────┤
│ total run duration: 1.2s                      │
└───────────────────────────────────────────────┘
```

```recall
Q: What is Newman and why is it important for API test automation?
A: Newman is the **command-line runner for Postman collections**. It runs your API tests without the Postman GUI, which is essential for **CI/CD integration** (Jenkins, GitHub Actions), **scheduled test runs**, and **automated reporting**. You export your collection and environment from Postman as JSON files, then run them with `newman run collection.json -e environment.json`.
```

---

## Newman Command Options

### Common Flags

| Flag | Purpose | Example |
|---|---|---|
| `-e` | Environment file | `-e dev.postman_environment.json` |
| `-d` | Data file (CSV/JSON) | `-d test-data.csv` |
| `-n` | Number of iterations | `-n 5` (run collection 5 times) |
| `--delay-request` | Delay between requests (ms) | `--delay-request 500` |
| `--timeout` | Overall timeout (ms) | `--timeout 60000` |
| `--timeout-request` | Per-request timeout | `--timeout-request 10000` |
| `-r` | Reporter type | `-r cli,html,junit` |
| `--bail` | Stop on first failure | `--bail` |
| `--folder` | Run only a specific folder | `--folder "Authentication"` |
| `-k` | Disable SSL verification | `-k` (for self-signed certs) |

### Advanced Examples

```bash
# Run with data file (data-driven testing)
newman run collection.json -e env.json -d test-data.csv -n 100

# Run only the "Authentication" folder
newman run collection.json -e env.json --folder "Authentication"

# Run with multiple reporters
newman run collection.json -e env.json \
  -r cli,htmlextra,junit \
  --reporter-htmlextra-export reports/report.html \
  --reporter-junit-export reports/results.xml

# Run with a 10-second timeout per request
newman run collection.json --timeout-request 10000

# Stop at first failure
newman run collection.json --bail

# Run with global variables
newman run collection.json \
  -e env.json \
  --global-var "api_key=abc123"
```

---

## Generating Reports

### HTML Report (htmlextra)

The `htmlextra` reporter creates a beautiful, interactive HTML report.

```bash
# Install the reporter
npm install -g newman-reporter-htmlextra

# Run with HTML report
newman run collection.json -e env.json \
  -r htmlextra \
  --reporter-htmlextra-export reports/api-test-report.html \
  --reporter-htmlextra-title "API Test Results" \
  --reporter-htmlextra-browserTitle "API Tests"
```

The HTML report includes:
- Summary (total tests, pass/fail, duration)
- Each request with its assertions
- Response bodies
- Pass/fail charts
- Request/response details

### JUnit XML Report

JUnit format is understood by almost every CI/CD tool.

```bash
newman run collection.json -e env.json \
  -r junit \
  --reporter-junit-export reports/results.xml
```

The JUnit XML looks like:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<testsuites>
  <testsuite name="my-api-tests" tests="7" failures="0" time="1.2">
    <testcase name="Status code is 200" time="0.245"/>
    <testcase name="Response has access token" time="0.245"/>
    <testcase name="Returns more than 0 users" time="0.189"/>
  </testsuite>
</testsuites>
```

### Multiple Reporters at Once

```bash
newman run collection.json -e env.json \
  -r cli,htmlextra,junit \
  --reporter-htmlextra-export reports/report.html \
  --reporter-junit-export reports/results.xml
```

This generates:
- Console output (cli) for immediate viewing
- HTML report for sharing with the team
- JUnit XML for CI/CD parsing

```recall
Q: How do you generate test reports with Newman?
A: Use the `-r` flag to specify reporters: **`newman run collection.json -r cli,htmlextra,junit`**. The `htmlextra` reporter creates interactive HTML reports (`--reporter-htmlextra-export report.html`) and the `junit` reporter creates XML files (`--reporter-junit-export results.xml`) for CI/CD integration. You can use multiple reporters simultaneously.
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
# .github/workflows/api-tests.yml
name: API Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 6 * * *'  # Run daily at 6 AM

jobs:
  api-tests:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install Newman
        run: |
          npm install -g newman
          npm install -g newman-reporter-htmlextra

      - name: Run API Tests
        run: |
          newman run collections/my-api-tests.postman_collection.json \
            -e environments/staging.postman_environment.json \
            -r cli,htmlextra,junit \
            --reporter-htmlextra-export reports/api-report.html \
            --reporter-junit-export reports/results.xml

      - name: Upload Test Report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: api-test-report
          path: reports/

      - name: Publish JUnit Results
        uses: dorny/test-reporter@v1
        if: always()
        with:
          name: API Test Results
          path: reports/results.xml
          reporter: java-junit
```

### Jenkins Pipeline Example

```groovy
pipeline {
    agent any

    stages {
        stage('Install Newman') {
            steps {
                sh 'npm install -g newman newman-reporter-htmlextra'
            }
        }

        stage('Run API Tests') {
            steps {
                sh '''
                    newman run collections/my-api-tests.postman_collection.json \
                      -e environments/staging.postman_environment.json \
                      -r cli,htmlextra,junit \
                      --reporter-htmlextra-export reports/report.html \
                      --reporter-junit-export reports/results.xml
                '''
            }
        }

        stage('Publish Reports') {
            steps {
                junit 'reports/results.xml'
                publishHTML(target: [
                    reportDir: 'reports',
                    reportFiles: 'report.html',
                    reportName: 'API Test Report'
                ])
            }
        }
    }
}
```

---

## REST Assured Overview (Java API Testing)

REST Assured is a **Java library** for API testing. While Newman uses Postman collections, REST Assured writes API tests directly in Java code.

### When to Use REST Assured

- Your team already uses Java
- You need fine-grained control over test logic
- You want to integrate with Java testing frameworks (TestNG, JUnit)
- You need complex data manipulation or database validation

### Basic REST Assured Example

```java
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

public class UserApiTest {

    @Test
    public void getAllUsers() {
        given()
            .baseUri("https://api.example.com")
            .header("Authorization", "Bearer " + token)
        .when()
            .get("/users")
        .then()
            .statusCode(200)
            .body("users.size()", greaterThan(0))
            .body("users[0].name", notNullValue())
            .time(lessThan(2000L));  // Response under 2 seconds
    }

    @Test
    public void createUser() {
        String requestBody = """
            {
                "name": "John Doe",
                "email": "john@example.com"
            }
        """;

        given()
            .baseUri("https://api.example.com")
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer " + token)
            .body(requestBody)
        .when()
            .post("/users")
        .then()
            .statusCode(201)
            .body("name", equalTo("John Doe"))
            .body("id", notNullValue());
    }
}
```

### REST Assured vs Newman/Postman

| Feature | Newman/Postman | REST Assured |
|---|---|---|
| **Language** | JavaScript | Java |
| **Setup** | Export from Postman | Write code from scratch |
| **Learning Curve** | Easy | Moderate |
| **Flexibility** | Medium | High |
| **IDE Support** | Postman GUI | IntelliJ, Eclipse |
| **CI/CD** | Simple CLI | Maven/Gradle integration |
| **Best For** | Quick API testing, sharing | Complex Java projects |

```recall
Q: What is the difference between Newman and REST Assured?
A: **Newman** is a CLI tool that runs Postman collections (JavaScript-based) — great for quick API test automation and CI/CD. **REST Assured** is a Java library for writing API tests in Java code — better for teams using Java, complex test logic, and integration with TestNG/JUnit. Newman is simpler; REST Assured is more powerful for Java projects.
```

---

## Common Interview Questions

### Q: How do you run Postman tests in a CI/CD pipeline?
**A:** Export the collection and environment from Postman as JSON files, commit them to Git, install Newman in the CI environment (`npm install -g newman`), and run with `newman run collection.json -e environment.json`. Generate JUnit XML reports for the CI system to parse, and HTML reports for human review. Upload reports as artifacts.

### Q: What is the advantage of Newman over the Postman GUI?
**A:** Newman runs from the command line without a GUI, making it perfect for CI/CD pipelines (Jenkins, GitHub Actions), automated scheduling (cron jobs), Docker containers, and headless servers. It also supports multiple report formats (HTML, JUnit, JSON) for integration with CI tools.

### Q: How do you handle environment-specific configurations in Newman?
**A:** Create separate environment JSON files for each environment (dev, staging, production) with different values for base_url, auth_token, etc. Pass the appropriate file with the `-e` flag: `newman run collection.json -e staging.json`. This way, the same collection runs against any environment.

---

## Key Takeaways

1. **Newman = Postman for the command line** — essential for CI/CD
2. **Export collection + environment** as JSON files and store in Git
3. **Use multiple reporters** — HTML for humans, JUnit for CI systems
4. **Data-driven testing** with CSV files and the `-d` flag
5. **GitHub Actions/Jenkins** integration is straightforward
6. **REST Assured** is the Java alternative for teams using Java
7. **Schedule tests** in CI to run daily (catch production issues early)
8. **Reports are crucial** — they prove tests ran and what failed
