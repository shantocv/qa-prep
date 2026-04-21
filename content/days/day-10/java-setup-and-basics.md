# Java Setup and Basics

**Main:** true

Java is the most widely used language in test automation. Selenium, Appium, REST Assured, TestNG, JUnit — they're all Java-based. This lesson gets you from zero to writing and running Java code. Even if you've seen some Java before, this refresher will fill in gaps that interviewers love to test.

---

## Why Java for Test Automation?

| Reason | Details |
|--------|---------|
| **Industry standard** | Most automation frameworks and tools are Java-based |
| **Huge ecosystem** | Selenium, TestNG, JUnit, REST Assured, Appium, Cucumber |
| **Job market** | The majority of SDET/QA Automation job postings require Java |
| **Cross-platform** | "Write once, run anywhere" — runs on any OS |
| **Strong community** | Tons of tutorials, Stack Overflow answers, and libraries |

---

## Setting Up Your Java Environment

### Step 1: Install the JDK (Java Development Kit)

The JDK is what you need to **write and compile** Java code. The JRE (Java Runtime Environment) only lets you **run** Java programs.

| Component | Purpose |
|-----------|---------|
| **JDK** | Compile + Run Java code (includes JRE) |
| **JRE** | Run Java code only (no compiler) |
| **JVM** | The virtual machine that actually executes Java bytecode |

**Download JDK:**
1. Go to [adoptium.net](https://adoptium.net) (free, open-source) or [oracle.com/java](https://oracle.com/java)
2. Download JDK 17 or later (LTS versions recommended)
3. Install and follow the setup wizard

**Verify installation:**
```bash
java -version
# Should show: openjdk version "17.0.x" or similar

javac -version
# Should show: javac 17.0.x
```

### Step 2: Install an IDE

An IDE (Integrated Development Environment) makes writing Java much easier with code completion, debugging, and project management.

| IDE | Best For | Cost |
|-----|---------|------|
| **IntelliJ IDEA Community** | Recommended for automation | Free |
| **Eclipse** | Classic, widely used | Free |
| **VS Code** | Lightweight, with Java extension | Free |

**For test automation, IntelliJ IDEA is the most popular choice.** Download the free Community Edition from [jetbrains.com/idea](https://www.jetbrains.com/idea/).

### Step 3: Set JAVA_HOME Environment Variable

Some tools (like Maven, Gradle) need `JAVA_HOME` to be set.

**macOS/Linux** (add to `~/.bashrc` or `~/.zshrc`):
```bash
export JAVA_HOME=/path/to/jdk
export PATH=$JAVA_HOME/bin:$PATH
```

**Windows:**
1. Search "Environment Variables" in Start menu
2. Add `JAVA_HOME` pointing to your JDK folder
3. Add `%JAVA_HOME%\bin` to your `PATH`

---

## Your First Java Program

### The Classic "Hello World"

Create a file called `HelloWorld.java`:

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

### Breaking It Down

```java
public class HelloWorld {           // Every Java file has one public class
                                    // Class name MUST match file name
    
    public static void main(String[] args) {  // Entry point — program starts here
                                               // Every Java program needs a main method
        
        System.out.println("Hello, World!");   // Print text to the console
    }
}
```

| Part | Meaning |
|------|---------|
| `public` | Accessible from anywhere |
| `class` | Defines a class (blueprint) |
| `HelloWorld` | Name of the class (must match filename) |
| `static` | Belongs to the class, not an instance |
| `void` | This method doesn't return anything |
| `main` | Special method name — Java starts here |
| `String[] args` | Command-line arguments (array of strings) |
| `System.out.println()` | Prints a line to the console |

### Compile and Run

```bash
# Compile: turns .java into .class (bytecode)
javac HelloWorld.java

# Run: JVM executes the bytecode
java HelloWorld
# Output: Hello, World!
```

```recall
Q: What is the structure of a basic Java program? What is the entry point?
A: Every Java program needs:
1. A **public class** whose name matches the filename
2. A **main method** — `public static void main(String[] args)` — this is the entry point where execution begins
3. The file must be saved as `ClassName.java`

```java
public class MyProgram {
    public static void main(String[] args) {
        // Code starts executing here
    }
}
```
```

---

## Variables and Data Types

A **variable** is a named container that stores a value. In Java, every variable has a **type** that determines what kind of data it can hold.

### Declaring Variables

```java
// Syntax: type variableName = value;
int age = 25;
String name = "Alice";
double salary = 65000.50;
boolean isActive = true;
```

### Primitive Data Types

Java has 8 primitive types. These are the basic building blocks.

| Type | Size | Range | Example |
|------|------|-------|---------|
| `byte` | 1 byte | -128 to 127 | `byte b = 100;` |
| `short` | 2 bytes | -32,768 to 32,767 | `short s = 30000;` |
| `int` | 4 bytes | -2.1 billion to 2.1 billion | `int count = 42;` |
| `long` | 8 bytes | Very large numbers | `long big = 9999999999L;` |
| `float` | 4 bytes | Decimal (6-7 digits precision) | `float pi = 3.14f;` |
| `double` | 8 bytes | Decimal (15-16 digits precision) | `double price = 19.99;` |
| `char` | 2 bytes | Single character | `char grade = 'A';` |
| `boolean` | 1 bit | true or false | `boolean pass = true;` |

**For test automation, you'll mostly use:** `int`, `double`, `boolean`, and `String`.

### Reference Types

Reference types store a reference (pointer) to an object, not the value itself.

```java
String name = "Alice";         // String is a class, not a primitive
int[] numbers = {1, 2, 3};    // Array
ArrayList<String> list = new ArrayList<>();  // Collection
```

**Key difference:** Primitives store the actual value. Reference types store a memory address pointing to the object.

### Naming Conventions

```java
// Variables and methods: camelCase
int testCaseCount = 10;
String userName = "admin";

// Classes: PascalCase
public class LoginPage { }

// Constants: UPPER_SNAKE_CASE
final int MAX_RETRIES = 3;
final String BASE_URL = "https://example.com";
```

```recall
Q: Name the 8 Java primitive data types and the most commonly used ones in test automation.
A: The 8 primitives: **byte, short, int, long, float, double, char, boolean**

Most used in test automation:
- **int** — counts, indexes, IDs
- **double** — prices, percentages
- **boolean** — flags, assertions (true/false)
- **String** (technically a reference type, not primitive) — text data, URLs, locators
```

---

## Type Casting

Type casting converts a value from one data type to another.

### Widening (Implicit) — Small to Large

Happens automatically because no data is lost:

```java
int myInt = 42;
double myDouble = myInt;  // Automatic: 42 → 42.0
System.out.println(myDouble);  // Output: 42.0

// Widening order: byte → short → int → long → float → double
```

### Narrowing (Explicit) — Large to Small

Requires manual casting because data might be lost:

```java
double myDouble = 42.99;
int myInt = (int) myDouble;  // Manual cast: loses decimal part
System.out.println(myInt);   // Output: 42 (not 43! It truncates, doesn't round)
```

### String Conversions

```java
// String to int
String numStr = "42";
int num = Integer.parseInt(numStr);

// String to double
String priceStr = "19.99";
double price = Double.parseDouble(priceStr);

// int/double to String
int count = 42;
String countStr = String.valueOf(count);
// or
String countStr2 = Integer.toString(count);
// or (simplest)
String countStr3 = count + "";
```

These conversions come up constantly in test automation — reading test data from files (strings) and converting to the right types.

---

## Operators

### Arithmetic Operators

```java
int a = 10, b = 3;

System.out.println(a + b);   // 13  (addition)
System.out.println(a - b);   // 7   (subtraction)
System.out.println(a * b);   // 30  (multiplication)
System.out.println(a / b);   // 3   (integer division — no decimals!)
System.out.println(a % b);   // 1   (modulus — remainder)

// For decimal division, at least one operand must be double
System.out.println(a / (double) b);  // 3.3333...

// Increment and decrement
int x = 5;
x++;  // x is now 6
x--;  // x is now 5 again
```

### Comparison Operators

These return `boolean` (true/false) — used heavily in assertions and conditions.

```java
int a = 10, b = 20;

System.out.println(a == b);   // false (equal to)
System.out.println(a != b);   // true  (not equal to)
System.out.println(a > b);    // false (greater than)
System.out.println(a < b);    // true  (less than)
System.out.println(a >= 10);  // true  (greater than or equal)
System.out.println(a <= 5);   // false (less than or equal)
```

### Logical Operators

```java
boolean a = true, b = false;

System.out.println(a && b);  // false (AND — both must be true)
System.out.println(a || b);  // true  (OR — at least one must be true)
System.out.println(!a);      // false (NOT — flips the value)
```

### Assignment Operators

```java
int x = 10;
x += 5;   // x = x + 5  → 15
x -= 3;   // x = x - 3  → 12
x *= 2;   // x = x * 2  → 24
x /= 4;   // x = x / 4  → 6
x %= 4;   // x = x % 4  → 2
```

```recall
Q: What is the difference between `==` and `.equals()` in Java?
A: - `==` compares **references** (memory addresses) for objects, or **values** for primitives
- `.equals()` compares the **content/value** of objects

For **primitives** (int, double, etc.): use `==`
For **objects** (String, etc.): use `.equals()`

```java
String a = new String("hello");
String b = new String("hello");
System.out.println(a == b);       // false (different objects)
System.out.println(a.equals(b));  // true  (same content)
```
```

---

## Console Input and Output

### Output

```java
System.out.println("With newline");     // Prints and moves to next line
System.out.print("Without newline");    // Prints, stays on same line
System.out.printf("Name: %s, Age: %d%n", "Alice", 25);  // Formatted output
```

### Input (using Scanner)

```java
import java.util.Scanner;

public class InputExample {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.print("Enter your name: ");
        String name = scanner.nextLine();
        
        System.out.print("Enter your age: ");
        int age = scanner.nextInt();
        
        System.out.println("Hello, " + name + "! You are " + age + " years old.");
        
        scanner.close();
    }
}
```

### String Concatenation

```java
String firstName = "John";
String lastName = "Doe";

// Using + operator
String fullName = firstName + " " + lastName;

// Using String.format()
String greeting = String.format("Hello, %s %s!", firstName, lastName);

// Using StringBuilder (more efficient for many concatenations)
StringBuilder sb = new StringBuilder();
sb.append(firstName);
sb.append(" ");
sb.append(lastName);
String result = sb.toString();
```

---

## Comments

```java
// Single-line comment

/* Multi-line comment
   spanning multiple lines */

/**
 * Javadoc comment — used for documentation
 * @param name The user's name
 * @return A greeting message
 */
public String greet(String name) {
    return "Hello, " + name;
}
```

---

## Common Interview Questions

### Q1: "What is the difference between JDK, JRE, and JVM?"

**Answer:** JVM (Java Virtual Machine) executes bytecode. JRE (Java Runtime Environment) contains JVM plus libraries to run Java programs. JDK (Java Development Kit) contains JRE plus the compiler and tools to develop Java programs. To develop, you need JDK. To just run Java code, you need JRE.

### Q2: "Is Java pass by value or pass by reference?"

**Answer:** Java is always **pass by value**. For primitives, it passes a copy of the value. For objects, it passes a copy of the reference (memory address), not the actual object. This means you can modify the object's contents through the reference, but you can't make the original variable point to a different object.

### Q3: "What is the difference between `int` and `Integer`?"

**Answer:** `int` is a primitive type that stores a raw value. `Integer` is a wrapper class (object) that wraps an `int`. The wrapper class can be null, provides utility methods (like `Integer.parseInt()`), and is required for collections (you can't put primitives in an ArrayList).

### Q4: "Why is String immutable in Java?"

**Answer:** Once a String is created, its value can't be changed. Operations like `concat()` or `replace()` create a new String object. This is for security (strings used in passwords, file paths), thread safety, and performance (strings can be cached/pooled).

```recall
Q: What is the difference between JDK, JRE, and JVM?
A: - **JVM** (Java Virtual Machine) — Executes Java bytecode. Platform-specific.
- **JRE** (Java Runtime Environment) — JVM + libraries. Needed to **run** Java programs.
- **JDK** (Java Development Kit) — JRE + compiler (`javac`) + development tools. Needed to **develop** Java programs.

Relationship: **JDK ⊃ JRE ⊃ JVM**
```

---

## Key Takeaways for Interviews

1. Java needs **JDK** for development, **JRE** to run, **JVM** to execute bytecode
2. Every program needs a `public static void main(String[] args)` method
3. 8 primitive types — most used in testing: `int`, `double`, `boolean`, and `String`
4. Use `==` for primitives, `.equals()` for object comparison
5. Widening casting (small → large) is automatic; narrowing (large → small) requires explicit cast
6. `String.valueOf()` and `Integer.parseInt()` for type conversions
7. Java is always **pass by value** (copies of values or copies of references)
8. String is **immutable** — every modification creates a new object
