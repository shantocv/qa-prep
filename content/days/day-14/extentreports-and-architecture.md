# ExtentReports and Framework Architecture

The final piece of your automation toolkit: making test results visible to stakeholders and organizing your entire project for long-term success. This covers TestNG default output, ExtentReports for rich HTML, the four main framework types, and a professional Maven project structure.

---

## TestNG Built-in Output

TestNG generates HTML automatically after every test run in the `test-output/` directory:

```
test-output/
├── index.html              <- Main page (open in browser)
├── emailable-report.html   <- Single-page version for email
├── testng-results.xml      <- XML results
├── testng-failed.xml       <- Failed tests for re-running
└── junitreports/           <- JUnit-format for CI tools
```

**What you get:** Total pass/fail/skip counts, execution times, test class/method names, and exception details for failures.

**What you don't get:** Screenshots, step-by-step details, charts, graphs, or customizable styling. That is why teams use ExtentReports.

---

## ExtentReports -- Rich HTML Test Results

ExtentReports is the most popular library for Selenium + TestNG. It generates detailed HTML with dashboards, pie charts, step logs, and embedded screenshots.

### Maven Dependency

```xml
<dependency>
    <groupId>com.aventstack</groupId>
    <artifactId>extentreports</artifactId>
    <version>5.1.1</version>
</dependency>
```

### Creating the ExtentManager Singleton

```java
import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;

public class ExtentManager {
    private static ExtentReports extent;
    
    public static ExtentReports getInstance() {
        if (extent == null) {
            ExtentSparkReporter spark = new ExtentSparkReporter("test-output/TestResults.html");
            spark.config().setDocumentTitle("Automation Test Results");
            spark.config().setReportName("Regression Suite");
            
            extent = new ExtentReports();
            extent.attachReporter(spark);
            extent.setSystemInfo("OS", System.getProperty("os.name"));
            extent.setSystemInfo("Browser", "Chrome");
            extent.setSystemInfo("Environment", "Staging");
        }
        return extent;
    }
}
```

### Logging Steps in Test Methods

```java
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.Status;

@Test
public void testValidLogin() {
    ExtentTest test = ExtentManager.getInstance().createTest(
        "Valid Login Test", "Verify valid credentials allow login");
    
    test.log(Status.INFO, "Navigating to login page");
    driver.get("https://example.com/login");
    
    test.log(Status.INFO, "Entering username: admin");
    driver.findElement(By.id("username")).sendKeys("admin");
    
    test.log(Status.INFO, "Entering password and clicking login");
    driver.findElement(By.id("password")).sendKeys("admin123");
    driver.findElement(By.id("loginBtn")).click();
    
    String title = driver.getTitle();
    if (title.contains("Dashboard")) {
        test.log(Status.PASS, "Login successful, dashboard loaded");
    } else {
        test.log(Status.FAIL, "Login failed, got: " + title);
    }
}

@AfterSuite
public void flushResults() {
    ExtentManager.getInstance().flush();  // MUST call flush to write the HTML file
}
```

### The Recommended Approach: TestNG Listener + ExtentReports

Instead of manually logging in every test, use a TestNG Listener that hooks into test lifecycle events:

```java
public class ExtentTestListener implements ITestListener {
    private static ExtentReports extent = ExtentManager.getInstance();
    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();
    
    @Override
    public void onTestStart(ITestResult result) {
        ExtentTest extentTest = extent.createTest(
            result.getMethod().getMethodName(),
            result.getMethod().getDescription()
        );
        test.set(extentTest);
    }
    
    @Override
    public void onTestSuccess(ITestResult result) {
        test.get().log(Status.PASS, "Test passed");
    }
    
    @Override
    public void onTestFailure(ITestResult result) {
        test.get().log(Status.FAIL, result.getThrowable().getMessage());
        // Capture and attach screenshot
        try {
            File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            String path = "test-output/screenshots/" + result.getName() + ".png";
            Files.copy(src.toPath(), Paths.get(path));
            test.get().addScreenCaptureFromPath(path);
        } catch (Exception e) {
            test.get().log(Status.WARNING, "Screenshot capture failed");
        }
    }
    
    @Override
    public void onTestSkipped(ITestResult result) {
        test.get().log(Status.SKIP, "Test skipped");
    }
    
    @Override
    public void onFinish(ITestContext context) {
        extent.flush();
    }
}
```

Register in testng.xml:
```xml
<listeners>
    <listener class-name="com.listeners.ExtentTestListener"/>
</listeners>
```

### Screenshot Capture Utility

```java
public static String takeScreenshot(String testName) throws IOException {
    File source = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
    String path = "test-output/screenshots/" + testName + "_" + 
        System.currentTimeMillis() + ".png";
    Files.copy(source.toPath(), Paths.get(path), StandardCopyOption.REPLACE_EXISTING);
    return path;
}
```

```recall
Q: What is ExtentReports and how do you integrate it with TestNG?
A: **ExtentReports** generates rich HTML test results with dashboards, charts, step logs, and screenshots.

Integration:
1. Add `extentreports` Maven dependency
2. Create an **ExtentManager** singleton with `ExtentSparkReporter`
3. Create a **TestNG Listener** implementing `ITestListener`
4. In `onTestStart` -- create a test entry
5. In `onTestFailure` -- log failure + attach screenshot
6. In `onFinish` -- call `extent.flush()` to write the HTML

This auto-generates detailed results after every test run without modifying individual test methods.
```

---

## The Four Framework Types

Interviewers frequently ask about automation framework architecture.

### 1. Data-Driven Framework

Test data stored externally (Excel, CSV, database), fed into test scripts via @DataProvider.

**Pros:** Easy to add test cases without coding, separation of data and logic
**Cons:** Test logic is fixed; only data changes
**Best for:** Same action with many input combinations (login forms, search queries)

### 2. Keyword-Driven Framework

Actions defined as keywords (Open, Click, Type, Verify) stored in spreadsheets:

| Step | Keyword | Target | Data |
|------|---------|--------|------|
| 1 | Open | Browser | https://example.com |
| 2 | Type | username_field | admin |
| 3 | Click | login_button | |
| 4 | Verify | page_title | Dashboard |

An engine reads these keywords and executes the corresponding Selenium actions.

**Pros:** Non-programmers can write tests
**Cons:** Complex to build, limited flexibility
**Best for:** Teams with non-technical test writers

### 3. Hybrid Framework

Combines data-driven + POM + configuration management + ExtentReports. This is what most production frameworks look like.

Components:
- **Page Objects (POM)** for element abstraction
- **External test data** (Excel/CSV) for data-driven scenarios
- **TestNG** for test management and execution
- **Configuration files** for environment settings
- **Utilities** for waits, screenshots, Excel reading
- **ExtentReports** for rich output

**Pros:** Most flexible, covers all real-world needs
**Cons:** More setup effort initially
**Best for:** Any production automation project (the most common choice)

### 4. BDD Framework (Behavior-Driven Development)

Tests written in Gherkin natural language using Cucumber:

```gherkin
Feature: User Login
  Scenario: Successful login
    Given I am on the login page
    When I enter username "admin" and password "admin123"
    And I click the login button
    Then I should see the dashboard
```

**Pros:** Readable by everyone (business, QA, dev); doubles as documentation
**Cons:** Extra abstraction layer, Gherkin files require maintenance
**Best for:** Strong collaboration between business and technical teams

```recall
Q: Name four types of test automation frameworks and when to use each.
A: 1. **Data-Driven:** External test data (Excel/CSV) + same script. Use for input-heavy testing.
2. **Keyword-Driven:** Actions as keywords in spreadsheets. Use when non-programmers write tests.
3. **Hybrid:** POM + data-driven + config + ExtentReports combined. Most common in production.
4. **BDD (Cucumber):** Natural language Gherkin tests. Use when business teams need to read/approve tests.

Most real-world frameworks are **Hybrid**.
```

---

## Professional Maven Project Structure

```
automation-framework/
├── pom.xml
├── testng.xml
├── src/
│   ├── main/java/com/framework/
│   │   ├── base/
│   │   │   └── BaseTest.java          # Browser setup/teardown
│   │   ├── pages/
│   │   │   ├── BasePage.java          # Shared page utilities
│   │   │   ├── LoginPage.java
│   │   │   └── DashboardPage.java
│   │   ├── utils/
│   │   │   ├── ConfigReader.java      # Load config.properties
│   │   │   ├── ExcelReader.java       # Read Excel test data
│   │   │   ├── WaitHelper.java
│   │   │   └── DriverFactory.java     # Browser creation with ThreadLocal
│   │   └── listeners/
│   │       └── ExtentTestListener.java
│   └── test/
│       ├── java/com/framework/
│       │   ├── tests/
│       │   │   ├── LoginTest.java
│       │   │   └── SearchTest.java
│       │   └── dataproviders/
│       │       └── TestDataProvider.java
│       └── resources/
│           ├── config.properties
│           └── testdata/
│               └── login_data.xlsx
```

### Key Framework Classes

**config.properties** -- Externalize environment settings:
```properties
base.url=https://staging.example.com
browser=chrome
implicit.wait=10
explicit.wait=15
```

**ConfigReader.java:**
```java
public class ConfigReader {
    private static Properties properties;
    static {
        try {
            properties = new Properties();
            properties.load(new FileInputStream("src/test/resources/config.properties"));
        } catch (Exception e) {
            throw new RuntimeException("Cannot load config", e);
        }
    }
    public static String get(String key) { return properties.getProperty(key); }
    public static String getBaseUrl() { return get("base.url"); }
    public static String getBrowser() { return get("browser"); }
}
```

**DriverFactory.java with ThreadLocal:**
```java
public class DriverFactory {
    private static ThreadLocal<WebDriver> driver = new ThreadLocal<>();
    
    public static WebDriver getDriver() { return driver.get(); }
    
    public static void setDriver(String browserName) {
        WebDriver wd;
        switch (browserName.toLowerCase()) {
            case "chrome": wd = new ChromeDriver(); break;
            case "firefox": wd = new FirefoxDriver(); break;
            case "edge": wd = new EdgeDriver(); break;
            default: throw new IllegalArgumentException("Unsupported: " + browserName);
        }
        wd.manage().window().maximize();
        driver.set(wd);
    }
    
    public static void quitDriver() {
        if (driver.get() != null) { driver.get().quit(); driver.remove(); }
    }
}
```

**Why ThreadLocal?** Each parallel thread gets its own WebDriver. Without it, parallel tests share one browser and interfere with each other.

**BaseTest.java:**
```java
public class BaseTest {
    @BeforeMethod
    public void setUp() {
        DriverFactory.setDriver(ConfigReader.getBrowser());
        DriverFactory.getDriver().get(ConfigReader.getBaseUrl());
    }
    
    @AfterMethod
    public void tearDown(ITestResult result) {
        if (result.getStatus() == ITestResult.FAILURE) {
            // capture screenshot
        }
        DriverFactory.quitDriver();
    }
}
```

```recall
Q: Describe the key classes in a professional Selenium + TestNG framework.
A: - **BaseTest** -- @BeforeMethod opens browser, @AfterMethod closes it + screenshots on failure
- **BasePage** -- shared page utilities (waits, common clicks, scroll)
- **Page Objects** (LoginPage, etc.) -- encapsulate locators + page actions
- **DriverFactory** -- creates WebDriver with ThreadLocal for parallel execution
- **ConfigReader** -- loads config.properties (URLs, browser, timeouts)
- **ExcelReader** -- reads test data from .xlsx files for @DataProvider
- **ExtentTestListener** -- TestNG listener that creates rich HTML results automatically
```

---

## Essential Maven Dependencies

```xml
<dependencies>
    <!-- Browser automation -->
    <dependency>
        <groupId>org.seleniumhq.selenium</groupId>
        <artifactId>selenium-java</artifactId>
        <version>4.18.1</version>
    </dependency>
    <!-- Test framework -->
    <dependency>
        <groupId>org.testng</groupId>
        <artifactId>testng</artifactId>
        <version>7.9.0</version>
        <scope>test</scope>
    </dependency>
    <!-- Rich HTML test results -->
    <dependency>
        <groupId>com.aventstack</groupId>
        <artifactId>extentreports</artifactId>
        <version>5.1.1</version>
    </dependency>
    <!-- Excel test data -->
    <dependency>
        <groupId>org.apache.poi</groupId>
        <artifactId>poi-ooxml</artifactId>
        <version>5.2.5</version>
    </dependency>
    <!-- Auto driver management -->
    <dependency>
        <groupId>io.github.bonigarcia</groupId>
        <artifactId>webdrivermanager</artifactId>
        <version>5.7.0</version>
    </dependency>
</dependencies>
```

---

## Running Tests in CI/CD

```bash
mvn clean test                                    # All tests
mvn clean test -DsuiteXmlFile=testng.xml          # Specific suite
mvn clean test -Dbrowser=firefox                  # Override browser
mvn clean test -Dtest=LoginTest                   # Specific class
mvn clean test -Dtest=LoginTest#testValidLogin    # Specific method
```

| CI/CD Concept | Description |
|---------------|-------------|
| **Continuous Integration** | Tests run automatically on every code push |
| **Jenkins/GitHub Actions** | CI tools that trigger and manage test runs |
| **Headless mode** | Browser without GUI for CI servers |
| **Parallel execution** | Multiple tests simultaneously for speed |
| **Build artifacts** | Test results published for team review |

---

## Common Interview Questions

### Q1: "What type of framework have you built?"

**Answer:** A Hybrid framework with Page Object Model for page abstraction, data-driven testing with Excel via @DataProvider, TestNG for test management, ExtentReports with a TestNG listener for automatic HTML results and failure screenshots, Maven for dependency management, config.properties for environment settings, and DriverFactory with ThreadLocal for parallel execution.

### Q2: "How do you handle different environments (dev, staging, prod)?"

**Answer:** config.properties holds environment settings. ConfigReader loads them at runtime. For CI/CD, Maven system properties override values: `mvn test -Dbase.url=https://prod.example.com`.

### Q3: "Why ThreadLocal for WebDriver?"

**Answer:** ThreadLocal gives each parallel thread its own WebDriver instance. Without it, concurrent tests share one browser, causing random failures and test interference.

### Q4: "How do you generate test results for stakeholders?"

**Answer:** ExtentReports for rich HTML with dashboards and screenshots, integrated through a TestNG listener. TestNG also generates basic HTML in test-output/ for CI/CD integration.

```recall
Q: What are the essential Maven dependencies for a Selenium automation framework?
A: Five essential dependencies:
1. **selenium-java** -- Browser automation via WebDriver
2. **testng** -- Test framework with annotations, assertions, suites
3. **extentreports** -- Rich HTML test results with dashboards
4. **poi-ooxml** -- Apache POI for reading Excel test data
5. **webdrivermanager** -- Auto-downloads correct browser drivers
```

---

## Key Takeaways for Interviews

1. TestNG generates basic HTML in `test-output/`; use **ExtentReports** for rich results
2. Use a **TestNG Listener** for automatic screenshot capture on test failure
3. Four framework types: **Data-driven, Keyword-driven, Hybrid, BDD** -- Hybrid is most common
4. Follow the **Maven project structure** with clear package separation
5. **config.properties** externalizes all environment-specific settings
6. **DriverFactory + ThreadLocal** enables safe parallel test execution
7. Know the complete framework architecture inside out -- most frequently asked in interviews
8. CI/CD integration runs tests headlessly via `mvn clean test`
