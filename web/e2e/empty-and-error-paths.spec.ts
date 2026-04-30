import { test, expect } from "@playwright/test";

/**
 * Maps Epic 2.4 paths **empty** and **error** without relying on a pristine DB
 * (parallel workers may leave rows). Route shaping exercises the same UI as real failures.
 */
test.describe("empty and error paths", () => {
  test("shows empty state when there are no todos (FR-008)", async ({
    page,
  }) => {
    await page.route("**/api/todos", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ todos: [] }),
        });
        return;
      }
      await route.continue();
    });
    await page.goto("/");
    await expect(page.getByText("No todos yet")).toBeVisible();
    await expect(
      page.getByText("Add a task above — your list will show up here."),
    ).toBeVisible();
  });

  test("shows list fetch error when GET /api/todos fails (FR-010)", async ({
    page,
  }) => {
    await page.route("**/api/todos", (route) => {
      if (route.request().method() === "GET") {
        return route.abort("failed");
      }
      return route.continue();
    });
    await page.goto("/");
    await expect(page.getByText("Couldn't load your todos")).toBeVisible();
    await expect(page.getByRole("button", { name: /^Retry$/i })).toBeVisible();
  });

  test("shows mutation error when POST /api/todos fails (FR-010)", async ({
    page,
  }) => {
    await page.goto("/");
    await page.route("**/api/todos", (route) => {
      if (route.request().method() === "POST") {
        return route.abort("failed");
      }
      return route.continue();
    });
    await page.getByLabel(/new task/i).fill("network failure");
    await page.getByRole("button", { name: /^Add$/i }).click();
    await expect(
      page.getByText(/Could not connect to the server/i),
    ).toBeVisible();
  });
});
