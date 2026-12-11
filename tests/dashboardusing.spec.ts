import{test,expect}from "@playwright/test"
import { loginPage} from "../page/loginpage"
import { dashboardPage } from "../page/dashboardpage"
import data from '../testdata/login.json'
import product from "../testdata/product.json"

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
    await lp.navigateToUrl(data.url)
    await lp.loginIntoApplication(data.email,data.password)
    await expect(lp.loginPageValidate).toBeVisible()

})
for (let p of product ){
test(`add to cart ${p.productName}`, async() =>{
    await dp.searchProduct(p.productName, ' Add To Cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
})

test(`view product ${p.productName}`,async()=>{
    await dp.searchProduct(p.productName,' View')
    await expect(dp.viewPageProductName).toHaveText(p.productName)
})
}
