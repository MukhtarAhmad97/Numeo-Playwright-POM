const { BasePage } = require('../core/BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.removeButtons = page.locator('.cart_button');
    this.checkoutButton = page.locator('#checkout');
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  async removeFirstItem() {
    const count = await this.removeButtons.count();
    if (count > 0) {
      await this.removeButtons.first().click();
    }
  }
}

module.exports = { CartPage };
