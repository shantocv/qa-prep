# Selenium WebDriver Setup and Fundamentals

**Main:** true

Selenium is the most widely used tool for automating web browsers. If you're interviewing for any QA automation role, Selenium knowledge is almost always a requirement. This lesson covers what Selenium is, how it works under the hood, and how to set it up from scratch.

---

## What Is Selenium?

Selenium is an **open-source framework** for automating web browser interactions. It lets you write code that controls a browser — clicking buttons, filling forms, reading text, navigating pages — just like a human user would, but faster and repeatable.

### What Selenium Is NOT

- NOT a testing framework (it needs TestNG/JUnit for assertions and test management)
- NOT a tool for desktop or mobile app testing (use Appium for mobile)
- NOT a performance testing tool (use JMeter, k6, etc.)
- NOT built for API testing (use REST Assured, Postman)

Selenium is specifically for **web browser automation**.

---

## Selenium Components

Selenium has three main components. Interviewers love asking about this.

### 1. Selenium IDE (Integrated Development Environment)

- **What:** Browser extension (Chrome/Firefox) for recording and playing back tests
- **Who uses it:** Beginners, non-programmers, quick exploratory checks
- **Limitations:** No programming logic, limited to simple record-and-playback, brittle tests
- **Interview answer:** "Good for quick prototyping, but not suitable for serious test automation"

### 2. Selenium WebDriver

- **What:** The core library that lets you write code to control browsers
- **Who uses it:** QA engineers, SDETs, automation engineers
- **Languages:** Java, Python, C#, Ruby, JavaScript, Kotlin
- **This is what you'll use 99% of the time**

### 3. Selenium Grid

- **What:** Allows running tests in parallel across multiple machines and browsers
- **Who uses it:** Teams needing to run tests on different browsers/OS simultaneously
- **Architecture:** Hub (coordinator) + Nodes (machines running tests)
- **Interview answer:** "Used for parallel execution and cross-browser testing at scale"

| Component | Purpose | Complexity |
|-----------|---------|------------|
| Selenium IDE | Record and playback | Beginner |
| Selenium WebDriver | Code-based browser automation | Intermediate |
| Selenium Grid | Parallel execution on multiple machines | Advanced |

```recall
Q: What are the three components of Selenium? Briefly describe each.
A: 1. **Selenium IDE** — Browser extension for recording/playback. Good for prototyping, not for serious automation.
2. **Selenium WebDriver** — Core library for writing code to control browsers. Supports Java, Python, C#, etc. This is what professionals use.
3. **Selenium Grid** — Runs tests in parallel across multiple machines/browsers. Has a Hub (coordinator) and Nodes (test runners).
```

---

## WebDriver Architecture — How It Works

Understanding the architecture is a common interview question and helps you debug issues.

### The Communication Flow

```
Your Test Code (Java)
        │
        ▼
  Selenium WebDriver API
        │
        ▼
  Browser Driver (e.g., ChromeDriver)
        │
        ▼
    Browser (Chrome)
        │
        ▼
    Web Application
```

### Step-by-Step

1. **Your code** calls a WebDriver method: `driver.findElement(By.id("login"))`
2. **Selenium WebDriver** converts this into an HTTP request (JSON Wire Protocol / W3C WebDriver Protocol)
3. **Browser Driver** (ChromeDriver, GeckoDriver, etc.) receives the HTTP request
4. **Browser Driver** translates it into browser-specific commands
5. **Browser** executes the command (finds the element with id="login")
6. **Browser** sends the result back through the same chain
7. **Your code** receives the result (the element, or an exception if not found)

### Key Point: The Browser Driver

Each browser needs its own driver:

| Browser | Driver | Download From |
|---------|--------|---------------|
| Chrome | ChromeDriver | chromedriver.chromium.org |
| Firefox | GeckoDriver | github.com/mozilla/geckodriver |
| Edge | EdgeDriver | developer.microsoft.com/edge |
| Safari | SafariDriver | Built into macOS |

**Selenium 4.6+** introduced **Selenium Manager** that automatically downloads the correct driver. You no longer need to manually download and configure drivers in most cases!

```recall
Q: Explain the Selenium WebDriver architecture. How does your code communicate with the browser?
A: The flow: **Test Code → WebDriver API → Browser Driver → Browser**

1. Your Java code calls WebDriver methods
2. WebDriver converts them to HTTP requests (W3C WebDriver Protocol)
3. The **Browser Driver** (e.g., ChromeDriver) receives these requests
4. The Browser Driver translates them into browser-native commands
5. The **Browser** executes the commands and returns results back through the chain

Each browser needs its own driver (ChromeDriver for Chrome, GeckoDriver for Firefox, etc.). Selenium Manager (4.6+) auto-downloads drivers.
```

---

## Setting Up Selenium with Java and Maven

### What Is Maven?

Maven is a **build tool** that manages your project's dependencies (libraries). Instead of manually downloading JAR files, you list what you need in a `pom.xml` file, and Maven downloads everything automatically.

### Step 1: Create a Maven Project

**In IntelliJ IDEA:**
1. File → New → Project
2. Select "Maven" as the build system
3. Enter Group ID (e.g., `com.yourcompany`) and Artifact ID (e.g., `selenium-tests`)
4. Click Create

### Step 2: Add Dependencies to pom.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.yourcompany</groupId>
    <artifactId>selenium-tests</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
    </properties>

    <dependencies>
        <!-- Selenium WebDriver -->
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>4.18.1</version>
        </dependency>

        <!-- TestNG (test framework) -->
        <dependency>
            <groupId>org.testng</groupId>
            <artifactId>testng</artifactId>
            <version>7.9.0</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
</project>
```

### Step 3: Let Maven Download Dependencies

In IntelliJ: Right-click pom.xml → Maven → Reload Project

Or from command line:
```bash
mvn clean install
```

---

## Your First Selenium Test

### The Code

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class FirstTest {
    public static void main(String[] args) {
        // Step 1: Create a WebDriver instance (opens Chrome)
        WebDriver driver = new ChromeDriver();
        
        // Step 2: Navigate to a URL
        driver.get("https://www.google.com");
        
        // Step 3: Get the page title
        String title = driver.getTitle();
        System.out.println("Page title: " + title);
        
        // Step 4: Verify the title
        if (title.contains("Google")) {
            System.out.println("TEST PASSED!");
        } else {
            System.out.println("TEST FAILED! Expected 'Google' in title, got: " + title);
        }
        
        // Step 5: Close the browser
        driver.quit();
    }
}
```

### What Each Line Does

```java
WebDriver driver = new ChromeDriver();
// Creates a ChromeDriver instance
// Selenium Manager auto-downloads chromedriver if needed
// Opens a new Chrome browser window

driver.get("https://www.google.com");
// Navigates to the URL
// Waits for the page to load completely

String title = driver.getTitle();
// Gets the text in the browser's title bar

driver.quit();
// Closes ALL browser windows and ends the WebDriver session
// ALWAYS call this — even if the test fails (use finally block!)
```

### close() vs quit()

| Method | What It Does |
|--------|-------------|
| `driver.close()` | Closes the **current** browser window/tab only |
| `driver.quit()` | Closes **all** browser windows and ends the WebDriver session |

**Always use `quit()` in your teardown.** Using `close()` can leave orphaned browser processes.

---

## ChromeDriver Options

You can customize the browser behavior:

```java
import org.openqa.selenium.chrome.ChromeOptions;

ChromeOptions options = new ChromeOptions();

// Run without visible browser window (for CI/CD)
options.addArguments("--headless=new");

// Maximize window
options.addArguments("--start-maximized");

// Disable notifications
options.addArguments("--disable-notifications");

// Set window size
options.addArguments("--window-size=1920,1080");

// Disable images (faster page loads)
options.addArguments("--blink-settings=imagesEnabled=false");

// Create driver with options
WebDriver driver = new ChromeDriver(options);
```

### Headless Mode

Running without a visible browser. Essential for CI/CD pipelines:

```java
ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new");
WebDriver driver = new ChromeDriver(options);

// Everything works the same, just no visible browser window
driver.get("https://example.com");
System.out.println(driver.getTitle());
driver.quit();
```

```recall
Q: What is headless mode in Selenium? When would you use it?
A: **Headless mode** runs the browser without a visible window — all operations happen in the background.

**When to use:**
- CI/CD pipelines (servers don't have displays)
- Running tests faster (no rendering overhead)
- Background test execution on your machine

**Setup:** `options.addArguments("--headless=new");`

Everything works the same as regular mode — finding elements, clicking, reading text — but you can't visually see what's happening.
```

---

## Project Structure

A well-organized Selenium project looks like this:

```
selenium-tests/
├── pom.xml
├── src/
│   ├── main/
│   │   └── java/
│   │       └── com/yourcompany/
│   │           ├── pages/           # Page Object classes
│   │           │   ├── LoginPage.java
│   │           │   └── DashboardPage.java
│   │           └── utils/           # Utility classes
│   │               ├── DriverFactory.java
│   │               └── ConfigReader.java
│   └── test/
│       ├── java/
│       │   └── com/yourcompany/
│       │       └── tests/           # Test classes
│       │           ├── LoginTest.java
│       │           └── SearchTest.java
│       └── resources/
│           ├── testng.xml           # Test suite config
│           └── testdata/            # Test data files
│               └── users.csv
```

---

## Common Interview Questions

### Q1: "What is Selenium? What are its limitations?"

**Answer:** Selenium is an open-source framework for automating web browsers. Limitations: only works with web apps (not desktop/mobile), no built-in reporting (needs TestNG/ExtentReports), no built-in test management, cannot handle CAPTCHA or OTP, cannot automate file upload dialogs in some cases.

### Q2: "What is the difference between Selenium 3 and Selenium 4?"

**Answer:** Key Selenium 4 improvements: W3C WebDriver Protocol (standardized), relative locators (above/below/near), new window/tab management, improved Selenium Grid architecture, Chrome DevTools Protocol (CDP) support, Selenium Manager for automatic driver management.

### Q3: "Why do you need a browser driver?"

**Answer:** The browser driver (e.g., ChromeDriver) acts as a bridge between Selenium WebDriver and the actual browser. Selenium sends commands via HTTP to the driver, which translates them into browser-native instructions. Each browser needs its own driver because each browser has a different internal API.

### Q4: "What is the difference between driver.get() and driver.navigate().to()?"

**Answer:** `driver.get()` navigates to a URL and waits for the page to fully load. `driver.navigate().to()` does the same but is part of the navigation interface that also provides `back()`, `forward()`, and `refresh()` methods. Functionally, both navigate to a URL the same way.

---

## Key Takeaways for Interviews

1. Selenium has 3 components: **IDE** (record/playback), **WebDriver** (code-based), **Grid** (parallel execution)
2. Architecture: **Code → WebDriver API → Browser Driver → Browser**
3. Each browser needs its own driver; **Selenium Manager** (4.6+) auto-downloads them
4. Use **Maven** to manage Selenium dependencies via `pom.xml`
5. **close()** = current window; **quit()** = all windows + end session
6. **Headless mode** = no visible browser, useful for CI/CD
7. Always use **quit()** in a finally block to prevent orphaned browser processes
8. Selenium only does browser automation — needs TestNG/JUnit for test framework features
