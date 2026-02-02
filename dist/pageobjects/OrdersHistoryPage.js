"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersHistoryPage = void 0;
class OrdersHistoryPage {
    // Constructor to initialize the selectors
    constructor(page) {
        this.page = page;
        this.ordersTable = page.locator("tbody");
        this.orderRows = this.ordersTable.locator("tr");
        this.orderIdDetails = page.locator(".col-text");
    }
    async searchOrderAndSelect(orderId) {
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
exports.OrdersHistoryPage = OrdersHistoryPage;
