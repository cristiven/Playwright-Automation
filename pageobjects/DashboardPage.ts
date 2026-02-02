import { Page, Locator } from "@playwright/test";

export class DashboardPage {
    // Define selectors
    readonly userNameDisplay: Locator;
    readonly productCards: Locator;
    readonly cartButton: Locator;
    readonly productText: Locator;
    readonly orders: Locator;
    // Initialize the selectors using constructor
    // The constructor gets the page instance from the test
    constructor(page: Page) {
        // Initialize selectors
        this.userNameDisplay = page.locator('.user__name [type="text"]');
        this.productCards = page.locator('.card-body');
        this.productText = page.locator('.card-body b');
        this.cartButton = page.locator('[routerlink*="cart"]');
        this.orders = page.locator("button[routerlink*='myorders']"); 
    }
    async getUserNameText() {
        return await this.userNameDisplay.textContent();
    }
    async addProductToCart(productName: string) {
        // wait for product list to load
        await this.productText.first().waitFor();
        const items = await this.productText.allTextContents()
        console.log(items)

        const count = await this.productCards.count();
        for (let i = 0; i < count; i++) {
            const prodName = await this.productCards.nth(i).locator('b').textContent();
            if (prodName === productName) {
                await this.productCards.nth(i).locator("text=' Add To Cart'").click();
                break;
            }
        }       
    }
    async goToCart() {
        await this.cartButton.click();
    }
    async navigateToOrders() {
        await this.orders.click();
    }

}
// to make the class available in other files
module.exports = { DashboardPage };