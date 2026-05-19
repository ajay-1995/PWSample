import { Page, Locator } from '@playwright/test'

export default class CheckOutPage{
    readonly page: Page
    readonly firstname: Locator
    readonly lastname: Locator
    readonly zipcode: Locator
    readonly continue: Locator
     readonly finish: Locator
    
    constructor(page: Page) {
        this.page = page
        this.firstname = this.page.getByPlaceholder('First Name')
        this.lastname = this.page.getByPlaceholder('Last Name')
        this.zipcode = this.page.getByPlaceholder('Zip/Postal code')
         this.continue = this.page.getByRole('button', { name:'continue'})
          this.finish = this.page.getByRole('button', { name:'finish'})

    }
    async checkOutitems(fname: string, lname: string, zcode: string ) {
        await this.firstname.fill(fname)
        await this.lastname.fill(lname)
        await this.zipcode.fill(zcode)
        await this.continue.click()
}

async finishorder(){
    await this.finish.click()
}


}
