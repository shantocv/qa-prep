# Playwright Advanced Features

**Main:** true

---

## API Testing with Playwright

One of Playwright's unique advantages is that it can test APIs **without opening a browser**. This is incredibly useful because:

1. You can test your API independently
2. You can set up test data via API before running UI tests
3. You can combine API and UI tests in the same test suite

### Making API Requests

```typescript
import { test, expect } from '@playwright/test';

test('GET request - fetch users list', async ({ request }) => {
  // Send a GET request
  const response = await request.get('https://api.example.com/users');

  // Verify status code
  expect(response.status()).toBe(200);

  // Verify response body
  const body = await response.json();
  expect(body).toHaveProperty('users');
  expect(body.users.length).toBeGreaterThan(0);
});

test('POST request - create a user', async ({ request }) => {
  const response = await request.post('https://api.example.com/users', {
    data: {
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
    },
  });

  expect(response.status()).toBe(201);

  const user = await response.json();
  expect(user.name).toBe('John Doe');
  expect(user.email).toBe('john@example.com');
});

test('PUT request - update a user', async ({ request }) => {
  const response = await request.put('https://api.example.com/users/123', {
    data: {
      name: 'John Updated',
    },
  });

  expect(response.status()).toBe(200);
});

test('DELETE request - remove a user', async ({ request }) => {
  const response = await request.delete('https://api.example.com/users/123');

  expect(response.status()).toBe(204);
});
```

### API Requests with Headers and Authentication

```typescript
test('authenticated API request', async ({ request }) => {
  const response = await request.get('https://api.example.com/profile', {
    headers: {
      'Authorization': 'Bearer my-jwt-token',
      'Content-Type': 'application/json',
    },
  });

  expect(response.status()).toBe(200);
});
```

### Setting Up a Base URL for API Tests

In `playwright.config.ts`:

```typescript
use: {
  baseURL: 'https://api.example.com',
},
```

Then in tests:

```typescript
// This now goes to https://api.example.com/users
const response = await request.get('/users');
```

### Combining API and UI Tests

This is a powerful pattern: use the API to set up data, then verify via the UI.

```typescript
test('create user via API, verify in UI', async ({ request, page }) => {
  // Step 1: Create user via API
  const apiResponse = await request.post('/api/users', {
    data: { name: 'Jane Smith', email: 'jane@test.com' },
  });
  expect(apiResponse.status()).toBe(201);

  // Step 2: Verify in the UI
  await page.goto('/admin/users');
  await expect(page.getByText('Jane Smith')).toBeVisible();
  await expect(page.getByText('jane@test.com')).toBeVisible();
});
```

```recall
Q: How does Playwright support API testing?
A: Playwright provides a built-in **`request`** fixture that can make HTTP requests (GET, POST, PUT, DELETE) **without opening a browser**. You can verify status codes, response bodies, and headers. You can also combine API and UI tests — e.g., create data via API, then verify it appears correctly in the browser.
```

---

## Mocking API Responses

Mocking means **intercepting network requests** and returning fake responses. This is essential for:

- Testing the frontend when the backend is down or not ready
- Simulating error conditions (500 errors, timeouts)
- Testing with specific data without needing a real database
- Making tests faster and more reliable

### Basic Route Mocking

```typescript
test('display user data from mocked API', async ({ page }) => {
  // Intercept the API call and return fake data
  await page.route('**/api/users', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        users: [
          { id: 1, name: 'Alice', email: 'alice@test.com' },
          { id: 2, name: 'Bob', email: 'bob@test.com' },
        ],
      }),
    });
  });

  // Navigate to the page (it will use the mocked data)
  await page.goto('/users');

  // Verify the mocked data appears
  await expect(page.getByText('Alice')).toBeVisible();
  await expect(page.getByText('Bob')).toBeVisible();
});
```

### Mocking Error Responses

```typescript
test('show error message when API returns 500', async ({ page }) => {
  // Mock the API to return a server error
  await page.route('**/api/users', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Internal Server Error' }),
    });
  });

  await page.goto('/users');

  // Verify the error message is shown to the user
  await expect(page.getByText('Something went wrong')).toBeVisible();
});

test('show loading state during slow API', async ({ page }) => {
  // Mock the API with a delay
  await page.route('**/api/users', async (route) => {
    // Wait 3 seconds before responding
    await new Promise(resolve => setTimeout(resolve, 3000));
    await route.fulfill({
      status: 200,
      body: JSON.stringify({ users: [] }),
    });
  });

  await page.goto('/users');

  // Verify loading spinner is shown while waiting
  await expect(page.getByText('Loading...')).toBeVisible();
});
```

### Modifying Real Responses

Instead of completely faking the response, you can modify the real one:

```typescript
test('modify real API response', async ({ page }) => {
  await page.route('**/api/users', async (route) => {
    // Get the real response from the server
    const response = await route.fetch();
    const body = await response.json();

    // Modify the data
    body.users.push({ id: 999, name: 'Injected User', email: 'injected@test.com' });

    // Return the modified response
    await route.fulfill({
      response,
      body: JSON.stringify(body),
    });
  });

  await page.goto('/users');
  await expect(page.getByText('Injected User')).toBeVisible();
});
```

### Blocking Requests (for Performance or Isolation)

```typescript
test('block analytics and ads', async ({ page }) => {
  // Block requests to analytics and ad services
  await page.route('**/*google-analytics*', route => route.abort());
  await page.route('**/*doubleclick*', route => route.abort());

  await page.goto('/dashboard');
});
```

```recall
Q: What is API mocking in Playwright and when would you use it?
A: API mocking uses **`page.route()`** to intercept network requests and return fake responses. Use it when:
1. Backend is **not ready or down**
2. Simulating **error conditions** (500 errors, timeouts)
3. Testing with **specific data** without a real database
4. Making tests **faster and more reliable** by removing network dependency
```

---

## Visual Regression Testing

Visual regression testing compares **screenshots** of your application to detect unintended visual changes. Think of it like a "spot the difference" game, but automated.

### How It Works

1. First run: Playwright takes screenshots and saves them as "baseline" (golden) images
2. Subsequent runs: Playwright takes new screenshots and compares pixel-by-pixel
3. If there is a difference beyond a threshold, the test fails

### Taking Screenshots for Comparison

```typescript
test('homepage looks correct', async ({ page }) => {
  await page.goto('/');

  // Compare full page screenshot
  await expect(page).toHaveScreenshot('homepage.png');
});

test('login form looks correct', async ({ page }) => {
  await page.goto('/login');

  // Compare a specific element's screenshot
  const loginForm = page.getByTestId('login-form');
  await expect(loginForm).toHaveScreenshot('login-form.png');
});
```

### First Run — Creating Baselines

The first time you run these tests, they will fail because no baseline exists:

```bash
# Run tests (first run creates baselines)
npx playwright test

# Update baselines (accept current screenshots as the new baseline)
npx playwright test --update-snapshots
```

### Configuring Tolerance

Real-world UIs have minor rendering differences (anti-aliasing, fonts, etc.). Configure tolerance:

```typescript
test('homepage visual test', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveScreenshot('homepage.png', {
    // Allow 0.2% of pixels to differ
    maxDiffPixelRatio: 0.002,

    // Or allow up to 100 pixels to differ
    maxDiffPixels: 100,

    // Threshold for individual pixel color difference (0-1)
    threshold: 0.2,
  });
});
```

### Masking Dynamic Content

Some elements change every time (timestamps, ads, animations). Mask them:

```typescript
test('dashboard visual test', async ({ page }) => {
  await page.goto('/dashboard');

  await expect(page).toHaveScreenshot('dashboard.png', {
    // Mask dynamic elements
    mask: [
      page.getByTestId('current-time'),
      page.getByTestId('live-counter'),
    ],
  });
});
```

---

## Parallel Execution

By default, Playwright runs test files in parallel.

### How Parallel Execution Works

```
Worker 1: login.spec.ts      (5 tests)
Worker 2: dashboard.spec.ts  (8 tests)
Worker 3: settings.spec.ts   (3 tests)
Worker 4: users.spec.ts      (6 tests)
```

Each worker gets its own browser instance, so tests are completely isolated.

### Configuring Parallelism

```typescript
// playwright.config.ts
export default defineConfig({
  // Run test files in parallel
  fullyParallel: true,

  // Number of workers
  workers: 4,
});
```

### Serial Execution (When Needed)

Sometimes tests must run in order (e.g., create user, then update user, then delete user):

```typescript
test.describe.configure({ mode: 'serial' });

test.describe('User CRUD', () => {
  test('create user', async ({ page }) => {
    // This runs first
  });

  test('update user', async ({ page }) => {
    // This runs second
  });

  test('delete user', async ({ page }) => {
    // This runs third
  });
});
```

---

## Test Hooks

Hooks let you run setup and teardown code around your tests.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Dashboard Tests', () => {

  // Runs ONCE before ALL tests in this describe block
  test.beforeAll(async () => {
    console.log('Setting up test data...');
    // e.g., seed database, create test users via API
  });

  // Runs BEFORE EACH test
  test.beforeEach(async ({ page }) => {
    // Common setup: navigate to the page
    await page.goto('/dashboard');
  });

  // Runs AFTER EACH test
  test.afterEach(async ({ page }) => {
    // Cleanup: log out, clear state
    console.log('Test completed');
  });

  // Runs ONCE after ALL tests in this describe block
  test.afterAll(async () => {
    console.log('Cleaning up test data...');
    // e.g., delete test users, reset database
  });

  test('shows welcome message', async ({ page }) => {
    await expect(page.getByText('Welcome')).toBeVisible();
  });

  test('shows statistics', async ({ page }) => {
    await expect(page.getByTestId('stats')).toBeVisible();
  });
});
```

### Hook Execution Order

```
beforeAll       (once)
  beforeEach    (before test 1)
    Test 1
  afterEach     (after test 1)
  beforeEach    (before test 2)
    Test 2
  afterEach     (after test 2)
afterAll        (once)
```

```recall
Q: What is the difference between `beforeAll` and `beforeEach` in Playwright?
A: **`beforeAll`** runs **once** before all tests in a `describe` block — use it for expensive one-time setup like seeding a database. **`beforeEach`** runs **before every single test** — use it for per-test setup like navigating to a page or resetting state.
```

---

## Test Organization

### `test.describe` — Grouping Tests

```typescript
test.describe('Login Feature', () => {
  test.describe('Valid Credentials', () => {
    test('admin can login', async ({ page }) => { /* ... */ });
    test('regular user can login', async ({ page }) => { /* ... */ });
  });

  test.describe('Invalid Credentials', () => {
    test('wrong password shows error', async ({ page }) => { /* ... */ });
    test('non-existent email shows error', async ({ page }) => { /* ... */ });
  });
});
```

### `test.skip` — Skipping Tests

```typescript
// Skip a single test
test.skip('broken feature', async ({ page }) => {
  // This test will not run
});

// Conditional skip
test('admin feature', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox', 'This feature is not supported in Firefox');
  // Test code here
});
```

### `test.only` — Running a Single Test

```typescript
// Only this test will run (great for debugging)
test.only('the test I am debugging', async ({ page }) => {
  // Only this one runs
});
```

**Warning:** Never commit `test.only` to your repository! Configure `forbidOnly: true` in CI to catch this.

### Tagging Tests

```typescript
// Tag tests for selective execution
test('login @smoke', async ({ page }) => { /* ... */ });
test('complex workflow @regression', async ({ page }) => { /* ... */ });

// Run only smoke tests
// npx playwright test --grep @smoke

// Run everything except regression
// npx playwright test --grep-invert @regression
```

```recall
Q: How do you run only smoke tests in Playwright?
A: Tag your tests with a label like `@smoke` in the test name, then run: **`npx playwright test --grep @smoke`**. To exclude tests, use `--grep-invert`. You can also use `test.describe` blocks to organize tests by category.
```

---

## Common Interview Questions

### Q: How does Playwright handle API mocking?
**A:** Playwright uses `page.route()` to intercept network requests. You can return fake responses (`route.fulfill()`), modify real responses (`route.fetch()` then `route.fulfill()`), or block requests entirely (`route.abort()`). This isolates frontend tests from backend dependencies.

### Q: What is visual regression testing?
**A:** Visual regression testing compares current screenshots against previously saved baseline images to detect unintended visual changes. Playwright supports this with `toHaveScreenshot()`. You can configure pixel tolerance, mask dynamic elements, and compare full pages or specific elements.

### Q: How do you handle test data in Playwright?
**A:** Multiple strategies: (1) Use `beforeAll` to set up shared test data via API calls, (2) Use `beforeEach` for per-test data that might be modified, (3) Use API mocking to avoid needing real data, (4) Use fixtures to provide data, (5) Use CSV/JSON files for data-driven tests.

---

## Key Takeaways

1. **Playwright does API testing** -- no extra tools needed (built-in `request` fixture)
2. **Mocking isolates tests** -- `page.route()` intercepts and fakes network responses
3. **Visual regression catches UI bugs** -- pixel-by-pixel screenshot comparison
4. **Parallel execution is the default** -- each worker gets its own browser
5. **Hooks provide structure** -- `beforeAll`/`beforeEach`/`afterEach`/`afterAll`
6. **Tag tests** with `@smoke`, `@regression` for selective execution
7. **Never commit `test.only`** -- use `forbidOnly: true` in CI
