import { test } from '@playwright/test';
const { BaseLibraryClass } = require('../baselibrary/BaseLibrary.spec.js');
const { LoginPageAction } = require('../pageaction/LoginAction.spec.js');

test('login with valid credentials', async ({ page }) => {
  const baseLibrary = new BaseLibraryClass(page);
  const loginAction = new LoginPageAction(page);

  try{
  
  await baseLibrary.launchBrowser('https://www.saucedemo.com/')
  await loginAction.enterUsername('standard_user');
  await loginAction.enterPassword('secret_sauce');
  await loginAction.clickLogin();
  }

  finally{
    await baseLibrary.closeBrowser();
  }
});