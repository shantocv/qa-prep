# Selectors and Actions in Playwright

**Main:** true

---

## Why Selectors Matter

A **selector** (also called a **locator** in Playwright) is how you tell Playwright which element on the page you want to interact with. Think of it like giving directions:

- Bad direction: "Go to the building" (which building?)
- Good direction: "Go to the red building on the corner of 5th and Main" (specific!)

The same applies to selectors. A bad selector breaks when the page changes. A good selector is **resilient** and finds the right element even when developers rearrange the page.

> **Interview Gold:** Playwright recommends "user-facing" selectors (getByRole, getByText, getByLabel) over CSS/XPath because they mimic how a real user finds elements on the page.

---

## Playwright Locator Strategies

Playwright provides multiple ways to find elements. Here they are, ranked from **most recommended** to **least recommended**:

### Tier 1: User-Facing Locators (Best Practice)

These find elements the way a real user would -- by visible text, role, or label.

#### 1. `getByRole()` — The Gold Standard

Finds elements by their **ARIA role** (button, link, heading, textbox, checkbox, etc.).

```typescript
// Find a button with the text "Submit"
page.getByRole('button', { name: 'Submit' })

// Find a link with the text "Sign In"
page.getByRole('link', { name: 'Sign In' })

// Find a heading with specific text
page.getByRole('heading', { name: 'Welcome' })

// Find a textbox (input field)
page.getByRole('textbox', { name: 'Email' })

// Find a checkbox
page.getByRole('checkbox', { name: 'Remember me' })

// Find a navigation element
page.getByRole('navigation')

// Case-insensitive matching with regex
page.getByRole('button', { name: /submit/i })
```

**Common ARIA Roles:**

| Role | HTML Elements |
|---|---|
| `button` | `<button>`, `<input type="submit">` |
| `link` | `<a href="...">` |
| `heading` | `<h1>` through `<h6>` |
| `textbox` | `<input type="text">`, `<textarea>` |
| `checkbox` | `<input type="checkbox">` |
| `radio` | `<input type="radio">` |
| `combobox` | `<select>` |
| `list` | `<ul>`, `<ol>` |
| `listitem` | `<li>` |
| `navigation` | `<nav>` |
| `img` | `<img>` |
| `dialog` | `<dialog>`, elements with `role="dialog"` |

#### 2. `getByText()` — Find by Visible Text

```typescript
// Exact text match
page.getByText('Welcome to our website')

// Partial text match (substring)
page.getByText('Welcome', { exact: false })

// Regex match (case-insensitive)
page.getByText(/welcome/i)

// Find a paragraph containing specific text
page.getByText('Your order has been placed')
```

#### 3. `getByLabel()` — Find Form Fields by Their Label

```typescript
// For: <label>Email</label><input type="text">
page.getByLabel('Email')

// For: <label>Password</label><input type="password">
page.getByLabel('Password')

// For: <label for="username">Username</label><input id="username">
page.getByLabel('Username')
```

This is excellent for forms because it works exactly how screen readers (and real users) find form fields.

#### 4. `getByPlaceholder()` — Find by Placeholder Text

```typescript
// For: <input placeholder="Enter your email">
page.getByPlaceholder('Enter your email')

// Regex match
page.getByPlaceholder(/email/i)
```

#### 5. `getByAltText()` — Find Images by Alt Text

```typescript
// For: <img alt="Company Logo" src="logo.png">
page.getByAltText('Company Logo')
```

#### 6. `getByTitle()` — Find by Title Attribute

```typescript
// For: <span title="Close dialog">X</span>
page.getByTitle('Close dialog')
```

```recall
Q: What is Playwright's recommended selector strategy and why?
A: **`getByRole()`** is the most recommended because it finds elements by their ARIA role, which mimics how real users (and screen readers) interact with the page. It is **resilient to code changes** because it does not depend on CSS classes, IDs, or HTML structure — only on the element's semantic purpose.
```

### Tier 2: Test ID Locators (Good for Complex UIs)

#### 7. `getByTestId()` — Find by data-testid Attribute

When user-facing locators are not enough (e.g., multiple "Submit" buttons), use test IDs.

```html
<!-- HTML -->
<button data-testid="login-submit">Submit</button>
<button data-testid="register-submit">Submit</button>
```

```typescript
// Find by test ID
page.getByTestId('login-submit')
page.getByTestId('register-submit')
```

**When to use test IDs:**
- When there are multiple similar elements and user-facing locators are ambiguous
- When the element has no meaningful text or role
- When the UI changes frequently but test IDs remain stable

### Tier 3: CSS and XPath (Use as Last Resort)

#### 8. CSS Selectors

```typescript
// By ID
page.locator('#login-button')

// By class
page.locator('.submit-btn')

// By attribute
page.locator('[data-type="primary"]')

// By tag and class
page.locator('button.primary')

// Nested selector
page.locator('.form-container input[type="email"]')

// nth-child
page.locator('ul > li:nth-child(3)')
```

#### 9. XPath Selectors

```typescript
// By text content
page.locator('xpath=//button[text()="Submit"]')

// By attribute
page.locator('xpath=//input[@id="email"]')

// By partial text
page.locator('xpath=//a[contains(text(), "Sign")]')

// By parent-child relationship
page.locator('xpath=//div[@class="form"]//input')
```

### Selector Priority Summary

| Priority | Selector | Example | Why |
|---|---|---|---|
| 1 (Best) | `getByRole` | `getByRole('button', { name: 'Submit' })` | Mirrors user behavior |
| 2 | `getByText` | `getByText('Welcome')` | Based on visible content |
| 3 | `getByLabel` | `getByLabel('Email')` | Great for form fields |
| 4 | `getByPlaceholder` | `getByPlaceholder('Enter email')` | When labels are missing |
| 5 | `getByTestId` | `getByTestId('submit-btn')` | Stable, developer-controlled |
| 6 | CSS | `locator('#login-btn')` | Fragile, tied to implementation |
| 7 (Worst) | XPath | `locator('xpath=//button')` | Complex, hard to maintain |

```recall
Q: List 5 different Playwright locator methods in order of recommendation.
A: 1. **`getByRole()`** — by ARIA role (best practice)
2. **`getByText()`** — by visible text content
3. **`getByLabel()`** — by form label text
4. **`getByPlaceholder()`** — by placeholder text
5. **`getByTestId()`** — by data-testid attribute

CSS selectors and XPath should only be used as a last resort.
```

---

## Auto-Waiting Explained

This is one of Playwright's most important features and a common interview topic.

### The Problem With Selenium

In Selenium, you often see code like this:

```java
// Selenium — BAD: manually waiting for elements
driver.get("https://example.com");
Thread.sleep(3000); // Wait 3 seconds and pray
driver.findElement(By.id("submit")).click();
```

Or the slightly better but still verbose:

```java
// Selenium — BETTER but still manual
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement button = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("submit"))
);
button.click();
```

### How Playwright Solves This

Playwright **automatically waits** for elements before performing actions. When you write:

```typescript
await page.getByRole('button', { name: 'Submit' }).click();
```

Playwright automatically:
1. Waits for the element to be **attached** to the DOM
2. Waits for the element to be **visible**
3. Waits for the element to be **stable** (not animating)
4. Waits for the element to be **enabled** (not disabled)
5. Waits for the element to **receive events** (not covered by another element)
6. Then performs the click

All of this happens automatically with a configurable timeout (default: 30 seconds).

### Auto-Wait Checks by Action

| Action | Attached | Visible | Stable | Enabled | Receives Events |
|---|---|---|---|---|---|
| `click()` | Yes | Yes | Yes | Yes | Yes |
| `fill()` | Yes | Yes | Yes | Yes | Yes |
| `check()` | Yes | Yes | Yes | Yes | Yes |
| `textContent()` | Yes | - | - | - | - |
| `isVisible()` | Yes | - | - | - | - |
| `count()` | - | - | - | - | - |

```recall
Q: What is auto-waiting in Playwright and why does it reduce test flakiness?
A: **Auto-waiting** means Playwright automatically waits for elements to be attached, visible, stable, enabled, and ready to receive events before performing any action. This eliminates the need for manual sleeps or explicit waits, which are the **#1 cause of flaky tests** in Selenium.
```

---

## Performing Actions

### Clicking

```typescript
// Basic click
await page.getByRole('button', { name: 'Submit' }).click();

// Double click
await page.getByText('Select All').dblclick();

// Right click (context menu)
await page.getByText('File').click({ button: 'right' });

// Shift + Click (for multi-select)
await page.getByText('Item 1').click({ modifiers: ['Shift'] });

// Click at specific position within the element
await page.getByRole('img').click({ position: { x: 10, y: 20 } });

// Force click (skip auto-wait checks — use only when necessary)
await page.getByRole('button').click({ force: true });
```

### Filling Text (Typing)

```typescript
// Fill a text field (clears existing text first)
await page.getByLabel('Email').fill('user@example.com');

// Fill a password field
await page.getByLabel('Password').fill('MyP@ssw0rd');

// Type character by character (simulates real typing, triggers key events)
await page.getByLabel('Search').pressSequentially('Playwright', { delay: 100 });

// Clear a field
await page.getByLabel('Email').clear();
```

**Important difference:**
- `fill()` — Sets the value instantly (like pasting). Good for most cases.
- `pressSequentially()` — Types one character at a time. Use when the app needs individual key events (like autocomplete).

### Checking and Unchecking

```typescript
// Check a checkbox
await page.getByRole('checkbox', { name: 'Remember me' }).check();

// Uncheck a checkbox
await page.getByRole('checkbox', { name: 'Newsletter' }).uncheck();

// Toggle a checkbox (check if unchecked, uncheck if checked)
await page.getByRole('checkbox').click();

// Check a radio button
await page.getByRole('radio', { name: 'Express Shipping' }).check();
```

### Selecting from Dropdowns

```typescript
// Select by visible text
await page.getByLabel('Country').selectOption('India');

// Select by value attribute
await page.getByLabel('Country').selectOption({ value: 'IN' });

// Select by label
await page.getByLabel('Country').selectOption({ label: 'India' });

// Select multiple options (for multi-select dropdowns)
await page.getByLabel('Skills').selectOption(['JavaScript', 'TypeScript']);
```

### Keyboard Actions

```typescript
// Press a single key
await page.keyboard.press('Enter');
await page.keyboard.press('Tab');
await page.keyboard.press('Escape');

// Press a key combination
await page.keyboard.press('Control+A');  // Select all
await page.keyboard.press('Control+C');  // Copy
await page.keyboard.press('Control+V');  // Paste

// Press key on a specific element
await page.getByLabel('Search').press('Enter');
```

### Hovering and Dragging

```typescript
// Hover over an element (for dropdown menus, tooltips)
await page.getByText('Menu').hover();

// Drag and drop
await page.getByText('Drag me').dragTo(page.getByText('Drop here'));
```

### File Upload

```typescript
// Upload a file
await page.getByLabel('Upload').setInputFiles('/path/to/file.pdf');

// Upload multiple files
await page.getByLabel('Upload').setInputFiles([
  '/path/to/file1.pdf',
  '/path/to/file2.jpg'
]);

// Clear file selection
await page.getByLabel('Upload').setInputFiles([]);
```

---

## Assertions with `expect()`

Assertions verify that the page is in the expected state. If an assertion fails, the test fails.

### Page Assertions

```typescript
// Page title
await expect(page).toHaveTitle('My Website');
await expect(page).toHaveTitle(/My Website/);  // Regex

// Page URL
await expect(page).toHaveURL('https://example.com/dashboard');
await expect(page).toHaveURL(/dashboard/);  // Regex
```

### Element Assertions

```typescript
// Visibility
await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
await expect(page.getByText('Error')).not.toBeVisible();  // NOT visible

// Text content
await expect(page.getByRole('heading')).toHaveText('Welcome');
await expect(page.getByRole('heading')).toContainText('Welcome');

// Element count
await expect(page.getByRole('listitem')).toHaveCount(5);

// Enabled/Disabled
await expect(page.getByRole('button')).toBeEnabled();
await expect(page.getByRole('button')).toBeDisabled();

// Checked (checkboxes, radio buttons)
await expect(page.getByRole('checkbox')).toBeChecked();
await expect(page.getByRole('checkbox')).not.toBeChecked();

// Input value
await expect(page.getByLabel('Email')).toHaveValue('user@example.com');

// CSS class
await expect(page.getByRole('button')).toHaveClass(/active/);

// Attribute
await expect(page.getByRole('link')).toHaveAttribute('href', '/about');
```

### Assertion Table

| Assertion | What It Checks |
|---|---|
| `toBeVisible()` | Element is visible on page |
| `toBeHidden()` | Element is not visible |
| `toBeEnabled()` | Element is not disabled |
| `toBeDisabled()` | Element is disabled |
| `toBeChecked()` | Checkbox/radio is checked |
| `toHaveText('...')` | Element has exact text |
| `toContainText('...')` | Element contains text |
| `toHaveValue('...')` | Input has specific value |
| `toHaveCount(n)` | Number of matching elements |
| `toHaveAttribute(name, value)` | Element has attribute |
| `toHaveClass('...')` | Element has CSS class |
| `toHaveURL('...')` | Page URL matches |
| `toHaveTitle('...')` | Page title matches |

### The `not` Modifier

Negate any assertion with `.not`:

```typescript
await expect(page.getByText('Error')).not.toBeVisible();
await expect(page.getByRole('button')).not.toBeDisabled();
await expect(page.getByRole('listitem')).not.toHaveCount(0);
```

```recall
Q: What is the difference between `fill()` and `pressSequentially()` in Playwright?
A: **`fill()`** sets the input value instantly (like pasting text) — it is fast and works for most scenarios. **`pressSequentially()`** types each character one at a time, firing individual keyboard events — use it when the application depends on key events (e.g., autocomplete, real-time search).
```

---

## Chaining Locators (Filtering)

Sometimes you need to narrow down your search:

```typescript
// Find a button inside a specific form
page.locator('.login-form').getByRole('button', { name: 'Submit' })

// Find a list item containing specific text
page.getByRole('listitem').filter({ hasText: 'Milk' })

// Find a row that has a specific cell
page.getByRole('row').filter({ has: page.getByRole('cell', { name: 'John' }) })

// Chain multiple filters
page.getByRole('listitem')
  .filter({ hasText: 'Product' })
  .filter({ has: page.getByRole('button', { name: 'Add to Cart' }) })
```

---

## Complete Example: Testing a Login Form

Here is a full, realistic test that combines selectors, actions, and assertions:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://myapp.com/login');
  });

  test('successful login redirects to dashboard', async ({ page }) => {
    // Fill in credentials
    await page.getByLabel('Email').fill('admin@company.com');
    await page.getByLabel('Password').fill('SecurePass123');

    // Click the login button
    await page.getByRole('button', { name: 'Log In' }).click();

    // Verify redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await page.getByLabel('Email').fill('wrong@example.com');
    await page.getByLabel('Password').fill('WrongPassword');
    await page.getByRole('button', { name: 'Log In' }).click();

    // Verify error message
    await expect(page.getByText('Invalid email or password')).toBeVisible();

    // Verify we are still on the login page
    await expect(page).toHaveURL(/.*login/);
  });

  test('shows validation for empty fields', async ({ page }) => {
    // Click login without filling anything
    await page.getByRole('button', { name: 'Log In' }).click();

    // Verify validation messages
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('password field masks input', async ({ page }) => {
    const passwordField = page.getByLabel('Password');
    await passwordField.fill('MySecret');

    // Verify the input type is "password" (masked)
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

});
```

```recall
Q: Write a Playwright assertion to verify a page redirected to a URL containing "dashboard".
A: ```typescript
await expect(page).toHaveURL(/.*dashboard/);
```
You can also use an exact URL: `await expect(page).toHaveURL('https://myapp.com/dashboard');`
```

---

## Common Interview Questions

### Q: What are the recommended selector strategies in Playwright?
**A:** Playwright recommends user-facing locators in this order: `getByRole()` (best), `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByAltText()`, `getByTitle()`. Use `getByTestId()` when user-facing locators are ambiguous. CSS and XPath selectors should be a last resort.

### Q: How does Playwright handle dynamic elements that load asynchronously?
**A:** Playwright's auto-waiting mechanism handles this automatically. When you call an action like `click()` or `fill()`, Playwright waits up to the configured timeout for the element to be attached, visible, stable, and enabled before performing the action. No explicit waits are needed.

### Q: What is the difference between `toHaveText()` and `toContainText()`?
**A:** `toHaveText('Hello World')` asserts the element's text matches exactly. `toContainText('Hello')` asserts the element's text contains the substring. Use `toContainText()` when you only care about a part of the text.

---

## Key Takeaways

1. **Prefer user-facing locators**: `getByRole` > `getByText` > `getByLabel` > CSS > XPath
2. **Auto-waiting is built-in**: No need for explicit waits or sleeps
3. **`fill()` vs `pressSequentially()`**: Use `fill()` by default, `pressSequentially()` when key events matter
4. **Assertions auto-retry**: `expect()` retries until the assertion passes or times out
5. **Chain locators to narrow down**: Use `.filter()` and parent-child relationships
6. **`test.describe`** groups related tests; **`beforeEach`** runs setup before each test
