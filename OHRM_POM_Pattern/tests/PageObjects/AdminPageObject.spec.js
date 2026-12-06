const { BaseLibraryClass } = require("../BaseLibrary/BaseClass.spec.js");

class AdminObject extends BaseLibraryClass {

    /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

    constructor(page, expect) {
        super(page, expect);

        this.admintab = this.page.locator("//a[@href='/web/index.php/admin/viewAdminModule']");
        this.usermanagementmenu = this.page.locator("//span[text()='User Management ']//child::i");
        this.users = this.page.locator("//a[text()='Users']");

        this.username = this.page.locator("//label[text()='Username']//parent::div//following-sibling::div//input");
        this.userrole = this.page.locator("//label[text()='User Role']//parent::div//following-sibling::div//i");
        this.employeename = this.page.locator("//label[text()='Employee Name']//parent::div//following-sibling::div//input");
        this.status = this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i");
        this.searchbutton = this.page.locator("//button[@type='submit']");


        this.usernamecheckbox = this.page.locator("xpath=//div[text()='FMLName']/..//preceding-sibling::div//label")
        this.deletebutton = this.page.locator("xpath=//button[@type='button' and @class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-horizontal-margin']")
        this.userdeletebin = this.page.locator("xpath=//div[text()='FMLName']/..//following-sibling::div//i[@class='oxd-icon bi-trash']")
        this.yesdeleteoption = this.page.locator("xpath=//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin']")
        this.successmessage = this.page.locator("xpath=//div[@class='oxd-toast-content oxd-toast-content--success']//p[contains(@class,'message')]")      

    }

}

module.exports = { AdminObject };