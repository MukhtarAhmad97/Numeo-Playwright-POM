const { BasePage } = require('../core/BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('.inventory_item button');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.title = page.locator('.title');
  }

  async isLoaded() {
    return this.inventoryList.isVisible();
  }

  async addFirstItemToCart() {
    await this.addToCartButtons.first().click();
  }

  async addItemsToCart(count) {
    const buttonsCount = await this.addToCartButtons.count();
    const limit = Math.min(count, buttonsCount);
    for (let i = 0; i < limit; i++) {
      await this.addToCartButtons.nth(i).click();
    }
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getCartCount() {
    if (await this.cartBadge.count() === 0) {
      return 0;
    }
    const text = await this.cartBadge.innerText();
    return parseInt(text, 10);
  }

  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };
