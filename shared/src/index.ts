// Shared types used by client, server and runner

export type StepAction =
  | "goto"
  | "click"
  | "fill"
  | "select"
  | "hover"
  | "wait"
  | "assertText"
  | "assertVisible"
  | "assertURL";

export type LocatorType = "id" | "role" | "text" | "label" | "placeholder" | "css" | "xpath";

export interface Locator {
  type: LocatorType;
  value: string;
  name?: string; // used with role, e.g. role=button name=Login
}

export interface Step {
  action: StepAction;
  locators?: Locator[];
  value?: string;
  description?: string;
}

export type RunStatus = "QUEUED" | "RUNNING" | "PASSED" | "FAILED" | "ERROR";
export type Browser = "chromium" | "firefox" | "webkit";