Feature: Products tests

 Background:
    Given User navigates to the application

 Scenario Outline: Add to cart
   And User enter the username as "<username>"
   And user enter the password as "<password>"
   And user search for a "<book>"
   When user add the book to the cart
   Then the cart badge should get updated

 Examples:
   | username | password | book       |
   | user1    | pass1    | Book Title |