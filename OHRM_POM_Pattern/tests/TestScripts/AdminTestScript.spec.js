const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
const {AdminAction} = require('../PageActions/AdminPageAction.spec.js')



    /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */


  test.describe('Admin Tests', () => {
  test('Valid Login and Admin Page Test', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    const adminActionRef = new AdminAction(page,expect)
    
  try{
    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickloginbutton();  
    
    await adminActionRef.gotoadmintab();
    await adminActionRef.gotousermanagementdropdown();
    await adminActionRef.enterusername("FMLName");
    //await adminActionRef.selectuserrole('Admin');
    //await adminActionRef.enteremployeename('John Doe');
    //await adminActionRef.selectstatus('Enabled');
    await adminActionRef.clicksearchbutton();

    //await adminActionRef.usercheckbox();
    //await adminActionRef.clickdeletebutton()
    // Commented out because hardcoded user "FMLName" does not exist on the shared demo site
    //await adminActionRef.userdeletebinicon()
    //await adminActionRef.selectyesdelete()
    //await adminActionRef.verifyupdatesuccessmessage()
  
  }finally{
    await loginActionRef.closebrowser();
  }

  });
  
});