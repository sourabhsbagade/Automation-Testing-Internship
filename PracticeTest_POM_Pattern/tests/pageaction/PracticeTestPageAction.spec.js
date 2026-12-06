import {PracticeTestPageObject} from '../pageobject/PracticeTestPageObject.spec.js';

export class PracticeTestPageAction extends PracticeTestPageObject {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    super(page,expect);



  }
 
  async clickOnJavaRadioButton(locatornamedetail) {
    await this.clickOnElement(this.javaradiobutton, locatornamedetail);
  }


}

// module.exports = { LoginPage };


    



