import { Page, Locator } from "@playwright/test";

export class OrdersHistoryPage {
    // Define selectors
    readonly page: Page;
    readonly ordersTable: Locator;
    readonly orderRows: Locator;
    readonly orderIdDetails: Locator;
    // Constructor to initialize the selectors
    constructor(page: Page) {
        this.page = page;
        this.ordersTable = page.locator("tbody");
        this.orderRows = this.ordersTable.locator("tr");
        this.orderIdDetails = page.locator(".col-text");
    }
    async searchOrderAndSelect(orderId: string) {
        await this.ordersTable.waitFor(); 
        const rowsCount = await this.orderRows.count();
        for (let i = 0; i < rowsCount; ++i) {
            const rowOrderId = await this.orderRows.nth(i).locator("th").textContent();
            if (rowOrderId !== null && orderId.includes(rowOrderId)) {
                await this.orderRows.nth(i).locator("button").first().click();
                break;
            }
        }
    }

    async getOrderCount() {
        return await this.orderIdDetails.textContent();
    }
}