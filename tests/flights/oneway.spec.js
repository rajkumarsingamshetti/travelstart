import { test, expect } from '@playwright/test';
import { OneWayPage } from '../../pages/OneWayPage.js';
import { login } from '../../utils/loginHelper';
test('Search one-way flight', async ({ page }) => {
  const oneWayPage = new OneWayPage(page);

  // Navigate to your app
  await login(page);

  // Perform one-way search
  await oneWayPage.searchOneWayFlight(
    'Johannesburg',
    'Cape Town',
    '18-04-2026'
  );

  // ✅ Assertion - wait for results page to load
  await expect(page).toHaveURL(/results/i);

  // Example: verify results are shown
  const results = page.locator('text=74 Flights found');
    await expect(page.getByText('Please secure booking within')).toBeVisible();
});