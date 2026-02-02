import {test, expect, request} from '@playwright/test';
import { APIUtils } from '../utils/APIUtils';

// Define the login payload to be used in the tests
const loginPayload = {
    userEmail: "cristianrojot@gmail.com",
    userPassword: "Student123"
};
const orderPayload = {
    orders:[{country:"Argentina", productOrderedId:"6960eae1c941646b7a8b3ed3"}]
}
let token: string;
let orderId: string;
let response: { token: string; orderId: string };
const fakePayLoadOrders = {data:[], message:"No Orders"};


test.beforeAll(async () => {
    
    // Create a new API request context
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload)
    response =  await apiUtils.createOrder(orderPayload)
    
    
    /*// Login API
    // Send a POST request to the login endpoint with the login payload
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
        data: loginPayload
    })
    // Ensure the login was successful
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    // Extract the token from the response body
    token = loginResponseJson.token;
    console.log("Token received: " + token);*/

    /*// Create order API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
        data: orderPayload,
        headers:{
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    }) 
    //convert to json
    const orderResponseJson = await orderResponse.json()
    console.log(orderResponseJson)
    //order[0] to get the order id in the json
    orderId = orderResponseJson.orders[0];*/
});

test('@API Place de Order', async ({ page }) => {

    
    //Execute javascript to store in the cookie when the page is navigated 
    //Value: value the will be stored in the local storage
    // route: when receive your url route to thw way that want
    //how want to route 
    await page.addInitScript(value =>{
        //code to insert the item in the local storage
        // key: 'token'
        // value: token
        window.localStorage.setItem('token', value);
    //}, token);
    }, response.token);

    const email = 'cristianrojot@gmail.com'
    const productName = 'ZARA COAT 3'
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const products = page.locator(".card-body")
    const cardTitles = page.locator(".card-body b")
    //route: when receive your url route to thw way that want
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    //how want to route
    //intercepting response - APi response->{playwright fakeresponse}->browser->render data on front end and fetch the response
    // and manipulate the response before it reaches the browser
    async route=>
    {
        //intercepting response - APi response->{playwright fakeresponse}->browser->render data on front end and fetch the response
        const response = await page.request.fetch(route.request())
        let body = JSON.stringify(fakePayLoadOrders);
        route.fulfill(
            {
                response,
                body,
            }
        )
    });
    
    /*const loginPage = new LogiPage(page)
    await loginPage.rahulshettyacademyLoginWithCredentials('cristianrojot@gmail.com', 'Student123')*/
    //await page.waitForLoadState('domcontentloaded')
    
    //await page.locator(".card-body b").first().waitFor()
    //console.log(await cardTitles.first().textContent())
    //console.log(await cardTitles.nth(1).textContent())
    //await expect(page.getByRole('link', {name: 'iphone 13 pro'})).toBeVisible()
    //const items = await cardTitles.allTextContents()
    //console.log(items)
    
    /* 
    //Add to Card
    const count = await products.count()
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            // add to cart
            await products.nth(i).locator("text=' Add To Cart'").click()
            break
        }
    }*/

    //Order
    //await page.locator("[routerlink*='cart']").click()
    //to wait until the page is loaded
    //await page.locator("div li").first().waitFor()
    /*const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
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
    console.log(orderId)*/
    
    page.locator("button[routerlink*='myorders']").click()
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent());
    //await page.locator("tbody tr").first().waitFor()

    /*const orderRows = page.locator("tbody tr")
    const orderCount = await orderRows.count()
    for (let i = 0; i < orderCount; ++i) {
        const rowOrderId = await orderRows.nth(i).locator("th").textContent()
        //if (rowOrderId && orderId?.includes(rowOrderId)) {
        if (rowOrderId && response.orderId?.includes(rowOrderId)) {    
            await orderRows.nth(i).locator("button").first().click()
            break
        }   
    }
    const orderIdDetails = await page.locator(".col-text").textContent()
    //await page.pause()
    expect(response.orderId?.includes(orderIdDetails || '')).toBeTruthy()*/
    //await page.pause();     

});