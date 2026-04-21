# CI/CD Basics for Testers

**Main:** true

---

## What is CI/CD?

CI/CD stands for **Continuous Integration** and **Continuous Delivery/Deployment**. It is a practice where code changes are automatically built, tested, and prepared for release.

### The Assembly Line Analogy

Think of CI/CD as a **car manufacturing assembly line**:

1. **Raw materials arrive** (developer pushes code) = Code Commit
2. **Parts are assembled** (code is compiled/built) = Build Stage
3. **Quality inspection** (automated tests run) = Test Stage
4. **Car is painted and polished** (deployed to staging) = Deploy to Staging
5. **Final approval** (manual review/approval) = Gate
6. **Shipped to dealer** (deployed to production) = Deploy to Production

Without CI/CD, this process is manual, slow, and error-prone. With CI/CD, it happens automatically every time someone pushes code.

### CI vs CD

| Term | Full Name | What It Does |
|---|---|---|
| **CI** | Continuous Integration | Automatically build and test code every time someone pushes changes |
| **CD** | Continuous Delivery | Automatically prepare releases for deployment (human approves final deploy) |
| **CD** | Continuous Deployment | Automatically deploy to production without human approval |

```
Code Push → Build → Unit Tests → API Tests → UI Tests → Deploy to Staging → Deploy to Production
            |________________________CI________________________|
            |_____________________________________CD (Delivery)_________________________________|
            |_________________________________________CD (Deployment)___________________________|
```

```recall
Q: What is the difference between Continuous Integration, Continuous Delivery, and Continuous Deployment?
A: **Continuous Integration (CI)** = automatically build and test every code change.
**Continuous Delivery** = CI + automatically prepare releases, but a **human approves** the final deployment to production.
**Continuous Deployment** = CI + automatically deploy to production **without human approval** — every passing change goes live.
```

---

## Why CI/CD Matters for Testers

### Without CI/CD

```
Developer writes code → weeks pass → manual testing → bugs found →
back to developer → more weeks → manual testing again → deploy (fingers crossed)
```

### With CI/CD

```
Developer pushes code → automated tests run in minutes → immediate feedback →
fix quickly → tests pass → auto-deploy to staging → manual exploratory testing →
deploy to production
```

### Benefits for QA

| Benefit | Explanation |
|---|---|
| **Early bug detection** | Tests run on every push, catching bugs within minutes |
| **Fast feedback** | Developers know immediately if their change broke something |
| **Consistent testing** | Same tests run the same way every time (no human error) |
| **More time for exploratory testing** | Automation handles regression; testers focus on creative testing |
| **Quality gates** | Code cannot deploy if tests fail |
| **Confidence** | Team knows the deployment is safe because all tests passed |

---

## Where Tests Fit in the Pipeline

A typical CI/CD pipeline has stages, and tests run at multiple points:

```
┌─────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌───────────┐
│  Build   │──▶│  Unit    │──▶│  API     │──▶│  UI      │──▶│  Deploy   │
│  Stage   │   │  Tests   │   │  Tests   │   │  Tests   │   │  Staging  │
└─────────┘   └──────────┘   └──────────┘   └──────────┘   └───────────┘
                  Fast           Medium          Slow
                  (seconds)      (minutes)       (minutes)
```

### Test Stages Explained

| Stage | Tests Run | Speed | Purpose |
|---|---|---|---|
| **Build** | Compile, lint, type check | Seconds | Verify code compiles |
| **Unit Tests** | Developer unit tests | Seconds | Test individual functions |
| **API Tests** | Newman/REST Assured | 1-5 min | Test backend logic |
| **UI Tests** | Selenium/Playwright | 5-30 min | Test user workflows |
| **Smoke Tests** | Subset of critical tests | 1-3 min | Quick sanity check on staging |
| **Regression** | Full test suite | 30-60 min | Complete validation |
| **Performance** | JMeter/k6 | 15-60 min | Load and stress testing |

### Pipeline Rule: Fail Fast

If unit tests fail, there is no point running API or UI tests. The pipeline should **stop at the first failure** and notify the team.

---

## Jenkins Basics

Jenkins is the most popular **open-source CI/CD server**. It has been around since 2011 and is used by thousands of companies.

### What Jenkins Does

Jenkins watches your Git repository. When someone pushes code, Jenkins automatically:

1. Pulls the latest code
2. Builds the project
3. Runs tests
4. Generates reports
5. Deploys (if configured)

### Jenkins Pipeline (Jenkinsfile)

A `Jenkinsfile` defines the pipeline as code. It lives in your repository.

```groovy
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                sh 'npm install'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npm run test:unit'
            }
        }

        stage('API Tests') {
            steps {
                sh 'newman run collections/api-tests.json -e environments/staging.json -r junit --reporter-junit-export results/api.xml'
            }
        }

        stage('UI Tests') {
            steps {
                sh 'npx playwright test'
            }
        }

        stage('Deploy to Staging') {
            when {
                branch 'main'
            }
            steps {
                sh './deploy.sh staging'
            }
        }
    }

    post {
        always {
            // Publish test results
            junit 'results/**/*.xml'

            // Archive reports
            archiveArtifacts artifacts: 'playwright-report/**', fingerprint: true
        }
        failure {
            // Notify team on failure
            mail to: 'team@company.com',
                 subject: "Pipeline Failed: ${env.JOB_NAME}",
                 body: "Check: ${env.BUILD_URL}"
        }
    }
}
```

### Key Jenkins Concepts

| Concept | Meaning |
|---|---|
| **Pipeline** | The entire CI/CD process defined in a Jenkinsfile |
| **Stage** | A logical step (Build, Test, Deploy) |
| **Step** | An individual command within a stage |
| **Agent** | The machine that runs the pipeline |
| **Post** | Actions after the pipeline (always, success, failure) |
| **Trigger** | What starts the pipeline (push, schedule, manual) |

```recall
Q: What is a Jenkins pipeline and what does a Jenkinsfile contain?
A: A Jenkins pipeline is the **CI/CD process defined as code** in a file called `Jenkinsfile`. It contains **stages** (Build, Test, Deploy) with **steps** (commands to execute). It also has a **post** section for actions after completion (publishing reports, sending notifications). The Jenkinsfile lives in the repository and is version controlled.
```

---

## GitHub Actions Basics

GitHub Actions is GitHub's built-in CI/CD. It is free for public repositories and has generous free tiers for private repos.

### Workflow File

GitHub Actions uses YAML files in `.github/workflows/`:

```yaml
# .github/workflows/test.yml
name: Test Automation

# When to run
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

# What to run
jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Run unit tests
        run: npm run test:unit

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Run Playwright tests
        run: npx playwright test

      - name: Upload test report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

### Key GitHub Actions Concepts

| Concept | Meaning |
|---|---|
| **Workflow** | The entire YAML file (a CI/CD pipeline) |
| **Trigger** (`on`) | What starts the workflow (push, PR, schedule) |
| **Job** | A set of steps that run on the same machine |
| **Step** | An individual command or action |
| **Action** | A reusable step (e.g., `actions/checkout@v4`) |
| **Runner** | The machine that runs the job (ubuntu-latest, windows-latest) |
| **Artifact** | Files saved from the job (reports, screenshots) |

### Running Tests on a Schedule

```yaml
on:
  schedule:
    # Run every day at 6 AM UTC
    - cron: '0 6 * * *'
```

### Running Tests on Multiple Browsers

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]

    steps:
      # ... setup steps ...
      - name: Run Playwright tests
        run: npx playwright test --project=${{ matrix.browser }}
```

```recall
Q: How do you set up automated tests in GitHub Actions?
A: Create a YAML file in `.github/workflows/` that defines: **triggers** (`on: push/pull_request`), **runner** (`runs-on: ubuntu-latest`), and **steps** (checkout code, install dependencies, install browsers, run tests, upload reports as artifacts). Use `if: always()` for artifact upload so reports are saved even when tests fail.
```

---

## Running Selenium/Playwright Tests in CI

### Challenges in CI

| Challenge | Solution |
|---|---|
| No display (headless environment) | Run in headless mode (default for most tools) |
| Browser not installed | Install in CI step (`npx playwright install --with-deps`) |
| Tests are slow | Run in parallel, use multiple workers |
| Flaky tests | Add retries, improve selectors, add proper waits |
| Cannot see failures | Capture screenshots, videos, traces as artifacts |

### Best Practices for CI Test Automation

1. **Run in headless mode** (no browser window)
2. **Set retries** (2-3 for CI)
3. **Capture artifacts on failure** (screenshots, traces, videos)
4. **Use separate test databases** (not production)
5. **Fail fast**: Stop pipeline if critical tests fail
6. **Parallelize**: Run tests in parallel to reduce time
7. **Cache dependencies**: Cache node_modules to speed up installs

---

## CI/CD Pipeline Example for a Test Team

Here is a realistic pipeline that a QA team might use:

```
On Every Push to Feature Branch:
├── Lint (check code style)
├── Unit Tests (developer tests)
└── Smoke Tests (critical happy paths only — 5 min)

On Pull Request to Main:
├── Lint
├── Unit Tests
├── API Tests (Newman — 10 min)
├── UI Regression Tests (Playwright — 20 min)
└── Generate Allure Report

On Merge to Main:
├── All above tests
├── Deploy to Staging
├── Smoke Tests on Staging
└── (Manual approval for production deploy)

Nightly (Scheduled):
├── Full Regression Suite (all browsers)
├── Performance Tests (JMeter)
└── Security Scan
```

---

## Common Interview Questions

### Q: What is CI/CD and why is it important for QA?
**A:** CI/CD automates the build, test, and deployment process. For QA, it means automated tests run on every code change, providing immediate feedback. Bugs are caught within minutes instead of days. It also ensures consistent test execution, quality gates (code cannot deploy if tests fail), and frees testers to focus on exploratory testing instead of running regression manually.

### Q: How do you integrate your test automation into CI/CD?
**A:** I store test scripts in the Git repository, configure the CI/CD tool (Jenkins/GitHub Actions) to run them after the build stage, generate reports (JUnit XML, Allure, HTML), and upload them as artifacts. Tests are configured differently for CI: headless mode, more retries, fewer workers, screenshots on failure.

### Q: What happens when a test fails in the CI/CD pipeline?
**A:** The pipeline stops (or marks the stage as failed), sends notifications to the team (Slack, email), and the deployment is blocked. The team investigates using test reports, screenshots, and traces. If it is a real bug, a developer fixes it. If it is a flaky test, the tester fixes the test. The pipeline re-runs after the fix.

---

## Key Takeaways

1. **CI/CD automates everything** from code push to deployment
2. **Tests run at every stage**: unit > API > UI > smoke > regression
3. **Fail fast**: Stop the pipeline at the first failure
4. **Jenkins** uses Jenkinsfile (Groovy); **GitHub Actions** uses YAML in .github/workflows/
5. **Always capture artifacts**: screenshots, traces, reports
6. **Headless mode** for CI; headed mode for local debugging
7. **Schedule nightly runs** for full regression and performance tests
8. **CI/CD knowledge is expected** in all modern QA interviews
