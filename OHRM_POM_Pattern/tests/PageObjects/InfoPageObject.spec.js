const { BaseLibraryClass } = require('../BaseLibrary/BaseClass.spec.js');

class InfoObject extends BaseLibraryClass {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
    */
    
    constructor(page, expect) {
          
        super(page, expect);
        this.tabinfopage = this.page.locator("xpath=//a[contains(@href,'MyDetails')]")
        this.subtabpersonaldetails = this.page.locator("xpath=//a[contains(@href,'PersonalDetails')]")
        
        this.firstname = this.page.locator("xpath=//input[@name='firstName']")
        this.middlename = this.page.locator("xpath=//input[@name='middleName']")
        this.lastname = this.page.locator("xpath=//input[@name='lastName']")
        
        this.employeeid = this.page.locator("xpath=//label[text()='Employee Id']//parent::div//following-sibling::div//input")
        this.otherid = this.page.locator("xpath=//label[text()='Other Id']//parent::div//following-sibling::div//input")
       
        this.driverlicense = this.page.locator("xpath=//label[text()=\"Driver's License Number\"]//parent::div//following-sibling::div//input")
        this.licenseexpiry = this.page.locator("xpath=//label[text()='License Expiry Date']//parent::div//following-sibling::div//child::i")
        this.licenseexpiryeardropdown = this.page.locator("xpath=//div[@class='oxd-calendar-selector-year-selected']//i")
        this.licenseexpiryyear = this.page.locator("xpath=//li[text()='2023']")
        this.licenseexpirymonthdropdown = this.page.locator("xpath=//div[@class='oxd-calendar-selector-month-selected']//i")
        this.licenseexpirymonth = this.page.locator("xpath=//li[text()='September']")
        this.licenseexpirydate = this.page.locator("xpath=//div[contains(@class,'oxd-calendar-date') and normalize-space()='3']")
        this.licenseexpiryinput = this.page.locator("xpath=//label[text()='License Expiry Date']//parent::div//following-sibling::div//input")
       
        this.nationalitydropdown = this.page.locator("xpath=//label[text()='Nationality']//parent::div//following-sibling::div//i")
        this.nation = this.page.locator("xpath=//span[text()='Indian']")
        
        this.maritalstatusdropdown = this.page.locator("xpath=//label[text()='Marital Status']//parent::div//following-sibling::div//i")
        this.maritalstatus = this.page.locator("xpath=//span[text()='Single']")
        
        this.birthday = this.page.locator("xpath=//label[text()='Date of Birth']//parent::div//following-sibling::div//child::i")
        this.birthdayyeardropdown = this.page.locator("xpath=//div[@class='oxd-calendar-selector-year-selected']//i")
        this.birthdayyear = this.page.locator("xpath=//li[text()='2002']")
        this.birthdaymonthdropdown = this.page.locator("xpath=//div[@class='oxd-calendar-selector-month-selected']//i")
        this.birthdaymonth = this.page.locator("xpath=//li[text()='September']")
        this.birthdaydate = this.page.locator("xpath=//div[contains(@class,'oxd-calendar-date') and normalize-space()='3']")
        this.birthdayinput = this.page.locator("xpath=//label[text()='Date of Birth']//parent::div//following-sibling::div//input")
       
        this.radiogendermale = this.page.locator("xpath=//label[text()='Male']")
        this.radiogenderfemale = this.page.locator("xpath=//label[text()='Female']")
        
        this.btnsavepersonal = this.page.locator("xpath=//p[text()=' * Required']//parent::div//child::button[@type='submit']")
        this.successmessage = this.page.locator("xpath=//div[@class='oxd-toast-content oxd-toast-content--success']//p[contains(@class,'message')]")      
        this.requiredmessage = this.page.locator("xpath=//span[@class='oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message' and text()='Required']")
    }
}

module.exports = { InfoObject };