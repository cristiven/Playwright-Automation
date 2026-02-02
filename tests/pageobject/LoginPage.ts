import { expect, Locator, Page } from "@playwright/test";

export class LogiPage {

    private readonly usernameTextbox: Locator
    private readonly passwordTextbox: Locator
    private readonly loginButton: Locator
    public readonly appLogoText: Locator
    public readonly usernameRahulshettyTextbox: Locator
    private readonly passwordRahulshettyTextbox: Locator
    private readonly signInButton: Locator
    public readonly alertText: Locator
    private readonly dropdownSelector: Locator
    private readonly rolCheckbox: Locator
    private readonly okayButton: Locator
    private readonly termsCheckbox: Locator
    public readonly documentLink: Locator
    public readonly mentorEmailText: Locator
    public readonly usernameRahulshettyAcademyTextbox: Locator
    public readonly passwordRahulshettyAcademyTextbox: Locator
    private readonly logInButton: Locator




    constructor(page: Page){
        this.usernameTextbox = page.getByRole('textbox', {name: 'Username'})
        this.passwordTextbox = page.getByRole('textbox', {name: 'Password'})
        this.loginButton = page.getByRole('button', {name: 'Login' })
        this.appLogoText = page.locator('.app_logo')
        this.usernameRahulshettyTextbox = page.getByRole('textbox', {name: 'Username:'})
        this.passwordRahulshettyTextbox = page.getByRole('textbox', {name: 'Password:'})
        this.signInButton = page.getByRole('button', {name: 'Sign In'})
        this.alertText = page.locator('[style*=\'block\']')
        this.dropdownSelector = page.locator('select.form-control')
        this.rolCheckbox = page.locator('.radiotextsty')
        this.okayButton = page.locator('#okayBtn')
        this.termsCheckbox = page.locator('#terms')
        this.documentLink = page.locator("[href*='documents-request']")
        this.mentorEmailText = page.locator('p.im-para.red')
        this.usernameRahulshettyAcademyTextbox = page.locator('#userEmail')
        this.passwordRahulshettyAcademyTextbox = page.locator('#userPassword')
        this.logInButton = page.locator('#login')
    }

    async loginWithCredentials(username:string, password:string) {
        await this.usernameTextbox.fill(username)
        await this.passwordTextbox.fill(password)
        await this.loginButton.click()
    }

    async verifySuccessfulLogin() {
        const actualLogoName = await this.appLogoText.innerText()
        await expect(actualLogoName).toEqual('Swag Labs')
        //await expect(this.appLogoText.innerText()).toEqual('Swag Labs')
    }

    async rahulshettyacademyLoginWithCredentials(username:string, password:string) {
        await this.usernameRahulshettyAcademyTextbox.fill(username)
        await this.passwordRahulshettyAcademyTextbox.fill(password)
        await this.logInButton.click()
    }

    async rahulshettyacademyLoginWithCredentialsAndDropdownCheckboxSelector(username:string, password:string, userrol:string) {
        //await this.usernameRahulshettyTextbox.fill(username)
        await this.passwordRahulshettyTextbox.fill(password)
        await this.dropdownSelector.selectOption(userrol)
        await this.rolCheckbox.last().click()
        await this.okayButton.click()
        console.log(await this.rolCheckbox.last().isChecked())
        await expect(this.rolCheckbox.last()).toBeChecked()
        await this.termsCheckbox.click()
        console.log('Terms1: ' + await this.termsCheckbox.isChecked())
        await expect(this.termsCheckbox).toBeChecked()
        await this.termsCheckbox.click()
        console.log('Terms2: ' + await this.termsCheckbox.isChecked())
        expect(await this.termsCheckbox.isChecked()).toBeFalsy()

        await expect(this.documentLink).toHaveAttribute('class','blinkingText')
       
       
        //await this.signInButton.click()
    }

}