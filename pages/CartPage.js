class CartPage {
  constructor(page) {
    this.page = page;
    this.firstCartItem = page.locator('div li').first();
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  product(productName) {
    return this.page.getByText(productName);
  }

  async waitForItems() {
    await this.firstCartItem.waitFor();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
