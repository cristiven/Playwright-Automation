"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const POManager_1 = require("../../pageobjects/POManager");
const cucumber_1 = require("@cucumber/cucumber");
(0, cucumber_1.Before)(async function () {
    // Write code here that turns the phrase above into concrete actions
    //chromium import added above
    //launch the browser
    //browser instance should be created inside the step definition to avoid issues with parallel execution
    console.log("HOOK EXECUTED - BEFORE");
    const browser = await test_1.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    //store the page in the world context to be used in other steps
    this.poManager = new POManager_1.POManager(this.page);
});
(0, cucumber_1.After)({ tags: "@Validations" }, async function () {
    // Write code here that turns the phrase above into concrete actions
    //close the browser
    await this.poManager.page.context().browser()?.close();
    console.log("Browser closed");
});
(0, cucumber_1.BeforeStep)(async function () {
    // Write code here that turns the phrase above into concrete actions
    console.log("HOOK EXECUTED - BEFORE STEP");
});
(0, cucumber_1.AfterStep)(async function ({ result }) {
    // Write code here that turns the phrase above into concrete actions
    console.log("HOOK EXECUTED - AFTER STEP");
    if (result.status === cucumber_1.Status.FAILED) {
        console.log("Step failed");
        await this.page.screenshot({ path: 'screenshot1.png', fullPage: true });
    }
});
