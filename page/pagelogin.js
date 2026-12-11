// Locators and action must be written here 

import { Locator, Page } from "@playwright/test";


export class pagelogin {


    constructor (page){ 
        this.page = page
        this.email = this.page.locator('#userEmail')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.loginPageValidate = this.page.locator('.fa-sign-out')
        this.errorMessage = this.page.locator('#toast-container')

    }

    // methods/actions
    async navigateToUrl(url1){
        await this.page.goto(url1)
    }
    async loginIntoApplication(username, passwords){
        await this.email.fill(username)
        await this.password.fill(passwords)
        await this.loginButton.click()
    }
}


