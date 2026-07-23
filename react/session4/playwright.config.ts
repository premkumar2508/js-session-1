import { defineConfig, devices } from '@playwright/test';

/*
 *  (Timeouts):
 * - `timeout`: Controls the maximum runtime for an ENTIRE test block. If a test has 50 steps, it must finish them all before this timeout hits.
 * - `expect.timeout`: Controls how long Playwright waits for a SINGLE assertion (like `toBeVisible()`) to resolve before giving up.
 * 
 *  (Mobile Devices):
 * `...devices['Pixel 5']` automatically injects three properties into the runner: 
 * 1. Mobile viewport dimensions. 
 * 2. A mobile User-Agent string. 
 * 3. The device scale factor (pixel density).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  
  timeout: 30_000, 
  expect: { timeout: 5_000 },

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});