import { defineConfig } from "vitest/config";

// Unit tests only. The end-to-end specs in e2e/ belong to Playwright.
export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["src/**/__tests__/**/*.test.js"],
  },
});
