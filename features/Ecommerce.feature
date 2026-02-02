Feature: Ecommerce validations
    @Regression
    Scenario: Place an order for a product
        Given User is logged in to the ecommerce site with "cristianrojot@gmail.com" and "Student123"
        When User adds "ADIDAS ORIGINAL" to the cart
        Then Verify "ADIDAS ORIGINAL4" is displayed in the cart
        When User enters valid details and proce the order
        Then Verify the order is placed successfully in the orderHistory with a confirmation message

    @Validations
    Scenario Outline: Place the order
        Given User is logged in to the ecommerce2 site with "<username>" and "<password>"
        Then Verify error message is displayed
        
        Examples:
          | username                | password    | 
          | anshika@gmail.com       | Iamking@000 | 
          | hello@123.com           | Iamhello@12 |     
        