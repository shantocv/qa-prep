# Selenium Waits — Synchronization Strategies

**Main:** true

Modern web pages load content dynamically — elements appear, disappear, and change after the initial page load. If your test tries to click a button that hasn't loaded yet, it fails. Waits are the solution. This is one of the **most frequently asked** Selenium interview topics, and the #1 cause of flaky tests when done wrong.

---

## The Problem: Timing Issues

```java
driver.get("https://example.com");
driver.findElement(By.id("dynamicButton")).click();  // NoSuchElementException!
// The button loads via AJAX 2 seconds after page load
// But Selenium tries to find it immediately
```

The page takes time to load, but Selenium runs at computer speed. We need to tell Selenium to **wait** for elements before interacting with them.

---

## Why Thread.sleep() Is Bad

Many beginners use `Thread.sleep()` as a quick fix:

```java
driver.get("https://example.com");
Thread.sleep(5000);  // Wait 5 seconds
driver.findElement(By.id("dynamicButton")).click();  // Works... sometimes
```

### Problems with Thread.sleep()

| Problem | Explanation |
|---------|-------------|
| **Wastes time** | Always waits the full duration, even if element appears in 0.5 seconds |
| **Not reliable** | If the page takes 6 seconds, your 5-second sleep still fails |
| **Adds up** | 10 tests x 5-second sleep = 50 seconds of wasted time |
| **Not dynamic** | Same wait time regardless of network speed, server load, etc. |
| **Code smell** | Shows a lack of understanding of Selenium's wait mechanisms |

**Interview answer:** "Thread.sleep() is a static wait that always pauses for the full specified time. It's unreliable because it might not wait long enough if the page is slow, and it wastes time if the page loads fast. Selenium provides Implicit, Explicit, and Fluent waits that dynamically wait for conditions."

```recall
Q: Why is Thread.sleep() bad practice in Selenium? What should you use instead?
A: **Thread.sleep()** is bad because:
1. Always waits the **full duration** even if the element appears sooner (wastes time)
2. **Not reliable** — may not wait long enough on slow networks
3. **Not condition-based** — just pauses, doesn't check for anything
4. Accumulates across tests, massively slowing down suites

**Use instead:** Explicit Waits (`WebDriverWait` + `ExpectedConditions`) — they poll for a condition and return as soon as it's met, or timeout with a clear error.
```

---

## Implicit Wait

Implicit wait tells WebDriver to wait a certain amount of time when trying to find an element. If the element isn't immediately available, it keeps trying (polling) until the timeout expires.

### Setup

```java
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
```

### How It Works

```java
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

// If the element isn't found immediately, Selenium retries for up to 10 seconds
WebElement button = driver.findElement(By.id("dynamicButton"));
// Selenium polls the DOM repeatedly until found, or throws NoSuchElementException after 10s
```

### Characteristics

| Feature | Details |
|---------|---------|
| Set once | Applied globally to all `findElement`/`findElements` calls |
| Polling | Checks for element repeatedly until timeout |
| Returns | Element as soon as found, or exception at timeout |
| Scope | All element lookups for the entire session |

### Pros and Cons

**Pros:**
- Simple — one line of code, applies everywhere
- Better than Thread.sleep() — stops waiting once element is found

**Cons:**
- Applies to ALL findElement calls (can't have different waits for different elements)
- Only waits for **element presence** — doesn't wait for visibility, clickability, etc.
- Can mask performance issues (you won't notice if a page is slow because the wait covers it)
- Mixing with Explicit waits can cause unexpected behavior

---

## Explicit Wait — The Gold Standard

Explicit wait lets you wait for a **specific condition** on a **specific element**. It's the most flexible and recommended approach.

### Basic Syntax

```java
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;

WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement element = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("result")));
```

### How It Works

1. Starts polling immediately
2. Checks the condition every 500ms (default)
3. If condition is true, returns immediately
4. If timeout is reached, throws `TimeoutException`

### Common ExpectedConditions

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// Wait for element to be visible
WebElement elem = wait.until(
    ExpectedConditions.visibilityOfElementLocated(By.id("result"))
);

// Wait for element to be clickable (visible + enabled)
WebElement btn = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("submitBtn"))
);

// Wait for element to be present in DOM (may not be visible)
WebElement hidden = wait.until(
    ExpectedConditions.presenceOfElementLocated(By.id("hiddenField"))
);

// Wait for text to appear in element
wait.until(
    ExpectedConditions.textToBePresentInElementLocated(By.id("status"), "Complete")
);

// Wait for element to disappear
wait.until(
    ExpectedConditions.invisibilityOfElementLocated(By.id("loadingSpinner"))
);

// Wait for title to contain text
wait.until(ExpectedConditions.titleContains("Dashboard"));

// Wait for URL to contain text
wait.until(ExpectedConditions.urlContains("/dashboard"));

// Wait for alert to be present
wait.until(ExpectedConditions.alertIsPresent());

// Wait for frame to be available and switch to it
wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.id("myFrame")));

// Wait for number of elements to be more than
wait.until(ExpectedConditions.numberOfElementsToBeMoreThan(By.className("item"), 5));
```

### Full ExpectedConditions Reference

| Condition | Waits Until |
|-----------|-------------|
| `presenceOfElementLocated(locator)` | Element exists in DOM |
| `visibilityOfElementLocated(locator)` | Element is visible |
| `elementToBeClickable(locator)` | Element is visible and enabled |
| `invisibilityOfElementLocated(locator)` | Element is NOT visible |
| `textToBePresentInElementLocated(locator, text)` | Element contains specific text |
| `titleContains(text)` | Page title contains text |
| `titleIs(text)` | Page title equals text |
| `urlContains(text)` | URL contains text |
| `alertIsPresent()` | JavaScript alert is showing |
| `stalenessOf(element)` | Element is no longer in DOM |
| `numberOfElementsToBeMoreThan(locator, n)` | More than n elements found |
| `numberOfElementsToBe(locator, n)` | Exactly n elements found |

```recall
Q: What is an Explicit Wait? Write a code example waiting for an element to be clickable.
A: An **Explicit Wait** waits for a specific condition to be true before proceeding. It polls every 500ms and returns as soon as the condition is met, or throws TimeoutException.

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement button = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("submitBtn"))
);
button.click();
```

Common conditions: `visibilityOfElementLocated`, `elementToBeClickable`, `presenceOfElementLocated`, `invisibilityOfElementLocated`, `titleContains`
```

---

## Fluent Wait — Maximum Flexibility

Fluent Wait is like Explicit Wait but gives you more control over polling frequency and which exceptions to ignore.

### Syntax

```java
import org.openqa.selenium.support.ui.FluentWait;

Wait<WebDriver> fluentWait = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(30))        // Maximum wait time
    .pollingEvery(Duration.ofSeconds(2))         // Check every 2 seconds
    .ignoring(NoSuchElementException.class)      // Ignore this exception while waiting
    .ignoring(StaleElementReferenceException.class);

WebElement element = fluentWait.until(driver -> 
    driver.findElement(By.id("dynamicContent"))
);
```

### When to Use Fluent Wait

- When you need custom polling intervals (not the default 500ms)
- When you need to ignore specific exceptions during polling
- When dealing with very slow-loading elements or unreliable networks

### Practical Example: Wait for Custom Condition

```java
Wait<WebDriver> wait = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(30))
    .pollingEvery(Duration.ofSeconds(1))
    .ignoring(NoSuchElementException.class);

// Custom condition: wait until dropdown has more than 1 option
wait.until(driver -> {
    Select dropdown = new Select(driver.findElement(By.id("countries")));
    return dropdown.getOptions().size() > 1;
});
```

---

## Comparing All Wait Types

| Feature | Thread.sleep | Implicit Wait | Explicit Wait | Fluent Wait |
|---------|-------------|---------------|---------------|-------------|
| Wait type | Static | Dynamic | Dynamic | Dynamic |
| Scope | Single line | All findElement calls | Specific element/condition | Specific element/condition |
| Condition | None (just waits) | Element present | Any ExpectedCondition | Any custom condition |
| Polling | None | Default interval | Every 500ms | Configurable |
| Exception handling | None | NoSuchElement | TimeoutException | Configurable |
| Recommended | Never | Rarely | Yes (most cases) | Complex scenarios |

```recall
Q: Compare Implicit Wait, Explicit Wait, and Fluent Wait.
A: | Feature | Implicit | Explicit | Fluent |
|---|---|---|---|
| Scope | Global (all elements) | Specific element | Specific element |
| Condition | Only element presence | ExpectedConditions | Custom condition |
| Polling | Default | Every 500ms | Configurable |
| Set up | Once globally | Per element | Per element |
| Recommended | Simple cases | **Most scenarios** | Complex/custom needs |

**Best practice:** Use Explicit Wait (`WebDriverWait` + `ExpectedConditions`) for most scenarios. Avoid mixing Implicit and Explicit waits.
```

---

## Best Practices

### 1. Don't Mix Implicit and Explicit Waits

```java
// BAD — mixing can cause unpredictable behavior
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
// The implicit 10s and explicit 5s may compound, making it wait up to 15s!
```

### 2. Create a Reusable Wait Utility

```java
public class WaitHelper {
    private WebDriverWait wait;
    
    public WaitHelper(WebDriver driver, int timeoutSeconds) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
    }
    
    public WebElement waitForVisible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }
    
    public WebElement waitForClickable(By locator) {
        return wait.until(ExpectedConditions.elementToBeClickable(locator));
    }
    
    public void waitForInvisible(By locator) {
        wait.until(ExpectedConditions.invisibilityOfElementLocated(locator));
    }
    
    public void waitForText(By locator, String text) {
        wait.until(ExpectedConditions.textToBePresentInElementLocated(locator, text));
    }
}

// Usage in tests
WaitHelper waitHelper = new WaitHelper(driver, 10);
waitHelper.waitForVisible(By.id("result")).click();
```

### 3. Wait Before Acting

```java
// GOOD pattern: wait, then act
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// Wait for spinner to disappear
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.className("loading")));

// Wait for button to be clickable, then click
wait.until(ExpectedConditions.elementToBeClickable(By.id("submit"))).click();

// Wait for text to appear, then verify
wait.until(ExpectedConditions.textToBePresentInElementLocated(
    By.id("message"), "Success"
));
```

---

## Practical Scenarios

### Wait for Page Load After Click

```java
// Click a link that navigates to a new page
driver.findElement(By.linkText("Dashboard")).click();

// Wait for the new page to load
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.titleContains("Dashboard"));
```

### Wait for AJAX Content

```java
// Trigger an AJAX call
driver.findElement(By.id("searchBtn")).click();

// Wait for results to appear
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.numberOfElementsToBeMoreThan(
    By.className("search-result"), 0
));

List<WebElement> results = driver.findElements(By.className("search-result"));
System.out.println("Found " + results.size() + " results");
```

### Wait for Element to Disappear

```java
// Click submit and wait for loading indicator to vanish
driver.findElement(By.id("submit")).click();

WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(30));
wait.until(ExpectedConditions.invisibilityOfElementLocated(
    By.className("loading-spinner")
));

// Now the page is ready
String message = driver.findElement(By.id("result")).getText();
```

---

## Common Interview Questions

### Q1: "What are the different types of waits in Selenium?"

**Answer:** There are three types: Implicit Wait (global, waits for element presence), Explicit Wait (specific, waits for a condition), and Fluent Wait (like explicit but with customizable polling and exception handling). Thread.sleep() exists but should never be used in automation.

### Q2: "Why should you not mix implicit and explicit waits?"

**Answer:** They can compound unpredictably. An implicit wait of 10 seconds combined with an explicit wait of 5 seconds might result in waits of up to 15 seconds because the implicit wait applies during the explicit wait's element lookup, and the timeouts add up.

### Q3: "How do you handle a loading spinner?"

**Answer:** Wait for the spinner to become invisible using Explicit Wait:
`wait.until(ExpectedConditions.invisibilityOfElementLocated(By.className("spinner")));`
Then proceed with the next action.

### Q4: "What is the default polling interval for WebDriverWait?"

**Answer:** 500 milliseconds. It checks the condition every half second. For Fluent Wait, you can customize this with `.pollingEvery()`.

```recall
Q: What is the recommended wait strategy for Selenium tests?
A: Use **Explicit Waits** (`WebDriverWait` + `ExpectedConditions`) as the primary strategy:
1. **Don't** use Thread.sleep() — it's static and wastes time
2. **Avoid** implicit waits — they're global and can conflict with explicit waits
3. **Use** explicit waits for specific conditions: `visibilityOfElementLocated`, `elementToBeClickable`, etc.
4. **Create** a reusable WaitHelper class to avoid repetition
5. **Use** Fluent Wait only for complex scenarios needing custom polling
```

---

## Key Takeaways for Interviews

1. **Thread.sleep()** = bad. Static, wasteful, unreliable
2. **Implicit Wait** = set once globally, only waits for element presence
3. **Explicit Wait** = recommended, waits for specific conditions on specific elements
4. **Fluent Wait** = explicit + custom polling interval + exception ignoring
5. **Don't mix** implicit and explicit waits
6. Default polling interval: 500ms for Explicit, customizable for Fluent
7. Common conditions: `visibilityOfElementLocated`, `elementToBeClickable`, `invisibilityOfElementLocated`
8. Always create a **WaitHelper** utility for clean, reusable wait logic
