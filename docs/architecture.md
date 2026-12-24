# BugSentinel – Architecture

## 1. High-Level System Architecture

```mermaid
flowchart LR
    U[👤 User Browser] --> C[🖥️ Client<br/>React + Vite + Tailwind]
    C -- REST API + JWT --> S[⚙️ Server<br/>Express + TypeScript]
    C <-- Socket.IO live updates --> S
    S --> DB[(🗄️ SQLite<br/>via Prisma)]
    S --> Q[📋 Job Queue<br/>in-memory]
    Q --> R[🤖 Runner<br/>Playwright Engine]
    R --> B1[Chromium]
    R --> B2[Firefox]
    R --> B3[WebKit]
    R --> FS[📁 Artifacts<br/>screenshots / diffs / reports]
    R -- results + step events --> S
    S --> FS
```

## 2. Layers & Responsibilities
| Layer | Folder | Responsibility |
|-------|--------|----------------|
| Client | `/client` | UI pages, forms, charts, live run view |
| Server | `/server` | Auth, REST APIs, validation, DB access, job queue, Socket.IO |
| Runner | `/runner` | Execute steps in Playwright, self-healing, crawling, a11y, visual diff |
| Shared | `/shared` | Common TypeScript types (Step, RunResult, etc.) |
| Database | `/server/prisma` | Schema + migrations (SQLite file) |
| Artifacts | `/artifacts` | Screenshots, baselines, diff images, HTML reports |

## 3. Test Run Flow (Sequence)

```mermaid
sequenceDiagram
    actor User
    participant Client
    participant Server
    participant DB
    participant Runner
    participant Browser

    User->>Client: Click "Run Test"
    Client->>Server: POST /api/runs {testId, browser}
    Server->>DB: Create Run (status=QUEUED)
    Server-->>Client: 202 Accepted {runId}
    Server->>Runner: execute(test.steps, browser)
    Runner->>Browser: launch + goto URL
    loop For each step
        Runner->>Browser: perform action (self-healing locator)
        Runner-->>Server: step event (passed/failed)
        Server-->>Client: socket "run:step"
    end
    Runner->>Runner: screenshot on failure
    Runner-->>Server: final result
    Server->>DB: Save results (status, duration, errors)
    Server-->>Client: socket "run:finished"
    Client->>User: Show report ✅/❌
```

## 4. BugHunter Scan Flow

```mermaid
flowchart TD
    A[Start URL] --> B[Crawler: open page]
    B --> C{Collect}
    C --> D[Links → check status 4xx/5xx]
    C --> E[Console errors]
    C --> F[Failed network calls]
    C --> G[axe-core accessibility]
    C --> H[Forms → auto test cases]
    D & E & F & G --> I[(Bugs table)]
    H --> J[(Test cases table)]
    B --> K{More links in same domain?<br/>depth < maxDepth}
    K -- yes --> B
    K -- no --> L[Scan report]
```

## 5. Core Data Model: Test Step (JSON)
Every test, whether created via TestPilot (plain English) or
AutoTest Studio (no-code), is stored as the same JSON structure:

```json
{
  "action": "fill",
  "locators": [
    { "type": "id",   "value": "user-name" },
    { "type": "role", "value": "textbox", "name": "Username" },
    { "type": "css",  "value": "input[name='user-name']" }
  ],
  "value": "standard_user",
  "description": "type standard_user in Username"
}
```
➡️ One format, one runner → simple and scalable.

## 6. Self-Healing Locator Strategy

```mermaid
flowchart LR
    S[Step] --> L1{id works?}
    L1 -- yes --> OK[✅ Execute]
    L1 -- no --> L2{role works?}
    L2 -- yes --> OK
    L2 -- no --> L3{text works?}
    L3 -- yes --> OK
    L3 -- no --> L4{css / xpath works?}
    L4 -- yes --> OK
    L4 -- no --> F[❌ Fail + screenshot]
    OK --> H[Log which locator healed]
```

## 7. AI Provider Plugin Design (No LLM required)

```mermaid
classDiagram
    class AIProvider {
        <<interface>>
        +parseSteps(text) Step[]
        +generateTests(pageInfo) TestCase[]
        +analyzeFailure(error) FailureCategory
    }
    class RuleBasedProvider {
        default, offline, free
    }
    class FutureLLMProvider {
        only if company-approved
    }
    AIProvider <|.. RuleBasedProvider
    AIProvider <|.. FutureLLMProvider
```

```ts
// shared/ai/AIProvider.ts
export interface AIProvider {
  parseSteps(text: string): Step[];
  generateTests(page: PageInfo): TestCase[];
  analyzeFailure(error: string): FailureCategory;
}

// Selected via .env → AI_PROVIDER=rule-based
```

## 8. Folder Structure
```
bugsentinel/
├── client/                 # React app
│   └── src/
│       ├── pages/          # Dashboard, Sites, Tests, Runs, Reports, BugHunter
│       ├── components/
│       ├── services/       # api.ts, socket.ts
│       └── hooks/
├── server/                 # Express API
│   ├── prisma/             # schema.prisma, migrations
│   └── src/
│       ├── routes/         # auth, projects, sites, tests, runs, scans
│       ├── controllers/
│       ├── services/
│       ├── middleware/     # auth, validation, error handler
│       ├── queue/          # job queue
│       └── socket/
├── runner/                 # Playwright engine
│   └── src/
│       ├── executor/       # step executor
│       ├── healing/        # self-healing locators
│       ├── parser/         # rule-based NL parser
│       ├── crawler/        # BugHunter
│       ├── a11y/           # axe-core
│       └── visual/         # pixelmatch diff
├── shared/                 # common types + AIProvider
├── artifacts/              # screenshots, diffs, reports (git-ignored)
├── e2e/                    # Playwright tests for BugSentinel itself
├── docs/
└── .github/workflows/      # CI
```

## 9. Security Considerations
- Passwords hashed with bcrypt; JWT expiry enforced
- Input validation (Zod) on every API
- Only http/https URLs allowed; block localhost/internal IPs from scans
- Crawler limited by max depth, max pages and same-domain rule
- Test only public demo sites or sites you are authorised to test
- Secrets in `.env` (never committed)

## 10. Scalability Path (Future)
SQLite → PostgreSQL · in-memory queue → Redis/BullMQ ·
single runner → multiple runner workers · Docker deployment