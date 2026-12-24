# BugSentinel – Database Design

Database: **SQLite** (via **Prisma ORM**) → PostgreSQL later.

## 1. ER Diagram

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ SITE : contains
    SITE ||--o{ TEST_CASE : has
    TEST_CASE ||--o{ RUN : executes
    RUN ||--o{ STEP_RESULT : produces
    SITE ||--o{ SCAN : scanned_by
    SCAN ||--o{ BUG : finds
    RUN ||--o{ BUG : may_create
    SITE ||--o{ BASELINE : stores
    USER ||--o{ RUN : triggers

    USER {
        string id PK
        string name
        string email UK
        string passwordHash
        string role
        datetime createdAt
    }
    PROJECT {
        string id PK
        string name
        string description
        string ownerId FK
    }
    SITE {
        string id PK
        string name
        string baseUrl
        string projectId FK
    }
    TEST_CASE {
        string id PK
        string title
        string source
        string steps
        string siteId FK
    }
    RUN {
        string id PK
        string status
        string browser
        int durationMs
        string testCaseId FK
        string triggeredById FK
    }
    STEP_RESULT {
        string id PK
        int stepIndex
        string status
        string usedLocator
        boolean healed
        string error
        string runId FK
    }
    SCAN {
        string id PK
        string status
        int pagesScanned
        string siteId FK
    }
    BUG {
        string id PK
        string type
        string severity
        string title
        string pageUrl
        string status
    }
    BASELINE {
        string id PK
        string pageUrl
        string imagePath
        string siteId FK
    }
```

## 2. Tables Explained
| Table | Purpose | Example |
|-------|---------|---------|
| User | Login + role | sabbir@... , ADMIN |
| Project | Group of websites | "E-commerce Demo" |
| Site | One website under test | SauceDemo, https://www.saucedemo.com |
| TestCase | Test with JSON steps | "Login and add to cart" |
| Run | One execution of a test | PASSED, chromium, 8200 ms |
| StepResult | Result of each step | Step 3 FAILED, healed=true |
| Scan | One BugHunter crawl | 25 pages scanned |
| Bug | Issue found by scan or run | BROKEN_LINK, HIGH |
| Baseline | Approved screenshot for visual diff | /artifacts/baselines/home.png |

## 3. Allowed Values (stored as text)
| Field | Values |
|-------|--------|
| User.role | ADMIN, TESTER |
| TestCase.source | TESTPILOT, STUDIO, GENERATED |
| Run.status / Scan.status | QUEUED, RUNNING, PASSED, FAILED, ERROR |
| Run.browser | chromium, firefox, webkit |
| StepResult.status | PASSED, FAILED, SKIPPED |
| Bug.type | BROKEN_LINK, CONSOLE_ERROR, NETWORK_ERROR, A11Y, VISUAL, TEST_FAILURE |
| Bug.severity | CRITICAL, HIGH, MEDIUM, LOW |
| Bug.status | OPEN, IN_PROGRESS, FIXED, CLOSED |
| Run.failureCategory | TIMEOUT, LOCATOR, ASSERTION, NETWORK, UNKNOWN |

> Values are stored as `String` (not Prisma enums) and validated with Zod
> in the API, which keeps the schema simple and portable on SQLite.
> JSON data (test steps, a11y details) is stored as a JSON string.

## 4. Key Design Decisions
- **cuid IDs** instead of numbers → safe to expose in URLs
- **onDelete: Cascade** → deleting a project removes its sites, tests and runs
- **StepResult.healed + usedLocator** → shows self-healing in reports
- **Bug linked to Scan OR Run** → one bug list for both BugHunter and test failures
- **Indexes** on foreign keys and status for faster dashboard queries