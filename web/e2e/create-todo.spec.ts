import { test, expect } from "@playwright/test";

test("user can add a todo and see it in the list", async ({ page }) => {
  await page.goto("/");
  const name = `Create-${Date.now()}`;
  const label = page.getByLabel(/new task/i);
  await label.fill(name);
  await page.getByRole("button", { name: /^Add$/i }).click();
  await expect(page.getByText(name, { exact: true })).toBeVisible();
});
