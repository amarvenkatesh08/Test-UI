
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('@Webst Client App login', async ({ page }) => {
   const email = 'anshika@gmail.com';
   const password = 'Iamking@000';
   const productName = 'ZARA COAT 4';

   const loginPage = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   const cartPage = new CartPage(page);
   const checkoutPage = new CheckoutPage(page);

   await loginPage.goto();
   await loginPage.login(email, password);
   await dashboardPage.waitForProducts();
   await dashboardPage.addProductToCart(productName);
   await dashboardPage.goToCart();

   await cartPage.waitForItems();
   await expect(cartPage.product(productName)).toBeVisible();
   await cartPage.checkout();

   await checkoutPage.selectCountry('India');
   await checkoutPage.placeOrder();
   await expect(checkoutPage.orderConfirmation).toBeVisible();
});
