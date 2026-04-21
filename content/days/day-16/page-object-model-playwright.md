# Page Object Model in Playwright

**Main:** true

---

## What is the Page Object Model (POM)?

The Page Object Model is a **design pattern** used in test automation where you create a separate class for each page (or major component) of your application. Each class contains:

- **Locators** for all elements on that page
- **Methods** for all actions you can perform on that page

Think of it like a TV remote control. You do not need to know the electronics inside the TV. You just press "Volume Up" and it works. Similarly, your test does not need to know the CSS selectors or element details. It just calls `loginPage.login('user', 'pass')` and it works.

### Why Use POM?

| Without POM | With POM |
|---|---|
| Selectors scattered across test files | Selectors in one place per page |
| Duplicate code everywhere | Reusable methods |
| Change one selector, fix 50 tests | Change one selector, fix one place |
| Hard to read tests | Tests read like English |
| Difficult to maintain | Easy to maintain |

**The #1 interview reason:** When the UI changes (and it always does), you only update the Page Object, not every single test.

```recall
Q: What is the Page Object Model and why is it important?
A: The Page Object Model (POM) is a design pattern where each page of the application is represented by a **separate class** containing all locators and action methods for that page. It is important because:
1. **Maintainability** — UI changes require updates in only one place
2. **Reusability** — methods are shared across many tests
3. **Readability** — tests read like business actions, not CSS selectors
```

---

## Creating Page Objects in Playwright

### Step 1: Create the Directory Structure

```
tests/
├── pages/                    # Page Object classes
│   ├── login.page.ts
│   ├── dashboard.page.ts
│   └── base.page.ts
├── tests/                    # Test files
│   ├── login.spec.ts
│   └── dashboard.spec.ts
└── fixtures/
    └── test-fixtures.ts      # Custom fixtures
```

### Step 2: Create a Base Page (Optional but Recommended)

The BasePage contains methods common to all pages (like navigation, waiting, etc.):

```typescript
// tests/pages/base.page.ts
import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a URL path
  async navigate(path: string) {
    await this.page.goto(path);
  }

  // Get the current page URL
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  // Get the page title
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  // Wait for a specific URL pattern
  async waitForURL(urlPattern: string | RegExp) {
    await this.page.waitForURL(urlPattern);
  }

  // Take a screenshot
  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
```

### Step 3: Create the Login Page Object

```typescript
// tests/pages/login.page.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  // --- Locators ---
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly signUpLink: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);

    // Define all locators in the constructor
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.errorMessage = page.getByRole('alert');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: 'Remember me' });
    this.signUpLink = page.getByRole('link', { name: 'Sign up' });
    this.pageHeading = page.getByRole('heading', { name: 'Log In' });
  }

  // --- Actions ---

  // Navigate to the login page
  async goto() {
    await this.navigate('/login');
  }

  // Perform login with email and password
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Login with "Remember Me" checked
  async loginWithRememberMe(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.rememberMeCheckbox.check();
    await this.loginButton.click();
  }

  // Get the error message text
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  // Click the "Forgot Password" link
  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  // Click the "Sign Up" link
  async clickSignUp() {
    await this.signUpLink.click();
  }

  // --- Assertions (convenience methods) ---

  async expectPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async expectErrorVisible(message?: string) {
    await expect(this.errorMessage).toBeVisible();
    if (message) {
      await expect(this.errorMessage).toContainText(message);
    }
  }

  async expectNoError() {
    await expect(this.errorMessage).not.toBeVisible();
  }
}
```

### Step 4: Create the Dashboard Page Object

```typescript
// tests/pages/dashboard.page.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  // --- Locators ---
  readonly welcomeMessage: Locator;
  readonly userName: Locator;
  readonly logoutButton: Locator;
  readonly sidebarNav: Locator;
  readonly statsCards: Locator;
  readonly recentActivity: Locator;

  constructor(page: Page) {
    super(page);

    this.welcomeMessage = page.getByRole('heading', { name: /Welcome/i });
    this.userName = page.getByTestId('user-name');
    this.logoutButton = page.getByRole('button', { name: 'Log Out' });
    this.sidebarNav = page.getByRole('navigation');
    this.statsCards = page.getByTestId('stats-card');
    this.recentActivity = page.getByTestId('recent-activity');
  }

  // --- Actions ---

  async goto() {
    await this.navigate('/dashboard');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async getUserName(): Promise<string> {
    return await this.userName.textContent() || '';
  }

  async getStatsCardCount(): Promise<number> {
    return await this.statsCards.count();
  }

  async navigateToSection(sectionName: string) {
    await this.sidebarNav.getByRole('link', { name: sectionName }).click();
  }

  // --- Assertions ---

  async expectDashboardLoaded() {
    await expect(this.welcomeMessage).toBeVisible();
    await expect(this.sidebarNav).toBeVisible();
  }

  async expectUserName(name: string) {
    await expect(this.userName).toHaveText(name);
  }
}
```

```recall
Q: In POM, where should locators be defined — in the test file or the page class?
A: Locators should **always be defined in the page class**, typically as readonly properties in the constructor. This way, if a selector changes, you only update it in **one place** (the page class) rather than across dozens of test files.
```

---

## Using Page Objects in Tests

### Step 5: Write Tests Using Page Objects

```typescript
// tests/tests/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';

test.describe('Login Feature', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.goto();
  });

  test('successful login redirects to dashboard', async ({ page }) => {
    // Action
    await loginPage.login('admin@company.com', 'SecurePass123');

    // Assertion
    await dashboardPage.expectDashboardLoaded();
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('invalid credentials show error message', async () => {
    await loginPage.login('wrong@email.com', 'WrongPass');

    await loginPage.expectErrorVisible('Invalid email or password');
  });

  test('empty fields show validation errors', async () => {
    await loginPage.login('', '');

    await loginPage.expectErrorVisible();
  });

  test('forgot password link navigates correctly', async ({ page }) => {
    await loginPage.clickForgotPassword();

    await expect(page).toHaveURL(/.*forgot-password/);
  });

  test('login with remember me', async ({ page }) => {
    await loginPage.loginWithRememberMe('admin@company.com', 'SecurePass123');

    await dashboardPage.expectDashboardLoaded();
  });
});
```

Notice how **clean and readable** the tests are! No CSS selectors, no implementation details -- just business actions and verifications.

---

## Custom Fixtures

Fixtures are Playwright's way of providing **shared setup** to your tests. Instead of creating page objects in `beforeEach`, you can create custom fixtures.

### Step 6: Create Custom Fixtures

```typescript
// tests/fixtures/test-fixtures.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';

// Declare the types of your custom fixtures
type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

// Extend the base test with custom fixtures
export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },
});

// Re-export expect for convenience
export { expect } from '@playwright/test';
```

### Step 7: Use Fixtures in Tests

```typescript
// tests/tests/login.spec.ts
import { test, expect } from '../fixtures/test-fixtures';

// Now loginPage and dashboardPage are available automatically!
test.describe('Login Feature', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('successful login', async ({ loginPage, dashboardPage, page }) => {
    await loginPage.login('admin@company.com', 'SecurePass123');
    await dashboardPage.expectDashboardLoaded();
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('invalid credentials', async ({ loginPage }) => {
    await loginPage.login('wrong@email.com', 'WrongPass');
    await loginPage.expectErrorVisible('Invalid email or password');
  });
});
```

**Benefits of fixtures:**
- No manual page object creation in every test
- Playwright manages the lifecycle (creation and cleanup)
- Fixtures are lazy -- they are only created when a test actually uses them
- You can compose fixtures (one fixture can depend on another)

```recall
Q: What are Playwright fixtures and how do they help with POM?
A: Fixtures are Playwright's mechanism for providing **shared setup and teardown** to tests. You create custom fixtures using `base.extend()` that automatically instantiate page objects. Benefits:
1. **No manual setup** — page objects are created automatically when a test requests them
2. **Lazy loading** — fixtures are only created when actually used
3. **Clean tests** — test functions just declare what they need as parameters
```

---

## Advanced POM Patterns

### Composing Page Objects

Sometimes a page has distinct sections. You can create component-level page objects:

```typescript
// A Header component used across multiple pages
export class HeaderComponent {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly userMenu: Locator;
  readonly notificationBell: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('searchbox');
    this.userMenu = page.getByTestId('user-menu');
    this.notificationBell = page.getByTestId('notifications');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async openUserMenu() {
    await this.userMenu.click();
  }
}

// DashboardPage uses the HeaderComponent
export class DashboardPage extends BasePage {
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }
}

// In tests:
test('search from dashboard', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.header.search('users');
});
```

### Page Objects That Return Other Page Objects

When clicking a link navigates to a new page, the method can return the next page object:

```typescript
export class LoginPage extends BasePage {
  async loginAndNavigate(email: string, password: string): Promise<DashboardPage> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL(/.*dashboard/);
    return new DashboardPage(this.page);
  }
}

// In tests:
test('login flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  // login returns the dashboard page object
  const dashboard = await loginPage.loginAndNavigate('admin@test.com', 'pass');
  await dashboard.expectDashboardLoaded();
});
```

---

## POM Best Practices

1. **One class per page** (or per major component)
2. **Define all locators in the constructor** as `readonly` properties
3. **Use descriptive method names** that describe business actions (not technical steps)
4. **Return page objects** from navigation methods
5. **Put assertions in both** page objects (convenience) and tests (specific validations)
6. **Do not put test logic in page objects** — keep them as reusable utilities
7. **Use fixtures** instead of manual instantiation in `beforeEach`
8. **Keep page objects DRY** — if two pages share a header, extract a HeaderComponent

```recall
Q: What are 3 best practices for implementing the Page Object Model?
A: 1. **One class per page** with all locators defined as readonly properties in the constructor
2. **Descriptive method names** that describe business actions (e.g., `login()`, not `fillFieldAndClick()`)
3. **Single point of maintenance** — when the UI changes, update only the page object class, never the test files directly
```

---

## Common Interview Questions

### Q: How is POM implemented in Playwright vs Selenium?
**A:** The core concept is the same (separate class per page with locators and methods), but Playwright's implementation is cleaner because: (1) TypeScript provides better type safety, (2) Playwright's fixture system eliminates manual page object creation, (3) Playwright's locators are more resilient with auto-waiting, and (4) no need for `PageFactory` annotations like in Selenium.

### Q: What is the difference between a Page Object and a Fixture in Playwright?
**A:** A Page Object is a design pattern -- a class that represents a page with its locators and methods. A Fixture is Playwright's mechanism for providing shared setup/teardown to tests. You can use fixtures to automatically create and provide page objects to tests, combining both concepts for maximum efficiency.

### Q: Can you use POM without Playwright fixtures?
**A:** Yes. You can manually create page objects in `beforeEach` blocks. However, fixtures are preferred because they provide lazy loading, automatic cleanup, better test isolation, and cleaner test code.

---

## Key Takeaways

1. **POM reduces maintenance**: UI changes only require updates in one place
2. **Tests become readable**: Business language instead of technical selectors
3. **Fixtures automate setup**: No manual page object creation
4. **Compose page objects**: Use component-level classes for shared UI elements
5. **Return page objects from navigation methods**: Enables fluent test chains
6. **This is the #1 design pattern interviewers ask about** for automation roles
