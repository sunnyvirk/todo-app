import { expect, test } from "@playwright/test";

test("Enter submits new task from input (keyboard)", async ({ page }) => {
  await page.goto("/");
  const name = `Enter-${Date.now()}`;
  const field = page.getByLabel(/new task/i);
  await field.fill(name);
  await field.press("Enter");
  await expect(page.getByText(name, { exact: true })).toBeVisible();
});

test("Space toggles completion when checkbox is focused", async ({ page }) => {
  await page.goto("/");
  const name = `Space-${Date.now()}`;
  await page.getByLabel(/new task/i).fill(name);
  await page.getByRole("button", { name: /^Add$/i }).click();
  await expect(page.getByText(name, { exact: true })).toBeVisible();

  const row = page.locator("li").filter({ hasText: name });
  const checkbox = row.getByRole("checkbox");
  await expect(checkbox).not.toBeChecked();
  await checkbox.focus();
  await expect(checkbox).toBeFocused();
  await checkbox.press("Space");
  await expect(checkbox).toBeChecked();
});
