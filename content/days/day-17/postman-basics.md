# Postman Basics

**Main:** true

---

## What is Postman?

Postman is a **graphical tool for testing APIs**. Instead of writing code to send HTTP requests, you fill in a form: choose the method (GET, POST, etc.), type the URL, add headers and body, and click "Send". Postman shows you the response in a readable format.

Think of it as a **universal remote control for APIs** — you can talk to any API in the world.

### Why Testers Love Postman

- **No coding required** to start testing APIs
- **Visual interface** makes it easy to see requests and responses
- **Save and organize** requests in collections
- **Share** collections with your team
- **Automate** with test scripts and collection runners
- **Free tier** is generous enough for most testing needs

---

## Installing Postman

### Option 1: Desktop App (Recommended)

1. Go to [postman.com/downloads](https://www.postman.com/downloads/)
2. Download for your operating system (Windows, Mac, or Linux)
3. Install and create a free account

### Option 2: Web Version

Go to [web.postman.co](https://web.postman.co) and use Postman in your browser.

### First Look at the Interface

When you open Postman, you will see:

| Area | Purpose |
|---|---|
| **Sidebar (left)** | Collections, environments, history |
| **Request Builder (center)** | Where you build and send requests |
| **Response Panel (bottom)** | Shows the API response |
| **Tabs (top)** | Multiple requests open like browser tabs |

---

## Your First API Request

Let us send a GET request to a free, public API.

### Step 1: Create a New Request

1. Click the **+** button (new tab)
2. Make sure **GET** is selected in the dropdown
3. Enter this URL: `https://jsonplaceholder.typicode.com/users/1`
4. Click **Send**

### Step 2: Read the Response

You should see something like:

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "address": {
    "street": "Kulas Light",
    "suite": "Apt. 556",
    "city": "Gwenborough"
  },
  "phone": "1-770-736-8031 x56442",
  "website": "hildegard.org"
}
```

### Step 3: Understand the Response Panel

| Tab | What It Shows |
|---|---|
| **Body** | The response data (JSON, HTML, XML, etc.) |
| **Headers** | Response headers from the server |
| **Cookies** | Any cookies set by the server |
| **Test Results** | Results of your test scripts (if any) |
| **Status** | e.g., `200 OK` (top right) |
| **Time** | How long the request took (e.g., `234 ms`) |
| **Size** | Response size (e.g., `1.23 KB`) |

```recall
Q: What are the key parts of the Postman response panel?
A: The response panel shows: **Body** (the response data in JSON/HTML/XML), **Headers** (response headers), **Cookies**, **Test Results** (if scripts are written), and at the top: **Status code** (e.g., 200 OK), **Response time** (e.g., 234ms), and **Response size** (e.g., 1.23 KB).
```

---

## Sending Different Types of Requests

### GET Request (Retrieve Data)

```
Method: GET
URL: https://jsonplaceholder.typicode.com/posts
```

This returns a list of all posts.

### GET with Query Parameters

```
Method: GET
URL: https://jsonplaceholder.typicode.com/posts?userId=1&_limit=5
```

Or use the **Params** tab:

| Key | Value |
|---|---|
| userId | 1 |
| _limit | 5 |

Postman automatically adds them to the URL.

### POST Request (Create Data)

```
Method: POST
URL: https://jsonplaceholder.typicode.com/posts
```

Go to the **Body** tab:
1. Select **raw**
2. Choose **JSON** from the dropdown
3. Enter:

```json
{
  "title": "My New Post",
  "body": "This is the content of my post.",
  "userId": 1
}
```

Click **Send**. You should get a `201 Created` response.

### PUT Request (Update Entire Resource)

```
Method: PUT
URL: https://jsonplaceholder.typicode.com/posts/1
```

Body (raw JSON):
```json
{
  "id": 1,
  "title": "Updated Title",
  "body": "Updated body content.",
  "userId": 1
}
```

### PATCH Request (Partial Update)

```
Method: PATCH
URL: https://jsonplaceholder.typicode.com/posts/1
```

Body (raw JSON):
```json
{
  "title": "Only the title is updated"
}
```

### DELETE Request (Remove Resource)

```
Method: DELETE
URL: https://jsonplaceholder.typicode.com/posts/1
```

No body needed. Click **Send**. You should get a `200 OK`.

```recall
Q: How do you send a POST request with a JSON body in Postman?
A: 1. Select **POST** method, 2. Enter the URL, 3. Go to **Body** tab, 4. Select **raw**, 5. Choose **JSON** from the format dropdown, 6. Enter your JSON data in the text area, 7. Click **Send**. Postman automatically sets the `Content-Type: application/json` header.
```

---

## Collections — Organizing Your Requests

A **collection** is a folder of saved API requests. It is like organizing files into folders on your computer.

### Creating a Collection

1. Click **Collections** in the sidebar
2. Click **+** (New Collection)
3. Name it (e.g., "User Management API")
4. Optionally add a description

### Adding Requests to a Collection

1. Create a new request (or open an existing one)
2. Click **Save** (Ctrl+S / Cmd+S)
3. Choose the collection to save into
4. Give the request a descriptive name (e.g., "Get All Users")

### Organizing with Folders

Inside a collection, create folders to group related requests:

```
User Management API (Collection)
├── Authentication/
│   ├── Login
│   ├── Register
│   └── Refresh Token
├── Users/
│   ├── Get All Users
│   ├── Get User by ID
│   ├── Create User
│   ├── Update User
│   └── Delete User
└── Admin/
    ├── Get All Admins
    └── Update Permissions
```

### Why Collections Matter

- **Organization**: Group related requests logically
- **Sharing**: Export and share with teammates
- **Documentation**: Collections serve as living API documentation
- **Automation**: Run entire collections with the Collection Runner
- **Version Control**: Export as JSON and commit to Git

---

## Environments and Variables

### What Are Environments?

Environments let you switch between different configurations (like development, staging, production) without changing your requests.

### Creating an Environment

1. Click the **Environments** icon in the sidebar
2. Click **+** (New Environment)
3. Name it (e.g., "Development")
4. Add variables:

| Variable | Initial Value | Current Value |
|---|---|---|
| base_url | http://localhost:3000/api | http://localhost:3000/api |
| auth_token | (leave blank) | (leave blank) |
| user_id | 1 | 1 |

5. Create another environment called "Production":

| Variable | Initial Value | Current Value |
|---|---|---|
| base_url | https://api.myapp.com | https://api.myapp.com |
| auth_token | (leave blank) | (leave blank) |
| user_id | 1 | 1 |

### Using Variables in Requests

Use double curly braces `{{variable_name}}` anywhere in your request:

```
URL: {{base_url}}/users/{{user_id}}
```

In headers:
```
Authorization: Bearer {{auth_token}}
```

In body:
```json
{
  "name": "John",
  "email": "{{user_email}}"
}
```

### Switching Environments

Use the environment dropdown in the top-right corner of Postman to switch between Development, Staging, and Production. Your requests automatically use the correct URLs and tokens.

### Variable Scopes

Postman has different variable scopes (from highest to lowest priority):

| Scope | Visibility | Lifetime | Example Use |
|---|---|---|---|
| **Local** | Current request only | Single request | Temporary values |
| **Data** | Collection Runner only | Single run | CSV/JSON test data |
| **Environment** | Current environment | Until changed | base_url, auth_token |
| **Collection** | Entire collection | Until changed | API version, common headers |
| **Global** | All collections | Until changed | Shared timestamps, user info |

```recall
Q: What are Postman environments and why are they useful?
A: Environments are **sets of variables** that let you switch between different configurations (dev, staging, production) **without modifying requests**. You use `{{variable_name}}` syntax in URLs, headers, and bodies. When you switch from "Development" to "Production" in the dropdown, `{{base_url}}` automatically changes from `localhost` to the production URL.
```

---

## Headers in Postman

### Adding Headers

Go to the **Headers** tab of any request to add custom headers.

Common headers you will add:

| Header | Value | When Needed |
|---|---|---|
| `Content-Type` | `application/json` | POST/PUT/PATCH with JSON body (auto-added) |
| `Authorization` | `Bearer {{token}}` | Authenticated endpoints |
| `Accept` | `application/json` | When you want JSON response |
| `X-API-Key` | `{{api_key}}` | API Key authentication |
| `Accept-Language` | `en-US` | Localization testing |

### Auto-Generated Headers

Postman automatically adds some headers:
- `Content-Type` when you set a body
- `Content-Length` based on body size
- `User-Agent` identifying Postman

---

## Body Types in Postman

When sending POST/PUT/PATCH requests, you choose a body type:

### 1. raw (JSON) — Most Common

```json
{
  "name": "John",
  "email": "john@test.com"
}
```

Best for: Standard API requests with JSON data.

### 2. form-data

Key-value pairs, supports file uploads.

| Key | Value | Type |
|---|---|---|
| name | John Doe | Text |
| avatar | photo.jpg | File |

Best for: File uploads, multipart forms.

### 3. x-www-form-urlencoded

Like form-data but without file support, sent as URL-encoded string.

| Key | Value |
|---|---|
| username | john |
| password | secret |

Best for: Simple form submissions, OAuth token requests.

### 4. binary

Upload a raw file (image, PDF, etc.) as the entire body.

Best for: Uploading a single file.

### 5. GraphQL

For GraphQL API queries.

```graphql
query {
  user(id: 1) {
    name
    email
  }
}
```

---

## Saving and Sharing Requests

### Saving a Request

1. Set up your request (method, URL, headers, body)
2. Press **Ctrl+S** (or Cmd+S on Mac)
3. Give it a name: "Create New User"
4. Select the collection
5. Click **Save**

### Exporting/Importing Collections

**Export:**
1. Right-click a collection in the sidebar
2. Click **Export**
3. Choose format (Collection v2.1 recommended)
4. Save the JSON file

**Import:**
1. Click **Import** button
2. Drag and drop the JSON file
3. The collection appears in your sidebar

### Sharing Best Practices

- Export collections as JSON and commit to your Git repo
- Include a README explaining how to set up environments
- Use collection-level variables for shared values
- Add descriptions to each request explaining what it does

```recall
Q: How do you organize API requests in Postman for a team project?
A: Use **Collections** with **folders** for logical grouping (e.g., Auth, Users, Admin). Use **environments** for different configs (dev/staging/prod). Add **descriptions** to requests. **Export** collections as JSON and commit to Git. Use **collection variables** for shared values and **environment variables** for config-specific values.
```

---

## Common Interview Questions

### Q: What is Postman and why is it used in QA?
**A:** Postman is a tool for testing APIs without writing code. QA testers use it to send HTTP requests, verify responses, automate API test suites, and share test collections with the team. It supports all HTTP methods, authentication, variables, test scripts, and can run automated test suites.

### Q: How do you handle authentication in Postman?
**A:** Postman supports multiple auth methods: (1) Bearer Token -- add in Authorization tab, (2) API Key -- add as header or query param, (3) Basic Auth -- enter username/password in Authorization tab, (4) OAuth 2.0 -- use Postman's OAuth flow in Authorization tab. Store tokens in environment variables for reuse.

### Q: What is the difference between Params and Body in Postman?
**A:** Params (query parameters) are appended to the URL (e.g., `?page=1&limit=10`) and used with GET requests for filtering and pagination. Body is sent separately in the request payload (POST/PUT/PATCH) and contains structured data like JSON for creating or updating resources.

---

## Key Takeaways

1. **Postman is the industry standard** for manual API testing
2. **Collections** organize requests into logical groups with folders
3. **Environments** let you switch between dev/staging/prod seamlessly
4. **Variables** (`{{base_url}}`) make requests reusable across environments
5. **Body types** matter: raw JSON for APIs, form-data for file uploads
6. **Save everything** — organized collections are living documentation
7. **Export and share** collections with your team via Git
