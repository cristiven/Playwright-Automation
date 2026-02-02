import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
import { Page } from "@playwright/test";
import { CartPage } from "./CartPage";
import { OrdersReviewPage } from "./OrdersReviewPage";
import { OrdersHistoryPage } from "./OrdersHistoryPage";


export class POManager {
    //it's not necessary to initialize all page objects here
    private page: Page;
    private loginPage: LoginPage;
    private dashboardPage: DashboardPage;
    private cartPage: CartPage;
    private ordersReviewPage: OrdersReviewPage;
    private ordersHistoryPage: OrdersHistoryPage;


    constructor(page: Page) {
        // it's not necessary to initialize the page here
        this.page = page;
        // Initialize all page objects here
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.ordersReviewPage = new OrdersReviewPage(page);
        this.ordersHistoryPage = new OrdersHistoryPage(page);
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

