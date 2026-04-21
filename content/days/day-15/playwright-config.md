# Playwright Configuration Deep Dive

---

## Why Configuration Matters

The `playwright.config.ts` file is the **control center** of your entire test suite. It tells Playwright:

- Which browsers to test in
- How long to wait before timing out
- How many times to retry failing tests
- What reports to generate
- Whether to capture screenshots and videos
- How many tests to run in parallel

Think of it like the settings panel on a washing machine -- same machine, but different settings produce very different results.

---

## The Default Configuration File

When you run `npm init playwright@latest`, Playwright generates this config:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where tests are located
  testDir: './tests',

  // Maximum time a single test can run (30 seconds)
  timeout: 30 * 1000,

  // Maximum time for expect() assertions (5 seconds)
  expect: {
    timeout: 5000,
  },

  // Run all tests in parallel
  fullyParallel: true,

  // Fail the build if you left test.only in the code
  forbidOnly: !!process.env.CI,

  // Retry failed tests (0 locally, 2 in CI)
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers (use fewer in CI)
  workers: process.env.CI ? 1 : undefined,

  // Reporter to use
  reporter: 'html',

  // Shared settings for all projects (browsers)
  use: {
    // Base URL for all page.goto() calls
    baseURL: 'http://localhost:3000',

    // Capture trace on first retry of a failed test
    trace: 'on-first-retry',
  },

  // Configure browser projects
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
```

---

## Configuration Options Breakdown

### Test Directory and File Matching

```typescript
export default defineConfig({
  // Where to find test files
  testDir: './tests',

  // Pattern for test file names (default: *.spec.ts or *.test.ts)
  testMatch: '**/*.spec.ts',

  // Ignore certain files
  testIgnore: ['**/helpers/**', '**/fixtures/**'],
});
```

### Timeouts

There are several timeout levels:

```typescript
export default defineConfig({
  // Maximum time for the entire test (including setup and teardown)
  timeout: 30 * 1000,  // 30 seconds

  // Maximum time for each expect() assertion to pass
  expect: {
    timeout: 5000,  // 5 seconds
  },

  // Global setup timeout
  globalTimeout: 60 * 60 * 1000,  // 1 hour for all tests combined
});
```

**Timeout hierarchy:**

| Timeout | Default | Controls |
|---|---|---|
| `timeout` | 30s | Maximum time for a single test |
| `expect.timeout` | 5s | Maximum time for an assertion to pass |
| `globalTimeout` | 0 (no limit) | Maximum time for the entire test run |
| `navigationTimeout` | 30s | Maximum time for page.goto() |
| `actionTimeout` | 0 (no limit) | Maximum time for actions (click, fill) |

```typescript
// You can also set timeouts in the use block
use: {
  actionTimeout: 10000,       // 10s for click, fill, etc.
  navigationTimeout: 30000,   // 30s for page.goto()
},
```

```recall
Q: What are the main timeout types in Playwright configuration?
A: 1. **`timeout`** (30s default) — max time for a single test
2. **`expect.timeout`** (5s default) — max time for assertions
3. **`navigationTimeout`** (30s default) — max time for page.goto()
4. **`actionTimeout`** (no limit default) — max time for actions like click/fill
5. **`globalTimeout`** (no limit) — max time for the entire test suite
```

### Retries

Retries help with flaky tests:

```typescript
export default defineConfig({
  // Retry failed tests
  retries: 2,  // Retry up to 2 times (3 total attempts)

  // Different retry count for CI vs local
  retries: process.env.CI ? 2 : 0,
});
```

**How retries work:**
1. Test runs and fails
2. Playwright re-runs the test (retry 1)
3. If it fails again, retry 2
4. If all retries fail, the test is marked as failed
5. If any retry passes, the test is marked as "flaky" (passed on retry)

### Parallel Execution

```typescript
export default defineConfig({
  // Run all tests in all files in parallel
  fullyParallel: true,

  // Number of parallel worker processes
  workers: 4,           // Fixed number
  workers: '50%',       // Percentage of CPU cores
  workers: undefined,   // Let Playwright decide (default: half of CPU cores)

  // In CI, use fewer workers to avoid resource issues
  workers: process.env.CI ? 1 : undefined,
});
```

**Important concepts:**
- Each **worker** is a separate process with its own browser
- Tests in the same file run in order by default
- Tests in different files can run in parallel
- `fullyParallel: true` makes even tests in the same file run in parallel

---

## Browser Projects

Projects define which browsers and devices to test in.

### Desktop Browsers

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
],
```

### Mobile Device Emulation

```typescript
projects: [
  // Mobile devices
  {
    name: 'Mobile Chrome',
    use: { ...devices['Pixel 5'] },
  },
  {
    name: 'Mobile Safari',
    use: { ...devices['iPhone 13'] },
  },
  {
    name: 'iPad',
    use: { ...devices['iPad Pro 11'] },
  },
],
```

### Custom Browser Configuration

```typescript
projects: [
  {
    name: 'chromium-custom',
    use: {
      browserName: 'chromium',
      viewport: { width: 1920, height: 1080 },
      ignoreHTTPSErrors: true,
      locale: 'en-US',
      timezoneId: 'America/New_York',
      geolocation: { longitude: -73.935242, latitude: 40.730610 },
      permissions: ['geolocation'],
    },
  },
],
```

### Running Specific Projects

```bash
# Run only in Chromium
npx playwright test --project=chromium

# Run in multiple browsers
npx playwright test --project=chromium --project=firefox

# List all available projects
npx playwright test --list
```

```recall
Q: How do you run Playwright tests in only Firefox?
A: Use the `--project` flag: **`npx playwright test --project=firefox`**. Projects are defined in `playwright.config.ts` and each project specifies a browser and its settings.
```

---

## The `use` Block — Shared Settings

The `use` block contains settings shared across all tests:

```typescript
use: {
  // Base URL (so you can write page.goto('/login') instead of full URL)
  baseURL: 'http://localhost:3000',

  // Browser options
  headless: true,
  viewport: { width: 1280, height: 720 },
  ignoreHTTPSErrors: true,

  // Artifacts (what to save when tests fail)
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',

  // Network
  extraHTTPHeaders: {
    'Accept-Language': 'en-US',
  },

  // Authentication state (reuse login across tests)
  storageState: 'playwright/.auth/user.json',
},
```

### Screenshots Configuration

| Value | Behavior |
|---|---|
| `'off'` | No screenshots |
| `'on'` | Screenshot after every test |
| `'only-on-failure'` | Screenshot only when a test fails |

```typescript
use: {
  screenshot: 'only-on-failure',
},
```

### Video Recording

| Value | Behavior |
|---|---|
| `'off'` | No videos |
| `'on'` | Record every test |
| `'retain-on-failure'` | Record all but only keep videos of failures |
| `'on-first-retry'` | Record only on the first retry |

```typescript
use: {
  video: 'retain-on-failure',
},
```

### Trace Configuration

Traces capture a complete timeline of your test: screenshots, DOM snapshots, network requests, and console logs.

| Value | Behavior |
|---|---|
| `'off'` | No traces |
| `'on'` | Trace every test |
| `'retain-on-failure'` | Trace all but only keep failures |
| `'on-first-retry'` | Trace on the first retry of a failed test |

```typescript
use: {
  trace: 'on-first-retry',
},
```

---

## Reporters

Reporters determine how test results are displayed.

### Built-in Reporters

```typescript
// Single reporter
reporter: 'html',

// Multiple reporters
reporter: [
  ['html', { open: 'never' }],           // HTML report
  ['junit', { outputFile: 'results.xml' }], // JUnit XML (for CI)
  ['list'],                                // Console output
  ['json', { outputFile: 'results.json' }], // JSON report
],
```

| Reporter | Output | Best For |
|---|---|---|
| `'list'` | Console output (one line per test) | Local development |
| `'dot'` | Minimal dots (. for pass, F for fail) | CI environments |
| `'line'` | Single-line progress | CI environments |
| `'html'` | Interactive HTML report | Detailed analysis |
| `'json'` | JSON file | Custom tooling |
| `'junit'` | JUnit XML file | CI systems (Jenkins, etc.) |

### Viewing the HTML Report

```bash
# After running tests
npx playwright show-report

# Specify a custom output directory
reporter: [['html', { outputFolder: 'my-report' }]],
```

The HTML report shows:
- Pass/fail status for each test
- Duration of each test
- Screenshots and traces for failures
- Filter by browser, status, duration
- Search for specific tests

```recall
Q: How do you configure Playwright to capture screenshots only when tests fail?
A: In `playwright.config.ts`, set **`screenshot: 'only-on-failure'`** in the `use` block:
```typescript
use: {
  screenshot: 'only-on-failure',
}
```
Other options are `'off'`, `'on'` (every test), and you can also configure it per-project.
```

---

## The Trace Viewer

The Trace Viewer is Playwright's most powerful debugging tool. It records everything that happens during a test:

- **Screenshots** at every step
- **DOM snapshots** (inspect any element at any point in time)
- **Network requests** (see every API call)
- **Console logs** (browser console output)
- **Action log** (timeline of every action Playwright performed)

### Opening the Trace Viewer

```bash
# Open a trace file
npx playwright show-trace trace.zip

# Traces are stored in test-results/ directory by default
npx playwright show-trace test-results/test-name/trace.zip
```

### The Trace Viewer Interface

The Trace Viewer has these panels:

1. **Timeline** (top): Visual timeline of the test with screenshots
2. **Actions** (left): List of every action (goto, click, fill, expect)
3. **Source** (center): The test source code with the current line highlighted
4. **Snapshots** (center): DOM snapshot at the selected action (Before/After tabs)
5. **Network** (bottom): All network requests
6. **Console** (bottom): Browser console output

### Configuring Trace for Debugging

For local debugging, temporarily enable full tracing:

```typescript
use: {
  trace: 'on',  // Record trace for every test
},
```

Then after running tests:
```bash
npx playwright show-trace test-results/path-to-trace/trace.zip
```

---

## Web Server Configuration

You can tell Playwright to start your application before running tests:

```typescript
export default defineConfig({
  webServer: {
    command: 'npm run dev',       // Command to start the server
    url: 'http://localhost:3000', // URL to wait for
    reuseExistingServer: !process.env.CI,  // Don't restart if already running
    timeout: 120 * 1000,         // Wait up to 2 minutes for server to start
  },
});
```

This is extremely useful for CI/CD -- Playwright will:
1. Start your dev server
2. Wait until it is ready
3. Run the tests
4. Stop the server when done

---

## A Production-Ready Configuration

Here is a complete configuration file you might use in a real project:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: process.env.CI
    ? [['junit', { outputFile: 'test-results/junit.xml' }], ['html', { open: 'never' }]]
    : [['html', { open: 'on-failure' }]],

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],

  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

```recall
Q: What does the `webServer` option in playwright.config.ts do?
A: The `webServer` option tells Playwright to **automatically start your application server** before running tests and wait until it is ready. It takes a `command` (e.g., `npm run dev`), a `url` to check for readiness, and a `timeout`. In CI, it starts the server fresh; locally, it can `reuseExistingServer` if one is already running.
```

---

## Common Interview Questions

### Q: How do you configure Playwright to run tests in multiple browsers?
**A:** In `playwright.config.ts`, define multiple projects in the `projects` array. Each project specifies a browser using the `devices` preset (e.g., `devices['Desktop Chrome']`, `devices['Desktop Firefox']`, `devices['Desktop Safari']`). When you run `npx playwright test`, it automatically tests in all configured browsers.

### Q: What is the difference between `timeout` and `expect.timeout`?
**A:** `timeout` is the maximum time allowed for an entire test (default 30s). `expect.timeout` is the maximum time Playwright will retry an assertion before failing it (default 5s). For example, `expect(locator).toBeVisible()` will keep checking for 5 seconds before declaring the element is not visible.

### Q: How do you handle retries for flaky tests?
**A:** Set `retries: 2` in the config to retry failed tests up to 2 times. In CI, you typically set retries higher than in local development: `retries: process.env.CI ? 2 : 0`. Tests that pass on retry are marked as "flaky" in reports. However, retries are a band-aid; the real fix is to investigate and fix the root cause of flakiness.

---

## Key Takeaways

1. **`playwright.config.ts`** is the single source of truth for all test configuration
2. **Projects** define which browsers to test in -- use device presets for consistency
3. **Timeouts** have a hierarchy: global > test > assertion > action > navigation
4. **Retries** help with flaky tests but should not be a permanent solution
5. **Reporters** can be combined -- use HTML locally and JUnit in CI
6. **Screenshots and traces** should be configured to capture on failure for debugging
7. **The `webServer` option** can start your app automatically before tests run
8. **The Trace Viewer** is the most powerful debugging tool in Playwright
