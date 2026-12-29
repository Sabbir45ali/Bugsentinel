import type { Step } from "@bugsentinel/shared";
import { runTest } from "./executor.js";

const steps: Step[] = [
  { action: "goto", value: "/", description: "Open SauceDemo" },
  {
    action: "fill",
    value: "standard_user",
    description: "Type username",
    locators: [{ type: "id", value: "user-name" }],
  },
  {
    action: "fill",
    value: "secret_sauce",
    description: "Type password",
    locators: [{ type: "placeholder", value: "Password" }],
  },
  {
    action: "click",
    description: "Click Login (first locator is broken on purpose)",
    locators: [
      { type: "id", value: "login-btn-old" },
      { type: "role", value: "button", name: "Login" },
    ],
  },
  { action: "assertURL", value: "/inventory.html", description: "Verify inventory page" },
  {
    action: "click",
    description: "Add backpack to cart",
    locators: [{ type: "css", value: '[data-test="add-to-cart-sauce-labs-backpack"]' }],
  },
  {
    action: "assertText",
    value: "1",
    description: "Cart badge shows 1",
    locators: [{ type: "css", value: '[data-test="shopping-cart-badge"]' }],
  },
];

const headless = process.env.HEADLESS === "true";

console.log("[BugSentinel] Running demo test on https://www.saucedemo.com ...\n");

const result = await runTest(steps, {
  baseUrl: "https://www.saucedemo.com",
  headless,
  onStep: (s) => {
    const icon = s.status === "PASSED" ? (s.healed ? "HEALED" : "PASS  ") : s.status === "FAILED" ? "FAIL  " : "SKIP  ";
    const extra = s.healed ? `  (used ${s.usedLocator})` : s.error ? `  -> ${s.error}` : "";
    console.log(`  [${icon}] ${s.stepIndex + 1}. ${s.description} (${s.durationMs} ms)${extra}`);
  },
});

console.log(`\n[BugSentinel] Result: ${result.status} in ${result.durationMs} ms (${result.browser})`);
const failedStep = result.steps.find((s) => s.status === "FAILED");
if (failedStep?.screenshotPath) console.log(`[BugSentinel] Screenshot: ${failedStep.screenshotPath}`);

process.exitCode = result.status === "PASSED" ? 0 : 1;
