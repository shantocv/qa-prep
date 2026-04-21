# Page Object Model (POM) Design Pattern

**Main:** true

The Page Object Model is the most important design pattern in test automation. It's asked about in virtually every Selenium interview. POM separates your test logic from your page interaction logic, making tests cleaner, more maintainable, and reusable.

---

## The Problem: Tests Without POM

Without POM, test code is messy and repetitive:

```java
// Test 1: Login test
@Test
public void testValidLogin() {
    driver.findElement(By.id("username")).sendKeys("admin");
    driver.findElement(By.id("password")).sendKeys("admin123");
    driver.findElement(By.cssSelector("button[type='submit']")).click();
    String title = driver.findElement(By.tagName("h1")).getText();
    Assert.assertEquals(title, "Dashboard");
}

// Test 2: Another test that also needs login
@Test
public void testUserProfile() {
    // Copy-pasted login code!
    driver.findElement(By.id("username")).sendKeys("admin");
    driver.findElement(By.id("password")).sendKeys("admin123");
    driver.findElement(By.cssSelector("button[type='submit']")).click();
    // Now test profile...
}
```

### What's Wrong Here?

1. **Locators are duplicated** — `By.id("username")` appears in both tests
2. **If the locator changes**, you must update it in EVERY test that uses it
3. **No separation of concerns** — test logic and page interaction are mixed
4. **Hard to read** — tests are full of low-level Selenium commands
5. **Hard to maintain** — a UI change could break dozens of tests

---

## The Solution: Page Object Model

POM organizes your code into two layers:

| Layer | Contains | Example |
|-------|----------|---------|
| **Page Classes** | Locators + page interactions | `LoginPage.java`, `DashboardPage.java` |
| **Test Classes** | Test logic + assertions | `LoginTest.java`, `DashboardTest.java` |

### The Core Idea

Each web page gets its own Java class. That class:
1. Contains all the **locators** for elements on that page (as private fields)
2. Provides **public methods** for actions you can perform on that page
3. Returns the **next page** when an action navigates to a different page

---

## Building a Page Object: Step by Step

### Step 1: Create the Login Page Class

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class LoginPage {
    // WebDriver instance
    private WebDriver driver;
    
    // Locators (private — encapsulation!)
    private By usernameField = By.id("username");
    private By passwordField = By.id("password");
    private By loginButton = By.cssSelector("button[type='submit']");
    private By errorMessage = By.className("error-message");
    private By forgotPasswordLink = By.linkText("Forgot Password?");
    
    // Constructor
    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }
    
    // Actions (public methods)
    public void enterUsername(String username) {
        driver.findElement(usernameField).clear();
        driver.findElement(usernameField).sendKeys(username);
    }
    
    public void enterPassword(String password) {
        driver.findElement(passwordField).clear();
        driver.findElement(passwordField).sendKeys(password);
    }
    
    public DashboardPage clickLogin() {
        driver.findElement(loginButton).click();
        return new DashboardPage(driver);  // Returns next page
    }
    
    public String getErrorMessage() {
        return driver.findElement(errorMessage).getText();
    }
    
    public boolean isErrorDisplayed() {
        return driver.findElements(errorMessage).size() > 0;
    }
    
    // Composite action (combines multiple steps)
    public DashboardPage loginAs(String username, String password) {
        enterUsername(username);
        enterPassword(password);
        return clickLogin();
    }
}
```

### Step 2: Create the Dashboard Page Class

```java
public class DashboardPage {
    private WebDriver driver;
    
    // Locators
    private By welcomeMessage = By.id("welcome-msg");
    private By logoutButton = By.id("logout");
    private By profileLink = By.linkText("Profile");
    
    public DashboardPage(WebDriver driver) {
        this.driver = driver;
    }
    
    public String getWelcomeMessage() {
        return driver.findElement(welcomeMessage).getText();
    }
    
    public boolean isLogoutDisplayed() {
        return driver.findElement(logoutButton).isDisplayed();
    }
    
    public LoginPage clickLogout() {
        driver.findElement(logoutButton).click();
        return new LoginPage(driver);
    }
    
    public String getPageTitle() {
        return driver.getTitle();
    }
}
```

### Step 3: Write Clean Tests

```java
public class LoginTest {
    WebDriver driver;
    LoginPage loginPage;
    
    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://example.com/login");
        loginPage = new LoginPage(driver);
    }
    
    @Test
    public void testValidLogin() {
        DashboardPage dashboard = loginPage.loginAs("admin", "admin123");
        Assert.assertTrue(dashboard.isLogoutDisplayed());
        Assert.assertTrue(dashboard.getWelcomeMessage().contains("admin"));
    }
    
    @Test
    public void testInvalidLogin() {
        loginPage.enterUsername("wrong");
        loginPage.enterPassword("wrong");
        loginPage.clickLogin();
        Assert.assertTrue(loginPage.isErrorDisplayed());
        Assert.assertEquals(loginPage.getErrorMessage(), "Invalid credentials");
    }
    
    @Test
    public void testEmptyCredentials() {
        loginPage.clickLogin();
        Assert.assertTrue(loginPage.isErrorDisplayed());
    }
    
    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}
```

**Notice how clean the tests are!** No locators, no `driver.findElement()` — just readable method calls.

```recall
Q: What is the Page Object Model? Why is it important?
A: **POM** is a design pattern where each web page has its own Java class containing:
1. **Private locators** for all elements on that page
2. **Public methods** for actions you can perform

**Why it matters:**
- **Maintainability** — locator changes in one place, not across all tests
- **Readability** — tests read like user actions: `loginPage.loginAs("admin", "pass")`
- **Reusability** — same page methods used across many tests
- **Separation of concerns** — page interaction logic separate from test logic
```

---

## PageFactory and @FindBy Annotation

Selenium provides `PageFactory` as a built-in way to implement POM with less boilerplate code.

### @FindBy — Declare Locators as Annotations

```java
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class LoginPage {
    private WebDriver driver;
    
    // Locators using @FindBy
    @FindBy(id = "username")
    private WebElement usernameField;
    
    @FindBy(id = "password")
    private WebElement passwordField;
    
    @FindBy(css = "button[type='submit']")
    private WebElement loginButton;
    
    @FindBy(className = "error-message")
    private WebElement errorMessage;
    
    @FindBy(linkText = "Forgot Password?")
    private WebElement forgotPasswordLink;
    
    // Constructor — initializes elements with PageFactory
    public LoginPage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }
    
    // Actions
    public void enterUsername(String username) {
        usernameField.clear();
        usernameField.sendKeys(username);
    }
    
    public void enterPassword(String password) {
        passwordField.clear();
        passwordField.sendKeys(password);
    }
    
    public DashboardPage clickLogin() {
        loginButton.click();
        return new DashboardPage(driver);
    }
    
    public String getErrorMessage() {
        return errorMessage.getText();
    }
    
    public DashboardPage loginAs(String username, String password) {
        enterUsername(username);
        enterPassword(password);
        return clickLogin();
    }
}
```

### @FindBy Options

```java
@FindBy(id = "elementId")
@FindBy(name = "elementName")
@FindBy(className = "elementClass")
@FindBy(tagName = "div")
@FindBy(linkText = "Click Here")
@FindBy(partialLinkText = "Click")
@FindBy(css = "div.container > input")
@FindBy(xpath = "//button[text()='Submit']")
```

### @FindBys and @FindAll

```java
// @FindBys — AND condition (element must match ALL criteria)
@FindBys({
    @FindBy(className = "btn"),
    @FindBy(className = "primary")
})
private WebElement primaryButton;  // Matches elements with BOTH classes

// @FindAll — OR condition (element matches ANY criteria)
@FindAll({
    @FindBy(id = "submitBtn"),
    @FindBy(css = "button[type='submit']")
})
private WebElement submitButton;  // Matches either locator
```

### PageFactory.initElements()

This line is crucial — it creates proxy objects for all @FindBy fields:

```java
PageFactory.initElements(driver, this);
```

**What it does:**
- Scans the class for @FindBy annotations
- Creates lazy proxies — elements are located when you first use them, not when the page is created
- This means elements are "fresh" each time, reducing StaleElementReferenceException

```recall
Q: What is PageFactory and @FindBy? How do they simplify POM?
A: **PageFactory** is Selenium's built-in POM support. **@FindBy** declares locators as annotations on WebElement fields.

```java
@FindBy(id = "username")
private WebElement usernameField;

public LoginPage(WebDriver driver) {
    PageFactory.initElements(driver, this);  // Initializes all @FindBy elements
}
```

**Benefits over manual approach:**
- Less code — no need to create `By` locator variables
- Lazy initialization — elements are located when used, not at creation
- Cleaner syntax — locators and elements are declared together
```

---

## POM vs PageFactory Comparison

| Feature | Manual POM | PageFactory POM |
|---------|-----------|----------------|
| Locators | `By` objects | `@FindBy` annotations |
| Elements | Found on each method call | Lazy proxies, found on first use |
| Initialization | None needed | `PageFactory.initElements(driver, this)` |
| Flexibility | More control | Slightly less flexible |
| StaleElement handling | Manual | Slightly better with proxies |

Both are valid approaches. Some teams prefer manual POM for more explicit control.

---

## Complete Working Example

### Project Structure

```
src/
├── main/java/
│   └── pages/
│       ├── BasePage.java
│       ├── LoginPage.java
│       └── DashboardPage.java
└── test/java/
    └── tests/
        ├── BaseTest.java
        └── LoginTest.java
```

### BasePage.java

```java
public class BasePage {
    protected WebDriver driver;
    protected WebDriverWait wait;
    
    public BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        PageFactory.initElements(driver, this);
    }
    
    // Shared utility methods
    protected void waitAndClick(WebElement element) {
        wait.until(ExpectedConditions.elementToBeClickable(element)).click();
    }
    
    protected void waitAndType(WebElement element, String text) {
        wait.until(ExpectedConditions.visibilityOf(element));
        element.clear();
        element.sendKeys(text);
    }
    
    protected String waitAndGetText(WebElement element) {
        return wait.until(ExpectedConditions.visibilityOf(element)).getText();
    }
    
    public String getPageTitle() {
        return driver.getTitle();
    }
}
```

### LoginPage.java

```java
public class LoginPage extends BasePage {
    
    @FindBy(id = "username")
    private WebElement usernameField;
    
    @FindBy(id = "password")
    private WebElement passwordField;
    
    @FindBy(css = "button[type='submit']")
    private WebElement loginButton;
    
    @FindBy(className = "error-message")
    private WebElement errorMessage;
    
    public LoginPage(WebDriver driver) {
        super(driver);
    }
    
    public void enterUsername(String username) {
        waitAndType(usernameField, username);
    }
    
    public void enterPassword(String password) {
        waitAndType(passwordField, password);
    }
    
    public DashboardPage clickLogin() {
        waitAndClick(loginButton);
        return new DashboardPage(driver);
    }
    
    public DashboardPage loginAs(String username, String password) {
        enterUsername(username);
        enterPassword(password);
        return clickLogin();
    }
    
    public String getErrorMessage() {
        return waitAndGetText(errorMessage);
    }
}
```

### BaseTest.java

```java
public class BaseTest {
    protected WebDriver driver;
    
    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }
    
    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
```

### LoginTest.java

```java
public class LoginTest extends BaseTest {
    
    @Test
    public void testValidLogin() {
        driver.get("https://example.com/login");
        LoginPage loginPage = new LoginPage(driver);
        
        DashboardPage dashboard = loginPage.loginAs("admin", "admin123");
        
        Assert.assertEquals(dashboard.getPageTitle(), "Dashboard");
    }
    
    @Test
    public void testInvalidPassword() {
        driver.get("https://example.com/login");
        LoginPage loginPage = new LoginPage(driver);
        
        loginPage.enterUsername("admin");
        loginPage.enterPassword("wrongpass");
        loginPage.clickLogin();
        
        Assert.assertEquals(loginPage.getErrorMessage(), "Invalid credentials");
    }
}
```

---

## POM Best Practices

| Practice | Reason |
|----------|--------|
| One page class per web page | Clear separation |
| Methods return page objects | Enables method chaining |
| No assertions in page classes | Assertions belong in tests |
| Use BasePage for shared logic | DRY principle |
| Include waits in page methods | Tests shouldn't worry about timing |
| Use meaningful method names | `loginAs()` not `enterDataAndClick()` |
| Keep locators private | Encapsulation — tests use methods, not locators |

```recall
Q: What are the key best practices for implementing POM?
A: 1. **One class per page** — `LoginPage`, `DashboardPage`, etc.
2. **Private locators** — page elements are encapsulated, only accessible through methods
3. **Methods return page objects** — `clickLogin()` returns `DashboardPage`
4. **No assertions in page classes** — assertions only in test classes
5. **Use a BasePage** — shared logic (waits, common methods) in a parent class
6. **Include waits in page methods** — tests call `loginAs()` without worrying about timing
7. **Meaningful method names** — `loginAs(user, pass)` reads like natural language
```

---

## Common Interview Questions

### Q1: "What is the Page Object Model?"

**Answer:** POM is a design pattern where each web page is represented by a Java class. The class contains private locators and public methods for interacting with the page. Tests use these page methods instead of directly calling Selenium commands. This provides maintainability (locator changes in one place), readability (tests read like user actions), and reusability (same page methods used across tests).

### Q2: "What is PageFactory?"

**Answer:** PageFactory is Selenium's built-in mechanism for implementing POM. It uses @FindBy annotations to declare locators and `PageFactory.initElements()` to create lazy proxy objects for WebElements. Elements are located when first used, not when initialized.

### Q3: "How do you handle pages that share common elements (header, footer)?"

**Answer:** Use a BasePage class with the shared elements and methods. All other page classes extend BasePage and inherit these common elements.

### Q4: "Should page methods contain assertions?"

**Answer:** No. Page classes should only contain locators and interaction methods. Assertions belong in test classes. This separation makes page objects reusable across tests that might assert different things.

---

## Key Takeaways for Interviews

1. POM = one class per page, with **private locators** and **public methods**
2. **PageFactory** + **@FindBy** simplify POM with annotations and lazy initialization
3. Methods should **return the next page object** for fluent test writing
4. **No assertions** in page classes — only in test classes
5. Use a **BasePage** for shared elements and utility methods (waits, common clicks)
6. POM is about **separation of concerns** — page interaction vs test logic
7. Benefits: maintainability, readability, reusability, reduced duplication
8. This is the **#1 automation design pattern** — know it cold for interviews
