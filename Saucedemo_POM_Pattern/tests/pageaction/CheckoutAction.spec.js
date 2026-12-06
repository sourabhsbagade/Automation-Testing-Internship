const { CheckOutObjectClass } = require('../pageobject/CheckoutObject.spec.js');

class CheckoutAction extends CheckOutObjectClass {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page, expect) {
    super(page, expect);
  }

  async addBackpackToCart() {
    await this.backpackAddToCart.scrollIntoViewIfNeeded();
    await this.backpackAddToCart.click();
  }

  async openShoppingCart() {
    await this.shoppingCartLink.scrollIntoViewIfNeeded();
    await this.shoppingCartLink.click();
  }

  async clickCheckout() {
    await this.checkoutButton.scrollIntoViewIfNeeded();
    await this.checkoutButton.click();
  }

  async enterFirstName(firstName) {
    await this.firstName.scrollIntoViewIfNeeded();
    await this.firstName.fill(firstName);
  }

  async enterLastName(lastName) {
    await this.lastName.scrollIntoViewIfNeeded();
    await this.lastName.fill(lastName);
  }

  async enterPostalCode(postalCode) {
    await this.postalCode.scrollIntoViewIfNeeded();
    await this.postalCode.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.scrollIntoViewIfNeeded();
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.scrollIntoViewIfNeeded();
    await this.finishButton.click();
  }

  async clickBackToProducts() {
    await this.backToProductsButton.scrollIntoViewIfNeeded();
    await this.backToProductsButton.click();
  }

}

module.exports = { CheckoutAction };