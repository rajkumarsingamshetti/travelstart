export class FlightSearchPage {

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ---------- Locators ----------
    this.fromInput = page.locator('#dept_city0');
     this.oneWayRadio = page.locator('label:has-text("One-way")');
    this.toInput = page.locator('#arr_city0');
    this.departDateInput = page.locator('#dept_date0');
    this.returnDateInput = page.locator('#arr_date0');
    this.searchButton = page.getByRole('button', { name: 'Search Flights' });
  }

  // ---------- Actions ----------
  async selectCity(input, city) {
    await input.click();
    await input.fill(city);

    const option = this.page
      .locator('mat-option')
      .filter({ hasText: city })
      .first();

    await option.click();
  }

  async selectFromCity(city) {
    await this.selectCity(this.fromInput, city);
  }

  async selectToCity(city) {
    await this.selectCity(this.toInput, city);
  }

  async enterDepartureDate(date) {
    await this.departDateInput.click();
    await this.departDateInput.fill(date);
    await this.departDateInput.press('Enter');
  }

  async enterReturnDate(date) {
    await this.returnDateInput.click();
    await this.returnDateInput.fill(date);
    await this.returnDateInput.press('Enter');
  }

  async clickSearch() {
    await this.searchButton.click();
  }

  // ---------- Combined Actions ----------

  async selectRoute(from, to) {
    await this.selectFromCity(from);
    await this.selectToCity(to);
  }

  async selectDates(departDate, returnDate) {
    if (departDate) await this.enterDepartureDate(departDate);
    if (returnDate) await this.enterReturnDate(returnDate);
  }

  async searchFlight(from, to, departDate, returnDate) {
    await this.selectRoute(from, to);
    await this.selectDates(departDate, returnDate);
    await this.clickSearch();
  }
}