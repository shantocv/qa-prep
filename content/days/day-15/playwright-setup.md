# Playwright Setup & First Test

**Main:** true

---

## What is Playwright?

Playwright is a **free, open-source end-to-end testing framework** created by Microsoft. Think of it like a robot that can open a real web browser, click buttons, fill forms, and verify that your website works correctly -- all automatically, without a human touching anything.

Here is the simplest way to think about it:

> Imagine you hire a very fast, very reliable intern whose only job is to open your website, click through every feature, and tell you if something is broken. That is what Playwright does, except it never gets tired and runs in seconds.

### Why Was Playwright Created?

Before Playwright, the two big players were **Selenium** (old, reliable, but slow and flaky) and **Cypress** (modern, but limited to one browser). Several of the engineers who originally built Puppeteer at Google left and joined Microsoft to create Playwright, which aimed to solve the problems of both:

- **Multi-browser support** out of the box (Chromium, Firefox, WebKit)
- **Auto-waiting** so tests are not flaky
- **Fast execution** with parallel testing
- **Modern API** designed for today's web applications (SPAs, shadow DOM, iframes)

---

## Playwright vs Selenium vs Cypress

This comparison table is one of the most common interview topics. Know it cold.

| Feature | Playwright | Selenium | Cypress |
|---|---|---|---|
| **Created by** | Microsoft (2020) | ThoughtWorks (2004) | Cypress.io (2017) |
| **Languages** | JS/TS, Python, Java, C# | Java, Python, C#, JS, Ruby, etc. | JavaScript/TypeScript only |
| **Browsers** | Chromium, Firefox, WebKit | Chrome, Firefox, Safari, Edge, IE | Chromium-based + Firefox (limited) |
| **Speed** | Very fast (parallel by default) | Slower (WebDriver protocol overhead) | Fast (runs inside browser) |
| **Auto-waiting** | Yes (built-in) | No (need explicit waits) | Yes (built-in) |
| **Multi-tab/window** | Yes | Limited | No |
| **iFrame support** | Excellent | Possible but complex | Limited |
| **Mobile testing** | Emulation (not real devices) | Real devices via Appium | No native support |
| **Network interception** | Built-in | Requires proxy tools | Built-in |
| **Parallel execution** | Built-in (workers) | Needs Selenium Grid or TestNG | Limited (paid Dashboard) |
| **Community size** | Growing rapidly | Largest (20+ years) | Large |
| **Learning curve** | Moderate | Steep | Easy |
| **Flakiness** | Low (auto-wait) | High (timing issues) | Low (auto-wait) |
| **CI/CD integration** | Excellent | Good | Good |
| **API testing** | Built-in | Not supported | Limited |

### When to Choose What

- **Choose Playwright** when you need multi-browser testing, modern features, and fast execution
- **Choose Selenium** when you need real mobile device testing, have existing Selenium infrastructure, or need a language Playwright does not support
- **Choose Cypress** when your team is JavaScript-only and you need the simplest possible setup for Chrome-focused testing

```recall
Q: Name 3 key advantages Playwright has over Selenium.
A: 1. **Auto-waiting** built in (no more explicit waits and flaky tests)
2. **Multi-browser support** out of the box (Chromium, Firefox, WebKit) without extra drivers
3. **Much faster execution** with built-in parallel testing via workers
```

---

## Installing Playwright

### Prerequisites

You need **Node.js** installed (version 16 or higher). Check with:

```bash
node --version
# Should show v16.x.x or higher
```

### Step 1: Create a New Playwright Project

Open your terminal and run:

```bash
# Create a new directory and navigate into it
mkdir my-playwright-tests
cd my-playwright-tests

# Initialize Playwright (this is the magic command)
npm init playwright@latest
```

The installer will ask you a few questions:

```
? Do you want to use TypeScript or JavaScript? → TypeScript
? Where to put your end-to-end tests? → tests
? Add a GitHub Actions workflow? → false
? Install Playwright browsers? → true
```

### Step 2: What Gets Created

After installation, your project looks like this:

```
my-playwright-tests/
├── node_modules/          # Dependencies
├── tests/                 # Your test files go here
│   └── example.spec.ts   # A sample test (study this!)
├── tests-examples/        # More examples to learn from
│   └── demo-todo-app.spec.ts
├── playwright.config.ts   # Configuration file (very important)
├── package.json           # Project metadata and scripts
├── package-lock.json      # Dependency lock file
└── tsconfig.json          # TypeScript configuration
```

**Key things to remember:**
- Test files must end with `.spec.ts` or `.test.ts` (configurable)
- The `playwright.config.ts` file controls everything (browsers, timeouts, retries)
- Browsers are installed inside your system (not in node_modules)

### Step 3: Verify Installation

```bash
# Run the example test to verify everything works
npx playwright test
```

You should see output like:

```
Running 6 tests using 6 workers
  6 passed (5.2s)
```

```recall
Q: What is the command to create a new Playwright project from scratch?
A: **`npm init playwright@latest`** — This initializes a new project, asks configuration questions, and installs Playwright browsers automatically.
```

---

## Project Structure Deep Dive

Let us look at the most important files:

### The Test File (`tests/example.spec.ts`)

```typescript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Go to the Playwright website
  await page.goto('https://playwright.dev/');

  // Expect the page title to contain "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  // Go to the Playwright website
  await page.goto('https://playwright.dev/');

  // Click the "Get started" link
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expect the URL to contain "intro"
  await expect(page).toHaveURL(/.*intro/);
});
```

**Breaking it down line by line:**

1. `import { test, expect }` — Import the test runner and assertion library
2. `test('has title', ...)` — Define a test with a descriptive name
3. `async ({ page })` — Each test gets a fresh `page` object (a browser tab)
4. `await page.goto(...)` — Navigate to a URL
5. `await expect(page).toHaveTitle(...)` — Assert something about the page
6. `await page.getByRole(...)` — Find an element on the page
7. `.click()` — Perform an action on that element

### Key Concepts From This Example

| Concept | Explanation |
|---|---|
| `test()` | Defines a single test case |
| `page` | Represents a single browser tab |
| `await` | Every Playwright action is asynchronous (returns a Promise) |
| `expect()` | Makes an assertion (the test fails if the assertion is false) |
| `page.goto()` | Navigate to a URL |
| `page.getByRole()` | Find an element by its ARIA role |

---

## Writing Your First Test From Scratch

Let us write a test for a real website. We will test Google search.

Create a file `tests/google-search.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('Google search returns results', async ({ page }) => {
  // Step 1: Go to Google
  await page.goto('https://www.google.com');

  // Step 2: Type "Playwright testing" into the search box
  await page.getByLabel('Search').fill('Playwright testing');

  // Step 3: Press Enter to search
  await page.keyboard.press('Enter');

  // Step 4: Wait for results and verify
  await expect(page.getByRole('heading', { name: /Playwright/i })).toBeVisible();
});

test('Google homepage has the logo', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Verify the Google logo is visible
  await expect(page.getByRole('img', { name: /Google/i })).toBeVisible();
});
```

---

## Running Tests

### Basic Commands

```bash
# Run all tests (headless — no browser window visible)
npx playwright test

# Run a specific test file
npx playwright test tests/google-search.spec.ts

# Run tests with a keyword in the name
npx playwright test -g "Google search"

# Run only in a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Headed vs Headless Mode

This is an important concept that interviewers love to ask about.

| Mode | What Happens | When to Use |
|---|---|---|
| **Headless** (default) | Browser runs in the background, no visible window | CI/CD, fast execution, running many tests |
| **Headed** | Browser window opens and you see everything happen | Debugging, demos, learning |

```bash
# Run in headed mode (watch the browser do its thing)
npx playwright test --headed

# Run in headed mode with slow motion (slows down actions)
npx playwright test --headed --slow-mo=1000
```

The `--slow-mo=1000` flag adds a 1-second delay between every action, which is great for demonstrations and debugging.

```recall
Q: What is the difference between headed and headless mode in Playwright?
A: **Headless mode** (default) runs the browser in the background with no visible window — used in CI/CD for speed. **Headed mode** (`--headed` flag) opens a visible browser window so you can watch the test execute — used for debugging and demos.
```

---

## The Codegen Tool

This is one of Playwright's killer features. It opens a browser and **records your actions**, automatically generating test code.

### How to Use Codegen

```bash
# Launch codegen (opens a browser + code generator window)
npx playwright codegen

# Launch codegen for a specific URL
npx playwright codegen https://www.google.com

# Launch codegen with a specific viewport size
npx playwright codegen --viewport-size=1280,720 https://example.com

# Launch codegen for mobile emulation
npx playwright codegen --device="iPhone 13" https://example.com
```

### What Happens When You Run Codegen

1. A browser window opens with a special toolbar
2. A code generator window opens beside it
3. You interact with the website (click, type, etc.)
4. Playwright generates the corresponding test code in real time
5. You copy the generated code into your test file

### Why Codegen Matters for Interviews

Interviewers may ask: "How do you quickly create test scripts for a new feature?" The answer is:

> "I use Playwright's codegen tool to record my manual interactions, which generates the initial test code. Then I refine the selectors, add proper assertions, and organize the code using the Page Object Model."

This shows you are practical and efficient.

```recall
Q: What does `npx playwright codegen` do?
A: It opens a browser window and a code generator side by side. As you interact with the website (clicking, typing, etc.), Playwright **automatically generates test code** in real time. You then copy and refine that code for your test suite.
```

---

## Running the HTML Report

After running tests, Playwright generates an HTML report.

```bash
# Run tests (generates report automatically)
npx playwright test

# Open the HTML report in your browser
npx playwright show-report
```

The report shows:
- Which tests passed and failed
- How long each test took
- Screenshots and traces for failed tests (if configured)
- Breakdown by browser

---

## Common Interview Questions

### Q: What is Playwright and who created it?
**A:** Playwright is an open-source end-to-end testing framework created by Microsoft in 2020. It supports testing across Chromium, Firefox, and WebKit browsers with a single API. It was built by the same team that created Puppeteer at Google.

### Q: Why would you choose Playwright over Selenium?
**A:** Playwright offers auto-waiting (reducing flaky tests), faster execution with built-in parallelism, multi-browser support without extra drivers, built-in API testing, network interception, and a modern TypeScript-first API. However, Selenium still has a larger community and supports more programming languages.

### Q: Can Playwright test mobile applications?
**A:** Playwright can **emulate** mobile devices (screen size, user agent, touch events) but it cannot test **native** mobile apps. For native mobile app testing, you would use tools like Appium (which uses Selenium's WebDriver protocol).

### Q: What is the Playwright Test Runner?
**A:** `@playwright/test` is Playwright's built-in test runner. It provides the `test()` and `expect()` functions, manages browser contexts, handles parallelism with workers, supports fixtures, and includes built-in reporters. It is designed specifically for end-to-end testing.

```recall
Q: What browsers does Playwright support out of the box?
A: Playwright supports three browser engines: **Chromium** (Chrome, Edge), **Firefox**, and **WebKit** (Safari). All three are installed and available without any extra configuration or driver management.
```

---

## Key Takeaways

1. **Playwright is modern**: Created in 2020, it addresses the pain points of older tools
2. **Multi-browser by default**: Chromium, Firefox, WebKit -- one API for all
3. **Auto-waiting reduces flakiness**: No more `Thread.sleep()` or explicit waits
4. **`npm init playwright@latest`** is the starting command
5. **Tests use `async/await`**: Every action returns a Promise
6. **Headless by default**: Use `--headed` to see the browser
7. **Codegen is your friend**: Use it to bootstrap test code quickly
8. **HTML reports are built-in**: `npx playwright show-report`
