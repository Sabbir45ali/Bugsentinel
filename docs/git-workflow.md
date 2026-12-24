# BugSentinel – Git Workflow

## 1. Repository
- **Name:** `bugsentinel`
- **Visibility:** Public (portfolio)
- **Default branch:** `main`
- **Files at root:** README.md, LICENSE (MIT), .gitignore, .env.example

## 2. Branching Strategy
```mermaid
gitGraph
    commit id: "docs: phase 0"
    branch dev
    checkout dev
    branch feature/F01-auth
    checkout feature/F01-auth
    commit id: "feat(F01): login API"
    commit id: "test(F01): auth tests"
    checkout dev
    merge feature/F01-auth
    checkout main
    merge dev tag: "v0.1.0"
```

| Branch | Purpose | Rule |
|--------|---------|------|
| `main` | Stable, demo-ready code | Only merge from `dev` |
| `dev` | Integration branch | Merge feature branches via PR |
| `feature/<ID>-<name>` | New feature | e.g. `feature/F34-self-healing` |
| `fix/<short-name>` | Bug fix | e.g. `fix/run-timeout` |
| `docs/<short-name>` | Documentation | e.g. `docs/api-update` |

## 3. Commit Convention (Conventional Commits)
Format: `type(scope): short message`

| Type | Use for | Example |
|------|---------|---------|
| `feat` | New feature | `feat(F34): add self-healing locator fallback` |
| `fix` | Bug fix | `fix(runner): handle navigation timeout` |
| `docs` | Documentation | `docs: add API endpoints` |
| `test` | Tests | `test(e2e): add login page tests` |
| `refactor` | Code cleanup | `refactor(server): split run controller` |
| `chore` | Setup/config | `chore: add eslint and prettier` |
| `ci` | CI/CD | `ci: add playwright workflow` |
| `style` | Formatting only | `style: format client files` |

Rules: present tense, lowercase, under ~72 characters, feature ID in scope when available.

## 4. Daily Workflow
```bash
git checkout dev
git pull
git checkout -b feature/F01-auth
# ...code...
git add .
git commit -m "feat(F01): add register and login APIs"
git push -u origin feature/F01-auth
# Open Pull Request: feature/F01-auth → dev
```

## 5. Pull Request Checklist
- [ ] Code builds without errors
- [ ] Lint passes
- [ ] Related tests added/updated
- [ ] Docs updated (if API/UI changed)
- [ ] Excel tracker task updated

## 6. Versioning (Releases)
| Version | Milestone |
|---------|-----------|
| v0.1.0 | Setup + Auth |
| v0.2.0 | Projects, Sites, Tests CRUD |
| v0.3.0 | Execution Engine + TestPilot + Self-healing |
| v0.4.0 | BugHunter |
| v0.5.0 | Visual Testing + Reports |
| v1.0.0 | CI/CD + Demo-ready MVP |

## 7. Never Commit ❌
- `.env` files, passwords, tokens
- `node_modules/`
- `artifacts/` (screenshots, reports)
- `*.db` (SQLite database file)
- Company code or company data