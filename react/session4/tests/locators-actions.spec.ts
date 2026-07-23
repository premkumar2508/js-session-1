import { test, expect } from '@playwright/test';

test.describe('Locator Chaining and Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('finds Rahul\'s Remove button using filter', async ({ page }) => {
    const allCards = page.getByRole('button', { name: 'Remove' }).locator('..');
    const rahulRow = allCards.filter({ hasText: 'Rahul' });
    const removeButton = rahulRow.getByRole('button', { name: 'Remove' });

    await expect(removeButton).toBeVisible();
  });

  // .filter({ hasText: 'Priya' }) is infinitely safer than .nth(1) because 
  // it relies on the actual data, not the DOM order. If a new intern is added to the top 
  // of the list, or the list is sorted, the second row (.nth(1)) will belong to someone else 
  // and the test will break. Filtering by text guarantees you target Priya regardless of position.
  test('finds Priya\'s score using filter and chaining', async ({ page }) => {
    const allCards = page.getByRole('button', { name: 'Remove' }).locator('..');
    const priyaRow = allCards.filter({ hasText: 'Priya' });

    await expect(priyaRow).toBeVisible();
    await expect(priyaRow.getByText(/78/)).toBeVisible();
  });

  // filter({ hasText: 'Pass' }) is a simple string match. It scans the aggregated 
  // text content of the parent element to see if the word "Pass" exists anywhere inside it.
  // filter({ has: page.getByText('Pass') }) is structural. It executes a full Playwright locator 
  // query inside the parent. The true power of `has:` is that it accepts ANY locator, meaning you 
  // could filter rows using `has: page.getByRole('checkbox', { checked: true })`. `hasText` cannot do that.
  test.skip('counts only the rows that show Pass badge', async ({ page }) => {
    const allCards = page.getByRole('button', { name: 'Remove' }).locator('..');
    const passingRows = allCards.filter({ has: page.getByText('Pass') });
    await expect(passingRows).toHaveCount(3);
  });

  test.skip('counts only the rows that show Fail badge', async ({ page }) => {
    const allCards = page.getByRole('button', { name: 'Remove' }).locator('..');
    const failingRows = allCards.filter({ has: page.getByText('Fail') });
    await expect(failingRows).toHaveCount(1);
  });

  test('first Remove button belongs to the first intern', async ({ page }) => {
    const firstRemove = page.getByRole('button', { name: 'Remove' }).first();
    await expect(firstRemove).toBeVisible();
  });

  test('last Remove button belongs to the last intern', async ({ page }) => {
    const lastRemove = page.getByRole('button', { name: 'Remove' }).last();
    await expect(lastRemove).toBeVisible();
  });
});

test.describe('Scoped Locators', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('asserts score and remove button inside Rahul\'s card only', async ({ page }) => {
    const rahulCard = page.getByText(/Rahul/i).locator('..').first();
    await expect(rahulCard.getByText('92')).toBeVisible();
    await expect(rahulCard.getByRole('button', { name: 'Remove' })).toBeVisible();
  });

  test('fills the form using scoped locators on the form container', async ({ page }) => {
    //  Wait for React to fully load and render the initial state
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(4);

    const formContext = page.locator('body'); 
    await formContext.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await formContext.getByRole('button', { name: 'Add Intern' }).click();
    await expect(page.getByText(/Vikram/i).first()).toBeVisible();
  });
});

test.describe('Actions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('fill sets the input value directly', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Intern Name' }).fill('Vikram');
    await expect(page.getByRole('textbox', { name: 'Intern Name' })).toHaveValue('Vikram');
  });

  test('selectOption selects by visible label text', async ({ page }) => {
    await page.locator('select').selectOption({ label: 'Backend' });
    await expect(page.locator('select')).toHaveValue('Backend');
  });

  test('selectOption selects by value attribute', async ({ page }) => {
    await page.locator('select').selectOption('Frontend');
    await expect(page.locator('select')).toHaveValue('Frontend');
  });

  test('checkbox is checked by default', async ({ page }) => {
    const presentCheckbox = page.getByRole('checkbox', { name: /Present/i });
    await expect(presentCheckbox).toBeChecked();
  });

  test('uncheck removes the checked state', async ({ page }) => {
    const presentCheckbox = page.getByRole('checkbox', { name: /Present/i });
    await presentCheckbox.uncheck();
    await expect(presentCheckbox).not.toBeChecked();
  });

  test('check re-applies the checked state', async ({ page }) => {
    const presentCheckbox = page.getByRole('checkbox', { name: /Present/i });
    await presentCheckbox.uncheck();
    await presentCheckbox.check();
    await expect(presentCheckbox).toBeChecked();
  });

  test('Tab moves focus from name input to score input', async ({ page }) => {
    const nameInput  = page.getByRole('textbox', { name: 'Intern Name' });
    const scoreInput = page.getByPlaceholder('Score');
    await nameInput.focus();
    await expect(nameInput).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(scoreInput).toBeFocused();
  });

  test('clear() resets the input to default 0', async ({ page }) => {
    const scoreInput = page.getByPlaceholder('Score');
    await scoreInput.fill('92');
    await scoreInput.clear();
    await expect(scoreInput).toHaveValue('0'); 
  });
});