import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // fullyParallel: Runs all tests simultaneously to drastically speed up execution time.
  fullyParallel: true,
  // retries: In CI environments, this retries failing tests twice to catch network flakes. Locally, it fails immediately (0).
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 30000,

  use: {
    // baseURL: Allows tests to use relative paths like page.goto('/') instead of hardcoding localhost everywhere.
    baseURL: 'http://localhost:5173',
    // trace: 'on-first-retry': Records a detailed trace (DOM, network, screenshots) only if a test fails and is retried.
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // devices['Desktop Chrome']: Provides Chromium engine, standard desktop viewport, user-agent, and device pixel ratio.
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],

  // webServer: Automatically starts your Vite frontend before tests run so you don't have to do it manually in another terminal.
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});

/*
 * 🔍 Explore :
  Playwright mobile device presets available in the devices object:
  1. devices['iPhone 14']
  2. devices['Pixel 5']
 */