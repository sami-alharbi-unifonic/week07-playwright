Feature: Authentication
  As a shopper
  I want to log in and out of Swag Labs
  So that I can use my account

  Scenario: Standard user can log in
    Given I am on the login page
    When I log in with the standard user
    Then I see the Products page
    And I see the product list

  Scenario Outline: Invalid login is rejected
    Given I am on the login page
    When I log in with <credentials>
    Then I see the error "<error>"
    And I am still on the login page

    Examples:
      | credentials                              | error                                                                     |
      | the locked out user                      | Epic sadface: Sorry, this user has been locked out.                       |
      | the standard user and a wrong password   | Epic sadface: Username and password do not match any user in this service |
      | an unknown user                          | Epic sadface: Username and password do not match any user in this service |
      | an empty username and a correct password | Epic sadface: Username is required                                        |
      | a correct username and an empty password | Epic sadface: Password is required                                        |

  Scenario: User can log out
    Given I am logged in as the standard user
    When I open the menu
    And I click Logout
    Then I see the login page again
    And I do not see the product list