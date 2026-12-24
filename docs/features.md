# BugSentinel – Feature List

Legend: ✅ MVP (v1.0)  |  🔮 Future (v2.0+)

## 1. Core Platform
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F01 | User Login / Register | JWT-based authentication | ✅ MVP |
| F02 | Roles | Admin and Tester roles | ✅ MVP |
| F03 | Projects | Create projects to group websites | ✅ MVP |
| F04 | Site Manager | Add / edit / delete multiple websites per project | ✅ MVP |
| F05 | Dashboard | Total runs, pass %, recent failures, open bugs | ✅ MVP |
| F06 | Team Members | Invite users to a project | 🔮 Future |
| F07 | Dark / Light Theme | UI theme toggle | 🔮 Future |

## 2. TestPilot (Natural-Language Testing)
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F10 | Plain-English Steps | "click Login", "type admin in Username" | ✅ MVP |
| F11 | Rule-Based Parser | Converts sentences into JSON steps (offline) | ✅ MVP |
| F12 | Step Preview | Shows parsed JSON before running | ✅ MVP |
| F13 | AI Provider Plugin | Optional LLM provider (only if company-approved) | 🔮 Future |

## 3. AutoTest Studio (No-Code Builder)
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F20 | Step Builder | Select Action + Locator + Value from dropdowns | ✅ MVP |
| F21 | Supported Actions | goto, click, fill, select, hover, wait, assertText, assertVisible, assertURL | ✅ MVP |
| F22 | Reorder / Delete Steps | Edit test steps easily | ✅ MVP |
| F23 | Test Data Sets | Run one test with multiple data rows | 🔮 Future |
| F24 | Test Recorder | Record browser actions into steps | 🔮 Future |
| F25 | Export to Playwright Code | Generate .spec.ts from steps | 🔮 Future |

## 4. Execution Engine (Playwright)
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F30 | Run Single Test | Execute one test from UI | ✅ MVP |
| F31 | Run Test Suite | Execute all tests of a site | ✅ MVP |
| F32 | Live Progress | Step-by-step status via Socket.IO | ✅ MVP |
| F33 | Screenshots on Failure | Auto-capture failing step | ✅ MVP |
| F34 | Self-Healing Locators | Fallback: id → role → text → css → xpath | ✅ MVP |
| F35 | Cross-Browser | Chromium, Firefox, WebKit | ✅ MVP |
| F36 | Parallel Execution | Run multiple tests together | 🔮 Future |
| F37 | Video Recording | Record full test video | 🔮 Future |

## 5. BugHunter (Auto Bug Detection)
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F40 | Site Crawler | Discover pages, links, forms, buttons | ✅ MVP |
| F41 | Broken Link Checker | Detect 4xx / 5xx links | ✅ MVP |
| F42 | Console Error Capture | JavaScript errors per page | ✅ MVP |
| F43 | Network Failure Capture | Failed API / resource calls | ✅ MVP |
| F44 | Accessibility Scan | WCAG issues via @axe-core/playwright | ✅ MVP |
| F45 | Auto Test Generator | Forms → valid / invalid / empty test cases | ✅ MVP |
| F46 | Performance Check | Page load time warnings | 🔮 Future |
| F47 | SEO Checks | Missing title, meta, alt text | 🔮 Future |

## 6. Visual Testing
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F50 | Baseline Screenshot | Save approved page image | ✅ MVP |
| F51 | Visual Diff | Highlight changes using pixelmatch | ✅ MVP |
| F52 | Approve / Reject Changes | Update baseline from UI | 🔮 Future |

## 7. Reports & Analytics
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F60 | Run History | All past runs with status and duration | ✅ MVP |
| F61 | Trend Charts | Pass/fail trend over time | ✅ MVP |
| F62 | Failure Categories | Timeout / Locator / Assertion / Network | ✅ MVP |
| F63 | HTML Report Download | Shareable run report | ✅ MVP |
| F64 | Flaky Test Detection | Tests that pass and fail randomly | 🔮 Future |
| F65 | PDF Report | Export report as PDF | 🔮 Future |
| F66 | Allure Integration | Allure report for runs | 🔮 Future |

## 8. Automation & DevOps
| # | Feature | Description | Release |
|---|---------|-------------|---------|
| F70 | GitHub Actions CI | Lint + tests on every push | ✅ MVP |
| F71 | Scheduler | Daily / weekly automatic runs (node-cron) | 🔮 Future |
| F72 | Email / Teams Alerts | Notify on failures | 🔮 Future |
| F73 | Docker Setup | One-command run | 🔮 Future |

## MVP Summary
- **Total MVP features:** 33
- **Future features:** 19
- **Demo sites:** saucedemo.com, automationexercise.com, opensource-demo.orangehrmlive.com