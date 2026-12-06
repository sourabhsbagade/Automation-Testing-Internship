const { test,expect } = require('@playwright/test');
const { PracticeTestPageAction } = require('../pageaction/PracticeTestPageAction.spec.js');



test.describe('Practice test automation', () => {
  test('Practice test automation test case', async ({ page }) => {

    const practiceTestActionRef = new PracticeTestPageAction(page,expect);
    

    await practiceTestActionRef.launchBrowser('https://practicetestautomation.com/practice-test-table/');
    await practiceTestActionRef.clickOnJavaRadioButton('Java Radio Button');
    await practiceTestActionRef.closeBrowser()
  });

  
});

