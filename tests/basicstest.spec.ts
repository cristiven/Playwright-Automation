import { test, expect } from '@playwright/test';
import { LogiPage } from './pageobject/LoginPage';


test('Browser context playwright test', async ({ browser }) => {
  
  // chrome - plugin / cookies   
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto("https://www.mercadolibre.com.co/")  
  
});

test('Page playwright test', async ({ page }) => {
  
  await page.goto("https://google.com/")
  console.log(await page.title())
  await expect(page).toHaveTitle("Google")  
  //await page.pause()
  
});

test('@Web Verify saucedemo login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    
    const loginPage = new LogiPage(page)
    await loginPage.loginWithCredentials('standard_user', 'secret_sauce')
    //await loginPage.verifySuccessfulLogin()
    const actualLogoName = await loginPage.appLogoText.innerText()
    expect(actualLogoName).toEqual('Swag Labs')

});

test.skip('Verify rahulshettyacademy login with invalid credentials', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    
    const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentials('standard_user', 'secret_sauce')
    console.log(await loginPage.alertText.textContent())
    await expect(loginPage.alertText).toContainText('Incorrect')

});

test('Verify rahulshettyacademy login with valid credentials', async ({ page }) => {

    const email = 'cristianrojot@gmail.com'
    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body")
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const cardTitles = page.locator(".card-body b")
    const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentials('cristianrojot@gmail.com', 'Student123')
    await page.waitForLoadState('domcontentloaded')
    await page.locator(".card-body b").first().waitFor()
    console.log(await cardTitles.first().textContent())
    console.log(await cardTitles.nth(1).textContent())
    //await expect(page.getByRole('link', {name: 'iphone 13 pro'})).toBeVisible()
    const items = await cardTitles.allTextContents()
    console.log(items)
    const count = await products.count()
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            // add to cart
            await products.nth(i).locator("text=' Add To Cart'").click()
            break
        }
    }
    await page.locator("[routerlink*='cart']").click()
    //to wait until the page is loaded
    await page.locator("div li").first().waitFor()
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()
    await page.locator("text='Checkout'").click()
    await page.locator("[placeholder*='Country']").type("col", {delay:100})
    const dropdown = page.locator(".ta-results")
    await dropdown.waitFor()
    const optionsCount = await dropdown.locator("button").count()
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent()
        if (text === " Colombia") {
            await dropdown.locator("button").nth(i).click()
            break
        }
    }

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
    await page.locator("text='Place Order'").click()
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(orderId)
    
    page.locator("button[routerlink*='myorders']").click()
    await page.locator("tbody tr").first().waitFor()

    const orderRows = page.locator("tbody tr")
    const orderCount = await orderRows.count()
    for (let i = 0; i < orderCount; ++i) {
        const rowOrderId = await orderRows.nth(i).locator("th").textContent()
        if (rowOrderId && orderId?.includes(rowOrderId)) {
            await orderRows.nth(i).locator("button").first().click()
            break
        }   
    }
    const orderIdDetails = await page.locator(".col-text").textContent()
    expect(orderId?.includes(orderIdDetails || '')).toBeTruthy()      

    //await page.pause()  

});

// Test with other locator methods
test('Verify rahulshettyacademy login with valid credentials 2', async ({ page }) => {

    const email = 'cristianrojot@gmail.com'
    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body")
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const cardTitles = page.locator(".card-body b")
    const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentials('cristianrojot@gmail.com', 'Student123')
    await page.waitForLoadState('domcontentloaded')
    await page.locator(".card-body b").first().waitFor()
    console.log(await cardTitles.first().textContent())
    console.log(await cardTitles.nth(1).textContent())
    //await expect(page.getByRole('link', {name: 'iphone 13 pro'})).toBeVisible()
    await page.locator(".card-body").filter({hasText:productName}).getByRole("button",{name:"Add to Cart" }).click()
    //await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click();
    /*const items = await cardTitles.allTextContents()
    console.log(items)
    const count = await products.count()
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            // add to cart
            await products.nth(i).locator("text=' Add To Cart'").click()
            break
        }
    }*/

    /*await page.locator("[routerlink*='cart']").click()*/
    await page.getByRole('listitem').getByRole('button', { name: 'Cart' }).click()
    
    //to wait until the page is loaded
    await page.locator("div li").first().waitFor()
    
    /*const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()*/
    await expect(page.getByText(productName)).toBeVisible()

    /*await page.locator("text='Checkout'").click()*/
    await page.getByRole('button', { name: 'Checkout' }).click()


    /*await page.locator("[placeholder*='Country']").type("col", {delay:100})*/
    await page.getByPlaceholder('Select Country').pressSequentially("col", { delay: 100 })

    /*const dropdown = page.locator(".ta-results")
    await dropdown.waitFor()
    const optionsCount = await dropdown.locator("button").count()
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent()
        if (text === " Colombia") {
            await dropdown.locator("button").nth(i).click()
            break
        }
    }*/
    await page.getByRole('button', { name: 'Colombia' }).click()
    

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)

    /*await page.locator("text='Place Order'").click()*/
    await page.getByText('Place Order').click()

    /*await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")*/
    await expect(page.getByText('Thankyou for the order.')).toBeVisible()

    /*const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(orderId)
    
    page.locator("button[routerlink*='myorders']").click()
    await page.locator("tbody tr").first().waitFor()

    const orderRows = page.locator("tbody tr")
    const orderCount = await orderRows.count()
    for (let i = 0; i < orderCount; ++i) {
        const rowOrderId = await orderRows.nth(i).locator("th").textContent()
        if (rowOrderId && orderId?.includes(rowOrderId)) {
            await orderRows.nth(i).locator("button").first().click()
            break
        }   
    }
    const orderIdDetails = await page.locator(".col-text").textContent()
    expect(orderId?.includes(orderIdDetails || '')).toBeTruthy()*/
          

    //await page.pause()  

});

test('Verify rahulshettyacademy login and select the dropdown option', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const cardTitles = page.locator(".card-body a")
    
    const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentialsAndDropdownCheckboxSelector('rahulshettyacademy', 'learning', 'consult')
    await page.pause()
    

});

test('Handling Child window & Tabs', async ({ browser }) => { 
    //create new section/context
    const context = await browser.newContext()
    //create new page to open the original  (base page)
    const page = await context.newPage()

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    
    const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentialsAndDropdownCheckboxSelector('rahulshettyacademy', 'learning', 'consult')
    const link = loginPage.documentLink
    const mentorEmail = loginPage.mentorEmailText
    //we need wait until these two operations (click and context) are completed before proceed next step, does why we need use promise 
    //to set of steps needs to be parallely, go and wait until these steps are successfully accomplished
    //newPage is the child page which is getting opened after clicking on the link

    const [newPage/*, newPage2: we can create more object if exist more than one page*/]= await Promise.all(
    //this method is to listen whether any page is getting opened in the background and page2 have a knowledge 
    //about the child page what it has opened and waits for pages to open in the background 
    [
        context.waitForEvent('page'),
        link.click(),
    ])

    const newLoginPage = new LogiPage(newPage)
    const text = await newLoginPage.mentorEmailText.textContent()
    let domain = ''
    if (text) {
        const arrayText = text.split("@")
        domain = arrayText[1].split(" ")[0]
        console.log(domain)
    }
    await loginPage.usernameRahulshettyTextbox.fill(domain)
    //await newPage.pause()
    console.log(await loginPage.usernameRahulshettyTextbox.textContent())
    //console.log(await loginPage.usernameRahulshettyTextbox.inputValue())


});

test('Handling Child window & Tabs by CodeGen', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('user');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('pass');
  await page.locator('span').nth(4).click();
  await page.getByRole('button', { name: 'Okay' }).click();
  await page.getByRole('checkbox', { name: 'I Agree to the terms and' }).check();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Free Access to InterviewQues/' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'NEW All Access plan' }).click();
  await page.locator('span').nth(2).click();
});