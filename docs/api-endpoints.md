# BugSentinel – REST API Endpoints

**Base URL:** `http://localhost:4000/api`
**Auth:** `Authorization: Bearer <JWT>` (all routes except register/login/health)
**Format:** JSON request & response

## Standard Response Format
```json
// Success
{ "success": true, "data": { } }

// Error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "baseUrl must be a valid URL" } }
```

## Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 202 | Accepted (run/scan queued) |
| 204 | Deleted (no content) |
| 400 | Validation error |
| 401 | Not logged in / invalid token |
| 403 | Not allowed (role/ownership) |
| 404 | Not found |
| 500 | Server error |

---

## 1. Health
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/health` | Server status check | ❌ |

## 2. Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Create account | ❌ |
| POST | `/auth/login` | Login, returns JWT | ❌ |
| GET | `/auth/me` | Current user profile | ✅ |

**POST /auth/login**
```json
// Request
{ "email": "sabbir@test.com", "password": "Test@123" }

// Response 200
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": { "id": "clx1a2b3", "name": "Sabbir Ali", "email": "sabbir@test.com", "role": "ADMIN" }
  }
}
```

## 3. Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects` | List my projects |
| POST | `/projects` | Create project |
| GET | `/projects/:id` | Project details + sites |
| PUT | `/projects/:id` | Update project |
| DELETE | `/projects/:id` | Delete project (cascade) |

**POST /projects**
```json
{ "name": "E-commerce Demo", "description": "Demo shopping sites" }
```

## 4. Sites
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects/:projectId/sites` | List sites in project |
| POST | `/projects/:projectId/sites` | Add site |
| GET | `/sites/:id` | Site details |
| PUT | `/sites/:id` | Update site |
| DELETE | `/sites/:id` | Delete site |

**POST /projects/:projectId/sites**
```json
{ "name": "SauceDemo", "baseUrl": "https://www.saucedemo.com" }
```

## 5. Test Cases
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/sites/:siteId/tests` | List tests (filter: `?tag=smoke&source=STUDIO`) |
| POST | `/sites/:siteId/tests` | Create test (Studio JSON steps) |
| GET | `/tests/:id` | Test details |
| PUT | `/tests/:id` | Update test |
| DELETE | `/tests/:id` | Delete test |
| POST | `/tests/:id/duplicate` | Copy test |

**POST /sites/:siteId/tests**
```json
{
  "title": "Login and add product to cart",
  "tags": "smoke,cart",
  "source": "STUDIO",
  "steps": [
    { "action": "goto", "value": "/" },
    { "action": "fill", "locators": [{ "type": "id", "value": "user-name" }], "value": "standard_user" },
    { "action": "fill", "locators": [{ "type": "id", "value": "password" }], "value": "secret_sauce" },
    { "action": "click", "locators": [{ "type": "id", "value": "login-button" }] },
    { "action": "assertURL", "value": "/inventory.html" }
  ]
}
```

## 6. TestPilot (Natural Language → Steps)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/testpilot/parse` | Convert plain English to JSON steps (preview only) |
| POST 