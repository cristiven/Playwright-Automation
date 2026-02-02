import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
    // Define selectors
    private page: Page;
    readonly usernameTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly logInButton: Locator;
    // Initialize the selectors using constructor
    // The constructor gets the page instance from the test
    constructor(page: Page) {
        // Initialize selectors
        this.page = page;
        this.usernameTextbox = page.locator('#userEmail')
        this.passwordTextbox = page.locator('#userPassword')
        this.logInButton = page.locator('#login')
    }
    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(username: string, password: string) {
        await this.usernameTextbox.fill(username)
        await this.passwordTextbox.fill(password)
        await this.logInButton.click()
        await this.page.waitForLoadState('domcontentloaded')
    }   
      
}


