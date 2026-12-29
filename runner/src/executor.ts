import { chromium, firefox, webkit, type Page } from "playwright";
import type { Step, Browser } from "@bugsentinel/shared";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { findWithHealing, describeLocator } from "./locator.js";

export type StepStatus = "PASSED" | "FAILED" | "SKIPPED";

export interface StepResult {
  stepIndex: number;
  description: string;
  status: StepStatus;
  healed: boolean;
  usedLocator?: string;
  durationMs: number;
  error?: string;
  screenshotPath?: string;
}

export interface RunResult {
  runId: string;
  status: "PASSED" | "FAILED";
  browser: Browser;
  durationMs: number;
  steps: StepResult[];
}

export interface RunOptions {
  baseUrl: string;
  browser?: Browser;
  headless?: boolean;
  runId?: string;
  artifactsDir?: string;
  onStep?: (result: StepResult) => void;
}

const engines = { chromium, firefox, webkit };
const DEFAULT_ARTIFACTS = path.resolve(import.meta.dirname, "../../artifacts");

function describeStep(step: Step): string {
  if (step.description) return step.description;
  return step.value ? `${step.action} "${step.value}"` : step.action;
}

async function performStep(
  page: Page,
  step: Step,
  baseUrl: string
): Promise<{ healed: boolean; usedLocator?: string }> {
  // Page-level actions (no locator needed)
  switch (step.action) {
    case "goto":
      await page.goto(new URL(step.value ?? "/", baseUrl).toString());
      return { healed: false };
    case "wait":
      await page.waitForTimeout(Number(step.value ?? 1000));
      return { healed: false };
    case "assertURL": {
      const expected = step.value ?? "";
      await page.waitForURL((url) => url.toString().includes(expected), { timeout: 5000 });
      return { healed: false };
    }
  }

  // Element-level actions (need a locator)
  if (!step.locators?.length) {
    throw new Error(`Step "${step.action}" needs at least one locator`);
  }
  const found = await findWithHealing(page, step.locators);

  switch (step.action) {
    case "click":
      await found.locator.click();
      break;
    case "fill":
      await found.locator.fill(step.value ?? "");
      break;
    case "select":
      await found.locator.selectOption(step.value ?? "");
      break;
    case "hover":
      await found.locator.hover();
      break;
    case "assertVisible":
      // findWithHealing already waited for "visible"
      break;
    case "assertText": {
      const text = await found.locator.innerText();
      if (!text.includes(step.value ?? "")) {
        throw new Error(`Expected text to contain "${step.value}" but got "${text}"`);
      }
      break;
    }
  }
  return { healed: found.healed, usedLocator: describeLocator(found.used) };
}

export async function runTest(steps: Step[], options: RunOptions): Promise<RunResult> {
  const browserName: Browser = options.browser ?? "chromium";
  const runId = options.runId ?? `run-${Date.now()}`;
  const runDir = path.join(options.artifactsDir ?? DEFAULT_ARTIFACTS, "runs", runId);
  const channel = browserName === "chromium" ? process.env.BROWSER_CHANNEL || undefined : undefined;

  const started = Date.now();
  const results: StepResult[] = [];
  const browser = await engines[browserName].launch({ headless: options.headless ?? true, channel });

  try {
    const page = await browser.newPage();
    let failed = false;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const description = describeStep(step);

      if (failed) {
        const skipped: StepResult = { stepIndex: i, description, status: "SKIPPED", healed: false, durationMs: 0 };
        results.push(skipped);
        options.onStep?.(skipped);
        continue;
      }

      const stepStart = Date.now();
      try {
        const { healed, usedLocator } = await performStep(page, step, options.baseUrl);
        const passed: StepResult = {
          stepIndex: i, description, status: "PASSED", healed, usedLocator,
          durationMs: Date.now() - stepStart,
        };
        results.push(passed);
        options.onStep?.(passed);
      } catch (err) {
        failed = true;
        await mkdir(runDir, { recursive: true });
        const screenshotPath = path.join(runDir, `step-${i}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => undefined);
        const failedResult: StepResult = {
          stepIndex: i, description, status: "FAILED", healed: false,
          durationMs: Date.now() - stepStart,
          error: err instanceof Error ? err.message.split("\n")[0] : String(err),
          screenshotPath,
        };
        results.push(failedResult);
        options.onStep?.(failedResult);
      }
    }

    return {
      runId,
      status: failed ? "FAILED" : "PASSED",
      browser: browserName,
      durationMs: Date.now() - started,
      steps: results,
    };
  } finally {
    await browser.close();
  }
}