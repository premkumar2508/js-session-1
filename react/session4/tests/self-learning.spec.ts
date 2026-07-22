import { test, expect } from '@playwright/test';

/*
 *  test.only() and test.skip()
 * - test.only(): Isolates and runs ONLY that specific test. Crucial for debugging one failing test quickly.
 * - test.skip(): Skips the test entirely, useful for broken features you don't want to delete.
 */

test.describe('Self-Learning Research', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  /*
   *  fill() vs pressSequentially
   * fill() forces the value instantly (preferred). pressSequentially() mimics human keystrokes for things like autocomplete.
   */
  test('demonstrates fill vs pressSequentially', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Intern Name' });
    
    await nameInput.fill('Rahul');
    await expect(nameInput).toHaveValue('Rahul');

    await nameInput.clear();
    await nameInput.pressSequentially('Sneha', { delay: 100 });
    await expect(nameInput).toHaveValue('Sneha');
  });

  /*
   *  Keyboard presses and focus
   */
  test('uses keyboard navigation and asserts focus', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Intern Name' });
    const scoreInput = page.getByPlaceholder('Score');

    await nameInput.focus();
    await nameInput.fill('Amit');
    await page.keyboard.press('Tab');
    
    await expect(scoreInput).toBeFocused();
  });

  /*
   *  Manual screenshot
   */
  test('takes a manual screenshot of the page', async ({ page }) => {
    await page.screenshot({ path: 'test-screenshot.png' });
  });
});