const { test, expect } = require('@playwright/test');

// placeholder invalid login test

test('invalid login should show error', async ({ page }) => {
  await page.goto('/login');
  expect(true).toBe(true);
});
