import { test, expect } from '@playwright/test';

test.describe('Assertions — State', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  //  toBeEnabled() is far more useful for buttons than toBeVisible(). 
  // A button can be perfectly visible on the screen but have the HTML `disabled` attribute 
  // (e.g., if a form is missing required fields). toBeVisible() would pass, but a user still couldn't click it.
  test('Add Intern button is enabled', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Add Intern' })).toBeEnabled();
  });

  test('name input is editable', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toBeEditable();
  });

  test('Present checkbox is checked by default', async ({ page }) => {
    await expect(page.getByRole('checkbox', { name: /Present/i })).toBeChecked();
  });

  test('name input receives focus when clicked', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Intern Name' }).click();
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toBeFocused();
  });
});

test.describe('Assertions — Attributes and Classes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Present checkbox has type attribute of checkbox', async ({ page }) => {
    await expect(page.getByRole('checkbox', { name: /Present/i })).toHaveAttribute('type', 'checkbox');
  });

  //  toHaveClass(/dark/) uses a regex because elements almost always have multiple classes 
  // (e.g. `class="container dark p-4"`). An exact string match `toHaveClass('dark')` would fail. 
  // Regex ensures it matches regardless of what other classes are attached to the element.
  test('dark class is applied or theme toggles', async ({ page }) => {
    const toggleBtn = page.getByRole('button', { name: /switch to dark mode/i });
    await expect(toggleBtn).toBeVisible();
    await toggleBtn.click();
    await expect(page.getByRole('button', { name: /switch to light mode/i })).toBeVisible();
  });
});

test.describe('Assertions — Page Level', () => {
  
  //  Research toHaveScreenshot()
  // On the very first run, Playwright takes a screenshot and saves it as a baseline PNG file.
  // On subsequent runs, it takes a new screenshot and compares it pixel-by-pixel against the baseline. 
  // If you change visible text or CSS, the diff fails, throwing a visual regression error.
  test('page URL is the root path', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('http://localhost:5173/');
  });
});