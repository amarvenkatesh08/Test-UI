class DashboardPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.card-body');
    this.firstProductName = page.locator('.card-body b').first();
    this.cartButton = page.getByRole('listitem').getByRole('button', { name: 'Cart' });
  }

  async waitForProducts() {
    await this.firstProductName.waitFor();
  }

  async addProductToCart(productName) {
    await this.productCards
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to Cart' })
      .click();
  }

  async goToCart() {
    await this.cartButton.click();
  }
}

module.exports = { DashboardPage };
