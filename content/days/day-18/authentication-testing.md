# Authentication Testing

**Main:** true

---

## Why Authentication Testing Matters

Authentication bugs are among the **most critical security vulnerabilities**. If your API has a broken authentication mechanism, attackers can:

- Access other users' data
- Perform actions as an admin
- Steal sensitive information
- Compromise the entire system

The OWASP Top 10 (the industry standard for web security risks) lists "Broken Authentication" as one of the top vulnerabilities every year.

---

## Testing APIs with API Keys

### How API Keys Work

An API key is a simple string that identifies the client making the request. It is like a building access card -- you show it to get in, but it does not prove who you are specifically.

```http
GET /api/weather?city=London
X-API-Key: sk_live_abc123def456
```

### API Key Test Cases

| # | Test Case | Expected |
|---|---|---|
| 1 | Valid API key | 200 OK with data |
| 2 | No API key provided | 401 Unauthorized |
| 3 | Invalid/non-existent key | 401 Unauthorized |
| 4 | Expired API key | 401 Unauthorized |
| 5 | Revoked API key | 401 Unauthorized |
| 6 | Key in wrong location (header vs query param) | 401 or 200 depending on API design |
| 7 | API key with insufficient permissions | 403 Forbidden |
| 8 | Rate limit exceeded for this key | 429 Too Many Requests |
| 9 | Key from different environment (staging key in prod) | 401 Unauthorized |

---

## Testing APIs with Bearer Tokens

### How Bearer Tokens Work

After logging in, the server gives you a token. You include this token in every subsequent request. The server verifies the token to identify you.

```http
GET /api/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

### Bearer Token Test Cases

| # | Test Case | Expected |
|---|---|---|
| 1 | Valid token | 200 OK with user data |
| 2 | No Authorization header | 401 Unauthorized |
| 3 | Empty token ("Bearer ") | 401 Unauthorized |
| 4 | Malformed token (random string) | 401 Unauthorized |
| 5 | Expired token | 401 Unauthorized |
| 6 | Token with tampered payload | 401 Unauthorized |
| 7 | Token signed with wrong secret | 401 Unauthorized |
| 8 | Token from a deleted user | 401 Unauthorized |
| 9 | Token without "Bearer " prefix | 401 Unauthorized |
| 10 | Using refresh token as access token | 401 Unauthorized |

```recall
Q: What are 5 critical test cases for Bearer Token authentication?
A: 1. **No token** — expect 401
2. **Expired token** — expect 401 (verify the API does not accept stale tokens)
3. **Tampered token** (modified payload) — expect 401 (signature check must catch this)
4. **Deleted user's token** — expect 401 (user no longer exists)
5. **Malformed token** (random string instead of JWT) — expect 401 (not a 500 server error)
```

---

## JWT Deep Dive

JWT (JSON Web Token) is the most common token format. Understanding its structure is an interview favorite.

### JWT Structure

A JWT has three parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
|___________________________________|._______________________________________________|.___________________________|
         HEADER                                   PAYLOAD                                    SIGNATURE
```

### Part 1: Header

The header tells what algorithm was used to sign the token.

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

This is Base64URL encoded to: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`

### Part 2: Payload

The payload contains the **claims** -- information about the user.

```json
{
  "sub": "1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin",
  "iat": 1516239022,
  "exp": 1516242622
}
```

**Standard claims:**

| Claim | Full Name | Purpose |
|---|---|---|
| `sub` | Subject | User ID |
| `iat` | Issued At | When the token was created (Unix timestamp) |
| `exp` | Expiration | When the token expires (Unix timestamp) |
| `iss` | Issuer | Who issued the token (e.g., your API) |
| `aud` | Audience | Who the token is intended for |
| `nbf` | Not Before | Token is not valid before this time |

### Part 3: Signature

The signature verifies the token has not been tampered with.

```
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  secret_key
)
```

**How signature verification works:**
1. Server receives the token
2. Server takes the header + payload, signs it with the **secret key**
3. Server compares the computed signature with the token's signature
4. If they match, the token is valid and untampered

### Why JWT Matters for Testing

- **Payload is NOT encrypted** — it is only Base64 encoded. Anyone can decode it and read the payload. This is by design; the signature prevents tampering, but it does not hide the data.
- **Tokens have an expiry** — you must test behavior when tokens expire
- **Tokens are stateless** — the server does not store them; it just verifies the signature

### How to Decode a JWT

Go to [jwt.io](https://jwt.io) and paste a JWT to see its decoded header, payload, and signature.

In Postman, you can decode in a test script:

```javascript
const token = pm.response.json().token;
const payload = JSON.parse(atob(token.split('.')[1]));
console.log("User ID:", payload.sub);
console.log("Expires:", new Date(payload.exp * 1000));
```

```recall
Q: What are the three parts of a JWT and what does each contain?
A: 1. **Header** — Algorithm used (`alg: "HS256"`) and token type (`typ: "JWT"`)
2. **Payload** — Claims/data about the user (user ID, name, role, expiry time). Base64 encoded but **NOT encrypted** — anyone can read it
3. **Signature** — Cryptographic hash of header + payload using a secret key. Verifies the token has **not been tampered with**
```

---

## Token Expiry Testing

Token expiry is a critical security feature that is often tested poorly.

### Test Cases for Token Expiry

| # | Test Case | How to Test | Expected |
|---|---|---|---|
| 1 | Use token before expiry | Send request with valid, fresh token | 200 OK |
| 2 | Use token exactly at expiry | Wait until exp timestamp | 401 Unauthorized |
| 3 | Use token after expiry | Wait past exp timestamp | 401 Unauthorized |
| 4 | Refresh token before expiry | Call refresh endpoint with valid refresh token | New access token issued |
| 5 | Refresh after access token expires | Refresh token should still be valid | New access token issued |
| 6 | Use expired refresh token | Wait past refresh token expiry | 401, user must re-login |

### Access Token vs Refresh Token

| Property | Access Token | Refresh Token |
|---|---|---|
| **Purpose** | Authorize API requests | Get new access tokens |
| **Lifetime** | Short (15 min - 1 hour) | Long (7 days - 30 days) |
| **Sent with** | Every API request | Only to the refresh endpoint |
| **Storage** | Memory (frontend) | HttpOnly cookie or secure storage |
| **If stolen** | Limited damage (short expiry) | More serious (long expiry) |

### Token Refresh Flow

```
1. User logs in → Gets access token (15 min) + refresh token (7 days)
2. User makes API calls with access token
3. Access token expires after 15 minutes
4. Frontend detects 401 response
5. Frontend sends refresh token to /auth/refresh
6. Server returns new access token
7. Frontend retries the failed request with new token
8. User experience is seamless — no re-login needed
```

---

## Role-Based Access Testing

Most applications have multiple roles with different permissions. Testing this is critical.

### Common Role Hierarchy

```
Super Admin → Can do everything
  Admin → Can manage users and content
    Manager → Can manage their team's content
      User → Can only access own data
        Guest → Read-only access
```

### Role-Based Test Matrix

Create a matrix showing which endpoints each role can access:

| Endpoint | Guest | User | Manager | Admin | Super Admin |
|---|---|---|---|---|---|
| GET /api/profile (own) | 403 | 200 | 200 | 200 | 200 |
| PUT /api/profile (own) | 403 | 200 | 200 | 200 | 200 |
| GET /api/users | 403 | 403 | 200 | 200 | 200 |
| POST /api/users | 403 | 403 | 403 | 200 | 200 |
| DELETE /api/users/:id | 403 | 403 | 403 | 200 | 200 |
| GET /api/admin/settings | 403 | 403 | 403 | 403 | 200 |
| PUT /api/admin/settings | 403 | 403 | 403 | 403 | 200 |

### How to Test Role-Based Access

```javascript
// In Postman - Test each endpoint with each role's token
// Step 1: Login as each role and save tokens
// Login as admin:
pm.environment.set("admin_token", pm.response.json().token);

// Login as user:
pm.environment.set("user_token", pm.response.json().token);

// Step 2: Test restricted endpoint with user token
// GET /api/admin/settings
// Header: Authorization: Bearer {{user_token}}
pm.test("Regular user cannot access admin settings", function () {
    pm.response.to.have.status(403);
});

// Step 3: Test same endpoint with admin token
// Header: Authorization: Bearer {{admin_token}}
pm.test("Admin can access admin settings", function () {
    pm.response.to.have.status(200);
});
```

### Important RBAC (Role-Based Access Control) Tests

| # | Test Case | Why It Matters |
|---|---|---|
| 1 | User cannot access other user's data | Data isolation |
| 2 | User cannot escalate own role | Privilege escalation prevention |
| 3 | Deleted/deactivated user cannot access anything | Account lifecycle security |
| 4 | Role changes take effect immediately | No stale permissions |
| 5 | Admin cannot access super admin functions | Role boundary enforcement |

```recall
Q: How do you test role-based access control (RBAC) in APIs?
A: Create a **role-permission matrix** showing which endpoints each role can access. Then for each endpoint, test with tokens from **each role**:
- Authorized roles should get **200 OK**
- Unauthorized roles should get **403 Forbidden**
- No token should get **401 Unauthorized**

Also test: users cannot access other users' data, cannot escalate their own role, and deactivated accounts are properly blocked.
```

---

## OAuth2 Testing

OAuth2 is more complex but increasingly common (Login with Google/GitHub).

### The OAuth2 Authorization Code Flow

```
1. User clicks "Login with Google"
2. App redirects to Google: GET https://accounts.google.com/o/oauth2/auth
   ?client_id=YOUR_ID
   &redirect_uri=https://yourapp.com/callback
   &response_type=code
   &scope=email profile
3. User logs into Google and grants permission
4. Google redirects to: https://yourapp.com/callback?code=AUTH_CODE
5. Your server exchanges the code for tokens:
   POST https://oauth2.googleapis.com/token
   { client_id, client_secret, code, redirect_uri, grant_type: "authorization_code" }
6. Google returns: { access_token, refresh_token, id_token, expires_in }
7. Your server uses the access_token to get user info from Google
```

### OAuth2 Test Cases

| # | Test Case | Expected |
|---|---|---|
| 1 | Complete flow with valid credentials | Tokens issued, user logged in |
| 2 | Invalid client_id | Error from OAuth provider |
| 3 | Invalid redirect_uri | Error (redirect URI mismatch) |
| 4 | Expired authorization code | Error (code already used or expired) |
| 5 | Reusing an authorization code | Error (codes are single-use) |
| 6 | Invalid scope requested | Error or reduced permissions |
| 7 | User denies permission | Error callback with access_denied |
| 8 | Token refresh works | New access token issued |

---

## Security Testing Checklist

| Category | Test | Expected |
|---|---|---|
| **Brute Force** | Send 100 login attempts with wrong password | Account locked or rate limited |
| **Token Security** | Tokens are not in URL query params | Tokens in headers only |
| **HTTPS** | API rejects HTTP requests | 301 redirect to HTTPS or 403 |
| **CORS** | Cross-origin requests from unauthorized domains | Blocked by CORS policy |
| **Session Fixation** | Old session/token after password change | Old token invalidated |
| **Sensitive Data** | Passwords are not returned in responses | Password field absent or hashed |
| **Error Messages** | Login error does not reveal if email exists | Generic "invalid credentials" message |

---

## Common Interview Questions

### Q: How would you test JWT authentication in an API?
**A:** I would test: (1) Valid JWT returns correct data, (2) Missing token returns 401, (3) Expired token returns 401, (4) Tampered token (modified payload) returns 401 because the signature check fails, (5) Token signed with wrong secret returns 401, (6) Refresh token flow works correctly, (7) Role-based claims are enforced (admin vs user), (8) Token from a deleted user returns 401.

### Q: What is the difference between authentication and authorization?
**A:** Authentication verifies **who you are** (login with credentials, get a token). Authorization verifies **what you can do** (check if your role has permission for this action). Example: Logging in is authentication (401 if failed). Trying to access /admin as a regular user is an authorization failure (403).

### Q: How do you test that a regular user cannot access admin endpoints?
**A:** I would login as a regular user to get their JWT, then send requests to all admin endpoints using that token. Each should return 403 Forbidden, not 200 OK. I would also verify the user cannot modify their own role claim in the JWT (because the signature would be invalid).

---

## Key Takeaways

1. **JWT = Header.Payload.Signature** — payload is readable but tamper-proof
2. **Test expiry**: expired tokens must be rejected, refresh flow must work
3. **Build a role-permission matrix** and test every combination
4. **Auth bugs are critical** — they are in the OWASP Top 10 every year
5. **401 vs 403**: 401 = not authenticated, 403 = authenticated but not authorized
6. **Tokens should be short-lived** and refreshed using a long-lived refresh token
7. **Never trust the client** — all authorization checks must happen on the server
