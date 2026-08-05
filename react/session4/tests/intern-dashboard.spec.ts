import { test, expect } from '@playwright/test';

test.describe('Intern Dashboard', () => {
  // Navigating to '/' in beforeEach ensures every test starts from a clean state. 
  // This prevents state leakage from ruining the next test.
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows the page title', async ({ page }) => {
    await expect(page.getByText(/intern dashboard/i)).toBeVisible();
  });

  test('shows the initial intern names', async ({ page }) => {
    await expect(page.getByText('Rahul')).toBeVisible();
    await expect(page.getByText('Priya')).toBeVisible();
    await expect(page.getByText('Amit')).toBeVisible();
    await expect(page.getByText('Sneha')).toBeVisible();
  });

  // toBeVisible() verifies a real user can physically see the element.
  // toBeInTheDocument() only checks if the node exists in the HTML, even if it's invisible on screen.
  test('shows the correct number of intern cards', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
  });

  test('shows the theme toggle button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /switch to dark mode/i })).toBeVisible();
  });
});

test.describe('Locator Practice — getByRole', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  // getByRole is preferred because it tests accessibility. It ensures your HTML is semantically correct
  // and matches how real users and screen readers interact with the page, unlike a generic data-testid.
  test('finds the Add Intern button by role', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Add Intern' })).toBeVisible();
  });

  test('finds the heading by role', async ({ page }) => {
    await expect(page.getByText(/intern dashboard/i)).toBeVisible();
  });

  test('finds the name input by role', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toBeVisible();
  });

  test('finds the name input by placeholder', async ({ page }) => {
    const nameInput = page.getByRole('textbox', { name: 'Intern Name' });
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toBeEmpty();
  });

  test('finds the score input by placeholder', async ({ page }) => {
    await expect(page.getByPlaceholder('Score')).toBeVisible();
  });

  test('finds text with exact matching', async ({ page }) => {
    await expect(page.getByText('Rahul')).toBeVisible();
  });

  // .first() is needed because getByText(/Score: \d+/) matches multiple elements.
  // Playwright will fail if a locator resolves to multiple elements unless explicitly told which one to use.
  test('finds text with regex matching', async ({ page }) => {
    await expect(page.getByText(/\d{2}/).first()).toBeVisible();
  });

  test('asserts that an absent element is not visible', async ({ page }) => {
    await expect(page.getByText('Placeholder')).not.toBeVisible();
  });
});

test.describe('Assertions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // toHaveText() requires an EXACT match of the entire string.
  // toContainText() checks if the string exists anywhere WITHIN the element (substring match).
  test('heading has the correct text', async ({ page }) => {
    await expect(page.getByText(/intern dashboard/i)).toHaveText('Intern Dashboard');
  });

  test('theme toggle button contains the word "Dark"', async ({ page }) => {
    await expect(page.getByRole('button', { name: /switch to dark mode/i })).toContainText('Dark');
  });

  test('error message is not visible initially', async ({ page }) => {
    await expect(page.getByText('Name is required')).not.toBeVisible();
  });

  test('name input is empty initially', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toHaveValue('');
  });

  test('score input is 0 initially', async ({ page }) => {
    await expect(page.getByPlaceholder('Score')).toHaveValue('0');
  });

  /*
   * (Count Assertions):
   * Changing toHaveCount(4) to toHaveCount(5) causes Playwright to retry/wait until the timeout (default 5s). 
   * It throws: "Error: expect.toHaveCount: expected 5, received 4."
   */
  test('correct number of Remove buttons matches the intern count', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
  });
});

test.describe('Add Intern Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // A unit test (Vitest) only validates logic in isolation. This E2E test proves that typing in a real browser, 
  // updating React state, and rendering the DOM actually works together as a complete system.
test('adds a new intern and shows them in the list', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByText(/Vikram/i).first()).toBeVisible();
  });
  test('intern count increases after adding', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(5);
  });

  test('form clears after successful submission', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await page.getByPlaceholder('Score').fill('88');
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toHaveValue('');
  });

  test('shows validation error when name is empty', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByText('Name is required')).toBeVisible();
  });

  test('does not add intern when form is invalid', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
  });

  // not.toBeVisible() is used here because Playwright's auto-waiting will automatically poll 
  // until the element disappears from the screen, unlike Vitest where you'd have to explicitly use queryByText.
  test('validation error disappears after name is entered', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByText('Name is required')).toBeVisible();
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await expect(page.getByText('Name is required')).not.toBeVisible();
  });
});

test.describe('Remove Intern Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  /*
   * (locator.filter):
   * Alternative to traversing DOM: const rahulCard = page.locator('.intern-card').filter({ hasText: 'Rahul' });
   */
  test('removes an intern when Remove is clicked', async ({ page }) => {
    await expect(page.getByText('Rahul')).toBeVisible();
    const rahulCard = page.getByText('Rahul').locator('..');
    await rahulCard.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('Rahul')).not.toBeVisible();
  });

  test('intern count decreases after removal', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);
    await page.getByRole('button', { name: 'Remove' }).first().click();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(3);
  });
});

test.describe('Theme Toggle Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Playwright verifies that clicking this button actually triggers visual DOM changes across the whole app, 
  // whereas a unit test just checks if an isolated toggle function fired.
  test('toggle button label changes from Dark to Light after click', async ({ page }) => {
    await expect(page.getByRole('button', { name: /switch to dark mode/i })).toBeVisible();
    await page.getByRole('button', { name: /switch to dark mode/i }).click();
    await expect(page.getByRole('button', { name: /switch to light mode/i })).toBeVisible();
  });

  test('toggle switches back on second click', async ({ page }) => {
    await page.getByRole('button', { name: /switch to dark mode/i }).click();
    await page.getByRole('button', { name: /switch to light mode/i }).click();
    await expect(page.getByRole('button', { name: /switch to dark mode/i })).toBeVisible();
  });
});

/* 
 
  UI mode shows exact visual highlights of elements and side-by-side network requests/logs.
  Headless runs in the background (fast for CI). Headed opens a real browser (good for debugging).
  The HTML report shows visual screenshots and DOM diffs at the exact moment of failure.
  Trace Viewer has Timeline (scrubbing), Screenshots (visuals), Network (API calls), and DOM Snapshot (inspecting past elements).
 */