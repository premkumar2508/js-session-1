import { test, expect } from '@playwright/test';

test.describe('Self-Learning Research (Session 1 & 2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('demonstrates fill vs pressSequentially', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Intern Name' });
    await nameInput.fill('Rahul');
    await expect(nameInput).toHaveValue('Rahul');
  });

  test('uses keyboard navigation and asserts focus', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Intern Name' });
    const scoreInput = page.getByPlaceholder('Score');
    await nameInput.focus();
    await nameInput.fill('Amit');
    await page.keyboard.press('Tab');
    await expect(scoreInput).toBeFocused();
  });

  // TASK (DEBUGGING) COMMENT: page.pause() would help you fix a failing test faster than reading errors when:
  // 1) You want to freeze execution to inspect exactly what the DOM/CSS looks like at the moment of failure.
  // 2) You want to use the Playwright Inspector's codegen tool to record click actions directly from that mid-test state.
  
  // TASK (DEBUGGING) COMMENT: Step Through a Failing Test with --debug
  // The Inspector showed visually exactly which element Playwright was trying to interact with on the screen 
  // (highlighting it with a red dot) and showed the exact step in the source code it hung on, which is 
  // much faster to diagnose than reading a text stack trace in the terminal.

  // TASK (DEBUGGING) COMMENT: Read a Failing Test in the Trace Viewer
  // The DOM Snapshot pane is the most useful because it lets you use browser devtools on the page 
  // EXACTLY as it existed at the millisecond of failure, proving exactly why a locator failed.

  test('takes a manual screenshot of the page', async ({ page }) => {
    await page.screenshot({ path: 'test-screenshot.png' });
  });

  // SESSION 2 TASKS 
  
  // Soft Assertions
  // Soft assertions are more useful than hard assertions when validating long forms or data dashboards. 
  // Instead of failing on the first bad field and stopping the test, expect.soft() checks EVERYTHING 
  // and gives you a single report showing all 5 things that broke, saving multiple debugging runs.
  test('demonstrates expect.soft()', async ({ page }) => {
    await expect.soft(page.getByRole('button', { name: 'Add Intern' })).toBeVisible();
    await expect.soft(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
  });

  // page.route() Network Interception
  test('intercepts network request and mocks response', async ({ page }) => {
    await page.route('**/api/interns', async route => {
      const mockResponse = [{ name: 'Fake Intern', score: 99, role: 'Fullstack' }];
      await route.fulfill({ json: mockResponse });
    });
    await page.reload();
  });

  //page.evaluate()
  // Useful for extracting values out of the browser context that Playwright's standard locators can't reach, 
  // like reading specific CSS variables or executing raw JavaScript inside the page window.
  test('evaluates CSS variables in the browser context', async ({ page }) => {
    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    expect(bgColor).toBeDefined();
  });
});