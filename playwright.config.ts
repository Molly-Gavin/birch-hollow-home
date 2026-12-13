import { defineConfig, devices } from "@playwright/test";

// Settings for every Playwright test in this project
export default defineConfig({
  // Where the test files live
  testDir: "./e2e",

  // Run test files at the same time, to finish faster
  fullyParallel: true,

  // "process.env.CI" is true only when GitHub runs the tests.
  // On GitHub: fail if a test was left as "only" by mistake,
  // retry failed tests twice, and run one at a time for steadier results.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Makes a web page report you can open after the tests run
  reporter: "html",

  use: {
    // Lets tests write page.goto("/cart") instead of the full address
    baseURL: "http://localhost:5173",

    // Records a step by step trace when a test fails and retries,
    // so you can see exactly what went wrong
    trace: "on-first-retry",
  },

  // Each test runs twice: once on a desktop screen and once on a phone screen.
  // Both use Chrome, so no extra browser downloads are needed.
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],

  // Starts your site before the tests run.
  // On your Mac, it reuses the server already running in the node Terminal.
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
  },
});