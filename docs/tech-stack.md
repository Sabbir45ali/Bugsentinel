# BugSentinel – Tech Stack

## Overview
BugSentinel is a full-stack TypeScript application with three main parts:
**Client (React)** → **Server (Express API)** → **Runner (Playwright engine)**,
backed by a **SQLite database**.

One language (TypeScript) is used end-to-end, so types can be shared
between frontend, backend and runner.

---

## 1. Frontend – `/client`
| Technology | Purpose | Why chosen |
|-----------|---------|-----------|
| React | UI library | Component-based, industry standard, huge ecosystem |
| TypeScript | Type safety | Catches bugs at compile time; same language as Playwright tests |
| Vite | Build tool / dev server | Very fast startup and hot reload compared to older bundlers |
| Tailwind CSS | Styling | Utility classes → professional UI quickly, no large CSS files |
| React Router | Page navigation | Dashboard, Sites, Tests, Runs, Reports pages |
| Axios | HTTP client | Simple API calls with interceptors for JWT token |
| Socket.IO Client | Real-time updates | Live test progress on screen |
| Recharts | Charts | Pass/fail trends and dashboard graphs |

## 2. Backend – `/server`
| Technology | Purpose | Why chosen |
|-----------|---------|-----------|
| Node.js | Runtime | Same JavaScript/TypeScript ecosystem as Playwright |
| Express | REST API framework | Lightweight, widely used, easy to learn |
| TypeScript | Type safety | Shared types with client and runner |
| JWT (jsonwebtoken) | Authentication | Stateless login tokens, simple to implement |
| bcrypt | Password hashing | Never store plain-text passwords |
| Zod | Request validation | Validates API input (e.g. URL, test steps) |
| Socket.IO | Real-time server | Pushes step status to the UI while tests run |
| Prisma | ORM | Type-safe DB queries, easy migrations, auto-generated types |
| SQLite | Database | File-based, zero setup, works offline on company laptop |

> Future: switch SQLite → PostgreSQL by changing only the Prisma provider.

## 3. Automation Engine – `/runner`
| Technology | Purpose | Why chosen |
|-----------|---------|-----------|
| Playwright | Browser automation | Auto-waiting, cross-browser (Chromium, Firefox, WebKit), fast |
| @axe-core/playwright | Accessibility scan | Detects WCAG issues automatically |
| pixelmatch + pngjs | Visual diff | Compares baseline vs new screenshots, highlights changes |
| Rule-based NLP parser (custom) | Plain-English steps | Converts "click Login" → JSON step, fully offline, no LLM |
| Self-healing locator module (custom) | Stable tests | Tries fallback locators when one fails |

## 4. Reporting
| Technology | Purpose | Why chosen |
|-----------|---------|-----------|
| Custom dashboard (React + Recharts) | Run history, trends | Built into the app, no extra tool needed |
| HTML report export | Shareable report | Easy to send to manager or team |
| Allure (future) | Advanced reporting | Industry-standard test reports |

## 5. DevOps & Quality
| Technology | Purpose | Why chosen |
|-----------|---------|-----------|
| Git + GitHub | Version control | Public portfolio + collaboration |
| GitHub Actions | CI/CD | Free CI for public repos; runs lint and tests on push |
| ESLint + Prettier | Code quality | Consistent, clean code style |
| Playwright Test | Testing BugSentinel itself | We test our own app with Playwright (dogfooding) |
| node-cron (future) | Scheduler | Daily/weekly automatic runs |
| Docker (future) | Packaging | One-command setup |

---

## 6. Why NOT these?
| Option | Reason not used (for now) |
|--------|---------------------------|
| Selenium / WebdriverIO | Playwright is faster, has auto-wait and built-in multi-browser support |
| MongoDB | Data is relational (projects → sites → tests → runs); SQL fits better |
| Paid LLM APIs | Not available on company laptop; rule-based engine used instead |
| Next.js | Separate client/server keeps architecture simpler to explain |

## 7. Development Tools
- VS Code + GitHub Copilot
- Playwright Test for VS Code extension
- Prisma extension
- Tailwind CSS IntelliSense extension
- Thunder Client / Postman for API testing