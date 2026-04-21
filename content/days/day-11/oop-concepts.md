# Object-Oriented Programming (OOP) Concepts

**Main:** true

OOP is the foundation of Java and test automation frameworks. Every Page Object, every test class, every utility you write uses OOP concepts. Interviewers love asking about the "four pillars" of OOP, so let's make sure you can explain them clearly and show code examples.

---

## Classes and Objects — The Basics

A **class** is a blueprint. An **object** is a thing built from that blueprint.

**Real-world analogy:**
- Class = Cookie cutter (the template)
- Object = An actual cookie (made from the template)

You can make many cookies (objects) from one cookie cutter (class), and each cookie can have different decorations (different data).

### Defining a Class

```java
public class Employee {
    // Fields (data/attributes)
    String name;
    int age;
    double salary;
    
    // Method (behavior)
    public void introduce() {
        System.out.println("Hi, I'm " + name + ", age " + age);
    }
}
```

### Creating Objects

```java
public class Main {
    public static void main(String[] args) {
        // Create objects from the Employee class
        Employee emp1 = new Employee();
        emp1.name = "Alice";
        emp1.age = 28;
        emp1.salary = 70000;
        
        Employee emp2 = new Employee();
        emp2.name = "Bob";
        emp2.age = 32;
        emp2.salary = 65000;
        
        emp1.introduce();  // "Hi, I'm Alice, age 28"
        emp2.introduce();  // "Hi, I'm Bob, age 32"
    }
}
```

---

## Constructors

A constructor is a special method that runs when you create an object. It initializes the object's fields.

### Default Constructor

```java
public class Employee {
    String name;
    int age;
    
    // Default constructor (no parameters)
    public Employee() {
        this.name = "Unknown";
        this.age = 0;
    }
}

Employee emp = new Employee();  // name="Unknown", age=0
```

### Parameterized Constructor

```java
public class Employee {
    String name;
    int age;
    double salary;
    
    // Parameterized constructor
    public Employee(String name, int age, double salary) {
        this.name = name;      // 'this' refers to the current object
        this.age = age;
        this.salary = salary;
    }
}

Employee emp = new Employee("Alice", 28, 70000);
```

### Constructor Overloading

```java
public class Employee {
    String name;
    int age;
    double salary;
    
    // No-arg constructor
    public Employee() {
        this.name = "Unknown";
        this.age = 0;
        this.salary = 0;
    }
    
    // Name only
    public Employee(String name) {
        this.name = name;
        this.age = 0;
        this.salary = 0;
    }
    
    // All fields
    public Employee(String name, int age, double salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
}

// All valid
Employee e1 = new Employee();
Employee e2 = new Employee("Bob");
Employee e3 = new Employee("Alice", 28, 70000);
```

### The `this` Keyword

`this` refers to the current object. Most commonly used when parameter names match field names:

```java
public Employee(String name, int age) {
    this.name = name;   // this.name = the field, name = the parameter
    this.age = age;
}
```

```recall
Q: What is a constructor in Java? How does it differ from a regular method?
A: A **constructor** is a special method that initializes an object when it's created with `new`. Differences from regular methods:

| Constructor | Regular Method |
|---|---|
| Same name as the class | Any name |
| No return type (not even void) | Must have a return type |
| Called automatically with `new` | Called explicitly |
| Can be overloaded | Can be overloaded |
| Cannot be inherited | Can be inherited |
```

---

## Pillar 1: Encapsulation

**"Hide the data, expose controlled access."**

Encapsulation means making fields `private` and providing `public` methods (getters and setters) to access them. This protects data from accidental or invalid changes.

### Without Encapsulation (Bad)

```java
public class BankAccount {
    public double balance;  // Anyone can change this!
}

BankAccount account = new BankAccount();
account.balance = -999999;  // Oops! Negative balance with no validation!
```

### With Encapsulation (Good)

```java
public class BankAccount {
    private double balance;  // Hidden from outside
    
    // Constructor
    public BankAccount(double initialBalance) {
        if (initialBalance >= 0) {
            this.balance = initialBalance;
        } else {
            this.balance = 0;
        }
    }
    
    // Getter — read access
    public double getBalance() {
        return this.balance;
    }
    
    // Controlled setter — write access with validation
    public void deposit(double amount) {
        if (amount > 0) {
            this.balance += amount;
        } else {
            System.out.println("Deposit amount must be positive");
        }
    }
    
    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            return true;
        }
        System.out.println("Invalid withdrawal");
        return false;
    }
}
```

Now you can't set `balance = -999999` — all changes go through validated methods.

### Automation Example: Test Configuration

```java
public class TestConfig {
    private String baseUrl;
    private int timeout;
    private String browser;
    
    public TestConfig(String baseUrl, int timeout, String browser) {
        this.baseUrl = baseUrl;
        this.timeout = (timeout > 0) ? timeout : 30;  // Default 30 if invalid
        this.browser = browser;
    }
    
    public String getBaseUrl() { return baseUrl; }
    public int getTimeout() { return timeout; }
    public String getBrowser() { return browser; }
    
    public void setTimeout(int timeout) {
        if (timeout > 0 && timeout <= 120) {
            this.timeout = timeout;
        }
    }
}
```

```recall
Q: What is Encapsulation? Why is it important?
A: **Encapsulation** is making class fields `private` and providing controlled access through `public` getter/setter methods.

**Why it matters:**
1. **Data protection** — prevents invalid values (e.g., negative balance)
2. **Controlled access** — add validation logic in setters
3. **Flexibility** — change internal implementation without affecting other code
4. **Security** — hide sensitive data from direct access

It's like a vending machine — you interact through buttons (methods), not by reaching inside (direct field access).
```

---

## Pillar 2: Inheritance

**"A new class gets everything from an existing class, plus its own additions."**

Inheritance lets you create a new class (child/subclass) that inherits fields and methods from an existing class (parent/superclass). This promotes code reuse.

### Basic Inheritance

```java
// Parent class
public class Animal {
    String name;
    
    public void eat() {
        System.out.println(name + " is eating");
    }
    
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
}

// Child class — inherits eat() and sleep()
public class Dog extends Animal {
    
    // Dog-specific method
    public void bark() {
        System.out.println(name + " says: Woof!");
    }
}

// Usage
Dog myDog = new Dog();
myDog.name = "Rex";
myDog.eat();    // Inherited from Animal: "Rex is eating"
myDog.sleep();  // Inherited from Animal: "Rex is sleeping"
myDog.bark();   // Dog's own method: "Rex says: Woof!"
```

### The `super` Keyword

`super` calls the parent class's constructor or methods:

```java
public class Animal {
    String name;
    
    public Animal(String name) {
        this.name = name;
    }
    
    public void makeSound() {
        System.out.println("Some generic sound");
    }
}

public class Cat extends Animal {
    String color;
    
    public Cat(String name, String color) {
        super(name);         // Call parent's constructor
        this.color = color;
    }
    
    @Override
    public void makeSound() {
        super.makeSound();   // Call parent's method first
        System.out.println("Meow!");
    }
}
```

### Automation Example: Base Test Class

This is the **most common use of inheritance** in test automation:

```java
// Base class — shared setup/teardown
public class BaseTest {
    protected WebDriver driver;
    
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }
    
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}

// Specific test class — inherits driver and setup/teardown
public class LoginTest extends BaseTest {
    
    public void testValidLogin() {
        setUp();
        driver.get("https://example.com/login");
        // ... test code using inherited 'driver'
        tearDown();
    }
}
```

### Important Rules

- Java supports **single inheritance** only (one parent class)
- A class can implement **multiple interfaces** (workaround for multi-inheritance)
- All classes implicitly extend `Object` (the root of all Java classes)

---

## Pillar 3: Polymorphism

**"One interface, many forms."**

Polymorphism lets you use a parent type reference to call child type methods. The correct method is determined at runtime based on the actual object type.

### Method Overriding (Runtime Polymorphism)

When a child class provides its own implementation of a method inherited from the parent:

```java
public class Shape {
    public double area() {
        return 0;
    }
}

public class Rectangle extends Shape {
    double width, height;
    
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    
    @Override  // Indicates this method overrides the parent's
    public double area() {
        return width * height;
    }
}

public class Circle extends Shape {
    double radius;
    
    public Circle(double radius) {
        this.radius = radius;
    }
    
    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}
```

### Polymorphism in Action

```java
// Parent reference, child objects
Shape shape1 = new Rectangle(5, 3);
Shape shape2 = new Circle(4);

System.out.println(shape1.area());  // 15.0 (Rectangle's area)
System.out.println(shape2.area());  // 50.27 (Circle's area)

// Process different shapes uniformly
Shape[] shapes = { new Rectangle(5, 3), new Circle(4), new Rectangle(10, 2) };
for (Shape s : shapes) {
    System.out.println("Area: " + s.area());  // Calls the correct method!
}
```

### Overloading vs Overriding

| Feature | Overloading | Overriding |
|---------|------------|------------|
| Where | Same class | Child class |
| Method name | Same | Same |
| Parameters | Different | Same |
| Return type | Can differ | Same (or covariant) |
| Resolved at | Compile time | Runtime |
| Also called | Static polymorphism | Dynamic polymorphism |

### Automation Example: Browser Factory with Polymorphism

```java
// WebDriver is an interface — Chrome, Firefox, Edge all implement it
WebDriver driver;

String browser = config.getBrowser();
switch (browser) {
    case "chrome":
        driver = new ChromeDriver();   // ChromeDriver implements WebDriver
        break;
    case "firefox":
        driver = new FirefoxDriver();  // FirefoxDriver implements WebDriver
        break;
}

// Same code works regardless of browser type!
driver.get("https://example.com");   // Polymorphism!
driver.findElement(By.id("login"));  // Same method, different implementation
```

```recall
Q: What is the difference between method overloading and method overriding?
A: | Overloading | Overriding |
|---|---|
| Same method name, **different parameters** | Same method name, **same parameters** |
| In the **same class** | In a **child class** |
| Resolved at **compile time** | Resolved at **runtime** |
| Also called **static polymorphism** | Also called **dynamic polymorphism** |

```java
// Overloading
void log(String msg) { }
void log(String msg, int level) { }

// Overriding
class Animal { void speak() { } }
class Dog extends Animal { @Override void speak() { } }
```
```

---

## Pillar 4: Abstraction

**"Show only what's necessary, hide the complexity."**

Abstraction lets you define *what* something does without specifying *how*. There are two ways to achieve abstraction in Java: **abstract classes** and **interfaces**.

### Abstract Classes

An abstract class cannot be instantiated. It can have both abstract methods (no body) and concrete methods (with body).

```java
public abstract class TestBase {
    // Abstract method — child MUST implement this
    public abstract void runTest();
    
    // Abstract method
    public abstract String getTestName();
    
    // Concrete method — child inherits this as-is
    public void logResult(boolean passed) {
        String status = passed ? "PASS" : "FAIL";
        System.out.println("[" + status + "] " + getTestName());
    }
    
    // Concrete method with shared logic
    public void setup() {
        System.out.println("Setting up: " + getTestName());
    }
}

// Child class — MUST implement all abstract methods
public class LoginTest extends TestBase {
    
    @Override
    public void runTest() {
        System.out.println("Testing login functionality...");
        // actual test logic here
    }
    
    @Override
    public String getTestName() {
        return "Login Test";
    }
}
```

### Interfaces

An interface is a **100% abstract contract**. It defines what methods a class must have, but not how they work. (Since Java 8, interfaces can have `default` methods with implementations.)

```java
public interface Clickable {
    void click();           // Abstract — must be implemented
    boolean isEnabled();    // Abstract — must be implemented
    
    // Default method (Java 8+) — optional to override
    default void doubleClick() {
        click();
        click();
    }
}

public interface Scrollable {
    void scrollUp();
    void scrollDown();
}

// A class can implement MULTIPLE interfaces
public class WebButton implements Clickable, Scrollable {
    
    @Override
    public void click() {
        System.out.println("Button clicked");
    }
    
    @Override
    public boolean isEnabled() {
        return true;
    }
    
    @Override
    public void scrollUp() {
        System.out.println("Scrolled up to button");
    }
    
    @Override
    public void scrollDown() {
        System.out.println("Scrolled down to button");
    }
}
```

### Abstract Class vs Interface

| Feature | Abstract Class | Interface |
|---------|---------------|-----------|
| Keyword | `abstract class` | `interface` |
| Methods | Abstract + concrete | Abstract + default (Java 8+) |
| Fields | Any type | Only `public static final` (constants) |
| Constructor | Yes | No |
| Inheritance | `extends` (single) | `implements` (multiple) |
| When to use | Shared code + template pattern | Defining a contract/capability |

**Rule of thumb:**
- Use **abstract class** when classes share common code (fields, methods)
- Use **interface** when you want to define a capability that unrelated classes can implement

```recall
Q: What is the difference between an abstract class and an interface?
A: | Abstract Class | Interface |
|---|---|
| Can have constructors | No constructors |
| Can have any fields | Only public static final constants |
| Has abstract + concrete methods | Abstract + default methods (Java 8+) |
| A class extends ONE abstract class | A class implements MULTIPLE interfaces |
| Use for: shared base code + template | Use for: defining a contract/capability |

**Use abstract class** when subclasses share common code.
**Use interface** when you need a contract that unrelated classes can implement.
```

---

## Common Interview Questions

### Q1: "What are the four pillars of OOP?"

**Answer:** Encapsulation (hide data, expose methods), Inheritance (child classes inherit from parent), Polymorphism (one interface, many implementations), and Abstraction (show what, hide how). Together, they make code reusable, maintainable, and flexible.

### Q2: "Can you give an OOP example from test automation?"

**Answer:** In Selenium's Page Object Model:
- **Encapsulation**: Page elements are private, accessed through public methods
- **Inheritance**: All test classes extend a BaseTest class with setup/teardown
- **Polymorphism**: WebDriver interface — same methods work for Chrome, Firefox, etc.
- **Abstraction**: WebDriver is an interface that hides browser-specific implementation

### Q3: "Can a class extend multiple classes in Java?"

**Answer:** No, Java supports single inheritance only. A class can extend one class but implement multiple interfaces. This avoids the "diamond problem" that occurs with multiple inheritance.

### Q4: "What is the `this` keyword?"

**Answer:** `this` refers to the current object instance. It's used to distinguish between class fields and method parameters with the same name, to call other constructors, and to pass the current object as an argument.

---

## Key Takeaways for Interviews

1. **Class** = blueprint; **Object** = instance built from the blueprint
2. **Constructor** initializes objects; same name as class, no return type
3. **Encapsulation** = private fields + public getters/setters
4. **Inheritance** = `extends` for code reuse; Java allows single inheritance only
5. **Polymorphism** = parent reference, child object; method call resolved at runtime
6. **Overloading** = same name, different params (compile time); **Overriding** = same signature in child (runtime)
7. **Abstract class** for shared base code; **Interface** for defining contracts
8. All four pillars are used extensively in Page Object Model and test framework design
