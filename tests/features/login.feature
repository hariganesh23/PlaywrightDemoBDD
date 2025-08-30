Feature: Login Functionality

  Scenario: Successful Login
    Given I navigate to the login page
    When I enter credentials username as "standard_user" and password as "secret_sauce"
    And I click the login button
    Then I should be redirected to the home page

  Scenario: Unsuccessful Login
    Given I navigate to the login page
    When I enter credentials username as "test" and password as "test"
    And I click the login button
    Then I should see an error message
