
import { Locator,Page } from "@playwright/test";
 
export class homepage{
    page:Page
    username:Locator
    password:Locator
    button:Locator
    valide:Locator
    error:Locator

    constructor(page:Page){
        this.page =page
        this.username=this.page.getByPlaceholder('Username')
        this.password =this.page.getByPlaceholder('Password')
        this.button=this.page.locator('[type="submit"]')
        this.valide =this.page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
        this.error =this.page.locator('.oxd-alert.oxd-alert--error')

    }
    async launurl(url :string){
        await this.page.goto(url)
    }
    async logintourl(user:string , pass :string ){
        await this.username.fill(user)
        await this.password.fill(pass)
        await this.button.click()
    }
}
