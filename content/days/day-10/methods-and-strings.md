# Methods, String Manipulation, and Arrays

Methods let you write reusable blocks of code. Strings are the most common data type in test automation. Arrays let you store multiple values. Master these three, and you're well-equipped for writing and reading automation code.

---

## What Is a Method?

A method is a reusable block of code that performs a specific task. Think of it as a recipe — you define it once and "call" it whenever you need that task done.

### Why Methods Matter for Automation

Without methods, you'd copy-paste the same code everywhere. With methods, you write login logic once and call it from every test that needs to log in.

### Method Anatomy

```java
public static String greet(String name) {
    return "Hello, " + name + "!";
}
```

| Part | Meaning |
|------|---------|
| `public` | Access modifier — who can call this method |
| `static` | Belongs to the class, not an object instance |
| `String` | Return type — what the method gives back |
| `greet` | Method name (use camelCase) |
| `String name` | Parameter — input the method needs |
| `return` | Sends a value back to the caller |

### Access Modifiers

| Modifier | Who Can Access |
|----------|---------------|
| `public` | Everyone, from anywhere |
| `private` | Only within the same class |
| `protected` | Same class + subclasses + same package |
| (default/package) | Same package only |

---

## Method Examples

### No Parameters, No Return Value

```java
public static void printHeader() {
    System.out.println("=============================");
    System.out.println("    TEST AUTOMATION REPORT    ");
    System.out.println("=============================");
}

// Call it
printHeader();
```

### With Parameters

```java
public static void logStep(int stepNumber, String description) {
    System.out.println("Step " + stepNumber + ": " + description);
}

// Call it
logStep(1, "Navigate to login page");
logStep(2, "Enter username");
logStep(3, "Click submit button");
```

### With Return Value

```java
public static double calculateTax(double price, double taxRate) {
    return price * taxRate / 100;
}

// Call it
double tax = calculateTax(100.0, 8.5);
System.out.println("Tax: $" + tax);  // Tax: $8.5
```

### Returning Boolean (Common in Automation)

```java
public static boolean isValidEmail(String email) {
    return email != null && email.contains("@") && email.contains(".");
}

// Use in conditions
if (isValidEmail("user@example.com")) {
    System.out.println("Valid email");
}
```

```recall
Q: What are the components of a Java method signature?
A: A Java method signature includes:
1. **Access modifier** — `public`, `private`, `protected`, or default
2. **Optional modifiers** — `static`, `final`, `abstract`
3. **Return type** — `void` (nothing), `int`, `String`, etc.
4. **Method name** — camelCase by convention
5. **Parameters** — inputs in parentheses `(Type name, Type name2)`

Example: `public static boolean isValidEmail(String email)`
```

---

## Method Overloading

You can have multiple methods with the **same name** but **different parameters**. Java decides which one to call based on the arguments you pass.

```java
// Same method name, different parameters
public static void log(String message) {
    System.out.println("[LOG] " + message);
}

public static void log(String message, String level) {
    System.out.println("[" + level.toUpperCase() + "] " + message);
}

public static void log(String message, String level, boolean includeTimestamp) {
    String timestamp = includeTimestamp ? new java.util.Date() + " - " : "";
    System.out.println(timestamp + "[" + level.toUpperCase() + "] " + message);
}

// All three are valid calls
log("Test started");
log("Button not found", "WARNING");
log("Test completed", "INFO", true);
```

**Rules for overloading:**
- Methods must have the **same name**
- They must have **different parameter lists** (different types, number, or order)
- Return type alone is NOT enough to distinguish overloaded methods

---

## Varargs (Variable Arguments)

When you don't know how many arguments will be passed:

```java
public static void runTests(String... testNames) {
    System.out.println("Running " + testNames.length + " tests:");
    for (String test : testNames) {
        System.out.println("  - " + test);
    }
}

// Call with any number of arguments
runTests("Login");
runTests("Login", "Search");
runTests("Login", "Search", "Checkout", "Logout");
```

The `String...` parameter is treated as an array inside the method.

---

## String Methods — Essential for Automation

Strings are everywhere in automation — URLs, element text, test data, assertions. Here are the methods you'll use daily.

### Length

```java
String url = "https://example.com";
int len = url.length();  // 19
```

### Substring

```java
String text = "Hello, World!";
String sub1 = text.substring(7);       // "World!" (from index 7 to end)
String sub2 = text.substring(0, 5);    // "Hello" (from index 0, up to but not including 5)
```

### Contains

```java
String errorMsg = "Invalid username or password";
boolean hasUsername = errorMsg.contains("username");  // true
boolean hasEmail = errorMsg.contains("email");        // false
```

### Equals and Comparisons

```java
String a = "Hello";
String b = "hello";

a.equals(b);            // false (case-sensitive)
a.equalsIgnoreCase(b);  // true  (case-insensitive)
a.compareTo(b);         // negative number (H comes before h in ASCII)
```

### Trim and Strip

```java
String messy = "   hello world   ";
String trimmed = messy.trim();    // "hello world" (removes leading/trailing whitespace)
String stripped = messy.strip();  // "hello world" (Java 11+, handles Unicode spaces too)
```

### toUpperCase / toLowerCase

```java
String name = "John Doe";
name.toUpperCase();  // "JOHN DOE"
name.toLowerCase();  // "john doe"
```

### Split

Splits a string into an array based on a delimiter:

```java
String csv = "Alice,Bob,Charlie,Diana";
String[] names = csv.split(",");
// names = ["Alice", "Bob", "Charlie", "Diana"]
// names.length = 4
// names[0] = "Alice"

// Split by multiple spaces or regex
String data = "name:John age:25 city:NYC";
String[] parts = data.split("\\s+");  // Split by one or more spaces
```

### Replace

```java
String text = "Hello World";
String replaced = text.replace("World", "Java");  // "Hello Java"

// Replace all occurrences of a pattern (regex)
String cleaned = "a1b2c3".replaceAll("[0-9]", "");  // "abc"
```

### StartsWith and EndsWith

```java
String filename = "test_report.pdf";
filename.startsWith("test");   // true
filename.endsWith(".pdf");     // true
filename.endsWith(".xlsx");    // false
```

### IndexOf

```java
String text = "Hello World Hello";
int first = text.indexOf("Hello");      // 0 (first occurrence)
int last = text.lastIndexOf("Hello");   // 12 (last occurrence)
int notFound = text.indexOf("xyz");     // -1 (not found)
```

### IsEmpty and IsBlank

```java
String empty = "";
String blank = "   ";
String text = "hello";

empty.isEmpty();   // true (length == 0)
blank.isEmpty();   // false (has spaces)
text.isEmpty();    // false

empty.isBlank();   // true (Java 11+)
blank.isBlank();   // true (only whitespace)
text.isBlank();    // false
```

```recall
Q: Name 5 essential String methods used in test automation and what each does.
A: 1. **contains(str)** — checks if string includes a substring (assertions on page text)
2. **equals(str)** — exact content comparison (validating expected vs actual)
3. **trim()** — removes leading/trailing whitespace (cleaning scraped text)
4. **split(delimiter)** — breaks string into array by delimiter (parsing CSV data)
5. **substring(start, end)** — extracts part of a string (getting IDs from URLs)

Also frequently used: `toLowerCase()`, `startsWith()`, `replace()`, `indexOf()`
```

### String Formatting

```java
// String.format()
String message = String.format("User %s has %d items in cart (total: $%.2f)", 
    "Alice", 3, 59.97);
// "User Alice has 3 items in cart (total: $59.97)"

// Format specifiers:
// %s = String
// %d = integer
// %f = floating point
// %.2f = float with 2 decimal places
// %n = newline
```

---

## Practical String Examples for Automation

### Extracting Data from URLs

```java
String url = "https://shop.com/products/12345/reviews";
String productId = url.split("/")[4];  // "12345"
```

### Validating Page Title

```java
String pageTitle = driver.getTitle();
if (pageTitle.contains("Dashboard")) {
    System.out.println("PASS: On dashboard page");
} else {
    System.out.println("FAIL: Expected Dashboard, got: " + pageTitle);
}
```

### Building Dynamic Test Data

```java
String timestamp = String.valueOf(System.currentTimeMillis());
String uniqueEmail = "testuser_" + timestamp + "@test.com";
// e.g., "testuser_1706123456789@test.com"
```

### Parsing Error Messages

```java
String error = "Error 404: Page not found at /login";
if (error.startsWith("Error")) {
    String errorCode = error.substring(6, 9);  // "404"
    System.out.println("Error code: " + errorCode);
}
```

---

## Arrays — Storing Multiple Values

An array is a fixed-size container that holds multiple values of the same type.

### Declaring and Initializing Arrays

```java
// Declare and initialize with values
String[] browsers = {"Chrome", "Firefox", "Edge"};

// Declare with a specific size (empty)
int[] scores = new int[5];  // [0, 0, 0, 0, 0]

// Declare, then initialize
String[] environments;
environments = new String[]{"dev", "staging", "prod"};
```

### Accessing Elements

```java
String[] browsers = {"Chrome", "Firefox", "Edge"};

String first = browsers[0];    // "Chrome" (index starts at 0!)
String last = browsers[2];     // "Edge"
int length = browsers.length;  // 3

// Modify an element
browsers[1] = "Safari";  // Now: {"Chrome", "Safari", "Edge"}
```

### Common Array Operations

```java
String[] testCases = {"Login", "Search", "Cart", "Checkout", "Logout"};

// Length
System.out.println("Total tests: " + testCases.length);  // 5

// Iterate with for
for (int i = 0; i < testCases.length; i++) {
    System.out.println("Test " + (i + 1) + ": " + testCases[i]);
}

// Iterate with for-each
for (String tc : testCases) {
    System.out.println("Running: " + tc);
}

// Sort
java.util.Arrays.sort(testCases);  // Alphabetical order

// Search (array must be sorted first)
int index = java.util.Arrays.searchArray(testCases, "Cart");

// Convert to String
String str = java.util.Arrays.toString(testCases);
// "[Cart, Checkout, Login, Logout, Search]"
```

### 2D Arrays (Tables of Data)

Perfect for test data:

```java
String[][] loginData = {
    {"admin", "admin123", "true"},     // username, password, shouldPass
    {"user", "wrong_pass", "false"},
    {"", "admin123", "false"},
    {"admin", "", "false"}
};

for (String[] row : loginData) {
    String username = row[0];
    String password = row[1];
    boolean shouldPass = Boolean.parseBoolean(row[2]);
    
    System.out.println("Testing: " + username + "/" + password 
        + " - Expected: " + (shouldPass ? "PASS" : "FAIL"));
}
```

```recall
Q: How do arrays differ from ArrayLists in Java?
A: | Feature | Array | ArrayList |
|---------|-------|-----------|
| Size | **Fixed** at creation | **Dynamic**, grows/shrinks |
| Type | Primitives + objects | **Objects only** (uses wrappers) |
| Syntax | `String[] arr = new String[5]` | `ArrayList<String> list = new ArrayList<>()` |
| Add/Remove | Not possible (fixed size) | `add()`, `remove()`, `clear()` |
| Performance | Faster (direct memory) | Slightly slower (wrapper overhead) |

Use **arrays** for fixed-size, known data. Use **ArrayList** when size varies.
```

---

## Common Interview Questions

### Q1: "What is method overloading?"

**Answer:** Method overloading is having multiple methods with the same name but different parameter lists in the same class. Java determines which method to call based on the arguments provided. The return type alone cannot distinguish overloaded methods.

### Q2: "Is String a primitive type in Java?"

**Answer:** No. String is a class (reference type), not a primitive. It's immutable — once created, its value can't be changed. Operations like `concat()` or `toUpperCase()` return a new String object.

### Q3: "What happens if you access an array index that doesn't exist?"

**Answer:** You get an `ArrayIndexOutOfBoundsException` at runtime. For example, if an array has 3 elements (indexes 0, 1, 2), accessing index 3 throws this exception.

### Q4: "What is the difference between `String`, `StringBuilder`, and `StringBuffer`?"

**Answer:** `String` is immutable. `StringBuilder` is mutable and fast (not thread-safe). `StringBuffer` is mutable and thread-safe (slower than StringBuilder). For test automation, use `StringBuilder` when building strings in loops.

```java
// Slow: creates a new String each iteration
String result = "";
for (int i = 0; i < 1000; i++) {
    result += i;  // Creates 1000 String objects!
}

// Fast: modifies the same object
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 1000; i++) {
    sb.append(i);  // Modifies in place
}
String result = sb.toString();
```

---

## Key Takeaways for Interviews

1. Methods have: **access modifier + return type + name + parameters**
2. `void` means no return value; otherwise must have a `return` statement
3. **Method overloading** = same name, different parameters
4. String is **immutable** — every modification creates a new object
5. Essential String methods: `contains`, `equals`, `trim`, `split`, `substring`, `replace`
6. Use `.equals()` for String comparison, never `==`
7. Arrays are **fixed-size**; use `ArrayList` for dynamic sizing
8. Array indexes start at **0**; accessing invalid index throws `ArrayIndexOutOfBoundsException`
9. Use `StringBuilder` for building strings in loops (performance)
