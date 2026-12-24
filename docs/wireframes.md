# BugSentinel – UI Wireframes

## 0. Design System
| Item | Value |
|------|-------|
| Theme | Dark-first SaaS (light mode later) |
| Primary | Indigo `#6366F1` |
| Success / Fail / Warning | Green `#22C55E` / Red `#EF4444` / Amber `#F59E0B` |
| Background / Card | `#0F172A` / `#1E293B` |
| Font | Inter (fallback: system-ui) |
| Components | Sidebar, Top bar, KPI cards, Data tables, Modals, Toasts, Badges |
| Status badges | 🟢 PASSED · 🔴 FAILED · 🟡 RUNNING · ⚪ QUEUED · 🩹 HEALED |

## 1. Page Map
```mermaid
flowchart LR
    L[Login / Register] --> D[Dashboard]
    D --> P[Projects]
    P --> S[Site Details]
    S --> T[Tests List]
    T --> B[Test Builder<br/>Studio + TestPilot]
    B --> R[Live Run View]
    R --> RR[Run Report]
    S --> BH[BugHunter Scan]
    BH --> BG[Bugs List]
    S --> V[Visual Testing]
    D --> H[Run History]
```

## 2. Common Layout (all pages after login)
```
+--------------------------------------------------------------------------+
| 🛡️ BugSentinel          [ 🔍 Search...          ]      🔔   👤 Sabbir ▾  |
+----------------+---------------------------------------------------------+
| 📊 Dashboard   |                                                         |
| 📁 Projects    |                 PAGE CONTENT AREA                       |
| 🧪 Tests       |                                                         |
| ▶️ Runs        |                                                         |
| 🐞 BugHunter   |                                                         |
| 📸 Visual      |                                                         |
| 📑 Reports     |                                                         |
| ⚙️ Settings    |                                                         |
+----------------+---------------------------------------------------------+
```

## 3. Login Page
```
+--------------------------------------------------+
|                 🛡️ BugSentinel                   |
|    Guarding every website, one test at a time    |
|                                                  |
|   Email     [ sabbir@test.com            ]       |
|   Password  [ ••••••••                   ]       |
|                                                  |
|            [        Login        ]               |
|        Don't have an account? Register           |
+--------------------------------------------------+
```

## 4. Dashboard
```
+---------------------------------------------------------------------+
| Dashboard                                  Last 14 days ▾           |
+------------+------------+------------+------------+-----------------+
| 🧪 Tests   | ▶️ Runs    | ✅ Pass %  | 🐞 Open    | 🩹 Healed       |
|    42      |   318      |   87%      |  Bugs 23   |  Steps 15       |
+------------+------------+------------+------------+-----------------+
| 📈 Pass / Fail Trend (line chart)    | 🍩 Failure Categories        |
|   ▁▃▅▇▆▅▇█▇▆▇█                      |  Locator 40% | Assert 30%    |
|                                      |  Timeout 20% | Network 10%   |
+--------------------------------------+------------------------------+
| ⏱️ Recent Runs                                         View all →   |
| Test                    Site        Browser   Status     Time       |
| Login + Cart            SauceDemo   Chromium  🟢 PASSED  8.2s       |
| Checkout flow           SauceDemo   Firefox   🔴 FAILED  12.4s      |
| Signup form             AutoEx      WebKit    🩹 HEALED  6.1s       |
+---------------------------------------------------------------------+
```

## 5. Projects → Site Details
```
+---------------------------------------------------------------------+
| Projects > E-commerce Demo                       [ + Add Site ]     |
+---------------------------------------------------------------------+
| 🌐 SauceDemo            https://www.saucedemo.com                    |
|    Tests: 12   Last run: 🟢 2h ago   Bugs: 3                         |
|    [ Tests ]  [ ▶ Run Suite ]  [ 🐞 Scan ]  [ 📸 Visual ]  [ ⋮ ]   |
+---------------------------------------------------------------------+
| 🌐 Automation Exercise  https://automationexercise.com               |
|    Tests: 8    Last run: 🔴 1d ago   Bugs: 11                        |
|    [ Tests ]  [ ▶ Run Suite ]  [ 🐞 Scan ]  [ 📸 Visual ]  [ ⋮ ]   |
+---------------------------------------------------------------------+
```

**Add Site modal**
```
+--------------------------------------+
| Add Site                         ✕   |
| Name     [ SauceDemo             ]   |
| Base URL [ https://...           ]   |
|              [ Cancel ] [ Save ]     |
+--------------------------------------+
```

## 6. Test Builder (Studio + TestPilot tabs)
```
+---------------------------------------------------------------------+
| New Test – SauceDemo                         [ Save ] [ ▶ Run ]     |
| Title [ Login and add product to cart        ]  Tags [ smoke,cart ] |
+---------------------------------------------------------------------+
| [ 🧩 Studio (No-Code) ]  [ 💬 TestPilot (Plain English) ]           |
+---------------------------------------------------------------------+
| STUDIO TAB                                                          |
| #  Action      Locator                     Value             ⋮      |
| 1  goto ▾      -                           /                 ↑↓ 🗑  |
| 2  fill ▾      id ▾ [ user-name      ]     standard_user     ↑↓ 🗑  |
| 3  fill ▾      id ▾ [ password       ]     secret_sauce      ↑↓ 🗑  |
| 4  click ▾     id ▾ [ login-button   ]     -                 ↑↓ 🗑  |
| 5  assertURL ▾ -                           /inventory.html   ↑↓ 🗑  |
|                    [ + Add Step ]   [ + Fallback Locator ]          |
+---------------------------------------------------------------------+
```
```
+---------------------------------------------------------------------+
| TESTPILOT TAB                                                       |
| Write steps in plain English (one per line):                        |
| +-----------------------------------+  Parsed Preview              |
| | go to /                           |  ✅ goto "/"                  |
| | type standard_user in Username    |  ✅ fill Username             |
| | click Login                       |  ✅ click "Login"             |
| | verify url contains inventory     |  ✅ assertURL "inventory"     |
| | do some magic                     |  ⚠️ Could not understand line 5|
| +-----------------------------------+                              |
|          [ 🔄 Parse ]   [ ➜ Send to Studio ]                       |
+---------------------------------------------------------------------+
```

## 7. Live Run View
```
+---------------------------------------------------------------------+
| ▶️ Running: Login and add product to cart     🟡 RUNNING  00:05     |
| Browser: Chromium            ███████████░░░░░░░  3 / 5 steps        |
+---------------------------------------------------------------------+
| ✅ 1. goto /                                   0.9s                 |
| ✅ 2. fill user-name = standard_user           0.3s                 |
| 🩹 3. click Login (healed: id → text=Login)    0.5s                 |
| ⏳ 4. fill password ...                                              |
| ⚪ 5. assertURL /inventory.html                                      |
+---------------------------------------------------------------------+
|                         [ ⏹ Cancel Run ]                            |
+---------------------------------------------------------------------+
```

## 8. Run Report
```
+---------------------------------------------------------------------+
| Run #clxr1n2   🔴 FAILED   Chromium   8.2s   24-Dec-2026 15:30       |
| Failure: ASSERTION – Expected URL to contain "inventory"            |
|                              [ ⬇ HTML Report ] [ 🔁 Re-run ]       |
+----------------------------------+----------------------------------+
| Steps                            | 📸 Screenshot (failed step)      |
| ✅ 1 goto /            0.9s      | +------------------------------+ |
| ✅ 2 fill user-name    0.3s      | |                              | |
| 🩹 3 click Login       0.5s      | |      [ page screenshot ]     | |
| ✅ 4 fill password     0.3s      | |                              | |
| ❌ 5 assertURL         5