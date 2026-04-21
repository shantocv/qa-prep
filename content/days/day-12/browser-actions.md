# Browser Actions and Element Interactions

Once you've found elements with locators, you need to interact with them — click buttons, type text, read content, navigate pages. This lesson covers all the essential browser actions you'll use in every test.

---

## Navigation Commands

### Basic Navigation

```java
// Navigate to a URL (waits for page to load)
driver.get("https://example.com");

// Alternative navigation method
driver.navigate().to("https://example.com");

// Browser back button
driver.navigate().back();

// Browser forward button
driver.navigate().forward();

// Refresh the page
driver.navigate().refresh();
```

### get() vs navigate().to()

Both navigate to a URL. The difference is subtle:

| Method | Behavior |
|--------|----------|
| `driver.get(url)` | Navigates and waits for page load |
| `driver.navigate().to(url)` | Same navigation, but part of the Navigation interface |

In practice, they behave identically for most test scenarios. Use `driver.get()` for the first navigation and `navigate()` when you need back/forward/refresh as well.

### Getting Page Information

```java
// Current URL
String currentUrl = driver.getCurrentUrl();
System.out.println("URL: " + currentUrl);

// Page title
String title = driver.getTitle();
System.out.println("Title: " + title);

// Page source (full HTML)
String pageSource = driver.getPageSource();
boolean hasLoginForm = pageSource.contains("loginForm");
```

---

## Finding Elements and Basic Interactions

### Click

```java
// Click a button
driver.findElement(By.id("submitBtn")).click();

// Click a link
driver.findElement(By.linkText("Sign Up")).click();

// Click a checkbox
driver.findElement(By.id("agreeTerms")).click();
```

### sendKeys — Typing Text

```java
// Type in a text field
WebElement usernameField = driver.findElement(By.id("username"));
usernameField.sendKeys("admin");

// Type in password field
driver.findElement(By.name("password")).sendKeys("secret123");

// Clear field first, then type
WebElement emailField = driver.findElement(By.id("email"));
emailField.clear();
emailField.sendKeys("user@example.com");
```

### Special Keys

```java
import org.openqa.selenium.Keys;

// Press Enter
driver.findElement(By.id("search")).sendKeys("Selenium" + Keys.ENTER);

// Press Tab
driver.findElement(By.id("username")).sendKeys("admin" + Keys.TAB);

// Keyboard shortcuts
driver.findElement(By.id("textArea")).sendKeys(Keys.CONTROL + "a"); // Select all
driver.findElement(By.id("textArea")).sendKeys(Keys.CONTROL + "c"); // Copy

// Clear field using keyboard
WebElement field = driver.findElement(By.id("input"));
field.sendKeys(Keys.CONTROL + "a");
field.sendKeys(Keys.DELETE);
```

```recall
Q: How do you type text into a field and submit it in Selenium?
A: ```java
// Find the field, clear it, type text
WebElement field = driver.findElement(By.id("search"));
field.clear();
field.sendKeys("search term");

// Submit by pressing Enter
field.sendKeys(Keys.ENTER);

// Or click a submit button
driver.findElement(By.id("submitBtn")).click();
```
Always **clear()** the field first to remove any existing text, then **sendKeys()** to type.
```

---

## Getting Text and Attributes

### getText() — Visible Text

```java
// Get the text of an element
WebElement heading = driver.findElement(By.tagName("h1"));
String headingText = heading.getText();
System.out.println("Heading: " + headingText);

// Get text of an error message
String errorMsg = driver.findElement(By.className("error-message")).getText();
if (errorMsg.contains("Invalid")) {
    System.out.println("Error displayed correctly");
}
```

### getAttribute() — Element Attributes

```java
// Get the value of an input field
String inputValue = driver.findElement(By.id("username")).getAttribute("value");

// Get the href of a link
String linkUrl = driver.findElement(By.linkText("Home")).getAttribute("href");

// Get any attribute
String placeholder = driver.findElement(By.id("email")).getAttribute("placeholder");
String cssClass = driver.findElement(By.id("alert")).getAttribute("class");
String isRequired = driver.findElement(By.id("name")).getAttribute("required");
```

### getText() vs getAttribute("value")

This is a common source of confusion:

```html
<input type="text" id="name" value="John">  <!-- getAttribute("value") → "John" -->
<span id="label">Welcome John</span>         <!-- getText() → "Welcome John" -->
```

| Method | Returns | Used For |
|--------|---------|----------|
| `getText()` | Visible text between tags | `<span>This text</span>` |
| `getAttribute("value")` | Value attribute of form elements | `<input value="this value">` |
| `getAttribute("href")` | Link URL | `<a href="this url">` |

---

## Checking Element State

### isDisplayed(), isEnabled(), isSelected()

```java
WebElement submitBtn = driver.findElement(By.id("submit"));
WebElement checkbox = driver.findElement(By.id("agree"));

// Is the element visible on the page?
boolean visible = submitBtn.isDisplayed();

// Is the element enabled (not grayed out)?
boolean enabled = submitBtn.isEnabled();

// Is a checkbox/radio button checked?
boolean checked = checkbox.isSelected();

// Practical usage
if (submitBtn.isDisplayed() && submitBtn.isEnabled()) {
    submitBtn.click();
} else {
    System.out.println("Submit button is not ready");
}
```

### Common Validation Pattern

```java
// Validate login form state
public void validateLoginForm() {
    WebElement username = driver.findElement(By.id("username"));
    WebElement password = driver.findElement(By.id("password"));
    WebElement loginBtn = driver.findElement(By.id("loginBtn"));
    WebElement rememberMe = driver.findElement(By.id("remember"));
    
    // Assertions
    assert username.isDisplayed() : "Username field not visible";
    assert password.isDisplayed() : "Password field not visible";
    assert loginBtn.isEnabled() : "Login button is disabled";
    assert !rememberMe.isSelected() : "Remember me should be unchecked by default";
    
    System.out.println("Login form validation: PASSED");
}
```

```recall
Q: What do isDisplayed(), isEnabled(), and isSelected() do? When would you use each?
A: - **isDisplayed()** — Returns true if element is visible on page (not hidden by CSS). Use to verify elements appear correctly.
- **isEnabled()** — Returns true if element is interactive (not disabled/grayed out). Use before clicking buttons.
- **isSelected()** — Returns true if checkbox/radio is checked. Use to verify toggle states.

Common pattern: `if (button.isDisplayed() && button.isEnabled()) { button.click(); }`
```

---

## Handling Dropdowns with the Select Class

HTML dropdowns (`<select>` elements) need special handling. Selenium provides the `Select` class for this.

### HTML Dropdown

```html
<select id="country">
    <option value="">Select a country</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
    <option value="ca">Canada</option>
    <option value="au">Australia</option>
</select>
```

### Using the Select Class

```java
import org.openqa.selenium.support.ui.Select;

// Create a Select object
WebElement dropdownElement = driver.findElement(By.id("country"));
Select dropdown = new Select(dropdownElement);

// Select by visible text
dropdown.selectByVisibleText("United Kingdom");

// Select by value attribute
dropdown.selectByValue("ca");

// Select by index (0-based)
dropdown.selectByIndex(1);  // Selects "United States" (index 0 is "Select a country")
```

### Reading Dropdown Information

```java
Select dropdown = new Select(driver.findElement(By.id("country")));

// Get the currently selected option
WebElement selected = dropdown.getFirstSelectedOption();
System.out.println("Selected: " + selected.getText());

// Get all options
List<WebElement> options = dropdown.getOptions();
System.out.println("Total options: " + options.size());

for (WebElement option : options) {
    System.out.println(" - " + option.getText() + " (value: " + option.getAttribute("value") + ")");
}
```

### Multi-Select Dropdowns

```java
Select multiSelect = new Select(driver.findElement(By.id("skills")));

// Check if it's multi-select
if (multiSelect.isMultiple()) {
    multiSelect.selectByVisibleText("Java");
    multiSelect.selectByVisibleText("Python");
    multiSelect.selectByVisibleText("JavaScript");
    
    // Deselect
    multiSelect.deselectByVisibleText("Python");
    
    // Deselect all
    multiSelect.deselectAll();
    
    // Get all selected options
    List<WebElement> selectedOptions = multiSelect.getAllSelectedOptions();
}
```

### Non-Select Dropdowns (Custom Dropdowns)

Many modern web apps use custom dropdowns (divs styled to look like dropdowns) instead of `<select>`. These can't use the Select class:

```java
// Click to open the custom dropdown
driver.findElement(By.cssSelector(".dropdown-trigger")).click();

// Wait for options to appear, then click the desired option
driver.findElement(By.xpath("//li[text()='United Kingdom']")).click();
```

```recall
Q: How do you handle dropdown elements in Selenium? Name three selection methods.
A: Use the **Select** class for `<select>` HTML elements:
```java
Select dropdown = new Select(driver.findElement(By.id("country")));
```

Three selection methods:
1. **selectByVisibleText("text")** — matches the displayed text
2. **selectByValue("value")** — matches the value attribute
3. **selectByIndex(n)** — selects by position (0-based)

For **custom dropdowns** (non-`<select>`): click the trigger to open, then click the desired option element directly.
```

---

## Window Management

### Maximize, Minimize, Full Screen

```java
// Maximize window
driver.manage().window().maximize();

// Set specific size
driver.manage().window().setSize(new Dimension(1920, 1080));

// Get current size
Dimension size = driver.manage().window().getSize();
System.out.println("Width: " + size.getWidth() + ", Height: " + size.getHeight());

// Full screen
driver.manage().window().fullscreen();

// Minimize (Selenium 4)
driver.manage().window().minimize();
```

---

## Working with Multiple Elements

```java
// Find all links on the page
List<WebElement> links = driver.findElements(By.tagName("a"));
System.out.println("Found " + links.size() + " links");

// Print all link texts and URLs
for (WebElement link : links) {
    String text = link.getText();
    String href = link.getAttribute("href");
    if (!text.isEmpty()) {
        System.out.println(text + " → " + href);
    }
}

// Find all items in a list
List<WebElement> items = driver.findElements(By.cssSelector(".product-card"));
for (int i = 0; i < items.size(); i++) {
    String name = items.get(i).findElement(By.className("product-name")).getText();
    String price = items.get(i).findElement(By.className("product-price")).getText();
    System.out.println((i + 1) + ". " + name + " — " + price);
}
```

### Finding Elements Within Elements

```java
// Find a specific row, then find elements within it
WebElement row = driver.findElement(By.cssSelector("tr:nth-child(3)"));
String name = row.findElement(By.className("name-cell")).getText();
String email = row.findElement(By.className("email-cell")).getText();
```

---

## Complete Example: Login Test

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;

public class LoginTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        
        try {
            // 1. Navigate to login page
            driver.get("https://example.com/login");
            driver.manage().window().maximize();
            
            // 2. Enter credentials
            WebElement username = driver.findElement(By.id("username"));
            username.clear();
            username.sendKeys("admin");
            
            WebElement password = driver.findElement(By.id("password"));
            password.clear();
            password.sendKeys("admin123");
            
            // 3. Click login
            driver.findElement(By.cssSelector("button[type='submit']")).click();
            
            // 4. Verify successful login
            String pageTitle = driver.getTitle();
            String currentUrl = driver.getCurrentUrl();
            
            if (pageTitle.contains("Dashboard") && currentUrl.contains("/dashboard")) {
                System.out.println("TEST PASSED: Login successful");
            } else {
                System.out.println("TEST FAILED: Not on dashboard");
                System.out.println("  Title: " + pageTitle);
                System.out.println("  URL: " + currentUrl);
            }
            
        } catch (Exception e) {
            System.out.println("TEST ERROR: " + e.getMessage());
        } finally {
            driver.quit();
        }
    }
}
```

---

## Common Interview Questions

### Q1: "How do you get the text of a web element?"

**Answer:** Use `element.getText()` for visible text between HTML tags. Use `element.getAttribute("value")` for the value of form fields like text inputs. Use `element.getAttribute("innerText")` if getText() returns empty (for hidden elements).

### Q2: "What is the difference between clear() and sendKeys()?"

**Answer:** `clear()` removes all existing text from an input field. `sendKeys()` types new text into the field. Best practice is to call `clear()` before `sendKeys()` to ensure the field starts empty: `field.clear(); field.sendKeys("new text");`

### Q3: "How do you handle non-Select dropdowns?"

**Answer:** Click the dropdown trigger element to open it, wait for options to appear, then click the desired option directly using findElement. These custom dropdowns use divs and JavaScript instead of the native `<select>` element.

---

## Key Takeaways for Interviews

1. **get()** navigates to URL; **navigate()** provides back, forward, refresh
2. **sendKeys()** types text; always **clear()** first
3. **getText()** for visible text; **getAttribute("value")** for input values
4. **isDisplayed/isEnabled/isSelected** check element state
5. Use the **Select** class for `<select>` dropdowns with three selection methods
6. **findElement** returns one element (or throws); **findElements** returns a list (or empty)
7. Always use **try/finally** with **driver.quit()** for cleanup
8. **Keys** class provides special keys (Enter, Tab, Control)
