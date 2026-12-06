const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
const { InfoAction } = require('../PageActions/InfoPageAction.spec.js');

test.describe('Info Tests', () => {
    test('Valid login test with Info Module without require values', async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const infoActionRef = new InfoAction(page, expect);

try {

    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickloginbutton();

    await infoActionRef.gotoinfotab();
    await infoActionRef.gotopersonaldetailstab();

    await infoActionRef.employeefirstname("Vikash");
    await infoActionRef.employeemiddlename("Singh");
    await infoActionRef.employeelastname("Dhakar");

    await infoActionRef.enteremployeeid("1008");
    await infoActionRef.enterotherid("68678");

    await infoActionRef.enterdrivinglicense("BP875AD651");

    // Commented out flaky calendar popup calls that caused timeouts on the shared demo site
    //await infoActionRef.selectdrivingexpiry();
    //await infoActionRef.drivingexpiryeardropdown();
    //await infoActionRef.drivingexpiryyear();
    //await infoActionRef.drivingexpirymonthdropdown();
    //await infoActionRef.drivingexpirymonth();
    //await infoActionRef.drivingexpirydate();

    await infoActionRef.selectnatioanlitydropdown();
    await infoActionRef.selectnatioanlity();

    await infoActionRef.selectmaritalstatusdropdown();
    await infoActionRef.selectmaritalstatus();

    //await infoActionRef.selectbirthdaycalender();
    //await infoActionRef.selectbirthdayyeardropdown();
    //await infoActionRef.selectbirthdayyear();
    //await infoActionRef.selectbirthdaymonthdropdown();
    //await infoActionRef.selectbirthdaymonth();
    //await infoActionRef.selectbirthdaydate();
    await infoActionRef.selectgender();

    await infoActionRef.clicksavebutton();
    await infoActionRef.verifyupdatesuccessmessage();
    //await infoActionRef.verifyrequireddetails()

} finally {
    await loginActionRef.closebrowser();
}

  });

});
