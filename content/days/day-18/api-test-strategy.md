# API Test Strategy

**Main:** true

---

## Why API Testing Matters

UI testing is like checking if the buttons on a TV remote work. API testing is like checking the wires and circuits inside the TV. Even if the remote buttons look fine, the TV will not work if the internal connections are broken.

**Key facts for interviews:**
- APIs carry **80%+ of all application logic**
- API tests run **10-100x faster** than UI tests
- API bugs found early are **cheaper to fix**
- The **testing pyramid** recommends more API tests than UI tests

### The Testing Pyramid Revisited

```
        /  UI Tests  \          (Few — slow, expensive, fragile)
       /  API Tests   \         (Many — fast, reliable, good coverage)
      / Unit Tests     \        (Most — fastest, cheapest)
```

---

## What to Test in APIs

### 1. Positive Testing (Happy Path)

Test that the API works correctly with valid inputs.

| Test Case | Example |
|---|---|
| Valid request returns correct data | GET /users/1 returns user with id 1 |
| Create with all required fields | POST /users with name and email returns 201 |
| Update changes the right fields | PUT /users/1 changes the name |
| Delete removes the resource | DELETE /users/1 followed by GET returns 404 |
| List returns correct count | GET /users returns all users in the database |
| Pagination works | GET /users?page=2&limit=10 returns page 2 |
| Sorting works | GET /users?sort=name&order=asc returns sorted results |
| Filtering works | GET /users?role=admin returns only admins |

### 2. Negative Testing (Error Handling)

Test that the API handles bad inputs gracefully.

| Test Case | Expected Result |
|---|---|
| Missing required field | 400 Bad Request with clear error message |
| Invalid data type (string for number) | 400 or 422 with validation error |
| Non-existent resource | 404 Not Found |
| Invalid JSON body | 400 Bad Request |
| Empty body for POST | 400 Bad Request |
| Invalid URL/endpoint | 404 Not Found |
| Wrong HTTP method | 405 Method Not Allowed |
| SQL injection attempt | 400 or escaped safely (no server error) |

### 3. Boundary Value Testing

Test the edges of acceptable input.

| Field | Min Boundary | Max Boundary | Over Max |
|---|---|---|---|
| Name (1-100 chars) | 1 character | 100 characters | 101 characters |
| Age (0-150) | 0 | 150 | 151 |
| Email | a@b.c (min valid) | 254 characters (max) | 255+ characters |
| Page number | 0 or 1 | Last page | Last page + 1 |
| Limit per page | 1 | Max (e.g., 100) | Over max (101) |
| Array field | Empty array [] | Max items | Over max items |

### 4. Authentication & Authorization Testing

| Test Case | Expected Result |
|---|---|
| No auth token provided | 401 Unauthorized |
| Invalid/expired token | 401 Unauthorized |
| Valid token, wrong role | 403 Forbidden |
| Admin accessing admin endpoint | 200 OK |
| User accessing admin endpoint | 403 Forbidden |
| Token from different tenant | 403 Forbidden |

### 5. Response Validation

| What to Check | How |
|---|---|
| Status code is correct | 200, 201, 204, 400, 404, etc. |
| Response body structure matches schema | All required fields present, correct types |
| Response data is correct | Values match what was sent/expected |
| Headers are correct | Content-Type, Cache-Control, etc. |
| Response time is acceptable | Under SLA threshold (e.g., 500ms) |
| Pagination metadata is correct | total, page, per_page, total_pages |
| Empty responses are handled | Empty array [], not null or error |

### 6. Data Integrity Testing

| Test Case | What You Check |
|---|---|
| Created data persists | POST then GET returns same data |
| Updated data is saved | PUT/PATCH then GET shows changes |
| Deleted data is gone | DELETE then GET returns 404 |
| Concurrent updates | Two PUTs at the same time do not corrupt data |
| Related data | Deleting a user also deletes their posts (cascade) |

```recall
Q: What are the 6 main categories of API testing?
A: 1. **Positive testing** — valid inputs return correct results (happy path)
2. **Negative testing** — invalid inputs return proper error messages
3. **Boundary testing** — edge values (min, max, just over max)
4. **Authentication/Authorization** — token validation, role-based access
5. **Response validation** — schema, data types, headers, status codes
6. **Data integrity** — CRUD persistence, cascading deletes, concurrent updates
```

---

## Real API Test Case Examples

### Example: Testing a "Create User" Endpoint

**Endpoint:** `POST /api/users`

**Expected request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "age": 28
}
```

| # | Test Case | Input | Expected Status | Expected Response |
|---|---|---|---|---|
| 1 | Create with all valid fields | All fields correct | 201 | User object with ID |
| 2 | Create with only required fields | name + email only | 201 | User with defaults |
| 3 | Missing name (required) | No name field | 400 | Error: "name is required" |
| 4 | Missing email (required) | No email field | 400 | Error: "email is required" |
| 5 | Invalid email format | email: "not-an-email" | 422 | Validation error |
| 6 | Duplicate email | Existing email | 409 | Conflict error |
| 7 | Name too long (101+ chars) | 101 character name | 422 | Validation error |
| 8 | Name is empty string | name: "" | 400 | Error message |
| 9 | Name is only spaces | name: "   " | 400 | Error message |
| 10 | Age is negative | age: -1 | 422 | Validation error |
| 11 | Age is zero | age: 0 | 201 or 422 | Depends on business rules |
| 12 | Age is very large | age: 999 | 422 | Validation error |
| 13 | Age is string | age: "twenty" | 400 | Type error |
| 14 | Extra unknown fields | color: "blue" | 201 (ignored) or 400 | Depends on API design |
| 15 | SQL injection in name | name: "'; DROP TABLE--" | 400 or 201 (escaped) | No server error |
| 16 | XSS in name | name: "\<script\>alert(1)\</script\>" | 201 (sanitized) | Sanitized in response |
| 17 | No request body | Empty | 400 | Error message |
| 18 | Invalid JSON | Malformed JSON | 400 | Parse error |
| 19 | Invalid role | role: "superadmin" | 422 | Validation error |
| 20 | No auth token | No Authorization header | 401 | Unauthorized |

### Example: Testing a "Get Users" Endpoint

**Endpoint:** `GET /api/users`

| # | Test Case | Query Params | Expected |
|---|---|---|---|
| 1 | Get all users (default) | None | 200, array of users |
| 2 | Pagination - page 1 | ?page=1&limit=10 | First 10 users |
| 3 | Pagination - page 2 | ?page=2&limit=10 | Next 10 users |
| 4 | Pagination - beyond last page | ?page=999 | 200, empty array |
| 5 | Pagination - invalid page | ?page=-1 | 400 or 200 with default |
| 6 | Pagination - limit 0 | ?limit=0 | 400 or default limit |
| 7 | Sort ascending | ?sort=name&order=asc | Sorted A-Z |
| 8 | Sort descending | ?sort=name&order=desc | Sorted Z-A |
| 9 | Filter by role | ?role=admin | Only admin users |
| 10 | Search by name | ?search=John | Users matching "John" |
| 11 | Multiple filters | ?role=admin&active=true | Filtered results |
| 12 | Invalid sort field | ?sort=invalid_field | 400 or ignored |

```recall
Q: Give 5 examples of negative test cases for a "Create User" API endpoint.
A: 1. **Missing required field** (no email) — expect 400 with error message
2. **Invalid data format** (email: "not-an-email") — expect 422 validation error
3. **Duplicate unique field** (existing email) — expect 409 Conflict
4. **Wrong data type** (age: "twenty" instead of number) — expect 400 type error
5. **SQL injection attempt** (name: "'; DROP TABLE--") — expect 400 or safe handling, never a 500 server error
```

---

## Common API Bugs

These are bugs you should actively look for:

### 1. Improper Error Handling

```
Bug: API returns 500 Internal Server Error instead of 400 Bad Request
     for invalid input.
Impact: Exposes internal server details, poor user experience.
```

### 2. Missing Input Validation

```
Bug: API accepts age: -5 or name: "" (empty string)
Impact: Corrupted data in the database.
```

### 3. Inconsistent Response Formats

```
Bug: Successful response uses { "data": {...} } but error response
     uses { "message": "..." } — different structures.
Impact: Frontend cannot parse responses consistently.
```

### 4. Information Leakage

```
Bug: Error responses include stack traces, database table names,
     or internal server paths.
Impact: Security vulnerability — exposes internal architecture.
```

### 5. Missing Pagination

```
Bug: GET /users returns all 1 million users in one response.
Impact: Server crashes, timeout, memory issues.
```

### 6. Broken Authorization

```
Bug: Regular user can access admin endpoints by guessing the URL.
Impact: Critical security vulnerability.
```

### 7. No Rate Limiting

```
Bug: API allows unlimited requests per second.
Impact: Vulnerable to brute force attacks and DDoS.
```

### 8. Incorrect HTTP Status Codes

```
Bug: API returns 200 OK for a failed operation with an error message
     in the body.
Impact: Clients cannot rely on status codes for error handling.
```

---

## Testing CRUD Operations End-to-End

The most important API test pattern is testing the complete lifecycle of a resource:

### The CRUD Test Flow

```
Step 1: CREATE (POST /users)
  → Verify 201 Created
  → Save the returned ID

Step 2: READ (GET /users/{id})
  → Verify 200 OK
  → Verify data matches what was created

Step 3: UPDATE (PUT /users/{id})
  → Verify 200 OK
  → Verify changes applied

Step 4: READ AGAIN (GET /users/{id})
  → Verify updated data is persisted

Step 5: DELETE (DELETE /users/{id})
  → Verify 204 No Content (or 200)

Step 6: VERIFY DELETION (GET /users/{id})
  → Verify 404 Not Found
```

### Why This Flow Matters

- It tests **data persistence** (create then read)
- It tests **data modification** (update then read)
- It tests **data removal** (delete then verify)
- It tests the **complete lifecycle** interviewers expect you to know

```recall
Q: Describe the CRUD end-to-end API test pattern.
A: 1. **CREATE** — POST to create resource, verify 201, save the ID
2. **READ** — GET the resource by ID, verify data matches
3. **UPDATE** — PUT/PATCH to modify, verify 200
4. **READ AGAIN** — GET to confirm changes persisted
5. **DELETE** — DELETE the resource, verify 204
6. **VERIFY DELETION** — GET again, verify 404 Not Found

This tests the complete lifecycle and data integrity.
```

---

## API Test Documentation Template

When documenting API test cases (for interviews or work):

```
Test Case ID: TC-API-001
Endpoint: POST /api/users
Method: POST
Description: Verify user creation with valid data
Preconditions: Valid auth token, no user with test email
Request Headers: Authorization: Bearer {token}, Content-Type: application/json
Request Body: { "name": "Test", "email": "test@test.com" }
Expected Status: 201 Created
Expected Response: User object with generated ID
Post-conditions: User exists in database
Priority: High
```

---

## Common Interview Questions

### Q: How do you approach API testing for a new endpoint?
**A:** I follow a systematic approach: (1) Read the API documentation and understand the endpoint, (2) Write positive test cases for valid inputs, (3) Write negative test cases for invalid inputs, (4) Add boundary value tests for numeric/string limits, (5) Test authentication and authorization, (6) Validate response schema, status codes, and headers, (7) Test performance (response time), (8) Test the CRUD lifecycle end-to-end.

### Q: What is the difference between API testing and UI testing?
**A:** API testing validates the backend logic directly via HTTP requests -- it is faster, more reliable, and catches data/logic bugs early. UI testing validates the user experience through the browser -- it is slower, more fragile, but catches visual and interaction bugs. A good strategy uses the testing pyramid: many unit tests, moderate API tests, few UI tests.

### Q: How do you test an API when there is no documentation?
**A:** I would: (1) Use browser developer tools to observe actual API calls the UI makes, (2) Use Postman to explore endpoints I find, (3) Send various inputs and study the responses, (4) Check for common endpoints (/health, /docs, /swagger), (5) Talk to developers, (6) Document what I discover for the team.

---

## Key Takeaways

1. **Test both happy and unhappy paths** — valid inputs AND invalid inputs
2. **Boundary values catch bugs** that normal values miss
3. **Always test auth** — missing token, expired token, wrong role
4. **Validate the full response** — status code, body, schema, headers, time
5. **CRUD lifecycle test** is the gold standard for data integrity
6. **Look for common bugs**: info leakage, missing validation, wrong status codes
7. **API testing is faster and more reliable** than UI testing
8. **Document your test cases** — shows you are systematic and thorough
