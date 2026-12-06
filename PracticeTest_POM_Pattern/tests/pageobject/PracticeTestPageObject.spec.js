import {CommonActions} from '../commonmethods/CommonActions.spec.js';

export class PracticeTestPageObject extends CommonActions {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    super(page,expect);
    this.javaradiobutton = page.locator("xpath=//label[normalize-space()='Java']")

    

  }
 

}

// module.exports = { LoginPage };


    



