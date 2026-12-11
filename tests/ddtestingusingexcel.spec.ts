import {test,expect} from '@playwright/test'
import { loginPage } from '../page/loginpage'
import { dashboardPage } from '../page/dashboardpage'
import { exitCode } from 'node:process'
import path from 'node:path'
import { ExcelUtils } from '../utils/excelutils'

// take the filepath(where is my excel present) and sheetname(which sheet to be read)

const filepath = path.join(__dirname,'../testdata/logintestdata.xlsx')
const sheetname = "data"
// if a method is written with keyword as static 
// then it can be accessed using classname.methodname without creating any object of the class
let datas :any
try{
     datas = ExcelUtils.getExcelData(filepath,sheetname)
}catch(e){
    console.log(e);
}

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
  
})
// we need to apply for of loop since excel has more than one sets of data 
for(let products of datas){


     test(`add to cart ${products.productname}`, async({page}) =>{
            await lp.navigateToUrl(products.url)
            await lp.loginIntoApplication(products.username, products.password)
            await dp.searchProduct(products.productName,' Add To Cart')
            await expect(dp.addToCartMessage).toBeVisible()
            await dp.navigateToCart()
        })
}



// Assignment:
// Login into application like HRMS or Banking using Excel logic  card page/paymentpage
// Must do this one