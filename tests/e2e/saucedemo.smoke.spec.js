const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');

test.describe('SauceDemo - Smoke Suite', () => {

  test('Valid login and add one item to cart @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(await inventoryPage.isLoaded()).toBeTruthy();

    await inventoryPage.addFirstItemToCart();
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(1);
  });

  test('Login, open cart, and logout @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(await inventoryPage.isLoaded()).toBeTruthy();

    await inventoryPage.openCart();
    await inventoryPage.logout();

    // After logout, username field should be visible again
    await expect(loginPage.username).toBeVisible();
  });

});
