"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const test_1 = require("@playwright/test");
(0, cucumber_1.Given)('User is logged in to the ecommerce site with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    //chromium import added above
    //launch the browser
    //browser instance should be created inside the step definition to avoid issues with parallel execution
    /*const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    //store the page in the world context to be used in other steps
    this.poManager = new POManager(this.page);*/
    //const products = this.page.locator(".card-body b");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);
});
(0, cucumber_1.When)('User adds {string} to the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.addProductToCart(productName);
    await this.dashboardPage.goToCart();
});
(0, cucumber_1.Then)('Verify {string} is displayed in the cart', { timeout: 30 * 1000 }, async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(productName);
    await cartPage.proceedToCheckout();
});
(0, cucumber_1.When)('User enters valid details and proce the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searhchCountryAndSelect("col", "Colombia");
    //await ordersReviewPage.verifyEmailInOrderReview(data.username)
    this.orderId = await ordersReviewPage.submitAndGetOrderId();
    console.log(this.orderId);
});
(0, cucumber_1.Then)('Verify the order is placed successfully in the orderHistory with a confirmation message', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId || '');
    (0, test_1.expect)(this.orderId?.includes(await ordersHistoryPage.getOrderCount() || '')).toBeTruthy();
});
(0, cucumber_1.Given)('User is logged in to the ecommerce2 site with {string} and {string}', { timeout: 30 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    const userName = this.page.locator("#username");
    const signIn = this.page.locator("#signInBtn");
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await this.page.title());
    await userName.type(username);
    await this.page.locator("[type='password']").type(password);
    await signIn.click();
});
(0, cucumber_1.Then)('Verify error message is displayed', { timeout: 30 * 1000 }, async function () {
    // Write code here that turns the phrase above into concrete actions
    //console.log(await this.page.getByRole("heading", { name: "Shop Name" }).textContent());
    //await expect(this.page.getByRole("heading", { name: "Shop Name" })).toContainText('Shop Name');
    console.log(await this.page.locator('[style*=\'block\']').textContent());
    await (0, test_1.expect)(this.page.locator('[style*=\'block\']')).toContainText('Incorrect');
});
