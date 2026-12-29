import type { Page, Locator as PwLocator } from "playwright";
import type { Locator } from "@bugsentinel/shared";

type AriaRole = Parameters<Page["getByRole"]>[0];

export function toPlaywrightLocator(page: Page, loc: Locator): PwLocator {
  switch (loc.type) {
    case "id":
      return page.locator(`#${loc.value}`);
    case "css":
      return page.locator(loc.value);
    case "xpath":
      return page.locator(`xpath=${loc.value}`);
    case "text":
      return page.getByText(loc.value, { exact: true });
    case "label":
      return page.getByLabel(loc.value);
    case "placeholder":
      return page.getByPlaceholder(loc.value);
    case "role":
      return page.getByRole(loc.value as AriaRole, loc.name ? { name: loc.name } : undefined);
  }
}

export function describeLocator(loc: Locator): string {
  return loc.name ? `${loc.type}=${loc.value}[name="${loc.name}"]` : `${loc.type}=${loc.value}`;
}

export interface HealedLocator {
  locator: PwLocator;
  used: Locator;
  healed: boolean;
}

/**
 * Self-healing: try each locator in order.
 * If the first one fails but a fallback works, the step is marked as "healed".
 */
export async function findWithHealing(
  page: Page,
  locators: Locator[],
  timeoutPerLocator = 3000
): Promise<HealedLocator> {
  for (let i = 0; i < locators.length; i++) {
    const candidate = toPlaywrightLocator(page, locators[i]).first();
    try {
      await candidate.waitFor({ state: "visible", timeout: timeoutPerLocator });
      return { locator: candidate, used: locators[i], healed: i > 0 };
    } catch {
      // try next locator
    }
  }
  throw new Error(`No locator matched: ${locators.map(describeLocator).join(" | ")}`);
}