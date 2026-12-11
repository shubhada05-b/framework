// Locators and action must be written here 

import { Locator, Page } from "@playwright/test";


export class loginPage {
// class >> properties >> constructor(parametarized) >> methods
// properties are email, password and button 
// page  properties will be comman on all the pages

page:Page // this is the comman properties that is present on all the page
email : Locator
password: Locator
loginButton : Locator
loginPageValidate: Locator
errorMessage: Locator

    constructor (page:Page){ // constructor in playwright framework will always be the parametarized.
        // locator of all the properties need to be written inside the constructor
        this.page = page
        this.email = this.page.locator('#userEmail')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.loginPageValidate = this.page.locator('.fa-sign-out')
        this.errorMessage = this.page.locator('#toast-container')

    }

    // methods/actions
    async navigateToUrl(url1:string){
        await this.page.goto(url1)
    }
    async loginIntoApplication(username:string, passwords:string){
        await this.email.fill(username)
        await this.password.fill(passwords)
        await this.loginButton.click()
    }
}
/*

async username (username:string){
    await this.email.fill(username)
}
async password (password:string){
    await this.password.fill(password)
}
async loginButton (){
    await this.loginButton.click()
}


*/

export class loginsp{
    page:Page
    username1:Locator
    password1:Locator
    button1:Locator
    validecred:Locator
    invalidecred:Locator
     constructor(page:Page){
        this.page =page
        this.username1 = this.page.locator('[name="username"]')
        this.password1 =this.page.locator('[type="password"]')
        this.button1 =this.page.locator('[type="submit"]')
        this.validecred =this.page.getByRole('link', { name: 'Dashboard' })
        this.invalidecred =this.page.locator('.oxd-alert-content--error')

     }
     async navigatetourl(url:string){
        await this.page.goto(url)
     }
     async logintoapplication(usernames:string ,passwords :string){
        await this.username1.fill(usernames)
     await this.password1.fill(passwords)
     await this.button1.click()
     }
     

}


export class homepage{
    page:Page
    username:Locator
    pass :Locator
    button :Locator
    validecred: Locator
    invalide:Locator

    constructor(page:Page){
        this.page =page
        this.username = this.page.locator('#login-username')
        this.pass =this.page.locator('#login-password')
        this.button=this.page.locator('[type="submit"]')
        this.validecred =this.page.getByRole('button',{name:'Logout'})
        this.invalide=this.page.locator('[data-testid="login-error-message"]')

    }
    async launurl(urls:string){
         await this.page.goto(urls)
    }
    async applicationlogin(user:string ,pass1 :string){
        await this.username.fill(user)
        await this.pass.fill(pass1)
        await this.button.click()

    }

}

