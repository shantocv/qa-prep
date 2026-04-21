# Debugging and Reporting in Playwright

---

## Why Debugging Matters

When a test fails, you need to figure out **why** it failed. Did the element not load? Did the page navigate to the wrong URL? Was there a JavaScript error? Playwright provides world-class debugging tools that make this process fast and painless.

---

## The Trace Viewer — Your Best Friend

The Trace Viewer is like a **time-travel debugger** for your tests. It records everything that happens during a test and lets you step through it frame by frame.

### What a Trace Contains

| Information | Description |
|---|---|
| Screenshots | A screenshot at every action (before and after) |
| DOM Snapshots | The full HTML of the page at every step |
| Network Requests | Every HTTP request and response |
| Console Logs | Everything printed to the browser console |
| Action Timeline | A chronological list of every Playwright action |
| Source Code | Your test code with the current line highlighted |

### Enabling Traces

In `playwright.config.ts`:

```typescript
use: {
  // Record trace on first retry of a failed test (recommended)
  trace: 'on-first-retry',

  // Other options:
  // trace: 'on',              // Record every test (generates large files)
  // trace: 'retain-on-failure', // Record all, keep only failures
  // trace: 'off',             // No traces
},
```

### Viewing a Trace

After running tests with traces enabled:

```bash
# Open the last test run's trace
npx playwright show-trace test-results/test-name-chromium/trace.zip

# Or open the HTML report and click on a failed test — traces are embedded
npx playwright show-report
```

### Trace Viewer Panels

The Trace Viewer has five main areas:

**1. Timeline (top bar)**
- Visual filmstrip of screenshots taken at each action
- Click any screenshot to jump to that point in time
- Red marks indicate failed actions

**2. Actions Panel (left side)**
- Chronological list of every action: `page.goto()`, `locator.click()`, `expect()`
- Each action shows its duration
- Failed actions are highlighted in red
- Click an action to see its details

**3. Source Tab (center)**
- Shows your test source code
- Highlights the line corresponding to the selected action
- Helps you understand exactly which line of code failed

**4. Snapshot Tabs (center) — Before / After / Action**
- **Before**: DOM snapshot right before the action
- **After**: DOM snapshot right after the action
- **Action**: Shows the element being acted upon (highlighted)
- You can hover over elements in the snapshot to see their selectors

**5. Network Tab (bottom)**
- All HTTP requests made during the test
- Request/response headers and bodies
- Timing information
- Filter by type (XHR, fetch, images, etc.)

**6. Console Tab (bottom)**
- Browser console output (log, warn, error)
- Useful for finding JavaScript errors

```recall
Q: What information does the Playwright Trace Viewer show?
A: The Trace Viewer shows: **screenshots** at every action, **DOM snapshots** (inspectable HTML), **network requests** and responses, **console logs**, an **action timeline** (chronological list of every Playwright command), and your **test source code** with the failing line highlighted.
```

---

## Playwright Inspector

The Playwright Inspector is an **interactive debugging tool** that lets you step through your test one action at a time, like a debugger in an IDE.

### Launching the Inspector

```bash
# Run tests with the inspector
npx playwright test --debug

# Debug a specific test file
npx playwright test tests/login.spec.ts --debug

# Debug a specific test by name
npx playwright test -g "login test" --debug
```

### What the Inspector Shows

When you run with `--debug`, two windows open:

1. **The browser** — showing your application
2. **The Inspector window** — showing:
   - Your test code with the current line highlighted
   - Step Over / Step Into / Resume buttons
   - A locator picker tool
   - The console for ad-hoc commands

### Using the Inspector

| Button | Action |
|---|---|
| **Resume** (Play) | Continue running until the next breakpoint |
| **Step Over** | Execute the current line and move to the next |
| **Step Into** | Step into a function call |
| **Record** | Start recording new actions |
| **Pick Locator** | Click an element to see its best locator |

### The Locator Picker

This is incredibly useful for finding the right selector:

1. Click the "Pick Locator" button in the Inspector
2. Hover over any element in the browser
3. The Inspector shows the recommended locator for that element
4. Click to copy the locator to your clipboard

### Adding Breakpoints in Code

You can also add breakpoints directly in your test code:

```typescript
test('debug this test', async ({ page }) => {
  await page.goto('/login');

  // Pause here — the Inspector will open
  await page.pause();

  await page.getByLabel('Email').fill('test@example.com');
  // Execution continues when you click Resume in the Inspector
});
```

```recall
Q: How do you debug a Playwright test step by step?
A: Use **`npx playwright test --debug`** to launch the Playwright Inspector, which opens the browser and an inspector window side by side. You can **step through** each action one at a time, use the **locator picker** to find selectors, and add **`await page.pause()`** in your code to set breakpoints.
```

---

## HTML Reporter

The HTML reporter generates a beautiful, interactive report of your test results.

### Enabling the HTML Reporter

```typescript
// playwright.config.ts
reporter: 'html',

// Or with options
reporter: [['html', { open: 'on-failure', outputFolder: 'playwright-report' }]],
```

### Viewing the Report

```bash
# Run tests
npx playwright test

# Open the report
npx playwright show-report
```

### What the Report Shows

The HTML report provides:

- **Summary page**: Total tests, passed, failed, skipped, flaky, duration
- **Test list**: Sortable and filterable by status, browser, duration
- **Test detail page**: For each test, shows:
  - Step-by-step execution with timing
  - Screenshots (if captured)
  - Traces (if captured) — click to open Trace Viewer
  - Video recordings (if captured)
  - Error messages and stack traces for failures
- **Filters**: By browser, status (passed/failed/skipped/flaky), tags

### Reporter Options

| Option | Default | Description |
|---|---|---|
| `open` | `'on-failure'` | When to auto-open: `'always'`, `'never'`, `'on-failure'` |
| `outputFolder` | `'playwright-report'` | Where to save the report |
| `host` | `'localhost'` | Host for the report server |
| `port` | `9323` | Port for the report server |

---

## Video Recording

Playwright can record a video of each test.

### Enabling Video Recording

```typescript
// playwright.config.ts
use: {
  video: 'retain-on-failure',  // Record all, keep only failure videos
},
```

### Video Options

| Value | Behavior |
|---|---|
| `'off'` | No video recording |
| `'on'` | Record every test |
| `'retain-on-failure'` | Record all, keep only failures |
| `'on-first-retry'` | Record only on first retry |

### Configuring Video Size

```typescript
use: {
  video: {
    mode: 'retain-on-failure',
    size: { width: 1280, height: 720 },
  },
},
```

### Finding Video Files

Videos are saved in the `test-results/` directory:

```
test-results/
└── login-test-chromium/
    ├── video.webm
    └── trace.zip
```

---

## CI/CD Integration

Running Playwright tests in CI (Continuous Integration) is essential for catching bugs before they reach production.

### GitHub Actions Example

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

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
          retention-days: 30
```

### Key CI Considerations

| Consideration | Recommendation |
|---|---|
| **Workers** | Use fewer workers in CI (1-2) to avoid resource issues |
| **Retries** | Enable retries (2) in CI to handle transient failures |
| **Screenshots** | Capture on failure for debugging |
| **Traces** | Capture on first retry |
| **Videos** | Retain on failure (but be aware of storage) |
| **Reports** | Upload HTML report as an artifact |
| **Browsers** | Install with `--with-deps` flag for system dependencies |

### CI Configuration Tips

```typescript
// playwright.config.ts — CI-aware configuration
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  forbidOnly: !!process.env.CI,  // Prevent test.only from running in CI

  reporter: process.env.CI
    ? [['junit', { outputFile: 'results.xml' }], ['html', { open: 'never' }]]
    : [['html']],

  use: {
    trace: process.env.CI ? 'on-first-retry' : 'off',
    screenshot: 'only-on-failure',
    video: process.env.CI ? 'retain-on-failure' : 'off',
  },
});
```

```recall
Q: What Playwright artifacts should you capture in CI/CD?
A: In CI, configure: **screenshots** on failure (`'only-on-failure'`), **traces** on first retry (`'on-first-retry'`), **videos** retained on failure (`'retain-on-failure'`), and generate **JUnit XML** reports for the CI system plus **HTML reports** uploaded as artifacts. Also set `retries: 2` and `forbidOnly: true`.
```

---

## Debugging Strategies Summary

| Problem | Tool to Use |
|---|---|
| Test fails, need to understand what happened | Trace Viewer |
| Need to step through test line by line | Playwright Inspector (`--debug`) |
| Need to find the right selector | Locator Picker (in Inspector) |
| Need to pause at a specific line | `await page.pause()` |
| Need to see all test results at a glance | HTML Reporter |
| Need to watch what happened visually | Video Recording |
| Need to check network requests | Trace Viewer (Network tab) |
| Need to check browser console errors | Trace Viewer (Console tab) |

---

## Common Interview Questions

### Q: How do you debug a failing Playwright test?
**A:** I follow a systematic approach: (1) Read the error message and stack trace, (2) Open the HTML report to see screenshots and context, (3) Open the Trace Viewer to step through every action, inspect DOM snapshots, and check network requests, (4) If needed, run the test with `--debug` to step through interactively using the Playwright Inspector, (5) Use `page.pause()` to set breakpoints at specific lines.

### Q: How do you integrate Playwright tests into a CI/CD pipeline?
**A:** In GitHub Actions (or similar), I install Node.js, install dependencies with `npm ci`, install browsers with `npx playwright install --with-deps`, run tests with `npx playwright test`, and upload the HTML report as an artifact. I configure the `playwright.config.ts` to use fewer workers, enable retries, capture screenshots/traces on failure, and generate JUnit XML reports for the CI system.

### Q: What is the difference between the Trace Viewer and the Playwright Inspector?
**A:** The Trace Viewer is a **post-mortem** tool -- you run tests, then analyze the recorded trace after the fact. The Inspector is a **live** debugging tool -- you step through the test in real-time, interacting with the browser as each action executes. The Trace Viewer is for investigation; the Inspector is for active debugging.

---

## Key Takeaways

1. **Trace Viewer is the most powerful debugging tool** — records everything for post-mortem analysis
2. **Playwright Inspector** (`--debug`) lets you step through tests in real-time
3. **`page.pause()`** is your inline breakpoint
4. **HTML Reporter** gives a comprehensive visual overview of all test results
5. **Video recording** is invaluable but generates large files; use `retain-on-failure`
6. **CI integration** requires: install browsers with `--with-deps`, fewer workers, retries, artifact upload
7. **Configure differently for CI vs local** using `process.env.CI`
