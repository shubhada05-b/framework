import{test,expect} from '@playwright/test'
import { pagelogin } from '../page/pagelogin'
import data from '../testdata/login.json'

let lp
test.beforeEach (async({page})=>{
    lp = new pagelogin(page)  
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