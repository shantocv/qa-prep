# Java Collections for Test Automation

**Main:** true

Arrays are fine when you know exactly how many items you'll have. But in test automation, you often don't know in advance — test data varies, web elements come and go, configurations change. That's where Collections come in. They're flexible, powerful, and you'll use them in every automation project.

---

## What Are Collections?

The Java Collections Framework is a set of classes and interfaces for storing and manipulating groups of objects. Think of them as "smart arrays" that can grow, shrink, search, and sort automatically.

### Collections Hierarchy (Simplified)

```
Collection (interface)
├── List (interface) — ordered, allows duplicates
│   ├── ArrayList — most used, fast read
│   ├── LinkedList — fast insert/delete
│   └── Vector — thread-safe (legacy)
│
├── Set (interface) — no duplicates
│   ├── HashSet — most used, unordered
│   ├── LinkedHashSet — maintains insertion order
│   └── TreeSet — sorted
│
└── Queue (interface) — FIFO order
    └── LinkedList — also implements Queue

Map (interface) — key-value pairs (NOT part of Collection interface)
├── HashMap — most used, unordered
├── LinkedHashMap — maintains insertion order
└── TreeMap — sorted by keys
```

For test automation, you'll primarily use **ArrayList**, **HashMap**, and **HashSet**.

---

## ArrayList — The Go-To Collection

ArrayList is a **resizable array**. It maintains insertion order and allows duplicates.

### Creating and Adding Elements

```java
import java.util.ArrayList;

// Create an ArrayList
ArrayList<String> testCases = new ArrayList<>();

// Add elements
testCases.add("Login Test");
testCases.add("Search Test");
testCases.add("Cart Test");
testCases.add("Login Test");  // Duplicates are allowed!

System.out.println(testCases);
// [Login Test, Search Test, Cart Test, Login Test]
```

### Common Operations

```java
ArrayList<String> browsers = new ArrayList<>();
browsers.add("Chrome");
browsers.add("Firefox");
browsers.add("Edge");

// Size
System.out.println(browsers.size());  // 3

// Get by index
String first = browsers.get(0);  // "Chrome"

// Set (replace) at index
browsers.set(1, "Safari");  // Replace Firefox with Safari

// Check if contains
boolean hasChrome = browsers.contains("Chrome");  // true

// Find index
int idx = browsers.indexOf("Edge");  // 2

// Remove by index
browsers.remove(0);  // Removes "Chrome"

// Remove by value
browsers.remove("Edge");  // Removes "Edge"

// Check if empty
boolean empty = browsers.isEmpty();  // false

// Clear all
browsers.clear();  // Empty list

// Check if empty now
System.out.println(browsers.isEmpty());  // true
```

### Iterating Over an ArrayList

```java
ArrayList<String> testCases = new ArrayList<>();
testCases.add("Login");
testCases.add("Search");
testCases.add("Checkout");

// Method 1: For-each (most common)
for (String tc : testCases) {
    System.out.println("Running: " + tc);
}

// Method 2: Regular for loop (when you need the index)
for (int i = 0; i < testCases.size(); i++) {
    System.out.println("Test " + (i + 1) + ": " + testCases.get(i));
}

// Method 3: forEach with lambda (Java 8+)
testCases.forEach(tc -> System.out.println("Executing: " + tc));

// Method 4: Iterator (when you need to remove during iteration)
Iterator<String> it = testCases.iterator();
while (it.hasNext()) {
    String tc = it.next();
    if (tc.equals("Search")) {
        it.remove();  // Safe removal during iteration
    }
}
```

### Automation Example: Store Web Element Texts

```java
// Get all product names from a web page
List<WebElement> productElements = driver.findElements(By.className("product-name"));

ArrayList<String> productNames = new ArrayList<>();
for (WebElement element : productElements) {
    productNames.add(element.getText());
}

// Now verify expected products are present
ArrayList<String> expected = new ArrayList<>();
expected.add("Laptop");
expected.add("Mouse");
expected.add("Keyboard");

for (String product : expected) {
    if (productNames.contains(product)) {
        System.out.println("PASS: Found " + product);
    } else {
        System.out.println("FAIL: Missing " + product);
    }
}
```

```recall
Q: What is an ArrayList? Name 5 commonly used ArrayList methods.
A: **ArrayList** is a resizable, ordered collection that allows duplicates. It's the most commonly used collection in Java.

Key methods:
1. **add(element)** — adds to the end of the list
2. **get(index)** — retrieves element at position
3. **size()** — returns number of elements
4. **contains(element)** — checks if element exists (returns boolean)
5. **remove(index)** or **remove(element)** — deletes an element

Also useful: `set(index, element)`, `indexOf(element)`, `isEmpty()`, `clear()`
```

---

## HashMap — Key-Value Pairs

HashMap stores data as **key-value pairs**. Each key is unique, and each key maps to exactly one value. Think of it like a dictionary — look up a word (key) to get its definition (value).

### Creating and Adding Entries

```java
import java.util.HashMap;

// Create a HashMap
HashMap<String, String> testData = new HashMap<>();

// Add key-value pairs
testData.put("username", "admin");
testData.put("password", "admin123");
testData.put("email", "admin@test.com");

System.out.println(testData);
// {password=admin123, username=admin, email=admin@test.com}
// Note: order is NOT guaranteed!
```

### Common Operations

```java
HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 87);
scores.put("Charlie", 92);

// Get value by key
int aliceScore = scores.get("Alice");  // 95

// Get with default (avoids null if key missing)
int unknownScore = scores.getOrDefault("Unknown", 0);  // 0

// Check if key exists
boolean hasAlice = scores.containsKey("Alice");  // true

// Check if value exists
boolean has100 = scores.containsValue(100);  // false

// Size
int size = scores.size();  // 3

// Remove by key
scores.remove("Bob");

// Replace value
scores.put("Alice", 98);  // Updates Alice's score to 98

// Get all keys
Set<String> keys = scores.keySet();  // [Alice, Charlie]

// Get all values
Collection<Integer> values = scores.values();  // [98, 92]
```

### Iterating Over a HashMap

```java
HashMap<String, String> config = new HashMap<>();
config.put("browser", "chrome");
config.put("baseUrl", "https://example.com");
config.put("timeout", "30");

// Method 1: For-each with entrySet (most common)
for (Map.Entry<String, String> entry : config.entrySet()) {
    System.out.println(entry.getKey() + " = " + entry.getValue());
}

// Method 2: For-each with keySet
for (String key : config.keySet()) {
    System.out.println(key + " = " + config.get(key));
}

// Method 3: forEach with lambda (Java 8+)
config.forEach((key, value) -> System.out.println(key + " -> " + value));
```

### Automation Example: Test Data Management

```java
// Store test data for a login test
HashMap<String, String> validUser = new HashMap<>();
validUser.put("username", "testuser");
validUser.put("password", "Test@123");
validUser.put("expectedPage", "Dashboard");

HashMap<String, String> invalidUser = new HashMap<>();
invalidUser.put("username", "baduser");
invalidUser.put("password", "wrong");
invalidUser.put("expectedPage", "Login Error");

// Use in test
ArrayList<HashMap<String, String>> testDataList = new ArrayList<>();
testDataList.add(validUser);
testDataList.add(invalidUser);

for (HashMap<String, String> data : testDataList) {
    System.out.println("Testing: " + data.get("username") + " / " + data.get("password"));
    System.out.println("Expected: " + data.get("expectedPage"));
}
```

```recall
Q: What is a HashMap? How does it differ from an ArrayList?
A: **HashMap** stores data as **key-value pairs** where each key is unique. **ArrayList** stores elements in an **ordered sequence** accessed by index.

| Feature | ArrayList | HashMap |
|---|---|---|
| Access by | Index (0, 1, 2...) | Key (any object) |
| Duplicates | Allowed | Keys unique, values can duplicate |
| Order | Maintained (insertion order) | NOT guaranteed |
| Use when | Need ordered list of items | Need to look up values by a key |

Example: ArrayList for a list of test names. HashMap for test configuration (key="browser", value="chrome").
```

---

## HashSet — Unique Values Only

HashSet stores **unique elements** only — no duplicates allowed. It's unordered and provides fast lookups.

### Creating and Using a HashSet

```java
import java.util.HashSet;

HashSet<String> uniqueBrowsers = new HashSet<>();
uniqueBrowsers.add("Chrome");
uniqueBrowsers.add("Firefox");
uniqueBrowsers.add("Chrome");    // Duplicate — ignored!
uniqueBrowsers.add("Edge");

System.out.println(uniqueBrowsers);  // [Chrome, Firefox, Edge] (order may vary)
System.out.println(uniqueBrowsers.size());  // 3 (not 4!)
```

### Common Operations

```java
HashSet<String> tags = new HashSet<>();
tags.add("smoke");
tags.add("regression");
tags.add("critical");

// Contains
boolean hasSmoke = tags.contains("smoke");  // true

// Remove
tags.remove("critical");

// Size
int count = tags.size();  // 2

// Iteration
for (String tag : tags) {
    System.out.println("Tag: " + tag);
}
```

### Set Operations (Very Useful!)

```java
HashSet<String> setA = new HashSet<>(Arrays.asList("Login", "Search", "Cart"));
HashSet<String> setB = new HashSet<>(Arrays.asList("Search", "Cart", "Checkout"));

// Union (all from both)
HashSet<String> union = new HashSet<>(setA);
union.addAll(setB);
// [Login, Search, Cart, Checkout]

// Intersection (common to both)
HashSet<String> intersection = new HashSet<>(setA);
intersection.retainAll(setB);
// [Search, Cart]

// Difference (in A but not in B)
HashSet<String> difference = new HashSet<>(setA);
difference.removeAll(setB);
// [Login]
```

### Automation Example: Verify No Duplicate Links

```java
List<WebElement> links = driver.findElements(By.tagName("a"));
ArrayList<String> allHrefs = new ArrayList<>();
HashSet<String> uniqueHrefs = new HashSet<>();

for (WebElement link : links) {
    String href = link.getAttribute("href");
    if (href != null) {
        allHrefs.add(href);
        uniqueHrefs.add(href);
    }
}

if (allHrefs.size() == uniqueHrefs.size()) {
    System.out.println("PASS: No duplicate links found");
} else {
    int dupes = allHrefs.size() - uniqueHrefs.size();
    System.out.println("FAIL: Found " + dupes + " duplicate links");
}
```

---

## Choosing the Right Collection

| Need | Use | Why |
|------|-----|-----|
| Ordered list, may have duplicates | **ArrayList** | Fast access by index, maintains order |
| Key-value lookup | **HashMap** | O(1) lookup by key |
| Unique values only | **HashSet** | Automatic deduplication, fast contains() |
| Ordered key-value pairs | **LinkedHashMap** | HashMap + maintains insertion order |
| Sorted unique values | **TreeSet** | Automatically sorted |
| Thread-safe list | **CopyOnWriteArrayList** or `Collections.synchronizedList()` | Concurrent access |

### Decision Flowchart

```
Do you need key-value pairs?
├── Yes → HashMap (or LinkedHashMap for ordered)
└── No
    ├── Do you need unique values only?
    │   ├── Yes → HashSet (or TreeSet for sorted)
    │   └── No → ArrayList
    └── Do you need FIFO order?
        └── Yes → LinkedList (as Queue)
```

```recall
Q: When would you use ArrayList vs HashMap vs HashSet in test automation?
A: - **ArrayList**: Store ordered lists — test case names, web element texts, steps to execute. Allows duplicates.
- **HashMap**: Store key-value data — test configuration (`"browser"→"chrome"`), test data (`"username"→"admin"`). Keys are unique.
- **HashSet**: Store unique values — find duplicate links on a page, track unique error messages, ensure no duplicate test IDs.

Rule of thumb: ArrayList for ordered lists, HashMap for lookups, HashSet for uniqueness.
```

---

## Converting Between Collections

```java
// Array to ArrayList
String[] arr = {"A", "B", "C"};
ArrayList<String> list = new ArrayList<>(Arrays.asList(arr));

// ArrayList to Array
String[] backToArr = list.toArray(new String[0]);

// ArrayList to HashSet (removes duplicates)
ArrayList<String> withDupes = new ArrayList<>(Arrays.asList("A", "B", "A", "C"));
HashSet<String> noDupes = new HashSet<>(withDupes);

// HashSet to ArrayList
ArrayList<String> backToList = new ArrayList<>(noDupes);
```

---

## Generics — Type Safety

The `<Type>` syntax (generics) ensures type safety at compile time:

```java
// Without generics (bad — no type safety)
ArrayList list = new ArrayList();
list.add("hello");
list.add(42);       // No error — but mixing types is dangerous!
String s = (String) list.get(1);  // ClassCastException at runtime!

// With generics (good — type checked at compile time)
ArrayList<String> safeList = new ArrayList<>();
safeList.add("hello");
// safeList.add(42);  // Compile error! Can't add int to String list
String s = safeList.get(0);  // No cast needed
```

---

## Common Interview Questions

### Q1: "What is the difference between ArrayList and LinkedList?"

**Answer:** ArrayList uses a dynamic array internally — fast for random access (get by index) but slow for inserting/removing in the middle. LinkedList uses a doubly-linked list — fast for inserting/removing anywhere but slow for random access. For test automation, ArrayList is almost always the better choice.

### Q2: "What is the difference between HashMap and Hashtable?"

**Answer:** HashMap is not synchronized (not thread-safe) and allows one null key. Hashtable is synchronized (thread-safe) but slower, and doesn't allow null keys. HashMap is preferred in modern Java; for thread safety, use ConcurrentHashMap instead of Hashtable.

### Q3: "How does HashSet maintain uniqueness?"

**Answer:** HashSet uses a HashMap internally. When you add an element, it calculates a hash code and checks if an element with the same hash and equality already exists. If the element's `hashCode()` and `equals()` methods match an existing element, the duplicate is not added.

### Q4: "What happens if you modify a collection while iterating over it?"

**Answer:** You'll get a `ConcurrentModificationException`. To safely remove elements during iteration, use an `Iterator` with `it.remove()`, or use `removeIf()` (Java 8+):

```java
list.removeIf(item -> item.startsWith("SKIP_"));
```

---

## Key Takeaways for Interviews

1. **ArrayList** = ordered, allows duplicates, access by index
2. **HashMap** = key-value pairs, keys unique, fast lookup by key
3. **HashSet** = unique elements only, unordered, fast contains()
4. Use **generics** (`<String>`) for type safety
5. Use **for-each** or **forEach lambda** for clean iteration
6. Use **Iterator** for safe removal during iteration
7. ArrayList for lists, HashMap for lookups, HashSet for uniqueness
8. Know how to convert between arrays and collections
