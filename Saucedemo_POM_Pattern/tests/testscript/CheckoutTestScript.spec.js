import { test, expect } from '@playwright/test';

const { BaseLibraryClass } = require('../baselibrary/BaseLibrary.spec.js');
const { LoginPageAction } = require('../pageaction/LoginAction.spec.js');
const { CheckoutAction } = require('../pageaction/CheckoutAction.spec.js');

test('complete checkout and logout', async ({ page }) => {
  const baseLibrary = new BaseLibraryClass(page, expect);
  const loginAction = new LoginPageAction(page, expect);
  const checkoutAction = new CheckoutAction(page, expect);

  try {
    await baseLibrary.launchBrowser('https://www.saucedemo.com/');

    await loginAction.enterUsername('standard_user');
    await loginAction.enterPassword('secret_sauce');
    await loginAction.clickLogin();

    await checkoutAction.addBackpackToCart();
    await checkoutAction.openShoppingCart();
    await checkoutAction.clickCheckout();
    await checkoutAction.enterFirstName('Vikash');
    await checkoutAction.enterLastName('Dhakar');
    await checkoutAction.enterPostalCode('411004');
    await checkoutAction.clickContinue();
    await checkoutAction.clickFinish();
    await checkoutAction.clickBackToProducts();

    await loginAction.openMenu();
    await loginAction.logout();
  } finally {
    await baseLibrary.closeBrowser();
  }
});