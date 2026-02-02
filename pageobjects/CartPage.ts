import { Page, Locator, expect} from '@playwright/test';

export class CartPage {
    private readonly page: Page;
    // Define selectors
    private readonly cartItems: Locator;
    private readonly checkoutButton: Locator;
    private readonly listItems: Locator;
    // Initialize the selectors using constructor
    // The constructor gets the page instance from the test
    constructor(page: Page) {
        this.page = page;
        // Initialize selectors
        this.cartItems = page.locator('.cartSection h3');
        this.checkoutButton = page.locator("text='Checkout'");
        this.listItems = page.locator("div li");
    }
    async verifyProductIsDisplayed(productName:string) {
        //to wait until the page is loaded
        await this.listItems.first().waitFor();
        await expect(this.getProductLocatorByName(productName)).toBeVisible();
    }
    async proceedToCheckout() {
        await this.checkoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
    getProductLocatorByName(productName: string) {
        //return this.page.locator(`h3:has-text('${productName}')`);
        return this.page.locator("h3:has-text('" + productName + "')");
    }
}