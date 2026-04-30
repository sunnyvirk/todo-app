import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 640 } });

test("add flow and list actions stay usable at ~320px (FR-013)", async ({
  page,
}) => {
  await page.goto("/");
  const label = page.getByLabel(/new task/i);
  const add = page.getByRole("button", { name: /^Add$/i });

  await expect(label).toBeInViewport();
  await expect(add).toBeInViewport();

  const name = `Narrow-${Date.now()}`;
  await label.fill(name);
  await add.click();
  await expect(page.getByText(name, { exact: true })).toBeVisible();

  const rowDelete = page.getByRole("button", { name: /delete/i }).first();
  await expect(rowDelete).toBeInViewport();

  const checkbox = page.getByRole("checkbox").first();
  await expect(checkbox).toBeInViewport();
  await checkbox.click();
});
