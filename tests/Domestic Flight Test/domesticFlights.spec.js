import { test } from '@playwright/test';
import { FlightSearchPage } from '../../pages/FlightSearchPage';
import { domesticCities, getRandomRoute } from '../../utils/flightData';

test('Search random domestic flights', async ({ page }) => {

  await page.goto("https://www.travelstart.co.za");

  const flightPage = new FlightSearchPage(page);

  const route = getRandomRoute(domesticCities);

  await flightPage.searchFlight(route.from, route.to);

});