class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.countryInput = page.getByPlaceholder('Select Country');
    this.placeOrderButton = page.getByText('PLACE ORDER');
    this.orderConfirmation = page.getByText('Thankyou for the order.');
  }

  async selectCountry(country, searchText = country.slice(0, 3).toLowerCase()) {
    await this.countryInput.pressSequentially(searchText);
    await this.page.getByRole('button', { name: country }).nth(1).click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}

module.exports = { CheckoutPage };
