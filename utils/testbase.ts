import base from '@playwright/test';

// Extend the base test to include test data
// for placing an order
// This allows us to use the test data in our tests
// by accessing test.testDataForOrder
// example: test.testDataForOrder.username
//          test.testDataForOrder.password
//          test.testDataForOrder.productName
// This helps in keeping the test data separate from the test logic
// and makes it easier to manage and update the test data
// without changing the test code itself.

// It also allows for reusability of the test data across multiple tests
// and improves the readability of the test code.

// The test data can be easily modified to test different scenarios
// by simply changing the values in this extension.

// we need to export this so that it can be used in other files
interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}


export const customtest = base.extend<{ testDataForOrder: TestDataForOrder }>({
    testDataForOrder: {
        username: 'cristianrojot@gmail.com',
        password: 'Student123',
        productName: 'ADIDAS ORIGINAL'
    }
});