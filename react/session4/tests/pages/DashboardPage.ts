import { type Page, type Locator, expect } from '@playwright/test';

//The main benefit of the Page Object Model (POM) is centralizing locators. 
// If the React developer changes the "Intern Name" placeholder to "Full Name", you only have 
// to update it on line 21 in this one file, instead of tracking down and replacing `getByRole('textbox')` 
// across 50 different test script files.

//  Research Playwright's `or()` locator combinator
// `locatorA.or(locatorB)` returns a locator that matches if EITHER condition is true in the DOM. 
// This is incredibly useful for A/B testing two versions of a UI simultaneously, or handling dynamic popups 
// (e.g., clicking a close button IF a modal exists, OR continuing the test if it doesn't).
export class DashboardPage {
  readonly page:        Page;
  readonly nameInput:   Locator;
  readonly scoreInput:  Locator;
  readonly roleSelect:  Locator;
  readonly addButton:   Locator;
  readonly searchInput: Locator;
  readonly themeToggle: Locator;

  constructor(page: Page) {
    this.page        = page;
    this.nameInput   = page.getByRole('textbox', { name: 'Intern Name' });
    this.scoreInput  = page.getByPlaceholder('Score');
    this.roleSelect  = page.locator('select');
    this.addButton   = page.getByRole('button', { name: 'Add Intern' });
    this.searchInput = page.getByPlaceholder(/Search/i);
    this.themeToggle = page.getByRole('button', { name: /switch to/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async addIntern(name: string, score: string, role = 'Frontend') {
    await expect(this.internCount).toHaveCount(4);
    await this.nameInput.fill(name);
    await this.roleSelect.selectOption(role);
    await this.addButton.click();
  }

  async search(query: string) {
    await this.searchInput.click();
    await this.searchInput.clear();
    await this.page.keyboard.type(query, { delay: 50 });
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async toggleTheme() {
    await this.themeToggle.click();
  }

  internCard(name: string): Locator {
    return this.page.getByText(new RegExp(name, 'i')).locator('..').first();
  }

  removeButtonFor(name: string): Locator {
    return this.internCard(name).getByRole('button', { name: 'Remove' });
  }

  get internCount(): Locator {
    return this.page.getByRole('button', { name: 'Remove' });
  }

  validationError(): Locator {
    return this.page.getByRole('alert').or(this.page.locator('[class*="error"]'));
  }
}