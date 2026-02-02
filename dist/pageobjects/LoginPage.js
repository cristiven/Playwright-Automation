"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPage = void 0;
class LoginPage {
    // Initialize the selectors using constructor
    // The constructor gets the page instance from the test
    constructor(page) {
        // Initialize selectors
        this.page = page;
        this.usernameTextbox = page.locator('#userEmail');
        this.passwordTextbox = page.locator('#userPassword');
        this.logInButton = page.locator('#login');
    }
    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async validLogin(username, password) {
        await this.usernameTextbox.fill(username);
        await this.passwordTextbox.fill(password);
        await this.logInButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
exports.LoginPage = LoginPage;
