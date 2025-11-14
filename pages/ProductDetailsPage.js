const { BasePage } = require('../core/BasePage');

class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.inventoryItemName = page.locator('.inventory_details_name_large');
    this.backButton = page.locator('#back-to-products');
  }

  async getProductName() {
    return this.inventoryItemName.textContent();
  }

  async goBackToInventory() {
    await this.backButton.click();
  }
}

module.exports = { ProductDetailsPage };
