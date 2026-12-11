# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ai.spec.ts >> complete card payment for a product
- Location: tests\ai.spec.ts:8:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[placeholder*="Credit Card Number"], input[name*="cardNumber"], input[formcontrolname*="cardNumber"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart 1" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
          - generic [ref=e22]: "1"
      - listitem [ref=e23] [cursor=pointer]:
        - button "Sign Out" [ref=e24]:
          - generic [aria-hidden] [ref=e25]: 
          - text: Sign Out
  - generic [ref=e28]:
    - generic [ref=e32]:
      - generic [ref=e33]: iphone 13 pro
      - generic [ref=e34]: $ 55000
      - generic [ref=e35]: "Quantity: 1"
      - list [ref=e37]:
        - listitem [ref=e38]: Apple phone
    - generic [ref=e41]:
      - generic [ref=e42]: Payment Method
      - generic [ref=e43]:
        - generic [ref=e44] [cursor=pointer]: Credit Card
        - generic [ref=e45] [cursor=pointer]: Paypal
        - generic [ref=e46] [cursor=pointer]: SEPA
        - generic [ref=e47] [cursor=pointer]: Invoice
      - generic [ref=e48]:
        - generic [ref=e49]:
          - generic [ref=e50]: Personal Information
          - generic [ref=e52]:
            - generic [ref=e54]:
              - generic [ref=e55]: Credit Card Number
              - textbox [ref=e56]: 4542 9931 9292 2293
            - generic [ref=e57]:
              - generic [ref=e58]:
                - generic [ref=e59]: Expiry Date
                - combobox [ref=e60]:
                  - option "01" [selected]
                  - option "02"
                  - option "03"
                  - option "04"
                  - option "05"
                  - option "06"
                  - option "07"
                  - option "08"
                  - option "09"
                  - option "10"
                  - option "11"
                  - option "12"
                - combobox [ref=e61]:
                  - option "01"
                  - option "02"
                  - option "03"
                  - option "04"
                  - option "05"
                  - option "06"
                  - option "07"
                  - option "08"
                  - option "09"
                  - option "10"
                  - option "11"
                  - option "12"
                  - option "13"
                  - option "14"
                  - option "15"
                  - option "16" [selected]
                  - option "17"
                  - option "18"
                  - option "19"
                  - option "20"
                  - option "21"
                  - option "22"
                  - option "23"
                  - option "24"
                  - option "25"
                  - option "26"
                  - option "27"
                  - option "28"
                  - option "29"
                  - option "30"
                  - option "31"
              - generic [ref=e62]:
                - generic [ref=e63]: CVV Code ?
                - textbox [ref=e64]
            - generic [ref=e66]:
              - generic [ref=e67]: Name on Card
              - textbox [ref=e68]
            - generic [ref=e69]:
              - generic [ref=e70]:
                - generic [ref=e71]: Apply Coupon
                - textbox [ref=e72]
              - button "Apply Coupon" [ref=e75] [cursor=pointer]
        - generic [ref=e76]:
          - generic [ref=e77]: Shipping Information
          - generic [ref=e79]:
            - generic [ref=e80]: jegow99556@flosek.com
            - textbox [ref=e81]: jegow99556@flosek.com
            - textbox "Select Country" [ref=e84]
            - generic [ref=e85]: Place Order
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export class checkoutPage {
  4  |     page: Page
  5  |     checkoutButton: Locator
  6  |     creditCardOption: Locator
  7  |     cardNumber: Locator
  8  |     expiryMonth: Locator
  9  |     expiryYear: Locator
  10 |     cvv: Locator
  11 |     cardholderName: Locator
  12 |     country: Locator
  13 |     placeOrderButton: Locator
  14 |     orderConfirmation: Locator
  15 | 
  16 |     constructor(page: Page) {
  17 |         this.page = page
  18 |         this.checkoutButton = this.page.getByRole('button', { name: /checkout/i })
  19 |         this.creditCardOption = this.page.getByText('Credit Card', { exact: true })
  20 |         this.cardNumber = this.page.locator('input[placeholder*="Credit Card Number"], input[name*="cardNumber"], input[formcontrolname*="cardNumber"]')
  21 |         this.expiryMonth = this.page.locator('select[name*="expiryMonth"], select[formcontrolname*="expiryMonth"]')
  22 |         this.expiryYear = this.page.locator('select[name*="expiryYear"], select[formcontrolname*="expiryYear"]')
  23 |         this.cvv = this.page.locator('input[placeholder*="CVV"], input[name*="cvv"], input[formcontrolname*="cvv"]')
  24 |         this.cardholderName = this.page.locator('input[placeholder*="Name on Card"], input[name*="nameOnCard"], input[formcontrolname*="nameOnCard"]')
  25 |         this.country = this.page.getByPlaceholder('Select Country')
  26 |         this.placeOrderButton = this.page.getByText('Place Order', { exact: true })
  27 |         this.orderConfirmation = this.page.getByText(/thankyou for the order/i)
  28 |     }
  29 | 
  30 |     async checkoutWithCard(details: {
  31 |         cardNumber: string
  32 |         expiryMonth: string
  33 |         expiryYear: string
  34 |         cvv: string
  35 |         cardholderName: string
  36 |         country: string
  37 |     }) {
  38 |         await this.checkoutButton.click()
  39 |         await this.creditCardOption.click()
> 40 |         await this.cardNumber.fill(details.cardNumber)
     |                               ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  41 |         await this.expiryMonth.selectOption(details.expiryMonth)
  42 |         await this.expiryYear.selectOption(details.expiryYear)
  43 |         await this.cvv.fill(details.cvv)
  44 |         await this.cardholderName.fill(details.cardholderName)
  45 |         await this.country.fill(details.country)
  46 |         await this.page.getByText(details.country, { exact: true }).last().click()
  47 |         await this.placeOrderButton.click()
  48 |     }
  49 | }
  50 | 
```