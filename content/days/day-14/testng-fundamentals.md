# TestNG Fundamentals

**Main:** true

Selenium automates browsers, but it doesn't know what a "test" is. It can't group tests, run them in order, assert results, or generate reports. That's where TestNG comes in. TestNG is the most popular test framework for Java-based automation — it gives your Selenium tests structure, assertions, configuration, and reporting.

---

## What Is TestNG?

TestNG (Test Next Generation) is a testing framework inspired by JUnit but with more powerful features. Created by Cedric Beust, it's designed for flexibility and configurability.

### TestNG vs JUnit

| Feature | TestNG | JUnit 5 |
|---------|--------|---------|
| Annotations | More extensive | Core set |
| Parallel execution | Built-in | Needs plugins |
| Data-driven testing | `@DataProvider` built-in | `@ParameterizedTest` |
| Test dependencies | `dependsOnMethods` | `@Order` annotation |
| Grouping | `groups` attribute | `@Tag` annotation |
| XML suite config | testng.xml | Platform config |
| HTML reports | Built-in | Needs plugins |
| Popularity in automation | **Industry standard** | Growing |

**For Selenium automation, TestNG is the most common choice.** Most job descriptions and interview questions assume TestNG.

---

## Setting Up TestNG

### Maven Dependency

Add to your `pom.xml`:

```xml
<dependency>
    <groupId>org.testng</groupId>
    <artifactId>testng</artifactId>
    <version>7.9.0</version>
    <scope>test</scope>
</dependency>
```

### IntelliJ Plugin

1. Go to File → Settings → Plugins
2. Search "TestNG"
3. Install the TestNG plugin
4. Restart IntelliJ

---

## TestNG Annotations — The Core

Annotations tell TestNG how to treat each method. This is the foundation of TestNG.

### The Essential Annotations

```java
import org.testng.annotations.*;

public class MyTest {
    
    @BeforeSuite
    public void beforeSuite() {
        System.out.println("1. Before Suite — runs once before all tests in the suite");
    }
    
    @BeforeClass
    public void beforeClass() {
        System.out.println("2. Before Class — runs once before this test class");
    }
    
    @BeforeMethod
    public void beforeMethod() {
        System.out.println("3. Before Method — runs before EACH @Test method");
    }
    
    @Test
    public void testOne() {
        System.out.println("4. Test One");
    }
    
    @Test
    public void testTwo() {
        System.out.println("4. Test Two");
    }
    
    @AfterMethod
    public void afterMethod() {
        System.out.println("5. After Method — runs after EACH @Test method");
    }
    
    @AfterClass
    public void afterClass() {
        System.out.println("6. After Class — runs once after this test class");
    }
    
    @AfterSuite
    public void afterSuite() {
        System.out.println("7. After Suite — runs once after all tests in the suite");
    }
}
```

### Execution Order

```
@BeforeSuite      (once for entire suite)
  @BeforeClass    (once per class)
    @BeforeMethod (before each test)
      @Test       (testOne)
    @AfterMethod  (after each test)
    @BeforeMethod (before each test)
      @Test       (testTwo)
    @AfterMethod  (after each test)
  @AfterClass     (once per class)
@AfterSuite       (once for entire suite)
```

### For Selenium Tests — Common Pattern

```java
public class LoginTest {
    WebDriver driver;
    
    @BeforeClass
    public void setupClass() {
        // One-time setup: read config, prepare test data
        System.out.println("Reading test configuration...");
    }
    
    @BeforeMethod
    public void setUp() {
        // Before each test: fresh browser
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://example.com");
    }
    
    @Test
    public void testValidLogin() {
        // Test code here
    }
    
    @Test
    public void testInvalidLogin() {
        // Test code here
    }
    
    @AfterMethod
    public void tearDown() {
        // After each test: close browser
        if (driver != null) {
            driver.quit();
        }
    }
    
    @AfterClass
    public void cleanupClass() {
        // One-time cleanup: remove test data
        System.out.println("Cleaning up test data...");
    }
}
```

```recall
Q: List the main TestNG annotations in execution order.
A: **Execution order:**
1. `@BeforeSuite` — once before all tests in the suite
2. `@BeforeTest` — once before each `<test>` tag in XML
3. `@BeforeClass` — once before the current test class
4. `@BeforeMethod` — before **each** `@Test` method
5. `@Test` — the actual test method
6. `@AfterMethod` — after **each** `@Test` method
7. `@AfterClass` — once after the current test class
8. `@AfterTest` — once after each `<test>` tag
9. `@AfterSuite` — once after all tests in the suite

**For Selenium:** `@BeforeMethod` (open browser) → `@Test` → `@AfterMethod` (close browser)
```

---

## @Test Annotation Attributes

The `@Test` annotation has several useful attributes:

### Priority

```java
@Test(priority = 1)
public void testLogin() {
    System.out.println("Login test");
}

@Test(priority = 2)
public void testSearch() {
    System.out.println("Search test");
}

@Test(priority = 3)
public void testLogout() {
    System.out.println("Logout test");
}
// Runs in order: login → search → logout
// Lower number = higher priority (runs first)
// Default priority = 0
```

### Enabled/Disabled

```java
@Test(enabled = false)  // Skip this test
public void testUnderDevelopment() {
    // This won't run
}
```

### Description

```java
@Test(description = "Verify that valid credentials allow login")
public void testValidLogin() {
    // ...
}
```

### Timeout

```java
@Test(timeOut = 5000)  // Fail if takes more than 5 seconds
public void testQuickResponse() {
    // Must complete within 5000ms
}
```

### Expected Exceptions

```java
@Test(expectedExceptions = ArithmeticException.class)
public void testDivisionByZero() {
    int result = 10 / 0;  // This exception is expected, test passes
}
```

### Dependencies

```java
@Test
public void testLogin() {
    // Login code
}

@Test(dependsOnMethods = "testLogin")
public void testDashboard() {
    // Only runs if testLogin passes
}

@Test(dependsOnMethods = "testLogin")
public void testProfile() {
    // Also depends on login
}
```

---

## TestNG Assertions

Assertions verify that actual results match expected results. If an assertion fails, the test fails.

### Common Assertions

```java
import org.testng.Assert;

// assertEquals — check exact match
Assert.assertEquals(actualTitle, "Dashboard");
Assert.assertEquals(actualCount, 5);
Assert.assertEquals(actualPrice, 19.99);

// assertTrue — check condition is true
Assert.assertTrue(loginBtn.isDisplayed(), "Login button should be visible");
Assert.assertTrue(url.contains("/dashboard"), "Should be on dashboard page");

// assertFalse — check condition is false
Assert.assertFalse(errorMsg.isDisplayed(), "Error should not be shown");

// assertNull / assertNotNull
Assert.assertNull(result, "Result should be null");
Assert.assertNotNull(driver.findElement(By.id("header")), "Header should exist");

// assertNotEquals
Assert.assertNotEquals(oldTitle, newTitle, "Title should have changed");
```

### Hard Assert vs Soft Assert

**Hard Assert** (default) — stops the test immediately on failure:

```java
Assert.assertEquals(title, "Dashboard");     // If this fails...
Assert.assertTrue(logoutBtn.isDisplayed());   // ...this NEVER runs
```

**Soft Assert** — collects all failures and reports at the end:

```java
import org.testng.asserts.SoftAssert;

SoftAssert softAssert = new SoftAssert();

softAssert.assertEquals(title, "Dashboard", "Title check");
softAssert.assertTrue(logoutBtn.isDisplayed(), "Logout button check");
softAssert.assertEquals(welcomeMsg, "Hello Admin", "Welcome message check");

// MUST call assertAll() at the end — this is where failures are reported
softAssert.assertAll();
// If any above failed, test fails HERE with all failure details
```

**When to use Soft Assert:**
- When you want to check multiple things on a page and see all failures at once
- For validation-heavy tests (e.g., verify all fields on a form)
- When individual assertions are independent of each other

```recall
Q: What is the difference between Hard Assert and Soft Assert in TestNG?
A: **Hard Assert** (`Assert.assertEquals(...)`) — stops test execution **immediately** when an assertion fails. Subsequent assertions in the same test don't run.

**Soft Assert** (`SoftAssert`) — **collects** all failures and continues execution. Failures are reported when you call `softAssert.assertAll()` at the end.

```java
SoftAssert soft = new SoftAssert();
soft.assertEquals(a, b, "Check 1");  // Even if this fails...
soft.assertTrue(c, "Check 2");       // ...this still runs
soft.assertAll();                     // Report all failures here
```

Use Soft Assert when checking multiple independent conditions on a single page.
```

---

## Test Groups

Groups let you categorize tests and run specific subsets.

```java
@Test(groups = {"smoke"})
public void testLogin() { }

@Test(groups = {"smoke", "regression"})
public void testHomePage() { }

@Test(groups = {"regression"})
public void testSearchFilters() { }

@Test(groups = {"regression", "slow"})
public void testReportGeneration() { }
```

### Running Specific Groups (in testng.xml)

```xml
<suite name="Test Suite">
    <test name="Smoke Tests">
        <groups>
            <run>
                <include name="smoke"/>
            </run>
        </groups>
        <classes>
            <class name="com.tests.LoginTest"/>
            <class name="com.tests.HomePageTest"/>
        </classes>
    </test>
</suite>
```

---

## testng.xml — Suite Configuration

The `testng.xml` file defines which tests to run, in what order, and how.

### Basic testng.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="My Automation Suite" verbose="1">
    
    <test name="Login Tests">
        <classes>
            <class name="com.tests.LoginTest"/>
        </classes>
    </test>
    
    <test name="Dashboard Tests">
        <classes>
            <class name="com.tests.DashboardTest"/>
            <class name="com.tests.ProfileTest"/>
        </classes>
    </test>
    
</suite>
```

### Parallel Execution

```xml
<!-- Run test classes in parallel -->
<suite name="Parallel Suite" parallel="classes" thread-count="3">
    <test name="All Tests">
        <classes>
            <class name="com.tests.LoginTest"/>
            <class name="com.tests.SearchTest"/>
            <class name="com.tests.CartTest"/>
        </classes>
    </test>
</suite>

<!-- Run test methods in parallel -->
<suite name="Method Parallel" parallel="methods" thread-count="5">
    <test name="All Tests">
        <classes>
            <class name="com.tests.SmokeTest"/>
        </classes>
    </test>
</suite>
```

### Parallel Options

| parallel= | What Runs in Parallel |
|-----------|----------------------|
| `methods` | Individual test methods |
| `classes` | Entire test classes |
| `tests` | `<test>` blocks in the XML |
| `instances` | Class instances |

### Parameters in testng.xml

```xml
<suite name="Parameterized Suite">
    <test name="Chrome Tests">
        <parameter name="browser" value="chrome"/>
        <parameter name="baseUrl" value="https://staging.example.com"/>
        <classes>
            <class name="com.tests.LoginTest"/>
        </classes>
    </test>
</suite>
```

```java
@Test
@Parameters({"browser", "baseUrl"})
public void testLogin(String browser, String baseUrl) {
    // browser = "chrome", baseUrl = "https://staging.example.com"
    WebDriver driver = createDriver(browser);
    driver.get(baseUrl);
}
```

```recall
Q: What is testng.xml and what are its key features?
A: **testng.xml** is the suite configuration file that controls test execution.

Key features:
1. **Test selection** — specify which classes/methods to run
2. **Grouping** — include/exclude test groups
3. **Parallel execution** — `parallel="classes" thread-count="3"`
4. **Parameterization** — pass values like browser name, URLs
5. **Ordering** — control execution sequence of test classes
6. **Listeners** — attach reporting and logging listeners

```xml
<suite name="Suite" parallel="classes" thread-count="3">
  <test name="Smoke">
    <classes>
      <class name="com.tests.LoginTest"/>
    </classes>
  </test>
</suite>
```
```

---

## Listeners

Listeners let you hook into TestNG events (test start, pass, fail, skip):

```java
import org.testng.ITestListener;
import org.testng.ITestResult;

public class TestListener implements ITestListener {
    
    @Override
    public void onTestStart(ITestResult result) {
        System.out.println("Starting: " + result.getName());
    }
    
    @Override
    public void onTestSuccess(ITestResult result) {
        System.out.println("PASSED: " + result.getName());
    }
    
    @Override
    public void onTestFailure(ITestResult result) {
        System.out.println("FAILED: " + result.getName());
        // Take screenshot on failure
        takeScreenshot(result.getName());
    }
    
    @Override
    public void onTestSkipped(ITestResult result) {
        System.out.println("SKIPPED: " + result.getName());
    }
}
```

### Register Listener in testng.xml

```xml
<suite name="Suite">
    <listeners>
        <listener class-name="com.listeners.TestListener"/>
    </listeners>
    <test name="Tests">
        <classes>
            <class name="com.tests.LoginTest"/>
        </classes>
    </test>
</suite>
```

### Or Use @Listeners Annotation

```java
@Listeners(TestListener.class)
public class LoginTest {
    // ...
}
```

---

## Running TestNG Tests

### From IDE (IntelliJ)

- Right-click a `@Test` method → Run
- Right-click a test class → Run
- Right-click `testng.xml` → Run

### From Command Line (Maven)

```bash
# Run all tests
mvn test

# Run specific suite
mvn test -DsuiteXmlFile=testng.xml

# Run specific test class
mvn test -Dtest=LoginTest

# Run specific method
mvn test -Dtest=LoginTest#testValidLogin
```

---

## Common Interview Questions

### Q1: "What is TestNG and why do we use it with Selenium?"

**Answer:** TestNG is a testing framework that provides test structure, annotations, assertions, grouping, parallel execution, and reporting. Selenium only automates browsers — it doesn't know what a test is. TestNG gives our Selenium code a framework to organize tests, validate results, manage setup/teardown, and generate reports.

### Q2: "What are the different types of TestNG annotations?"

**Answer:** @BeforeSuite, @AfterSuite, @BeforeTest, @AfterTest, @BeforeClass, @AfterClass, @BeforeMethod, @AfterMethod, and @Test. They run in that order, with @BeforeMethod/@AfterMethod running before/after each @Test method.

### Q3: "How do you run failed tests again?"

**Answer:** TestNG automatically generates a `testng-failed.xml` file after each run containing only the failed tests. You can run this file to re-execute only the failures. You can also use the `@Test(retryAnalyzer = RetryAnalyzer.class)` annotation for automatic retries.

### Q4: "How do you achieve parallel execution in TestNG?"

**Answer:** Using the `parallel` attribute in testng.xml with a `thread-count`. Options include `parallel="methods"`, `parallel="classes"`, or `parallel="tests"` to control the level of parallelism.

```recall
Q: How do you re-run only failed tests in TestNG?
A: TestNG automatically generates a **testng-failed.xml** file in the `test-output/` directory after each run. This file contains only the tests that failed. To re-run them:

1. Find `test-output/testng-failed.xml`
2. Right-click → Run (in IDE) or `mvn test -DsuiteXmlFile=test-output/testng-failed.xml`

For automatic retries, implement `IRetryAnalyzer`:
```java
public class RetryAnalyzer implements IRetryAnalyzer {
    int count = 0;
    int maxRetry = 2;
    public boolean retry(ITestResult result) {
        return count++ < maxRetry;
    }
}
@Test(retryAnalyzer = RetryAnalyzer.class)
```
```

---

## Key Takeaways for Interviews

1. TestNG provides **structure** for Selenium tests — annotations, assertions, grouping, reporting
2. **Execution order:** @BeforeSuite → @BeforeClass → @BeforeMethod → @Test → @AfterMethod → @AfterClass → @AfterSuite
3. **@BeforeMethod** for per-test setup (open browser), **@AfterMethod** for cleanup (close browser)
4. **Hard Assert** stops on failure; **Soft Assert** collects all failures
5. **testng.xml** configures the suite — test selection, parallel execution, parameters
6. **Groups** let you run subsets of tests (smoke, regression)
7. **Listeners** hook into events for screenshots on failure, custom logging
8. TestNG generates **testng-failed.xml** for re-running only failed tests
