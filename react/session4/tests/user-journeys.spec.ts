import { test, expect } from '@playwright/test';

test.describe('User Journey — Add Intern', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Vitest unit tests only check if the React logic runs inside a fake DOM (JSDOM). 
  // This Playwright journey test catches integration gaps: it proves the button is actually wired up, 
  // the inputs accept real typing, and the real browser DOM successfully re-renders the new card on screen.
  test('user fills the form and the new intern appears in the list', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(page.getByText(/Vikram/i).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(5);
  });

  test('form resets to empty after successful submission', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toHaveValue('');
  });
});

test.describe('User Journey — Search and Filter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // type() (or pressSequentially) is more realistic for search inputs because real users 
  // trigger 'keydown' and 'keyup' events for every character. If a React component uses an `onChange` filter 
  // debounced on keystrokes, an instant .fill() might bypass the event listener entirely.
  test.skip('typing in search filters the intern list', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
    await page.getByPlaceholder(/Search/i).click();
    await page.keyboard.type('Rah', { delay: 50 });
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
    await expect(page.getByText(/Rahul/i).first()).toBeVisible();
  });

  test.skip('clearing search restores all interns', async ({ page }) => {
    await page.getByPlaceholder(/Search/i).click();
    await page.keyboard.type('Rahul', { delay: 50 });
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
    await page.getByPlaceholder(/Search/i).clear();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
  });

  test.skip('search is case-insensitive', async ({ page }) => {
    await page.getByPlaceholder(/Search/i).click();
    await page.keyboard.type('rahul', { delay: 50 });
    await expect(page.getByText(/Rahul/i).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
  });
});

test.describe('User Journey — Remove Intern', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Scoping using .locator('..') guarantees you hit the exact card associated with Rahul.
  // Using .first() blindly clicks the first Remove button on the page. If the list order changes, 
  // you might accidentally delete Amit instead of Rahul, completely invalidating the test.
  test('clicking Remove on Rahul\'s card removes Rahul from the list', async ({ page }) => {
    await expect(page.getByText(/Rahul/i).first()).toBeVisible();
    const rahulCard = page.getByText(/Rahul/i).locator('..').first();
    await rahulCard.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText(/Rahul/i).first()).not.toBeVisible();
  });
});

test.describe('User Journey — Theme Toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Asserting the button label change is a valid test here because it proves React's 
  // internal toggle state updated and re-rendered the DOM. However, if the app added a CSS class to the body 
  // (like `class="dark"`), we would prefer `expect(page.locator('html')).toHaveClass('dark')` because that 
  // actually proves the visual styling hook was successfully applied to the document.
  test('toggle switches back on second click', async ({ page }) => {
    await page.getByRole('button', { name: /switch to dark mode/i }).click();
    await page.getByRole('button', { name: /switch to light mode/i }).click();
    await expect(page.getByRole('button', { name: /switch to dark mode/i })).toBeVisible();
  });
});