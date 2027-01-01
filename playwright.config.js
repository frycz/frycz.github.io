const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:9000",
    trace: "on-first-retry",
    // Wide enough for the contents rail, which is what the site is designed against.
    viewport: { width: 1440, height: 900 },
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: {
    // --ignore-lock keeps the preview server in the foreground, where Playwright can own it.
    // Without it, Astro moves the server to the background when it detects an AI agent, and
    // Playwright sees the command exit.
    command: "npm run build && npm run serve -- --ignore-lock",
    url: "http://localhost:9000",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
