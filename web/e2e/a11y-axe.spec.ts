import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home has no critical axe violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const critical = results.violations.filter((v) => v.impact === "critical");
  expect(critical.length, JSON.stringify(critical, null, 2)).toBe(0);
});
