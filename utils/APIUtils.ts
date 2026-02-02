
import { APIRequestContext } from "@playwright/test";

export class APIUtils {

    private apiContext;
    private loginPayload;

    constructor(apiContext:APIRequestContext,loginPayload: Record<string, string>) {
        this.apiContext = apiContext; 
        this.loginPayload = loginPayload;

    }

    async getToken(){
        //let token: string;
        // Login API
        // Send a POST request to the login endpoint with the login payload
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
        {
            data: this.loginPayload
        })
        // Ensure the login was successful
        //expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        // Extract the token from the response body
        const token = loginResponseJson.token;
        console.log("Token received: " + token);
        return token;
    }

    async createOrder(orderPayload:Record<string, any>){
        //let orderId: string;
        // create a object it's a javascript object
        let response : { token:string; orderId:string} ={
            token: '',
            orderId: ''
        };
        response.token = await this.getToken();
        //const token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
            data: orderPayload,
            headers:{
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        }) 
        //convert to json
        const orderResponseJson = await orderResponse.json()
        console.log(orderResponseJson)
        //order[0] to get the order id in the json
        const orderId = orderResponseJson.orders[0];
        //assign the property
        response.orderId = orderId;
        // return orderId and token
        return response;
    }

}