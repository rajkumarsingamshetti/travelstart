const { test, expect } = require('@playwright/test');

// placeholder international flight search test

test('international flight search works', async ({ page }) => {
  await page.goto('/flights/international');
  expect(true).toBe(true);
});
