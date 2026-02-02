import { test, expect } from '@playwright/test';
import { LogiPage } from './pageobject/LoginPage';
import { LoginPage } from '../pageobjects/LoginPage';
import { DashboardPage } from '../pageobjects/DashboardPage';
import { POManager } from '../pageobjects/POManager';
import { customtest } from '../utils/testbase';
//import testData from '../utils/placeordersTestData.json' it will give you a one object with all data
//stringify and parse are used to avoid issues with importing JSON directly
//strnigify converts the JSON object to a string and parse converts it back to a JSON object
const testData = JSON.parse(JSON.stringify(require('../utils/placeordersTestData.json')));   

for(const data of testData) {
    test(`Verify rahulshettyacademy login with valid credentials - ${data.username} - ${data.productName}`, async ({ page }) => {

        /*const userName = testData.username
        const password = 'Student123'
        const productName = 'ADIDAS ORIGINAL'*/

        //const products = page.locator(".card-body")
        //await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
        //const cardTitles = page.locator(".card-body b")
        const poManager = new POManager(page)
        const loginPage = poManager.getLoginPage()
        await loginPage.goTo()
        await loginPage.validLogin(data.username, data.password)
        //await loginPage.rahulshettyacademyLoginWithCredentials('cristianrojot@gmail.com', 'Student123')
        //await page.waitForLoadState('domcontentloaded')
        
        //await page.locator(".card-body b").first().waitFor()
        //console.log(await cardTitles.first().textContent())
        //console.log(await cardTitles.nth(1).textContent())
        //await expect(page.getByRole('link', {name: 'iphone 13 pro'})).toBeVisible()
        const dashboardPage = poManager.getDashboardPage()
        await dashboardPage.addProductToCart(data.productName)
        await dashboardPage.goToCart()
        
        /*const items = await cardTitles.allTextContents()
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
        //to wait until the page is loaded*/
        /*await page.locator("div li").first().waitFor()
        const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible()
        expect(bool).toBeTruthy()*/
        /*await page.locator("text='Checkout'").click()*/
        const cartPage = poManager.getCartPage()
        await cartPage.verifyProductIsDisplayed(data.productName)
        await cartPage.proceedToCheckout()

        /*await page.locator("[placeholder*='Country']").type("col", {delay:100})
        const dropdown = page.locator(".ta-results")
        await dropdown.waitFor()
        const optionsCount = await dropdown.locator("button").count()
        for (let i = 0; i < optionsCount; ++i) {
            const text = await dropdown.locator("button").nth(i).textContent()
            if (text === " Colombia") {
                await dropdown.locator("button").nth(i).click()
                break
            }
        }*/
        const ordersReviewPage = poManager.getOrdersReviewPage()
        await ordersReviewPage.searhchCountryAndSelect("col", "Colombia")

        /*await expect(page.locator(".user__name [type='text']").first()).toHaveText(userName)
        await page.locator("text='Place Order'").click()
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
        const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
        console.log(orderId)*/
        await ordersReviewPage.verifyEmailInOrderReview(data.username)
        const orderId = await ordersReviewPage.submitAndGetOrderId()
        console.log(orderId)

        //await page.locator("button[routerlink*='myorders']").click()
        await dashboardPage.navigateToOrders()
        
        /*await page.locator("tbody tr").first().waitFor()
        const orderRows = page.locator("tbody tr")
        const orderCount = await orderRows.count()
        for (let i = 0; i < orderCount; ++i) {
            const rowOrderId = await orderRows.nth(i).locator("th").textContent()
            if (rowOrderId && orderId?.includes(rowOrderId)) {
                await orderRows.nth(i).locator("button").first().click()
                break
            }   
        }*/
        const ordersHistoryPage = poManager.getOrdersHistoryPage()
        await ordersHistoryPage.searchOrderAndSelect(orderId || '') 

        /*const orderIdDetails = await page.locator(".col-text").textContent()
        expect(orderId?.includes(orderIdDetails || '')).toBeTruthy()*/      
        expect(orderId?.includes(await ordersHistoryPage.getOrderCount() || '')).toBeTruthy()
        //await page.pause()  

    });
}

customtest('Verify rahulshettyacademy login with custom test data', async ({ page, testDataForOrder }) => {

    const poManager = new POManager(page)
    const loginPage = poManager.getLoginPage()
    await loginPage.goTo()
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password)
});


