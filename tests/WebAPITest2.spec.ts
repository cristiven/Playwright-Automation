import { test, expect, BrowserContext } from '@playwright/test';
import { LogiPage } from './pageobject/LoginPage';

let webContext:BrowserContext;

test.beforeAll(async({browser})=>
{   
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator("#userEmail").fill("cristianrojot@gmail.com")
    await page.locator("#userPassword").type("Student123")
    await page.locator("[value='Login']").click()
    await page.waitForLoadState('domcontentloaded')
    await page.waitForURL('**/client/#/dashboard/dash');
    const cookies = await context.cookies(); console.log(cookies);
    //return storage stage for this browser context, contains current cookies and local storage snapshot
    //and it will create a state file
    await context.storageState({path: 'state.json'})
    // create new browser with the existing storageStage
    webContext = await browser.newContext({storageState:'state.json'})
});



test('Verify rahulshettyacademy login', async () => {


    const email = 'cristianrojot@gmail.com'
    const productName = 'ZARA COAT 3'
    const page = await webContext.newPage()
    const products = page.locator(".card-body")

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const cardTitles = page.locator(".card-body b")
    //const loginPage = new LogiPage(page)
    //await loginPage.rahulshettyacademyLoginWithCredentials('cristianrojot@gmail.com', 'Student123')
    //await page.waitForLoadState('domcontentloaded')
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

test('Verify rahulshettyacademy login2', async () => {


    const email = 'cristianrojot@gmail.com'
    const productName = 'ZARA COAT 3'
    const page = await webContext.newPage()
    const products = page.locator(".card-body")

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const cardTitles = page.locator(".card-body b")
    const items = await cardTitles.allTextContents()
    console.log(items)
});