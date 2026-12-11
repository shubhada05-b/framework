import { expect, test } from '@playwright/test'
import { cardPage } from '../page/cardpage'
import { dashboardPage } from '../page/dashboardpage'
import { loginPage } from '../page/loginpage'
import { paymentPage } from '../page/paymentpage'
import loginData from '../testdata/login.json'
import paymentData from '../testdata/payment.json'

test('complete card payment for a product', async ({ page }) => {
    const login = new loginPage(page)
    const dashboard = new dashboardPage(page)
    const card = new cardPage(page)
    const payment = new paymentPage(page)

    await login.navigateToUrl(loginData.url)
    await login.loginIntoApplication(loginData.email, loginData.password)
    await expect(login.loginPageValidate).toBeVisible()

    await dashboard.searchProduct(paymentData.productName, ' Add To Cart')
    await expect(dashboard.addToCartMessage).toBeVisible()
    await dashboard.navigateToCart()

    await card.proceedToPayment()
    await payment.completePayment(paymentData)
    await expect(payment.orderConfirmation).toBeVisible()
})
/

//automate orange /bancking