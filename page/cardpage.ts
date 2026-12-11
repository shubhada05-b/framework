import { Locator, Page } from '@playwright/test'

export class cardPage {
    page: Page
    checkoutButton: Locator
    creditCardOption: Locator

    constructor(page: Page) {
        this.page = page
        this.checkoutButton = this.page.getByRole('button', { name: /checkout/i })
        this.creditCardOption = this.page.getByText('Credit Card', { exact: true })
    }

    async proceedToPayment() {
        await this.checkoutButton.click()
        await this.creditCardOption.click()
    }
}
