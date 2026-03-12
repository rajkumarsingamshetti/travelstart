import { test } from '@playwright/test';
import { FlightSearchPage } from '../pages/FlightSearchPage';
import { internationalCities, getRandomRoute } from '../utils/flightData';

test('Search random international flights', async ({ page }) => {

  await page.goto("https://www.travelstart.co.za");

  const flightPage = new FlightSearchPage(page);

  const route = getRandomRoute(internationalCities);

  await flightPage.searchFlight(route.from, route.to);

});