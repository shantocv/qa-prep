# REST API Fundamentals

**Main:** true

---

## What is an API?

API stands for **Application Programming Interface**. It is a way for two software applications to talk to each other.

### The Restaurant Analogy

Imagine you go to a restaurant:

- **You** (the customer) = The frontend (mobile app, website)
- **The menu** = The API documentation (tells you what you can order)
- **The waiter** = The API (takes your request to the kitchen)
- **The kitchen** = The backend server (prepares your order)
- **The food delivered to your table** = The API response (the data you asked for)

You never go into the kitchen yourself. You tell the waiter what you want, the waiter communicates with the kitchen, and the kitchen sends back your food through the waiter. That is exactly how an API works.

### Real-World API Examples

| When You... | The API Involved |
|---|---|
| Check weather on your phone | Weather app calls a Weather API |
| Log in with Google | App calls Google's OAuth API |
| Order food on DoorDash | App calls restaurant, payment, and map APIs |
| Pay with credit card | Payment gateway API (Stripe, Razorpay) |
| Post on Instagram | Instagram app calls Instagram's API |

### Why Do APIs Exist?

1. **Separation of concerns**: Frontend and backend can be developed independently
2. **Reusability**: One API can serve a website, mobile app, and third-party integrations
3. **Security**: The database is never directly exposed; the API acts as a gatekeeper
4. **Scalability**: Frontend and backend can scale independently

```recall
Q: Explain what an API is using a simple analogy.
A: An API is like a **waiter in a restaurant**. You (the frontend) tell the waiter (API) what you want from the menu (API documentation). The waiter takes your request to the kitchen (backend server), and the kitchen sends back your food (response data) through the waiter. You never interact with the kitchen directly — the waiter is your interface.
```

---

## What is REST?

REST stands for **REpresentational State Transfer**. It is a set of rules (architectural constraints) for building APIs. Most APIs you will encounter are RESTful APIs.

### REST Principles (Simplified)

| Principle | Meaning | Example |
|---|---|---|
| **Client-Server** | Frontend and backend are separate | React app talks to a Node.js API |
| **Stateless** | Each request is independent (server does not remember previous requests) | Every request must include authentication |
| **Uniform Interface** | Consistent URL patterns and HTTP methods | `/users` for users, `/products` for products |
| **Resource-Based** | Everything is a "resource" identified by a URL | `/users/123` is user with ID 123 |
| **Use HTTP Methods** | Standard methods for standard operations | GET = read, POST = create, etc. |

### REST vs SOAP (Brief Comparison)

| Feature | REST | SOAP |
|---|---|---|
| **Format** | JSON (lightweight) | XML (verbose) |
| **Speed** | Fast | Slower |
| **Complexity** | Simple | Complex |
| **Popularity** | Modern standard | Legacy systems |
| **Learning Curve** | Easy | Steep |

---

## HTTP Methods (Verbs)

HTTP methods tell the server **what action** you want to perform. There are 5 main methods you must know:

### The Big 5

| Method | Purpose | Analogy | Example |
|---|---|---|---|
| **GET** | Read/retrieve data | "Show me the menu" | Get list of users |
| **POST** | Create new data | "I want to order a new dish" | Create a new user |
| **PUT** | Update (replace entire resource) | "Replace my entire order" | Update all user fields |
| **PATCH** | Partial update | "Just change the drink in my order" | Update only user's name |
| **DELETE** | Remove data | "Cancel my order" | Delete a user |

### CRUD Mapping

| CRUD Operation | HTTP Method | URL Example |
|---|---|---|
| **C**reate | POST | `POST /api/users` |
| **R**ead (all) | GET | `GET /api/users` |
| **R**ead (one) | GET | `GET /api/users/123` |
| **U**pdate | PUT / PATCH | `PUT /api/users/123` |
| **D**elete | DELETE | `DELETE /api/users/123` |

### Safe and Idempotent Methods

| Method | Safe? | Idempotent? |
|---|---|---|
| GET | Yes (does not change data) | Yes (same result every time) |
| POST | No (creates data) | No (creates duplicate if called twice) |
| PUT | No (changes data) | Yes (same result if called twice) |
| PATCH | No (changes data) | Not always |
| DELETE | No (removes data) | Yes (deleting same item twice = same result) |

**Safe** = Does not modify data on the server
**Idempotent** = Calling it multiple times produces the same result as calling it once

```recall
Q: What are the 5 main HTTP methods and what does each do?
A: 1. **GET** — Retrieve/read data (safe, idempotent)
2. **POST** — Create new data (not safe, not idempotent)
3. **PUT** — Update by replacing the entire resource (not safe, idempotent)
4. **PATCH** — Partially update a resource (not safe)
5. **DELETE** — Remove a resource (not safe, idempotent)
```

---

## HTTP Request Structure

Every HTTP request has these parts:

```
[Method] [URL]
[Headers]

[Body] (optional - for POST, PUT, PATCH)
```

### Real Example

```http
POST https://api.example.com/users
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin"
}
```

**Breaking it down:**

| Part | Value | Purpose |
|---|---|---|
| **Method** | POST | Create a new resource |
| **URL** | `https://api.example.com/users` | Where to send the request |
| **Headers** | Content-Type, Authorization | Metadata about the request |
| **Body** | JSON object | The data to create |

### URL Components

```
https://api.example.com/users?page=1&limit=10
|____|  |_______________|_____|_________________|
  |          |            |           |
Protocol    Host         Path    Query Parameters
```

- **Protocol**: `https://` (secure) or `http://`
- **Host**: `api.example.com` (the server)
- **Path**: `/users` (the resource)
- **Query Parameters**: `?page=1&limit=10` (filters, pagination)

---

## HTTP Headers

Headers are **metadata** sent with requests and responses. Think of them like the label on a package -- they describe what is inside and how to handle it.

### Common Request Headers

| Header | Purpose | Example |
|---|---|---|
| `Content-Type` | What format the body is in | `application/json` |
| `Authorization` | Authentication credentials | `Bearer eyJhbG...` |
| `Accept` | What format you want back | `application/json` |
| `User-Agent` | Identifies the client | `Mozilla/5.0...` |
| `Cookie` | Session cookies | `session_id=abc123` |
| `X-Request-ID` | Unique request identifier | `uuid-here` |

### Common Response Headers

| Header | Purpose | Example |
|---|---|---|
| `Content-Type` | Format of the response body | `application/json` |
| `Content-Length` | Size of the response body | `1234` |
| `Set-Cookie` | Set a cookie on the client | `session=xyz; HttpOnly` |
| `Cache-Control` | Caching instructions | `no-cache` |
| `X-RateLimit-Remaining` | API rate limit info | `99` |

---

## HTTP Response Structure

```
[Status Code] [Status Text]
[Headers]

[Body]
```

### Real Example

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/users/456

{
  "id": 456,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin",
  "created_at": "2025-01-15T10:30:00Z"
}
```

---

## HTTP Status Codes

Status codes tell you whether the request succeeded or failed, and why. They are grouped into 5 categories:

### 1xx — Informational

Rarely seen in practice. The server is still processing.

| Code | Meaning |
|---|---|
| 100 | Continue |
| 101 | Switching Protocols |

### 2xx — Success

The request was successful.

| Code | Meaning | When Used |
|---|---|---|
| **200** | OK | GET successful, PUT/PATCH successful |
| **201** | Created | POST created a new resource |
| **204** | No Content | DELETE successful (nothing to return) |
| **202** | Accepted | Request accepted for async processing |

### 3xx — Redirection

The resource has moved.

| Code | Meaning | When Used |
|---|---|---|
| **301** | Moved Permanently | Old URL permanently redirects to new |
| **302** | Found (Temporary Redirect) | Temporary redirect |
| **304** | Not Modified | Cached version is still valid |

### 4xx — Client Error

**You** (the client) did something wrong.

| Code | Meaning | Common Cause |
|---|---|---|
| **400** | Bad Request | Invalid JSON, missing required field |
| **401** | Unauthorized | Missing or invalid authentication |
| **403** | Forbidden | Authenticated but no permission |
| **404** | Not Found | Resource does not exist |
| **405** | Method Not Allowed | Using POST on a GET-only endpoint |
| **409** | Conflict | Duplicate entry, version conflict |
| **422** | Unprocessable Entity | Validation errors |
| **429** | Too Many Requests | Rate limit exceeded |

### 5xx — Server Error

**The server** did something wrong.

| Code | Meaning | Common Cause |
|---|---|---|
| **500** | Internal Server Error | Unhandled exception, bug in code |
| **502** | Bad Gateway | Proxy/load balancer got bad response |
| **503** | Service Unavailable | Server is overloaded or in maintenance |
| **504** | Gateway Timeout | Proxy timed out waiting for response |

### The Most Important Codes to Memorize

For interviews, you absolutely must know: **200, 201, 204, 400, 401, 403, 404, 500, 502, 503**.

```recall
Q: What is the difference between 401 Unauthorized and 403 Forbidden?
A: **401 Unauthorized** means the request lacks valid authentication — the server does not know who you are (missing or invalid token). **403 Forbidden** means the server knows who you are (authenticated) but you do not have **permission** to access this resource. Example: A regular user trying to access an admin endpoint gets 403.
```

---

## Request Body (JSON)

For POST, PUT, and PATCH requests, you send data in the **request body**. The most common format is JSON.

### JSON Basics

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 28,
  "is_active": true,
  "roles": ["admin", "editor"],
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zip": "10001"
  }
}
```

**JSON Rules:**
- Keys must be in double quotes
- Strings must be in double quotes
- Numbers, booleans (`true`/`false`), and `null` are not quoted
- Arrays use square brackets `[]`
- Objects use curly braces `{}`
- No trailing commas

---

## API Authentication Types

### 1. API Key

The simplest form. You include a key in the header or query parameter.

```http
GET /api/weather?api_key=abc123def456
```

or

```http
GET /api/weather
X-API-Key: abc123def456
```

**Pros:** Simple to implement
**Cons:** Key can be stolen if not secured

### 2. Basic Authentication

Username and password encoded in Base64.

```http
GET /api/users
Authorization: Basic am9objpzZWNyZXQ=
```

(The string `am9objpzZWNyZXQ=` is `john:secret` in Base64)

**Pros:** Simple
**Cons:** Not secure over HTTP (only use with HTTPS)

### 3. Bearer Token (JWT)

A token (often a JWT) is sent in the Authorization header.

```http
GET /api/users
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0.Gfx6VO9tcxwk6xqx9yYzSfebfeakZp5JYIgP_edcw_A
```

**Pros:** Stateless, widely used, contains user info
**Cons:** Token can be stolen (use HTTPS, short expiry)

### 4. OAuth 2.0

A more complex flow used for "Login with Google/Facebook/GitHub".

**Simplified Flow:**
1. User clicks "Login with Google"
2. App redirects user to Google's login page
3. User logs into Google
4. Google redirects back with an **authorization code**
5. App exchanges the code for an **access token**
6. App uses the access token for API calls

```recall
Q: Name 4 types of API authentication and briefly describe each.
A: 1. **API Key** — Simple key in header or query param (`X-API-Key: abc123`)
2. **Basic Auth** — Base64-encoded username:password in header
3. **Bearer Token (JWT)** — Token in Authorization header (`Bearer eyJhbG...`)
4. **OAuth 2.0** — Complex flow for third-party login (Login with Google), involves authorization code exchange for access token
```

---

## Common Interview Questions

### Q: What is a RESTful API?
**A:** A RESTful API follows REST principles: client-server separation, statelessness (each request is independent), resource-based URLs (e.g., `/users/123`), standard HTTP methods (GET, POST, PUT, DELETE), and JSON as the data format. REST is an architectural style, not a protocol.

### Q: What is the difference between PUT and PATCH?
**A:** PUT replaces the **entire** resource. If you PUT a user with only the name field, all other fields are lost. PATCH updates **only the specified fields**. If you PATCH a user with only the name field, all other fields remain unchanged.

### Q: What happens if you call GET the same endpoint twice?
**A:** You get the same result both times (assuming data has not changed). GET is both **safe** (does not modify data) and **idempotent** (same result on repeated calls).

### Q: What is the difference between query parameters and the request body?
**A:** Query parameters (`?page=1&limit=10`) are appended to the URL and used for filtering, sorting, and pagination with GET requests. The request body is sent separately and used with POST/PUT/PATCH to send structured data (like JSON) for creating or updating resources.

---

## Key Takeaways

1. **APIs are interfaces** between software systems — the waiter between you and the kitchen
2. **REST is the standard** for web APIs — resource-based URLs with HTTP methods
3. **5 HTTP methods** map to CRUD: GET=Read, POST=Create, PUT=Update(full), PATCH=Update(partial), DELETE=Delete
4. **Status codes** tell you what happened: 2xx=success, 4xx=client error, 5xx=server error
5. **JSON** is the standard data format for API request/response bodies
6. **Authentication** ranges from simple (API Key) to complex (OAuth 2.0)
7. **Headers** carry metadata about the request/response
8. **401 vs 403**: 401 = "Who are you?" / 403 = "I know who you are, but no."
