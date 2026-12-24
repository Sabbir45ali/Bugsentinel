# BugSentinel – Project Vision

## Tagline
Guarding every website, one test at a time. 🛡️

## Problem Statement
QA teams test multiple websites using scattered scripts and tools.
Writing and maintaining Playwright code for every flow takes time,
and there is no single place to run tests, find bugs, and view reports.

## Solution
BugSentinel is a full-stack web platform where testers can:
- Add multiple websites to a project
- Create tests using plain-English steps or a no-code builder
- Run tests on Chromium, Firefox and WebKit using Playwright
- Auto-scan websites for broken links, JS errors and accessibility issues
- Compare screenshots to catch visual changes
- View live execution, history and downloadable reports

## Modules
1. **TestPilot** – Natural-language test steps (rule-based) + runner
2. **AutoTest Studio** – No-code test builder
3. **BugHunter** – Website crawler and automatic bug detection

## Target Users
QA engineers, manual testers, and QA leads.

## AI Strategy
No external LLM is required. A pluggable `AIProvider` interface uses a
rule-based engine by default (offline, free, secure). An AI provider
can be added later if approved by the organisation.

## Success Criteria
- Working live demo for manager
- Public GitHub repository with README, screenshots and CI badge
- At least 3 demo websites tested end-to-end