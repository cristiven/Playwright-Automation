"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartPage = void 0;
const test_1 = require("@playwright/test");
class CartPage {
    // Initialize the selectors using constructor
    // The constructor gets the page instance from the test
    constructor(page) {
        this.page = page;
        // Initialize selectors
        this.cartItems = page.locator('.cartSection h3');
        this.checkoutButton = page.locator("text='Checkout'");
        this.listItems = page.locator("div li");
    }
    async verifyProductIsDisplayed(productName) {
        //to wait until the page is loaded
        await this.listItems.first().waitFor();
        await (0, test_1.expect)(this.getProductLocatorByName(productName)).toBeVisible();
    }
    async proceedToCheckout() {
        await this.checkoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
    getProductLocatorByName(productName) {
        //return this.page.locator(`h3:has-text('${productName}')`);
        return this.page.locator("h3:has-text('" + productName + "')");
    }
}
exports.CartPage = CartPage;
