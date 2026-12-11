 
import {test,expect} from "@playwright/test"
import { homepage } from "../page/homepage"
import data from '../testdata/homepage.json'
let hp : homepage
test.beforeEach(async({page})=>{
    hp =new homepage(page)
     await hp.launurl(data.url)
    
})

test ('validcred',async({page})=>{
    await hp.logintourl(data.user, data.pass)
    await expect(hp.valide).toBeVisible()

})
test ('Inavalidcred',async({page})=>{
    await hp.logintourl(data.user, data.invalidepass)
    await expect(hp.error).toBeVisible()

})