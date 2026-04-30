import { defineConfig, devices } from "@playwright/test";

const defaultDatabaseUrl =
  "postgresql://todo:todo@127.0.0.1:5433/todo";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    // Matches webServer port below (isolated from `next dev` on 3000).
    baseURL: "http://127.0.0.1:3002",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // Production server avoids Next.js “single dev server” lock when `next dev` is already running.
    command: "npm run build && npx next start -H 127.0.0.1 -p 3002",
    url: "http://127.0.0.1:3002",
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      ...process.env,
      DATABASE_URL: process.env.DATABASE_URL || defaultDatabaseUrl,
    },
  },
});
