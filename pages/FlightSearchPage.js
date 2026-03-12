export class FlightSearchPage {

  constructor(page) {
    this.page = page;

    this.fromInput = page.locator('input[placeholder="From"]');
    this.toInput = page.locator('input[placeholder="To"]');
    this.searchBtn = page.locator('button:has-text("Search Flights")');
  }

  async selectCity(input, city) {

    await input.click();
    await this.page.keyboard.type(city);
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press("Enter");

  }

  async searchFlight(from, to) {

    console.log(`Searching flight from ${from.city} to ${to.city}`);

    await this.selectCity(this.fromInput, from.city);
    await this.selectCity(this.toInput, to.city);

    await this.searchBtn.click();

  }

}