Feature: User Authentication tests

Background:
Given User navigates to the application
And User click on the login link

Scenario:Login should be success
And User enters the username as "ortoni"
And User enter the password as "pass234"
When User click on the login button
Then login should be success

Scenario:Login should not be success
And User enters the username as "aavani"
And User enter the password as "aav452"
When User click on the login button
But login should fail
