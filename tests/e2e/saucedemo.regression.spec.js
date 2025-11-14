const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CartPage } = require('../../pages/CartPage');

test.describe('SauceDemo - Regression Suite', () => {

  test('Add multiple items and remove one from cart @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(await inventoryPage.isLoaded()).toBeTruthy();

    await inventoryPage.addItemsToCart(3);
    await inventoryPage.openCart();

    const initialCount = await cartPage.getItemCount();
    expect(initialCount).toBeGreaterThan(0);

    await cartPage.removeFirstItem();
    const updatedCount = await cartPage.getItemCount();

    expect(updatedCount).toBeLessThan(initialCount);
  });

});
