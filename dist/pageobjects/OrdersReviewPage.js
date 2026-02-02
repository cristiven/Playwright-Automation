"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersReviewPage = void 0;
const test_1 = require("@playwright/test");
class OrdersReviewPage {
    // Constructor to initialize the selectors
    constructor(page) {
        this.page = page;
        this.placeOrderButton = page.locator('.action__submit');
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailInput = page.locator(".user__name [type='text']").first();
        this.orderConformationText = page.locator(".hero-primary");
        this.orderIDText = page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searhchCountryAndSelect(countryCode, countryName) {
        await this.country.pressSequentially(countryCode, { delay: 100 });
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; i++) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text?.trim() === countryName) {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }
    async verifyEmailInOrderReview(expectedEmail) {
        await (0, test_1.expect)(this.emailInput).toHaveText(expectedEmail);
    }
    // Method to click on the Place Order button
    async submitAndGetOrderId() {
        await this.placeOrderButton.click();
        await (0, test_1.expect)(this.orderConformationText).toHaveText("Thankyou for the order.");
        return await this.orderIDText.textContent();
    }
}
exports.OrdersReviewPage = OrdersReviewPage;
