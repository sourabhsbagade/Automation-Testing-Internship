const {LoginObjectClass} = require("../pageobject/LoginObject.spec.js")

class LoginPageAction extends LoginObjectClass {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    super(page, expect);
  }

  async enterUsername(username) {
    await this.username.scrollIntoViewIfNeeded();
    await this.username.fill(username);
  }

  async enterPassword(password) {
    await this.password.scrollIntoViewIfNeeded();
    await this.password.fill(password);
  }

  async clickLogin() {
    await this.loginButton.scrollIntoViewIfNeeded();
    await this.loginButton.click();
  }

  async openMenu() {
    await this.openMenuButton.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { LoginPageAction };