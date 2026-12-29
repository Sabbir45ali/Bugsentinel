<div align="center">

# 🛡️ BugSentinel

### Guarding every website, one test at a time.

**An all-in-one QA automation platform – build tests without code, run them on real browsers, hunt bugs automatically, and catch visual changes.**

![Status](https://img.shields.io/badge/status-in%20development-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

---

## ✨ Why BugSentinel?
QA teams juggle scattered scripts, multiple tools and manual checks across many websites.
BugSentinel brings **test creation, execution, bug detection, visual testing and reporting** into one platform – with **no paid AI or external APIs required**.

## 🚀 Key Features
| Module | What it does |
|--------|--------------|
| 💬 **TestPilot** | Write tests in plain English → auto-converted to executable steps |
| 🧩 **AutoTest Studio** | No-code test builder with actions, locators and values |
| ▶️ **Execution Engine** | Playwright runs on Chromium, Firefox & WebKit with live progress |
| 🩹 **Self-Healing Locators** | Falls back to alternate locators when one breaks |
| 🐞 **BugHunter** | Crawls sites for broken links, console errors, network failures & accessibility issues |
| 🧪 **Auto Test Generator** | Creates valid/invalid/empty test cases from discovered forms |
| 📸 **Visual Testing** | Baseline vs current screenshot diff |
| 📊 **Dashboard & Reports** | Pass/fail trends, failure categories, run history, HTML reports |

## 🏗️ Architecture
```mermaid
flowchart LR
    U[User] --> C[React Client]
    C -- REST + JWT --> S[Express API]
    C <-- Socket.IO --> S
    S --> DB[(SQLite / Prisma)]
    S --> R[Playwright Runner]
    R --> B[Chromium / Firefox / WebKit]
```
➡️ Full details: [docs/architecture.md](docs/architecture.md)

## 🛠️ Tech Stack
**Frontend:** React · TypeScript · Vite · Tailwind CSS · Recharts · Socket.IO Client
**Backend:** Node.js · Express · TypeScript · Prisma · SQLite · JWT · Zod · Socket.IO
**Automation:** Playwright · @axe-core/playwright · pixelmatch
**DevOps:** GitHub Actions · ESLint · Prettier

➡️ Reasons for each choice: [docs/tech-stack.md](docs/tech-stack.md)

## 📁 Project Structure
```
bugsentinel/
├── client/      # React frontend
├── server/      # Express API + Prisma
├── runner/      # Playwright execution engine
├── shared/      # Shared types + AIProvider
├── e2e/         # Playwright tests for BugSentinel itself
├── docs/        # Project documentation
└── .github/     # CI workflows
```

## ⚙️ Getting Started
> 🚧 Setup instructions will be added once Phase 1 (Project Setup) is complete.

```bash
git clone https://github.com/<your-username>/bugsentinel.git
cd bugsentinel
# install & run steps coming soon
```

## 📚 Documentation
| Doc | Description |
|-----|-------------|
| [Vision](docs/vision.md) | Problem, solution, goals |
| [Features](docs/features.md) | MVP vs future features |
| [Tech Stack](docs/tech-stack.md) | Technologies and reasons |
| [Architecture](docs/architecture.md) | System design and flows |
| [Database](docs/database.md) | ER diagram and schema |
| [API Endpoints](docs/api-endpoints.md) | REST API + Socket events |
| [Wireframes](docs/wireframes.md) | UI layouts |
| [Git Workflow](docs/git-workflow.md) | Branching and commit rules |

## 🗺️ Roadmap
- [x] Phase 0 – Documentation
- [X] Phase 1 – Project Setup
- [X] Phase 2 – Core Backend & Frontend
- [ ] Phase 3 – Automation Engine (TestPilot, Studio, Self-healing)
- [ ] Phase 4 – BugHunter
- [ ] Phase 5 – Visual Testing & Reports
- [ ] Phase 6 – CI/CD, Polish & Demo

## 🧪 Demo Sites Used
Only public practice websites built for automation testing:
- https://www.saucedemo.com
- https://automationexercise.com
- https://opensource-demo.orangehrmlive.com

> ⚠️ Only scan or test websites you own or are authorised to test.

## 👨‍💻 Author
**Sabbir Ali** – QA / Software Engineer
Playwright · TypeScript · Test Automation

## 📄 License
MIT
