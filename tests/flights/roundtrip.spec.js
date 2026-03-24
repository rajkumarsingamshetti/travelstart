import { test, expect } from '@playwright/test';
import { login } from '../../utils/loginHelper';
import { RoundTripPage } from '../../pages/RoundTripPage.js';

test('Search domestic flight', async ({ page }) => {

  // 🟢 Login
  await login(page);//coming from utils/loginHelper.js

  const roundTripPage = new RoundTripPage(page);
  const from = 'Cape Town';
  const to = 'Durban';
  const departDate = '20-07-2026';
  const returnDate = '25-08-2026';

  console.log(`From: ${from} → ${to}`);
  console.log(`Depart: ${departDate} → Return: ${returnDate}`);
  // 🟢 Action
  await roundTripPage.searchRoundTrip(from, to, departDate, returnDate);

  await page.waitForLoadState('networkidle');
  // ✅ Assertion (VERY IMPORTANT)
  await expect(page.getByText('Please secure booking within')).toBeVisible();

});