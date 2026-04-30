import { expect, test } from "@playwright/test";

test("todos persist across full page reload (FR-011)", async ({ page }) => {
  await page.goto("/");
  const name = `Reload-${Date.now()}`;
  await page.getByLabel(/new task/i).fill(name);
  await page.getByRole("button", { name: /^Add$/i }).click();
  await expect(page.getByText(name, { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText(name, { exact: true })).toBeVisible();
});
