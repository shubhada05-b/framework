/*
    let email = "jegow99556@flosek.com"
let password = 'Test@123'
*/

import {test,expect} from '@playwright/test'
import { homepage, loginPage, loginsp } from '../page/loginpage'

// first we will understand with the hardcoded value 
const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let errorMessage = 'Incorrect email or password. '
let InvalidPassword = 'dsfjabfab'

//apply hooks concept
let lp :loginPage
test.beforeEach (async({page})=>{
    lp = new loginPage(page)  
await lp.navigateToUrl(url)

})
test('Valid login',async({page}) =>{
// we need to create the object of the class 
// const lp = new loginPage(page) // created the object of the class 
// await lp.navigateToUrl(url)
await lp.loginIntoApplication(email,password)
await expect(lp.loginPageValidate).toBeVisible()
})

test('InValid login',async({page}) =>{
// we need to create the object of the class 
// const lp = new loginPage(page) // created the object of the class 
// await lp.navigateToUrl(url)
await lp.loginIntoApplication(email,InvalidPassword)
await expect(lp.errorMessage).toBeVisible()
})

// Hooks concept to avoid the repetation of code

//https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
//https://qaplayground.com/bank/login


const url1 = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
let usernames = "Admin"
let passwords = 'admin123'
let errorm = 'Invalid credentials. '
let invalidecred = 'admin1235'
test('login',async({page})=>{
    const login = new loginsp(page)
     await login.navigatetourl(url1)
      await login.logintoapplication(usernames ,passwords)
       await expect(login.validecred).toBeVisible()
     
})

test('invalide',async({page})=>{
        const login = new loginsp(page)
     await login.navigatetourl(url1)
     await login.logintoapplication(usernames, invalidecred)
     await expect (login.invalidecred).toBeVisible()
     


})


const urls= 'https://qaplayground.com/bank/login'
let error ='The username or password you entered is incorrect.'
let user = 'standard_user'
let pass1 = 'bank_sauce'
let invalidecreds = 'han'
 test('bank valide',async({page})=>{
     const bank = new homepage (page)
     await bank.launurl(urls)
      await bank.applicationlogin(user,pass1)
      await expect(bank.validecred).toBeVisible()
 })

 test('bank invalide',async({page})=>{
     const bank = new homepage (page)
     await bank.launurl(urls)
      await bank.applicationlogin(user,invalidecreds)
      await expect(bank.invalide).toBeVisible()
 })