

class BaseLibraryClass {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    this.page = page;
    this.expect = expect;
    
  }


  async launchbrowserandgotourl(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('load');
    //await this.page.setViewportSize({ width: 1920, height: 1080 });
  }


  async closebrowser() {
    await this.page.close();
  }

  async waitforsometime(seconds) {
    await this.page.waitForTimeout(seconds);
  }

  async waitformiliseconds(seconds)
 {
    await this.page.waitForTimeout(seconds)
 } 

  async getPage() {
  if (!this.page) {
    throw new Error("Page is not initialized. Call launchBrowser() first.");
  }
  return this.page;
}

}

module.exports = { BaseLibraryClass };


    



