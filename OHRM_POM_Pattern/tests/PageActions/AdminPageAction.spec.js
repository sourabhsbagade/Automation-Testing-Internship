const { AdminObject } = require('../PageObjects/AdminPageObject.spec.js');

    /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

class AdminAction extends AdminObject {

     constructor(page, expect) {
        super(page, expect);
     }
    
     async gotoadmintab() {
        await this.admintab.scrollIntoViewIfNeeded();
        await this.admintab.click();
     }

     async gotousermanagementdropdown() {
        await this.usermanagementmenu.scrollIntoViewIfNeeded();
        await this.usermanagementmenu.click();
        await this.users.scrollIntoViewIfNeeded();
        await this.users.click();
     }

     async enterusername(username) {
        await this.username.scrollIntoViewIfNeeded();
        await this.username.fill(username);
     }

     async selectuserrole(role) {
        await this.userrole.scrollIntoViewIfNeeded();
        await this.userrole.click();

        const roleOption = this.page.getByRole('option', { name: role, exact: true });
        await roleOption.scrollIntoViewIfNeeded();
        await roleOption.click();
     }

     async enteremployeename(employeename) {
        await this.employeename.scrollIntoViewIfNeeded();
        await this.employeename.fill(employeename);
     }

     async selectstatus(status) {
        await this.status.scrollIntoViewIfNeeded();
        await this.status.click();
        
        const statusOption = this.page.getByRole('option', { name: status, exact: true });
        await statusOption.scrollIntoViewIfNeeded();
        await statusOption.click();
     }

     async clicksearchbutton() {
        await this.searchbutton.scrollIntoViewIfNeeded();
        await this.searchbutton.click();
     }

     async usercheckbox(){
      await this.usernamecheckbox.click()
     }

     async userdeletebinicon(){
      await this.userdeletebin.click()
     }

     async clickdeletebutton(){
      await this.deletebutton.click()
     }

     async selectyesdelete(){
      await this.yesdeleteoption.click()
     }

     async verifyupdatesuccessmessage() {
            await this.successmessage.scrollIntoViewIfNeeded();
            await this.expect(this.successmessage).toBeVisible();
            var message = await this.successmessage.textContent();
            await this.expect(message).toContain("Successfully Deleted");
        }

}

module.exports = { AdminAction };


