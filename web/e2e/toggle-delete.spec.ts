import { test, expect } from "@playwright/test";

test("user can complete and delete a todo", async ({ page }) => {
  await page.goto("/");
  const name = `E2E-${Date.now()}`;
  await page.getByLabel(/new task/i).fill(name);
  await page.getByRole("button", { name: /^Add$/i }).click();
  await expect(page.getByText(name)).toBeVisible();

  await page
    .getByRole("checkbox", { name: new RegExp(`Mark "${name}" as done`, "i") })
    .click();
  await expect(page.getByText(name, { exact: true })).toHaveClass(
    /line-through/,
  );

  await page
    .getByRole("button", { name: new RegExp(`Delete todo: ${name}`, "i") })
    .click();
  await expect(page.getByText(name)).toHaveCount(0);
});
