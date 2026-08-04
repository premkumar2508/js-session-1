import { test, expect } from '@playwright/test';
import { DashboardPage } from './pages/DashboardPage';

test.describe('Journeys via Page Object', () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    await dashboard.goto();
  });

  test('adds a new intern', async () => {
    await dashboard.addIntern('Vikram', '88', 'Backend');
    await expect(dashboard.internCard('Vikram')).toBeVisible();
    await expect(dashboard.internCount).toHaveCount(5);
  });

  test.skip('searches and filters the list', async () => {
    await dashboard.search('Rah');
    await expect(dashboard.internCount).toHaveCount(1);
    await expect(dashboard.internCard('Rahul')).toBeVisible();
  });

  test.skip('clears search and restores all interns', async () => {
    await dashboard.search('Rahul');
    await dashboard.clearSearch();
    await expect(dashboard.internCount).toHaveCount(4);
  });

  test('removes an intern by name', async () => {
    await dashboard.removeButtonFor('Rahul').click();
    await expect(dashboard.internCard('Rahul')).not.toBeVisible();
    await expect(dashboard.internCount).toHaveCount(3);
  });

  // `dashboard.themeToggle` is found in the constructor via a regex (/switch to/i) 
  // which catches BOTH "Switch to Dark Mode" and "Switch to Light Mode". When we assert `toContainText('Light')`, 
  // it is sufficient to prove the test passed because it verifies React successfully updated the state 
  // and mutated the DOM button text to reflect the new mode.
  test('toggles theme and button label updates', async () => {
    await dashboard.toggleTheme();
    await expect(dashboard.themeToggle).toContainText('Light');
  });

  // test.skip(browserName !== 'chromium') is essential when testing browser-specific 
  // integrations like Push Notifications, installing PWAs, or highly specific CSS grid behaviors that 
  // WebKit/Safari handles differently than Chromium.
  test('chromium-only feature check', async ({ browserName }) => {
    test.skip(browserName !== 'chromium', 'This test targets Chromium-specific behaviour only');
    await expect(dashboard.addButton).toBeVisible();
  });
});