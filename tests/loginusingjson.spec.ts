import{test,expect} from '@playwright/test'
import {loginPage} from '../page/loginpage'
import data from '../testdata/login.json'
import { dashboardPage } from '../page/dashboardpage'

let lp :loginPage
test.beforeEach (async({page})=>{
    lp = new loginPage(page)  
await lp.navigateToUrl(data.url)

})
test('Valid login',async({page}) =>{
await lp.loginIntoApplication(data.email,data.password)
await expect(lp.loginPageValidate).toBeVisible()
})

test('InValid login',async({page}) =>{
await lp.loginIntoApplication(data.email,data.InvalidPassword)
await expect(lp.errorMessage).toBeVisible()
})












let dp:dashboardPage

test.beforeEach(async({page}) =>{

    dp = new dashboardPage(page)
   await lp.loginIntoApplication(data.email,data.password)
    await expect(lp.loginPageValidate).toBeVisible()

})

test('add to cart', async() =>{
    await dp.searchProduct(data.productName, ' Add To Cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
})

test('view product',async()=>{
    await dp.searchProduct(data.productName,' View')
    await expect(dp.viewPageProductName).toHaveText(data.productName)
})