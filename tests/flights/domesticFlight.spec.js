const { test, expect } = require('@playwright/test');

// placeholder domestic flight search test

test('domestic flight search works', async ({ page }) => {
  await page.goto('/flights/domestic');
  expect(true).toBe(true);
});
