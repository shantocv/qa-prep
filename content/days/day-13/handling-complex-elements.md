# Handling Complex Web Elements

Web applications aren't just simple buttons and text fields. You'll encounter JavaScript alerts, iframes, multiple windows, hover menus, drag-and-drop interactions, and more. This lesson covers how to handle all of these tricky scenarios.

---

## JavaScript Alerts

JavaScript alerts are pop-up dialogs that block interaction with the page until dismissed. Selenium can't interact with the page while an alert is open — you must handle it first.

### Three Types of Alerts

| Type | Description | Methods |
|------|-------------|---------|
| **Simple Alert** | Displays a message with OK button | `accept()` |
| **Confirm Alert** | Displays message with OK and Cancel | `accept()` or `dismiss()` |
| **Prompt Alert** | Has a text input field | `sendKeys()`, then `accept()` or `dismiss()` |

### Handling Alerts

```java
import org.openqa.selenium.Alert;

// Step 1: Trigger the alert (click a button that shows it)
driver.findElement(By.id("alertBtn")).click();

// Step 2: Switch to the alert
Alert alert = driver.switchTo().alert();

// Step 3: Interact with the alert
// Get the alert text
String alertText = alert.getText();
System.out.println("Alert says: " + alertText);

// Accept (click OK)
alert.accept();

// Or Dismiss (click Cancel) — for confirm alerts
// alert.dismiss();

// For prompt alerts — type text first
// alert.sendKeys("My response");
// alert.accept();
```

### Complete Example

```java
// Simple alert
driver.findElement(By.id("simpleAlertBtn")).click();
Alert simpleAlert = driver.switchTo().alert();
System.out.println(simpleAlert.getText());  // "This is an alert"
simpleAlert.accept();

// Confirm alert
driver.findElement(By.id("confirmBtn")).click();
Alert confirmAlert = driver.switchTo().alert();
System.out.println(confirmAlert.getText());  // "Are you sure?"
confirmAlert.dismiss();  // Click Cancel

// Prompt alert
driver.findElement(By.id("promptBtn")).click();
Alert promptAlert = driver.switchTo().alert();
promptAlert.sendKeys("John Doe");
promptAlert.accept();
```

### Waiting for an Alert

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.alertIsPresent());
Alert alert = driver.switchTo().alert();
alert.accept();
```

### Handling Unexpected Alerts

```java
public boolean isAlertPresent() {
    try {
        driver.switchTo().alert();
        return true;
    } catch (NoAlertPresentException e) {
        return false;
    }
}

// Usage
if (isAlertPresent()) {
    driver.switchTo().alert().accept();
}
```

```recall
Q: How do you handle JavaScript alerts in Selenium? What are the three alert types?
A: **Switch to the alert, interact, then continue:**
```java
Alert alert = driver.switchTo().alert();
alert.getText();    // Read the message
alert.accept();     // Click OK
alert.dismiss();    // Click Cancel
alert.sendKeys("text"); // Type in prompt
```

Three types:
1. **Simple Alert** — message + OK button → `accept()`
2. **Confirm Alert** — message + OK + Cancel → `accept()` or `dismiss()`
3. **Prompt Alert** — message + text input → `sendKeys()` then `accept()`
```

---

## Handling Frames (iframes)

An iframe is a web page embedded inside another web page. Selenium can only see elements in the current frame — to interact with elements inside an iframe, you must switch to it first.

### Why Frames Matter

```html
<!-- Main page -->
<h1>Main Page</h1>
<iframe id="myFrame" src="embedded.html">
    <!-- This content is in a different frame -->
    <button id="frameBtn">Click Me</button>
</iframe>
```

```java
// This FAILS — Selenium is looking in the main page
driver.findElement(By.id("frameBtn")).click();  // NoSuchElementException!

// Must switch to the frame first
driver.switchTo().frame("myFrame");
driver.findElement(By.id("frameBtn")).click();  // Works!
```

### Three Ways to Switch to a Frame

```java
// 1. By frame ID or name
driver.switchTo().frame("myFrame");

// 2. By index (0-based)
driver.switchTo().frame(0);  // First iframe on the page

// 3. By WebElement
WebElement frameElement = driver.findElement(By.cssSelector("iframe.content-frame"));
driver.switchTo().frame(frameElement);
```

### Switching Back

```java
// Switch to parent frame (one level up)
driver.switchTo().parentFrame();

// Switch back to the main page (default content)
driver.switchTo().defaultContent();
```

### Nested Frames

```html
<iframe id="outerFrame">
    <iframe id="innerFrame">
        <button id="deepBtn">Click</button>
    </iframe>
</iframe>
```

```java
// Must switch through each level
driver.switchTo().frame("outerFrame");
driver.switchTo().frame("innerFrame");
driver.findElement(By.id("deepBtn")).click();

// Switch all the way back to main
driver.switchTo().defaultContent();
```

### Practical Pattern with Waits

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// Wait for frame and switch to it
wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.id("myFrame")));

// Now interact with frame content
driver.findElement(By.id("frameBtn")).click();

// Switch back when done
driver.switchTo().defaultContent();
```

```recall
Q: How do you handle iframes in Selenium?
A: You must **switch to the frame** before interacting with its elements:
```java
// Switch to frame (3 ways)
driver.switchTo().frame("frameId");       // By ID/name
driver.switchTo().frame(0);               // By index
driver.switchTo().frame(webElement);      // By WebElement

// Interact with frame elements
driver.findElement(By.id("frameBtn")).click();

// Switch back to main page
driver.switchTo().defaultContent();
```
**Key rule:** Always switch back to `defaultContent()` when done with the frame, or you won't find elements in the main page.
```

---

## Handling Multiple Windows and Tabs

When clicking a link opens a new window or tab, you need to switch to it.

### Window Handles

Every window/tab has a unique identifier called a **window handle** (a string like `CDwindow-ABC123`).

```java
// Get the current window handle
String mainWindow = driver.getWindowHandle();

// Click a link that opens a new window/tab
driver.findElement(By.linkText("Open New Window")).click();

// Get all window handles
Set<String> allWindows = driver.getWindowHandles();
System.out.println("Windows open: " + allWindows.size());  // 2

// Switch to the new window
for (String window : allWindows) {
    if (!window.equals(mainWindow)) {
        driver.switchTo().window(window);
        break;
    }
}

// Now you're in the new window
System.out.println("New window title: " + driver.getTitle());

// Do your work in the new window...
driver.findElement(By.id("newPageBtn")).click();

// Close the new window and switch back
driver.close();  // Close current window
driver.switchTo().window(mainWindow);  // Switch back to original
```

### Opening a New Tab (Selenium 4)

```java
// Open a new tab
driver.switchTo().newWindow(WindowType.TAB);
driver.get("https://example.com/second-page");

// Open a new window
driver.switchTo().newWindow(WindowType.WINDOW);
driver.get("https://example.com/third-page");
```

### Complete Multi-Window Example

```java
String mainWindow = driver.getWindowHandle();

// Click link that opens new tab
driver.findElement(By.id("newTabLink")).click();

// Wait for the new tab
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.numberOfWindowsToBe(2));

// Switch to new tab
Set<String> handles = driver.getWindowHandles();
for (String handle : handles) {
    if (!handle.equals(mainWindow)) {
        driver.switchTo().window(handle);
    }
}

// Verify we're on the right page
Assert.assertTrue(driver.getTitle().contains("New Page"));

// Close and return
driver.close();
driver.switchTo().window(mainWindow);
```

---

## Actions Class — Advanced User Interactions

The Actions class simulates complex user interactions that can't be done with simple `click()` and `sendKeys()`.

### Import and Setup

```java
import org.openqa.selenium.interactions.Actions;

Actions actions = new Actions(driver);
```

### Mouse Hover

```java
// Hover over a menu item to reveal sub-menu
WebElement menuItem = driver.findElement(By.id("mainMenu"));
Actions actions = new Actions(driver);
actions.moveToElement(menuItem).perform();

// Now click a sub-menu item that appeared
driver.findElement(By.linkText("Sub Option")).click();
```

### Right-Click (Context Menu)

```java
WebElement element = driver.findElement(By.id("rightClickArea"));
Actions actions = new Actions(driver);
actions.contextClick(element).perform();

// Interact with the context menu
driver.findElement(By.id("menuOption1")).click();
```

### Double-Click

```java
WebElement element = driver.findElement(By.id("doubleClickBtn"));
Actions actions = new Actions(driver);
actions.doubleClick(element).perform();
```

### Drag and Drop

```java
WebElement source = driver.findElement(By.id("draggable"));
WebElement target = driver.findElement(By.id("droppable"));

Actions actions = new Actions(driver);
actions.dragAndDrop(source, target).perform();

// Or with offset
actions.dragAndDropBy(source, 100, 50).perform();  // Move 100px right, 50px down
```

### Keyboard Actions

```java
Actions actions = new Actions(driver);

// Hold Ctrl and click (multi-select)
actions.keyDown(Keys.CONTROL)
       .click(element1)
       .click(element2)
       .keyUp(Keys.CONTROL)
       .perform();

// Select all text
actions.keyDown(Keys.CONTROL)
       .sendKeys("a")
       .keyUp(Keys.CONTROL)
       .perform();
```

### Chaining Actions

```java
Actions actions = new Actions(driver);
actions.moveToElement(menu)
       .pause(Duration.ofMillis(500))
       .click(submenuItem)
       .perform();
```

**Important:** Always call `.perform()` at the end — this actually executes the chain!

```recall
Q: What is the Actions class in Selenium? Name four things you can do with it.
A: The **Actions** class handles complex user interactions beyond simple click/type:

1. **Mouse hover:** `actions.moveToElement(element).perform()`
2. **Right-click:** `actions.contextClick(element).perform()`
3. **Double-click:** `actions.doubleClick(element).perform()`
4. **Drag and drop:** `actions.dragAndDrop(source, target).perform()`

Also supports: keyboard actions (keyDown/keyUp), chaining multiple actions, and pausing between steps. Always call `.perform()` to execute.
```

---

## Taking Screenshots

Screenshots are essential for debugging failed tests and for reports.

### Full Page Screenshot

```java
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

// Take screenshot as file
File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);

// Save to a specific location
Files.copy(screenshot.toPath(), 
    Paths.get("screenshots/test_failure.png"), 
    StandardCopyOption.REPLACE_EXISTING);
```

### Screenshot on Failure (Common Pattern)

```java
@AfterMethod
public void afterMethod(ITestResult result) {
    if (result.getStatus() == ITestResult.FAILURE) {
        File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
        String fileName = "screenshots/" + result.getName() + "_" + 
            System.currentTimeMillis() + ".png";
        try {
            Files.copy(screenshot.toPath(), Paths.get(fileName));
            System.out.println("Screenshot saved: " + fileName);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    driver.quit();
}
```

### Element Screenshot (Selenium 4)

```java
// Screenshot of a specific element only
WebElement element = driver.findElement(By.id("errorPanel"));
File elementScreenshot = element.getScreenshotAs(OutputType.FILE);
Files.copy(elementScreenshot.toPath(), 
    Paths.get("screenshots/error_panel.png"));
```

---

## JavaScript Executor

Sometimes Selenium commands don't work on stubborn elements. JavaScriptExecutor lets you run JavaScript directly in the browser.

### When to Use JavaScriptExecutor

- Scrolling to an element
- Clicking a hidden element
- Modifying element attributes
- Getting computed styles
- Handling elements that Selenium can't interact with normally

### Common Uses

```java
import org.openqa.selenium.JavascriptExecutor;

JavascriptExecutor js = (JavascriptExecutor) driver;

// Scroll to an element
WebElement element = driver.findElement(By.id("footer"));
js.executeScript("arguments[0].scrollIntoView(true);", element);

// Scroll to bottom of page
js.executeScript("window.scrollTo(0, document.body.scrollHeight);");

// Click a hidden/obscured element
js.executeScript("arguments[0].click();", element);

// Set value of an input field
js.executeScript("arguments[0].value='new value';", inputField);

// Get page load status
String readyState = (String) js.executeScript("return document.readyState;");
System.out.println("Page state: " + readyState);  // "complete"

// Highlight an element (useful for debugging)
js.executeScript("arguments[0].style.border='3px solid red';", element);

// Remove an attribute
js.executeScript("arguments[0].removeAttribute('disabled');", button);

// Get browser scroll position
Long scrollY = (Long) js.executeScript("return window.pageYOffset;");
```

```recall
Q: What is JavaScriptExecutor in Selenium? When would you use it?
A: **JavaScriptExecutor** runs JavaScript code directly in the browser from your test code.

**When to use:**
- **Scroll to element:** `js.executeScript("arguments[0].scrollIntoView(true);", element)`
- **Click hidden elements:** `js.executeScript("arguments[0].click();", element)`
- **Set input values:** `js.executeScript("arguments[0].value='text';", field)`
- **Check page state:** `js.executeScript("return document.readyState;")`

Use it as a last resort when standard Selenium methods don't work due to DOM complexity or hidden elements.
```

---

## Common Interview Questions

### Q1: "How do you handle a frame within a frame?"

**Answer:** Switch to the outer frame first, then switch to the inner frame. To get back, use `driver.switchTo().defaultContent()` to return to the main page.

### Q2: "How do you handle a new browser window?"

**Answer:** Store the current window handle, click the action that opens the new window, get all window handles, loop through them to find the new one, switch to it, do your work, close it, and switch back to the original handle.

### Q3: "When would you use JavaScriptExecutor?"

**Answer:** When Selenium's built-in methods don't work — scrolling to elements not in view, clicking obscured elements, modifying element attributes, or getting browser state. It's a fallback, not the first choice.

### Q4: "How do you take a screenshot in Selenium?"

**Answer:** Cast the driver to `TakesScreenshot`, call `getScreenshotAs(OutputType.FILE)`, and save the file. Best practice is to take screenshots automatically on test failure using @AfterMethod.

---

## Key Takeaways for Interviews

1. **Alerts:** `driver.switchTo().alert()` then `accept()`, `dismiss()`, `sendKeys()`, or `getText()`
2. **Frames:** Must `switchTo().frame()` before accessing frame elements; `defaultContent()` to return
3. **Windows:** Use `getWindowHandle()` and `getWindowHandles()` to track and switch between windows
4. **Actions class:** For hover, right-click, double-click, drag-and-drop, keyboard combos
5. **Screenshots:** `((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE)` — automate on failure
6. **JavaScriptExecutor:** Last resort for scrolling, clicking hidden elements, modifying DOM
7. Always call **`.perform()`** on Actions chains
8. Always switch back to **defaultContent** after working in frames
