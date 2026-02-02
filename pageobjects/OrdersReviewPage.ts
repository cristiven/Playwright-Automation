import { expect, Locator, Page } from "@playwright/test";

export class OrdersReviewPage {
    // Define selectors using Locator objects
    readonly placeOrderButton: Locator;
    private readonly page: Page;
    readonly country: Locator;
    readonly dropdown: Locator;
    readonly emailInput: Locator;
    readonly orderConformationText: Locator;
    readonly orderIDText: Locator;


    // Constructor to initialize the selectors
    constructor(page: Page) {
        this.page = page;
        this.placeOrderButton = page.locator('.action__submit');
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailInput = page.locator(".user__name [type='text']").first();
        this.orderConformationText = page.locator(".hero-primary");
        this.orderIDText = page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searhchCountryAndSelect(countryCode: string, countryName: string) { 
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

    async verifyEmailInOrderReview(expectedEmail: string) {
        await expect(this.emailInput).toHaveText(expectedEmail);
    }

    // Method to click on the Place Order button
    async submitAndGetOrderId() {
        await this.placeOrderButton.click();
        await expect(this.orderConformationText).toHaveText("Thankyou for the order.");
        return await this.orderIDText.textContent();
    }
}