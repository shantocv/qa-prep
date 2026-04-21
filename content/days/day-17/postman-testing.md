# Postman Testing

---

## Why Write Tests in Postman?

Manually checking responses is fine for one or two requests, but what if you have 200 API endpoints? You cannot eyeball every response. Postman lets you write **automated test scripts** that verify responses automatically.

Think of it like this: instead of hiring someone to taste every dish in a restaurant, you install a quality sensor that checks every dish automatically.

---

## The Tests Tab

Every request in Postman has a **Scripts** section with two tabs:

| Tab | When It Runs | Purpose |
|---|---|---|
| **Pre-request** | Before the request is sent | Set up variables, generate timestamps, create test data |
| **Post-response** (Tests) | After the response is received | Verify status code, check body, validate headers |

The scripting language is **JavaScript**.

---

## Writing Your First Test

### Basic Syntax

```javascript
// The pm.test() function defines a test
pm.test("Test name here", function () {
    // Assertions go inside this function
});
```

### Checking the Status Code

```javascript
// Verify the response status code is 200
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Verify status code is in the 2xx range
pm.test("Status code is successful", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 201, 204]);
});
```

### Checking the Response Body

```javascript
// Parse the JSON response
const response = pm.response.json();

// Check a specific field
pm.test("User name is correct", function () {
    pm.expect(response.name).to.eql("John Doe");
});

// Check that a field exists
pm.test("Response has email field", function () {
    pm.expect(response).to.have.property("email");
});

// Check an array length
pm.test("Returns 10 users", function () {
    pm.expect(response.users).to.have.lengthOf(10);
});

// Check that a field is a specific type
pm.test("ID is a number", function () {
    pm.expect(response.id).to.be.a("number");
});

// Check that a string contains a value
pm.test("Email contains @", function () {
    pm.expect(response.email).to.include("@");
});
```

### Checking Response Headers

```javascript
// Check a specific header exists
pm.test("Content-Type is JSON", function () {
    pm.response.to.have.header("Content-Type");
    pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// Check for caching headers
pm.test("Cache-Control header exists", function () {
    pm.response.to.have.header("Cache-Control");
});
```

### Checking Response Time

```javascript
// Response should be fast
pm.test("Response time is under 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Response should be under 2 seconds
pm.test("Response time is under 2 seconds", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

```recall
Q: How do you write a test in Postman to verify the status code is 200?
A: In the **Scripts > Post-response** tab, write:
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```
The `pm.test()` function defines a named test, and `pm.response.to.have.status(200)` is the assertion.
```

---

## Common Assertion Patterns

### Schema Validation

Verify that the response structure matches what you expect:

```javascript
const schema = {
    type: "object",
    required: ["id", "name", "email"],
    properties: {
        id: { type: "number" },
        name: { type: "string" },
        email: { type: "string" },
        is_active: { type: "boolean" }
    }
};

pm.test("Response matches schema", function () {
    pm.response.to.have.jsonSchema(schema);
});
```

### Array Response Validation

```javascript
const response = pm.response.json();

pm.test("Response is an array", function () {
    pm.expect(response).to.be.an("array");
});

pm.test("Array is not empty", function () {
    pm.expect(response.length).to.be.greaterThan(0);
});

pm.test("Each user has required fields", function () {
    response.forEach(function (user) {
        pm.expect(user).to.have.property("id");
        pm.expect(user).to.have.property("name");
        pm.expect(user).to.have.property("email");
    });
});
```

### Negative Testing

```javascript
// Test that unauthorized access is rejected
pm.test("Returns 401 without auth", function () {
    pm.response.to.have.status(401);
});

// Test that invalid data is rejected
pm.test("Returns 400 for invalid data", function () {
    pm.response.to.have.status(400);
});

pm.test("Error message is descriptive", function () {
    const response = pm.response.json();
    pm.expect(response.error).to.exist;
    pm.expect(response.error).to.not.be.empty;
});
```

---

## Pre-Request Scripts

Pre-request scripts run **before** the request is sent. Use them to set up dynamic values.

### Generate a Timestamp

```javascript
// Set a variable with the current timestamp
pm.environment.set("timestamp", new Date().toISOString());
```

Then use `{{timestamp}}` in your request body.

### Generate a Random Email

```javascript
const randomEmail = "user_" + Math.random().toString(36).substring(7) + "@test.com";
pm.environment.set("random_email", randomEmail);
```

### Generate a UUID

```javascript
pm.environment.set("request_id", pm.variables.replaceIn("{{$guid}}"));
```

### Built-in Dynamic Variables

Postman provides built-in variables you can use directly (no script needed):

| Variable | Generates | Example Output |
|---|---|---|
| `{{$guid}}` | UUID v4 | `a1b2c3d4-e5f6-7890-abcd-ef1234567890` |
| `{{$timestamp}}` | Unix timestamp | `1610000000` |
| `{{$randomInt}}` | Random integer (0-1000) | `742` |
| `{{$randomFirstName}}` | Random first name | `Sarah` |
| `{{$randomLastName}}` | Random last name | `Johnson` |
| `{{$randomEmail}}` | Random email | `sarah.johnson@example.com` |
| `{{$randomCity}}` | Random city name | `Portland` |

---

## Variable Chaining — Connecting API Calls

This is a crucial concept. Many API workflows require the output of one request as the input to the next.

### Example: Create a User, Then Fetch That User

**Request 1: Create User (POST)**

Body:
```json
{
  "name": "Test User",
  "email": "{{$randomEmail}}"
}
```

Post-response script:
```javascript
// Save the created user's ID for the next request
const response = pm.response.json();
pm.environment.set("created_user_id", response.id);

pm.test("User created successfully", function () {
    pm.response.to.have.status(201);
});
```

**Request 2: Fetch the Created User (GET)**

```
URL: {{base_url}}/users/{{created_user_id}}
```

Post-response script:
```javascript
pm.test("Fetched the correct user", function () {
    const response = pm.response.json();
    pm.expect(response.id).to.eql(pm.environment.get("created_user_id"));
    pm.expect(response.name).to.eql("Test User");
});
```

### Login Flow Example

**Request 1: Login**

```
POST {{base_url}}/auth/login
Body: { "email": "admin@test.com", "password": "secret" }
```

Post-response script:
```javascript
const response = pm.response.json();

// Save the token for all subsequent requests
pm.environment.set("auth_token", response.token);

pm.test("Login successful", function () {
    pm.response.to.have.status(200);
    pm.expect(response.token).to.not.be.empty;
});
```

**All subsequent requests** use:
```
Header: Authorization: Bearer {{auth_token}}
```

```recall
Q: What is variable chaining in Postman and why is it important?
A: Variable chaining is saving a value from one API response (using `pm.environment.set()` in the post-response script) and using it in the next request (via `{{variable_name}}`). Example: Create a user, save the returned ID, then use that ID to fetch/update/delete the user. This enables **end-to-end workflow testing** across multiple API calls.
```

---

## Collection Runner

The Collection Runner executes **all requests in a collection** sequentially, running all their test scripts.

### How to Use the Collection Runner

1. Click the **Run** button on your collection (or right-click > Run Collection)
2. Configure the run:
   - **Iterations**: How many times to run the entire collection
   - **Delay**: Milliseconds between requests
   - **Data File**: Upload a CSV/JSON file for data-driven testing
3. Click **Run**

### What You See

The runner shows:
- Each request and whether its tests passed or failed
- Total pass/fail count
- Response times
- Detailed results for each test

### Data-Driven Testing with CSV

Create a CSV file (`users.csv`):

```csv
name,email,expected_status
John Doe,john@test.com,201
Jane Smith,jane@test.com,201
,invalid-email,400
Admin User,admin@test.com,201
```

In your request body:
```json
{
  "name": "{{name}}",
  "email": "{{email}}"
}
```

In your test script:
```javascript
const expectedStatus = parseInt(pm.iterationData.get("expected_status"));

pm.test("Status code is " + expectedStatus, function () {
    pm.response.to.have.status(expectedStatus);
});
```

The runner will execute the request once for each row in the CSV, substituting the variables each time.

### Execution Order in Collection Runner

```
Folder 1/
  Request 1 → Pre-req → Send → Tests
  Request 2 → Pre-req → Send → Tests
Folder 2/
  Request 3 → Pre-req → Send → Tests
  Request 4 → Pre-req → Send → Tests
```

Requests run in the order they appear in the collection, top to bottom.

```recall
Q: How do you run data-driven tests in Postman?
A: Use the **Collection Runner** with a CSV or JSON data file. Create a CSV with test data columns, reference them as `{{column_name}}` in your requests, and use `pm.iterationData.get("column_name")` in test scripts. The runner executes the entire collection once per row of data.
```

---

## Postman Console

The Postman Console (View > Show Postman Console) shows detailed information about every request:

- Full request URL, headers, and body
- Full response headers and body
- Console.log output from your scripts
- Timing information

### Debugging with Console.log

```javascript
// Print to the Postman Console
console.log("Response body:", pm.response.json());
console.log("User ID:", pm.response.json().id);
console.log("Current environment:", pm.environment.name);
console.log("Auth token:", pm.environment.get("auth_token"));
```

---

## Complete Example: Testing a User API

Here is a full collection with test scripts for a typical User CRUD API:

### 1. Login (POST /auth/login)

```javascript
// Pre-request: none needed

// Post-response tests:
pm.test("Login successful - 200 OK", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has access token", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property("access_token");
    pm.expect(response.access_token).to.not.be.empty;
});

pm.test("Response time under 1 second", function () {
    pm.expect(pm.response.responseTime).to.be.below(1000);
});

// Save token for subsequent requests
pm.environment.set("auth_token", pm.response.json().access_token);
```

### 2. Create User (POST /users)

```javascript
pm.test("User created - 201 Created", function () {
    pm.response.to.have.status(201);
});

pm.test("Response has user ID", function () {
    const user = pm.response.json();
    pm.expect(user.id).to.be.a("number");
    pm.environment.set("created_user_id", user.id);
});

pm.test("User data matches request", function () {
    const user = pm.response.json();
    pm.expect(user.name).to.eql("Test User");
    pm.expect(user.email).to.include("@");
});
```

### 3. Get User (GET /users/{{created_user_id}})

```javascript
pm.test("Get user - 200 OK", function () {
    pm.response.to.have.status(200);
});

pm.test("Returned correct user", function () {
    const user = pm.response.json();
    pm.expect(user.id).to.eql(parseInt(pm.environment.get("created_user_id")));
    pm.expect(user.name).to.eql("Test User");
});
```

### 4. Delete User (DELETE /users/{{created_user_id}})

```javascript
pm.test("Delete user - 204 No Content", function () {
    pm.response.to.have.status(204);
});
```

### 5. Verify Deletion (GET /users/{{created_user_id}})

```javascript
pm.test("User not found after deletion - 404", function () {
    pm.response.to.have.status(404);
});
```

---

## Common Interview Questions

### Q: How do you write automated tests in Postman?
**A:** In the Scripts > Post-response tab of each request, use `pm.test()` to define test cases and Postman's assertion library to verify status codes (`pm.response.to.have.status(200)`), response body fields (`pm.expect(body.name).to.eql("John")`), headers, and response times. Tests run automatically when the request is sent.

### Q: How do you chain multiple API calls in Postman?
**A:** Use variable chaining: in the first request's post-response script, save values using `pm.environment.set("key", value)`. In subsequent requests, reference those values using `{{key}}`. For example, save a JWT token from a login response and use it in the Authorization header of all subsequent requests.

### Q: What is the difference between pre-request and test scripts?
**A:** Pre-request scripts run **before** the request is sent — used for setup (generating timestamps, random data, setting variables). Test scripts (post-response) run **after** the response is received — used for assertions and saving response data for chaining.

---

## Key Takeaways

1. **`pm.test()`** defines a test case with a name and assertion function
2. **`pm.response`** gives you access to status code, body, headers, and time
3. **Pre-request scripts** set up data before sending; **post-response scripts** verify results
4. **Variable chaining** connects sequential API calls (save from response, use in next request)
5. **Collection Runner** automates running all requests with test assertions
6. **Data-driven testing** uses CSV/JSON files with the Collection Runner
7. **Schema validation** ensures response structure matches your contract
8. **Console.log** is your debugging friend — open the Postman Console to see output
