export class RoundTripPage {
  constructor(page) {
    this.page = page;

    this.fromInput = page.locator('#dept_city0');
    this.toInput = page.locator('#arr_city0');
    this.departDateInput = page.locator('#dept_date0');
    this.returnDateInput = page.locator('#arr_date0');
    this.searchButton = page.getByRole('button', { name: 'Search Flights' });
    this.dropdownOptions = page.locator('mat-option');
  }

  async searchRoundTrip(from, to, departDate, returnDate) {
    // From
    await this.fromInput.click();
    await this.fromInput.fill(from);
    await this.dropdownOptions.filter({ hasText: from }).first().click();

    // To
    await this.toInput.click();
    await this.toInput.fill(to);
    await this.dropdownOptions.filter({ hasText: to }).first().click();

    // Dates
    await this.departDateInput.fill(departDate);
    await this.returnDateInput.fill(returnDate);

    // Search
    await this.searchButton.click();
  }
}