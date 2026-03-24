import { test } from '@playwright/test';
import { login } from '../../utils/loginHelper';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { domesticCities, getRandomRoute } from '../../utils/flightData';

const fromdate = '20-04-2026';
const todate = '20-05-2026';
  test('Search domestic flight', async ({ page }) => {

  await login(page);

  const flightPage = new FlightSearchPage(page);

  const route = getRandomRoute(domesticCities);

  console.log(`Searching flight from ${route.from} to ${route.to}`);

 await flightPage.searchFlight(
    route.from,
    route.to,
    fromdate,
    todate
  );
  //await page.pause();
});

