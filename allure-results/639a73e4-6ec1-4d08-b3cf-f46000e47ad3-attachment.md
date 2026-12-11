# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ai.spec.ts >> complete card payment for a product
- Location: tests\ai.spec.ts:9:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/thankyou for the order/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/thankyou for the order/i) with timeout 5000ms
  - waiting for getByText(/thankyou for the order/i)

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 1"
    - listitem:
      - button "Sign Out"
- text: "iphone 13 pro $ 55000 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: "4111111111111111"
- text: Expiry Date
- combobox:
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
  - option "12" [selected]
- combobox:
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
  - option "16"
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
  - option "30" [selected]
  - option "31"
- text: CVV Code ?
- textbox: "123"
- text: Name on Card
- textbox: Test User
- text: Apply Coupon
- textbox
- button "Apply Coupon"
- text: Shipping Information jegow99556@flosek.com
- textbox: jegow99556@flosek.com
- textbox "Select Country": India
- text: Place Order Please Enter Full Shipping Information
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test'
  2  | import { cardPage } from '../page/cardpage'
  3  | import { dashboardPage } from '../page/dashboardpage'
  4  | import { loginPage } from '../page/loginpage'
  5  | import { paymentPage } from '../page/paymentpage'
  6  | import loginData from '../testdata/login.json'
  7  | import paymentData from '../testdata/payment.json'
  8  | 
  9  | test('complete card payment for a product', async ({ page }) => {
  10 |     const login = new loginPage(page)
  11 |     const dashboard = new dashboardPage(page)
  12 |     const card = new cardPage(page)
  13 |     const payment = new paymentPage(page)
  14 | 
  15 |     await login.navigateToUrl(loginData.url)
  16 |     await login.loginIntoApplication(loginData.email, loginData.password)
  17 |     await expect(login.loginPageValidate).toBeVisible()
  18 | 
  19 |     await dashboard.searchProduct(paymentData.productName, ' Add To Cart')
  20 |     await expect(dashboard.addToCartMessage).toBeVisible()
  21 |     await dashboard.navigateToCart()
  22 | 
  23 |     await card.proceedToPayment()
  24 |     await payment.completePayment(paymentData)
> 25 |     await expect(payment.orderConfirmation).toBeVisible()
     |                                             ^ Error: expect(locator).toBeVisible() failed
  26 | })
```