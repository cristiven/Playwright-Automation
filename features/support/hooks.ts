import { chromium } from '@playwright/test';
import { POManager } from '../../pageobjects/POManager';
import {Before, After, BeforeStep, AfterStep, Status} from '@cucumber/cucumber';



Before(async function () {
    // Write code here that turns the phrase above into concrete actions
    //chromium import added above
    //launch the browser
    //browser instance should be created inside the step definition to avoid issues with parallel execution
    console.log("HOOK EXECUTED - BEFORE");
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    //store the page in the world context to be used in other steps
    this.poManager = new POManager(this.page);
  
});

After({tags: "@Validations"},async function () {
    // Write code here that turns the phrase above into concrete actions
    //close the browser
    await this.poManager.page.context().browser()?.close();
    console.log("Browser closed");
});

BeforeStep(async function () {
    // Write code here that turns the phrase above into concrete actions
    console.log("HOOK EXECUTED - BEFORE STEP");
});

AfterStep(async function ({result}) {
    // Write code here that turns the phrase above into concrete actions
    console.log("HOOK EXECUTED - AFTER STEP");
    if (result.status === Status.FAILED) {
        console.log("Step failed");
        await this.page.screenshot({ path:'screenshot1.png', fullPage: true });
    }
});