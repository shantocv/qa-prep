# Exception Handling in Java

Exceptions are errors that happen while your program is running. In test automation, exceptions are everywhere — elements not found, timeouts, network failures, unexpected popups. Handling them properly is the difference between a robust test suite and one that crashes randomly.

---

## What Is an Exception?

An exception is an event that disrupts the normal flow of a program. When something goes wrong, Java creates an exception object containing information about the error (type, message, stack trace).

### Without Exception Handling

```java
int[] numbers = {1, 2, 3};
System.out.println(numbers[5]);  // ArrayIndexOutOfBoundsException!
System.out.println("This line never runs");  // Program crashed above
```

### With Exception Handling

```java
int[] numbers = {1, 2, 3};
try {
    System.out.println(numbers[5]);
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Error: Index out of bounds - " + e.getMessage());
}
System.out.println("Program continues normally");  // This DOES run
```

---

## try/catch/finally

### Basic Structure

```java
try {
    // Code that might throw an exception
    risky_operation();
} catch (ExceptionType e) {
    // Handle the exception
    System.out.println("Something went wrong: " + e.getMessage());
} finally {
    // ALWAYS runs — whether exception occurred or not
    cleanup();
}
```

### try/catch — Handle the Error

```java
try {
    String text = null;
    System.out.println(text.length());  // NullPointerException!
} catch (NullPointerException e) {
    System.out.println("Caught: " + e.getMessage());
}
```

### Multiple catch Blocks

```java
try {
    String input = "abc";
    int number = Integer.parseInt(input);  // NumberFormatException
    int[] arr = new int[number];
    arr[100] = 5;  // ArrayIndexOutOfBoundsException (if above succeeds)
} catch (NumberFormatException e) {
    System.out.println("Invalid number format: " + e.getMessage());
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Array index error: " + e.getMessage());
} catch (Exception e) {
    // Catch-all for any other exception
    System.out.println("Unexpected error: " + e.getMessage());
}
```

**Order matters!** Catch specific exceptions first, then general ones. Putting `Exception` (the parent) first would catch everything, making specific catches unreachable.

### Multi-catch (Java 7+)

```java
try {
    // some code
} catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
    System.out.println("Error: " + e.getMessage());
}
```

### finally — Always Runs

```java
WebDriver driver = null;
try {
    driver = new ChromeDriver();
    driver.get("https://example.com");
    // test code...
} catch (Exception e) {
    System.out.println("Test failed: " + e.getMessage());
} finally {
    // This runs whether the test passed or failed
    if (driver != null) {
        driver.quit();  // Always close the browser!
    }
}
```

**When does finally run?**
- After try block (if no exception)
- After catch block (if exception was caught)
- Even if there's a `return` statement in try or catch!

The only exception: `System.exit()` kills the JVM before finally can run.

```recall
Q: What is the purpose of the finally block? When does it execute?
A: The **finally** block contains code that **always runs**, regardless of whether an exception occurred or not. It executes:
- After the try block if no exception occurs
- After the catch block if an exception was caught
- Even if there's a `return` statement in try or catch

**Use it for cleanup:** closing files, quitting browsers, releasing database connections.

The only case it won't run: if `System.exit()` is called or the JVM crashes.
```

---

## throw and throws

### throw — Manually Throw an Exception

```java
public void setAge(int age) {
    if (age < 0 || age > 150) {
        throw new IllegalArgumentException("Invalid age: " + age);
    }
    this.age = age;
}
```

### throws — Declare That a Method Might Throw

```java
// This method might throw an IOException — the caller must handle it
public String readFile(String path) throws IOException {
    BufferedReader reader = new BufferedReader(new FileReader(path));
    return reader.readLine();
}

// Caller must either catch it or also declare throws
public void processConfig() {
    try {
        String config = readFile("config.txt");
    } catch (IOException e) {
        System.out.println("Could not read config: " + e.getMessage());
    }
}
```

### throw vs throws

| Feature | throw | throws |
|---------|-------|--------|
| Purpose | Throw an exception | Declare possible exceptions |
| Where | Inside a method body | In method signature |
| Followed by | An exception object | Exception class names |
| Example | `throw new Exception("msg")` | `void method() throws IOException` |

---

## Checked vs Unchecked Exceptions

This is a **very common interview question**.

### The Exception Hierarchy

```
Throwable
├── Error (serious problems — don't catch these)
│   ├── OutOfMemoryError
│   ├── StackOverflowError
│   └── ...
│
└── Exception
    ├── Checked Exceptions (must be handled)
    │   ├── IOException
    │   ├── SQLException
    │   ├── FileNotFoundException
    │   └── ClassNotFoundException
    │
    └── RuntimeException (unchecked — handling is optional)
        ├── NullPointerException
        ├── ArrayIndexOutOfBoundsException
        ├── NumberFormatException
        ├── ClassCastException
        ├── IllegalArgumentException
        └── NoSuchElementException (Selenium!)
```

### Checked Exceptions

**Must** be either caught (try/catch) or declared (throws). The compiler enforces this.

```java
// This won't compile without try/catch or throws
public void readFile() {
    FileReader reader = new FileReader("test.txt");  // FileNotFoundException!
}

// Fix 1: try/catch
public void readFile() {
    try {
        FileReader reader = new FileReader("test.txt");
    } catch (FileNotFoundException e) {
        System.out.println("File not found");
    }
}

// Fix 2: declare throws
public void readFile() throws FileNotFoundException {
    FileReader reader = new FileReader("test.txt");
}
```

### Unchecked Exceptions (RuntimeException)

**Optional** to handle. The compiler doesn't enforce it. These typically indicate programming bugs.

```java
// This compiles fine — no try/catch required
String text = null;
System.out.println(text.length());  // NullPointerException at runtime
```

### Common Exceptions in Test Automation

| Exception | When It Occurs |
|-----------|---------------|
| `NoSuchElementException` | Element not found on page |
| `StaleElementReferenceException` | Element's DOM changed since it was found |
| `TimeoutException` | Wait condition not met in time |
| `ElementNotInteractableException` | Element exists but can't be clicked/typed |
| `NoAlertPresentException` | Trying to switch to alert that doesn't exist |
| `WebDriverException` | Browser crashed or connection lost |
| `NullPointerException` | Variable is null when you try to use it |

```recall
Q: What is the difference between checked and unchecked exceptions?
A: | Feature | Checked | Unchecked |
|---|---|---|
| Parent class | `Exception` | `RuntimeException` |
| Compiler enforces | **Yes** — must catch or declare | **No** — handling is optional |
| Indicates | External problems (file, network, DB) | Programming bugs (null, out of bounds) |
| Examples | IOException, SQLException | NullPointerException, IndexOutOfBoundsException |

**Rule:** Handle checked exceptions explicitly. Fix unchecked exceptions by fixing the code.
```

---

## Custom Exceptions

You can create your own exception classes for specific automation scenarios:

```java
// Custom checked exception
public class TestDataException extends Exception {
    public TestDataException(String message) {
        super(message);
    }
    
    public TestDataException(String message, Throwable cause) {
        super(message, cause);
    }
}

// Custom unchecked exception
public class ElementNotReadyException extends RuntimeException {
    private String locator;
    
    public ElementNotReadyException(String locator, String message) {
        super(message);
        this.locator = locator;
    }
    
    public String getLocator() {
        return locator;
    }
}
```

### Using Custom Exceptions

```java
public class TestDataLoader {
    
    public HashMap<String, String> loadTestData(String filePath) throws TestDataException {
        File file = new File(filePath);
        if (!file.exists()) {
            throw new TestDataException("Test data file not found: " + filePath);
        }
        if (file.length() == 0) {
            throw new TestDataException("Test data file is empty: " + filePath);
        }
        // Load and return data...
        return new HashMap<>();
    }
}

// In a test
try {
    HashMap<String, String> data = loader.loadTestData("missing_file.csv");
} catch (TestDataException e) {
    System.out.println("Setup failed: " + e.getMessage());
    // Skip the test or mark as blocked
}
```

---

## Exception Handling in Automation — Best Practices

### Pattern 1: Retry on Failure

```java
public WebElement findWithRetry(By locator, int maxAttempts) {
    for (int attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return driver.findElement(locator);
        } catch (NoSuchElementException e) {
            System.out.println("Attempt " + attempt + ": Element not found, retrying...");
            if (attempt == maxAttempts) {
                throw e;  // Re-throw on final attempt
            }
            try { Thread.sleep(1000); } catch (InterruptedException ie) { }
        }
    }
    return null;  // Should never reach here
}
```

### Pattern 2: Soft Assertions (Collect All Failures)

```java
ArrayList<String> failures = new ArrayList<>();

try {
    assertEquals(title, "Dashboard");
} catch (AssertionError e) {
    failures.add("Title mismatch: " + e.getMessage());
}

try {
    assertTrue(welcomeMsg.contains("Hello"));
} catch (AssertionError e) {
    failures.add("Welcome message wrong: " + e.getMessage());
}

if (!failures.isEmpty()) {
    System.out.println("Test had " + failures.size() + " failures:");
    failures.forEach(System.out::println);
    fail("Soft assertion failures found");
}
```

### Pattern 3: Safe Element Interaction

```java
public boolean safeClick(By locator) {
    try {
        driver.findElement(locator).click();
        return true;
    } catch (NoSuchElementException e) {
        System.out.println("Element not found: " + locator);
        return false;
    } catch (ElementNotInteractableException e) {
        System.out.println("Element not clickable: " + locator);
        return false;
    }
}
```

```recall
Q: Why is exception handling important in test automation? Give an example pattern.
A: Exception handling prevents tests from crashing unexpectedly and enables:
1. **Graceful failure** — log the error, take a screenshot, continue with other tests
2. **Retry logic** — retry flaky operations (element not found, network timeout)
3. **Cleanup** — use `finally` to close browsers even when tests fail

Example pattern — safe click:
```java
public boolean safeClick(By locator) {
    try {
        driver.findElement(locator).click();
        return true;
    } catch (NoSuchElementException e) {
        System.out.println("Element not found: " + locator);
        return false;
    }
}
```
```

---

## try-with-resources (Java 7+)

Automatically closes resources (files, connections) when done:

```java
// Old way
BufferedReader reader = null;
try {
    reader = new BufferedReader(new FileReader("test.txt"));
    String line = reader.readLine();
} catch (IOException e) {
    e.printStackTrace();
} finally {
    if (reader != null) {
        try { reader.close(); } catch (IOException e) { }
    }
}

// New way — much cleaner!
try (BufferedReader reader = new BufferedReader(new FileReader("test.txt"))) {
    String line = reader.readLine();
} catch (IOException e) {
    e.printStackTrace();
}
// reader is automatically closed!
```

---

## Common Interview Questions

### Q1: "What is the difference between throw and throws?"

**Answer:** `throw` is used inside a method body to actually throw an exception object. `throws` is used in the method signature to declare that the method might throw certain exceptions, warning the caller to handle them.

### Q2: "What is the difference between final, finally, and finalize?"

**Answer:** `final` is a keyword for constants and preventing inheritance/overriding. `finally` is a block in try/catch that always executes. `finalize` is a method called by the garbage collector before destroying an object (deprecated in modern Java).

### Q3: "Can a try block exist without a catch?"

**Answer:** Yes, but only if it has a `finally` block: `try { } finally { }`. This is useful when you want cleanup code to run but don't need to catch exceptions at that point.

### Q4: "What happens if an exception occurs in the finally block?"

**Answer:** It replaces the original exception, which can be confusing. Best practice: avoid throwing exceptions in finally blocks. Only use finally for simple cleanup operations.

---

## Key Takeaways for Interviews

1. **try/catch/finally** — catch errors, finally always runs for cleanup
2. **Checked** exceptions must be handled; **unchecked** are optional (but fix the code)
3. **throw** creates an exception; **throws** declares one in the method signature
4. Catch specific exceptions first, general `Exception` last
5. Common Selenium exceptions: `NoSuchElementException`, `StaleElementReferenceException`, `TimeoutException`
6. Use **custom exceptions** for meaningful error messages in frameworks
7. Use **try-with-resources** for automatic cleanup of files and connections
8. Never catch an exception and do nothing (empty catch block) — at minimum, log it
