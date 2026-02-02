import { test, expect } from '@playwright/test';  


//test.describe.configure({ mode: 'parallel'})
test.describe.configure({ mode: 'serial'})
test('Popup validations', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("http://google.com");
    //Navigate with back and forward
    //await page.goBack();
    //await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //Handling alert popups
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    //await page.on('dialog', dialog => console.log(dialog.message()));
    //await page.on('dialog', dialog => dialog.dismiss());
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    
    
    console.log(textCheck?.split(" ")[1]);

});

test('Screnshop & Visual comparision', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({ path: 'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: 'screenshot.png' });
    await expect(page.locator("#displayed-text")).toBeHidden();
});

// screenshot  - store -> screenshot 
test('Visual test', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    //verify visual of the landing page with stored screenshot
    //compare current screenshot with stored screenshot
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});