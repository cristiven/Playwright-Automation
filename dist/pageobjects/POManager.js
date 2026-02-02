"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POManager = void 0;
const LoginPage_1 = require("./LoginPage");
const DashboardPage_1 = require("./DashboardPage");
const CartPage_1 = require("./CartPage");
const OrdersReviewPage_1 = require("./OrdersReviewPage");
const OrdersHistoryPage_1 = require("./OrdersHistoryPage");
class POManager {
    constructor(page) {
        // it's not necessary to initialize the page here
        this.page = page;
        // Initialize all page objects here
        this.loginPage = new LoginPage_1.LoginPage(page);
        this.dashboardPage = new DashboardPage_1.DashboardPage(page);
        this.cartPage = new CartPage_1.CartPage(page);
        this.ordersReviewPage = new OrdersReviewPage_1.OrdersReviewPage(page);
        this.ordersHistoryPage = new OrdersHistoryPage_1.OrdersHistoryPage(page);
    }
    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardPage;
    }
    getCartPage() {
        return this.cartPage;
    }
    getOrdersReviewPage() {
        return this.ordersReviewPage;
    }
    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }
}
exports.POManager = POManager;
