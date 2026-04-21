# Java Control Flow

**Main:** true

Control flow determines the order in which your code executes. Without it, every program would just run line by line from top to bottom. With control flow, your code can make decisions, repeat actions, and handle different scenarios — exactly what you need for test automation.

---

## If/Else — Making Decisions

The most basic decision-making structure. "If this condition is true, do this. Otherwise, do that."

### Basic If

```java
int statusCode = 200;

if (statusCode == 200) {
    System.out.println("Test passed: OK response");
}
```

### If/Else

```java
int statusCode = 404;

if (statusCode == 200) {
    System.out.println("Test passed: OK response");
} else {
    System.out.println("Test failed: Got status " + statusCode);
}
```

### If/Else If/Else Chain

```java
int statusCode = 500;

if (statusCode == 200) {
    System.out.println("Success");
} else if (statusCode == 301 || statusCode == 302) {
    System.out.println("Redirect");
} else if (statusCode == 404) {
    System.out.println("Not Found");
} else if (statusCode >= 500) {
    System.out.println("Server Error");
} else {
    System.out.println("Unknown status: " + statusCode);
}
```

### Real Automation Example: Validate Test Result

```java
public void validateLoginResult(String expectedUser, String actualUser, boolean isLoggedIn) {
    if (!isLoggedIn) {
        System.out.println("FAIL: User is not logged in");
    } else if (!expectedUser.equals(actualUser)) {
        System.out.println("FAIL: Expected " + expectedUser + " but got " + actualUser);
    } else {
        System.out.println("PASS: Login successful for " + actualUser);
    }
}
```

### Ternary Operator (Shorthand If/Else)

```java
// Full if/else
String result;
if (score >= 70) {
    result = "Pass";
} else {
    result = "Fail";
}

// Ternary (one line)
String result = (score >= 70) ? "Pass" : "Fail";
```

The ternary operator is great for simple conditions, but don't nest them — it becomes unreadable.

```recall
Q: What is the ternary operator in Java? When should you use it?
A: The ternary operator is a shorthand for simple if/else:
```java
String result = (condition) ? "valueIfTrue" : "valueIfFalse";
```
Use it for simple, single-value assignments. Avoid nesting ternary operators — use regular if/else for complex logic.
```

---

## Switch Statement

When you have many possible values for a single variable, switch is cleaner than a long if/else chain.

### Basic Switch

```java
String browser = "chrome";

switch (browser) {
    case "chrome":
        System.out.println("Launching Chrome");
        break;
    case "firefox":
        System.out.println("Launching Firefox");
        break;
    case "safari":
        System.out.println("Launching Safari");
        break;
    case "edge":
        System.out.println("Launching Edge");
        break;
    default:
        System.out.println("Unknown browser: " + browser);
        break;
}
```

### Important: The `break` Statement

Without `break`, execution "falls through" to the next case:

```java
int day = 3;
switch (day) {
    case 1:
        System.out.println("Monday");
        // No break! Falls through to case 2
    case 2:
        System.out.println("Tuesday");
        break;
    case 3:
        System.out.println("Wednesday");
        break;
}
// If day = 1, prints BOTH "Monday" AND "Tuesday"!
```

### Switch with Multiple Cases

```java
String day = "Saturday";
switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        System.out.println("Weekday — tests run");
        break;
    case "Saturday":
    case "Sunday":
        System.out.println("Weekend — no tests scheduled");
        break;
}
```

### Enhanced Switch (Java 14+)

Modern Java has a cleaner switch syntax:

```java
String browser = "chrome";

String driverPath = switch (browser) {
    case "chrome" -> "/drivers/chromedriver";
    case "firefox" -> "/drivers/geckodriver";
    case "safari" -> "/drivers/safaridriver";
    default -> throw new IllegalArgumentException("Unknown browser: " + browser);
};
```

No `break` needed — the arrow syntax doesn't fall through.

### Real Automation Example: Browser Factory

```java
public WebDriver createDriver(String browserName) {
    switch (browserName.toLowerCase()) {
        case "chrome":
            return new ChromeDriver();
        case "firefox":
            return new FirefoxDriver();
        case "edge":
            return new EdgeDriver();
        default:
            throw new IllegalArgumentException("Unsupported browser: " + browserName);
    }
}
```

---

## For Loop

Repeats a block of code a specific number of times. The most common loop in Java.

### Syntax

```java
for (initialization; condition; update) {
    // code to repeat
}
```

### Basic Example

```java
// Print numbers 1 to 5
for (int i = 1; i <= 5; i++) {
    System.out.println("Iteration: " + i);
}
// Output: Iteration: 1, Iteration: 2, ... Iteration: 5
```

### How It Works

```java
for (int i = 0; i < 3; i++) {
    System.out.println(i);
}

// Step 1: int i = 0          (initialization — runs once)
// Step 2: 0 < 3? true        (condition check)
// Step 3: print 0            (execute body)
// Step 4: i++  → i = 1       (update)
// Step 5: 1 < 3? true        (condition check)
// Step 6: print 1            (execute body)
// Step 7: i++  → i = 2       (update)
// Step 8: 2 < 3? true        (condition check)
// Step 9: print 2            (execute body)
// Step 10: i++ → i = 3       (update)
// Step 11: 3 < 3? false      (condition check — STOP)
```

### Real Automation Example: Retry Logic

```java
int maxRetries = 3;
boolean success = false;

for (int attempt = 1; attempt <= maxRetries; attempt++) {
    System.out.println("Attempt " + attempt + " of " + maxRetries);
    
    try {
        // Try to click a flaky button
        driver.findElement(By.id("submit")).click();
        success = true;
        break;  // Exit loop on success
    } catch (Exception e) {
        System.out.println("Attempt " + attempt + " failed: " + e.getMessage());
    }
}

if (!success) {
    System.out.println("All " + maxRetries + " attempts failed!");
}
```

### Iterating Over an Array

```java
String[] browsers = {"chrome", "firefox", "edge"};

for (int i = 0; i < browsers.length; i++) {
    System.out.println("Testing on: " + browsers[i]);
}
```

```recall
Q: What are the three parts of a for loop? Write a loop that prints numbers 1 to 10.
A: The three parts: **initialization; condition; update**

```java
for (int i = 1; i <= 10; i++) {
    System.out.println(i);
}
```
- **Initialization** (`int i = 1`): runs once before the loop starts
- **Condition** (`i <= 10`): checked before each iteration; loop stops when false
- **Update** (`i++`): runs after each iteration
```

---

## While Loop

Repeats while a condition is true. Use when you don't know in advance how many times to loop.

### Syntax

```java
while (condition) {
    // code to repeat
    // MUST eventually make condition false, or infinite loop!
}
```

### Basic Example

```java
int count = 0;
while (count < 5) {
    System.out.println("Count: " + count);
    count++;
}
```

### Real Automation Example: Wait for Element

```java
int waitTime = 0;
int maxWait = 30;  // seconds

while (waitTime < maxWait) {
    if (driver.findElements(By.id("results")).size() > 0) {
        System.out.println("Element found after " + waitTime + " seconds");
        break;
    }
    Thread.sleep(1000);  // Wait 1 second
    waitTime++;
}

if (waitTime >= maxWait) {
    System.out.println("Timeout: Element not found after " + maxWait + " seconds");
}
```

**Note:** In real automation, use Selenium's built-in waits (Day 13) instead of manual while loops. This is just for understanding the concept.

---

## Do-While Loop

Like a while loop, but **always runs at least once** — the condition is checked after the first execution.

### Syntax

```java
do {
    // code to repeat (runs at least once)
} while (condition);
```

### Example

```java
int attempt = 0;
boolean loggedIn = false;

do {
    attempt++;
    System.out.println("Login attempt " + attempt);
    // try to log in...
    loggedIn = attemptLogin();
} while (!loggedIn && attempt < 3);
```

### While vs Do-While

```java
// While: might never run
int x = 10;
while (x < 5) {
    System.out.println(x);  // Never executes! 10 < 5 is false
}

// Do-While: always runs at least once
int x = 10;
do {
    System.out.println(x);  // Prints 10 (runs once before checking)
} while (x < 5);
```

---

## Enhanced For Loop (For-Each)

The cleanest way to iterate over arrays and collections. You don't need an index variable.

### Syntax

```java
for (Type item : collection) {
    // use item
}
```

### Examples

```java
// Array
String[] browsers = {"chrome", "firefox", "edge"};
for (String browser : browsers) {
    System.out.println("Testing on: " + browser);
}

// ArrayList
ArrayList<String> testCases = new ArrayList<>();
testCases.add("Login Test");
testCases.add("Search Test");
testCases.add("Checkout Test");

for (String testCase : testCases) {
    System.out.println("Running: " + testCase);
}
```

### When to Use For-Each vs Regular For

| Use For-Each | Use Regular For |
|-------------|----------------|
| Just need each element | Need the index number |
| Read-only iteration | Need to modify elements |
| Cleaner code is priority | Need to iterate backwards |

```java
// For-each: clean, but no index
for (String name : names) {
    System.out.println(name);
}

// Regular for: when you need the index
for (int i = 0; i < names.length; i++) {
    System.out.println("Student " + (i + 1) + ": " + names[i]);
}
```

```recall
Q: What is the enhanced for loop (for-each)? When would you use a regular for loop instead?
A: The enhanced for loop iterates over each element in an array or collection without needing an index:
```java
for (String item : collection) {
    System.out.println(item);
}
```
Use a **regular for** loop when you need:
- The index value
- To modify elements during iteration
- To iterate backwards
- To skip or process multiple elements at once
```

---

## Break and Continue

### Break — Exit the Loop Immediately

```java
// Find the first number greater than 50
int[] numbers = {10, 25, 38, 55, 72, 90};
for (int num : numbers) {
    if (num > 50) {
        System.out.println("Found: " + num);
        break;  // Stop looping
    }
}
// Output: Found: 55
```

### Continue — Skip This Iteration

```java
// Print only even numbers
for (int i = 1; i <= 10; i++) {
    if (i % 2 != 0) {
        continue;  // Skip odd numbers
    }
    System.out.println(i);
}
// Output: 2, 4, 6, 8, 10
```

### Real Automation Example

```java
String[] testCases = {"login", "SKIP_search", "checkout", "SKIP_payment", "logout"};

for (String tc : testCases) {
    if (tc.startsWith("SKIP_")) {
        System.out.println("Skipping: " + tc);
        continue;  // Skip this test case
    }
    System.out.println("Running: " + tc);
    // execute test...
}
```

---

## Nested Loops

Loops inside loops — common for testing combinations.

```java
// Test all browser + OS combinations
String[] browsers = {"Chrome", "Firefox"};
String[] systems = {"Windows", "macOS", "Linux"};

for (String browser : browsers) {
    for (String os : systems) {
        System.out.println("Test: " + browser + " on " + os);
    }
}
// Output:
// Test: Chrome on Windows
// Test: Chrome on macOS
// Test: Chrome on Linux
// Test: Firefox on Windows
// Test: Firefox on macOS
// Test: Firefox on Linux
```

---

## Common Loop Patterns in Test Automation

### Pattern 1: Process Test Data

```java
String[][] testData = {
    {"admin", "admin123", "Dashboard"},
    {"user", "user123", "Home"},
    {"guest", "guest123", "Welcome"}
};

for (String[] data : testData) {
    String username = data[0];
    String password = data[1];
    String expectedPage = data[2];
    System.out.println("Testing login: " + username + " → expects " + expectedPage);
}
```

### Pattern 2: Verify List Contents

```java
String[] expectedItems = {"Laptop", "Mouse", "Keyboard"};
// Assume actualItems comes from the web page

for (String expected : expectedItems) {
    boolean found = false;
    for (String actual : actualItems) {
        if (expected.equals(actual)) {
            found = true;
            break;
        }
    }
    System.out.println(expected + ": " + (found ? "PASS" : "FAIL"));
}
```

---

## Common Interview Questions

### Q1: "What is the difference between while and do-while?"

**Answer:** A while loop checks the condition before each iteration, so it might never execute. A do-while loop checks the condition after each iteration, so it always runs at least once.

### Q2: "What is an infinite loop? How can it happen?"

**Answer:** An infinite loop runs forever because its exit condition is never met. Common causes: forgetting to update the loop variable, condition that never becomes false, or a break statement that's unreachable.

```java
// Infinite loop (missing update)
while (true) {
    // runs forever unless there's a break
}

// Accidental infinite loop
int i = 0;
while (i < 10) {
    System.out.println(i);
    // Forgot i++! i is always 0, always < 10
}
```

### Q3: "When would you use a for loop vs a while loop?"

**Answer:** Use a for loop when you know the number of iterations in advance (e.g., iterating an array). Use a while loop when the number of iterations is unknown and depends on a condition (e.g., retrying until success, reading until end of file).

### Q4: "What is the difference between break and continue?"

**Answer:** `break` exits the entire loop immediately. `continue` skips the rest of the current iteration and moves to the next one.

```recall
Q: Compare all loop types in Java — when would you use each?
A: | Loop | Use When |
|------|----------|
| **for** | Known number of iterations, need index variable |
| **for-each** | Iterating over array/collection, no index needed |
| **while** | Unknown iterations, condition checked before each loop |
| **do-while** | Must run at least once, condition checked after |

- Use **break** to exit a loop early
- Use **continue** to skip the current iteration
```

---

## Key Takeaways for Interviews

1. **if/else** for decisions, **switch** for many-value comparisons
2. **for loop** when you know the count; **while** when you don't
3. **do-while** guarantees at least one execution
4. **for-each** is the cleanest way to iterate collections
5. **break** exits the loop; **continue** skips to the next iteration
6. Always ensure loops have an exit condition to avoid infinite loops
7. Nested loops create combinations — useful for test matrices
8. Switch needs `break` or it falls through (unless using enhanced switch with `->`)
