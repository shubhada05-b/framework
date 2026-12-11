import { Locator, Page } from '@playwright/test'

export class paymentPage {
    page: Page
    cardNumber: Locator
    expiryMonth: Locator
    expiryYear: Locator
    cvv: Locator
    cardholderName: Locator
    country: Locator
    placeOrderButton: Locator
    orderConfirmation: Locator

    constructor(page: Page) {
        this.page = page
        this.cardNumber = this.page.getByText('Credit Card Number', { exact: true }).locator('xpath=following::input[1]')
        this.expiryMonth = this.page.getByText('Expiry Date', { exact: true }).locator('xpath=following::select[1]')
        this.expiryYear = this.page.getByText('Expiry Date', { exact: true }).locator('xpath=following::select[2]')
        this.cvv = this.page.getByText('CVV Code ?', { exact: true }).locator('xpath=following::input[1]')
        this.cardholderName = this.page.getByText('Name on Card', { exact: true }).locator('xpath=following::input[1]')
        this.country = this.page.getByPlaceholder('Select Country')
        this.placeOrderButton = this.page.getByText('Place Order', { exact: true })
        this.orderConfirmation = this.page.getByText(/thankyou for the order/i)
    }

    async completePayment(details: {
        cardNumber: string
        expiryMonth: string
        expiryYear: string
        cvv: string
        cardholderName: string
        country: string
    }) {
        await this.cardNumber.fill(details.cardNumber)
        await this.expiryMonth.selectOption(details.expiryMonth)
        await this.expiryYear.selectOption(details.expiryYear)
        await this.cvv.fill(details.cvv)
        await this.cardholderName.fill(details.cardholderName)
        await this.country.fill('')
        await this.country.pressSequentially(details.country)
        await this.page.getByText(details.country, { exact: true }).last().click()
        await this.placeOrderButton.click()
    }
}
