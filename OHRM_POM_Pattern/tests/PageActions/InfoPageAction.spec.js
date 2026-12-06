const { InfoObject } = require('../PageObjects/InfoPageObject.spec.js');

class InfoAction extends InfoObject{
      
      /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
    */

        constructor(page,expect){
          
           super(page,expect)

        }

        async gotoinfotab(){
            await this.tabinfopage.scrollIntoViewIfNeeded()
            await this.tabinfopage.click()
        }

        async gotopersonaldetailstab(){
            await this.subtabpersonaldetails.scrollIntoViewIfNeeded()
            await this.subtabpersonaldetails.click()
        }

        async employeefirstname(first){
            await this.firstname.scrollIntoViewIfNeeded()
            
            if ((await this.firstname.inputValue()).length > 0) {
                await this.firstname.clear()
                await this.firstname.fill(first)
            }
            else{
                await this.firstname.fill(first)
            }
            
        }

        async employeemiddlename(middle){
            await this.middlename.scrollIntoViewIfNeeded()
            await this.middlename.clear()
            await this.middlename.fill(middle)

        }

        async employeelastname(last){
            await this.lastname.scrollIntoViewIfNeeded()
            await this.lastname.clear()
            await this.lastname.fill(last)
        }

        async enteremployeeid(id){
            await this.employeeid.scrollIntoViewIfNeeded()
            await this.employeeid.clear()
            await this.employeeid.fill(id)
        }

        async enterotherid(id){
            await this.otherid.scrollIntoViewIfNeeded()
            await this.otherid.clear()
            await this.otherid.fill(id)
        }

        async enterdrivinglicense(No){
            await this.driverlicense.scrollIntoViewIfNeeded()
            await this.driverlicense.fill(No)
        }

        async selectdrivingexpiry(){
            await this.licenseexpiry.scrollIntoViewIfNeeded()
            await this.licenseexpiry.click()
        }

        async drivingexpiryeardropdown(){
            await this.licenseexpiryeardropdown.scrollIntoViewIfNeeded()
            await this.licenseexpiryeardropdown.click()
        }

        async drivingexpiryyear(){
            await this.licenseexpiryyear.scrollIntoViewIfNeeded()
            await this.licenseexpiryyear.click()    
    }
        
        async drivingexpirymonthdropdown(){
            await this.licenseexpirymonthdropdown.scrollIntoViewIfNeeded()
            await this.licenseexpirymonthdropdown.click()
        }

        async drivingexpirymonth(){
            await this.licenseexpirymonth.scrollIntoViewIfNeeded()
            await this.licenseexpirymonth.click()
        }

        async drivingexpirydate(){
            await this.licenseexpirydate.click()
        }

        async enterdrivingexpiry(any){
            await this.licenseexpiryinput.scrollIntoViewIfNeeded()
            await this.licenseexpiryinput.clear()
            await this.licenseexpiryinput.fill(any)
        }

        async selectnatioanlitydropdown(){
            await this.nationalitydropdown.scrollIntoViewIfNeeded()
            await this.nationalitydropdown.click()
        }

        async selectnatioanlity(){
            await this.nation.scrollIntoViewIfNeeded()
            await this.nation.click()
        }

        async selectmaritalstatusdropdown(){
            await this.maritalstatusdropdown.scrollIntoViewIfNeeded()
            await this.maritalstatusdropdown.click()
        }

        async selectmaritalstatus(){
            await this.maritalstatus.scrollIntoViewIfNeeded()
            await this.maritalstatus.click()
        }

        async selectbirthdaycalender(){
            await this.birthday.scrollIntoViewIfNeeded()
            await this.birthday.click()
        }

         async selectbirthdayyeardropdown(){
            await this.birthdayyeardropdown.scrollIntoViewIfNeeded()
            await this.birthdayyeardropdown.click()
        }

        async selectbirthdayyear(){
            await this.birthdayyear.scrollIntoViewIfNeeded()
            await this.birthdayyear.click()
        }

        async selectbirthdaymonthdropdown(){
            await this.birthdaymonthdropdown.scrollIntoViewIfNeeded()
            await this.birthdaymonthdropdown.click()
        }

        async selectbirthdaymonth(){
            await this.birthdaymonth.click()
        }

        async selectbirthdaydate(){
            await this.birthdaydate.scrollIntoViewIfNeeded()
            await this.birthdaydate.click()
        }

        async enterbirthdaydate(any){
            await this.birthdayinput.scrollIntoViewIfNeeded()
            await this.birthdayinput.clear()
            await this.birthdayinput.fill(any)
        }

        async selectgender(){
            await this.radiogendermale.scrollIntoViewIfNeeded()
            await this.radiogendermale.click()
        }

        async clicksavebutton(){
            await this.btnsavepersonal.scrollIntoViewIfNeeded()
            await this.btnsavepersonal.click()
        }

        async verifyupdatesuccessmessage() {
            await this.successmessage.scrollIntoViewIfNeeded();
            await this.expect(this.successmessage).toBeVisible();
            var message = await this.successmessage.textContent();
            await this.expect(message).toContain("Successfully Updated");
        }

        async verifyrequireddetails(){
            await this.requiredmessage.scrollIntoViewIfNeeded();
            await this.expect(this.requiredmessage).toBeVisible();
            var message = await this.requiredmessage.textContent();
            await this.expect(message).toContain("Required")
        }
    
}


         

module.exports = { InfoAction };
