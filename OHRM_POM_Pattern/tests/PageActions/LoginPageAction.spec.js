const { LoginPage } = require('../PageObjects/LoginPageObject.spec.js');

class LoginAction extends LoginPage{
      
      /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
    */

        constructor(page,expect){
          
           super(page,expect)

         }

         async enterusername(username){
               await this.username.scrollIntoViewIfNeeded();
               await this.username.fill(username);
         }

         async enterpassword(password){
               await this.password.scrollIntoViewIfNeeded();
               await this.password.fill(password);
         }

         async clickloginbutton(){
               await this.loginbutton.scrollIntoViewIfNeeded();
               await this.loginbutton.click();

         }

    }

module.exports = { LoginAction };
