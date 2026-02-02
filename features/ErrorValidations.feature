Feature: Error validations
    @Validations
    Scenario Outline: Place the order
        Given User is logged in to the ecommerce2 site with "<username>" and "<password>"
        Then Verify error message is displayed
        
        Examples:
          | username                | password    | 
          | anshika@gmail.com       | Iamking@000 | 
          | hello@123.com           | Iamhello@12 | 
          
          
        