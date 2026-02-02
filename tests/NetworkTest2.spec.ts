import { test, expect } from '@playwright/test';
import { LogiPage } from './pageobject/LoginPage';

test('@API Security test request intercept', async ({ page }) => {
    // login and reach orders page

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator("#userEmail").fill("cristianrojot@gmail.com")
    await page.locator("#userPassword").type("Student123")
    await page.locator("[value='Login']").click()
    await page.waitForLoadState('domcontentloaded')
    await page.waitForURL('**/client/#/dashboard/dash');

    page.locator("button[routerlink*='myorders']").click()
    await page.locator("tbody tr").first().waitFor()

    // Mocking the order details api call to always show details of a specific order
    // regardless of which order's "View" button is clicked
    //intercept the request and modify the url to a specific order id
    //when the request is made to get order details
    //intercepting request - browser->playwright->fake response->browser->render data on front end
    //it's a way to manipulate the request before it reaches the server and security testing
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", route => route.continue({
        url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=64ceb0487244490f9597ef94'
    }));
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");


});

test('@API Verify rahulshettyacademy login and block resources', async ({ page }) => {
    // Block CSS and images to speed up the test
    //page.route("**/*.css", route => route.abort());
    // Block images and CSS to speed up the test
    //page.route("**/*.{jpg,png.jpeg}", route => route.abort());
    //page.route("**/*.png", route => route.abort());
    
    // Log all requests and responses to the console for debugging purposes
    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url() + " " + response.status()));
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')

    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("#password").fill("Learning@830$3mK2")
    await page.locator("#signInBtn").click()    
    
    // const loginPage = new LogiPage(page)
    // await loginPage.rahulshettyacademyLoginWithCredentials('standard_user', 'secret_sauce')
    // console.log(await loginPage.alertText.textContent())
    // await expect(loginPage.alertText).toContainText('Incorrect')
    await page.waitForLoadState('networkidle');

});