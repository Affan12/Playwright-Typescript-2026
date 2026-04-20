Feature: Sample App Login

  Scenario: User can log in with valid credentials and log back out
    Given I open the Sample App page
    When I log in as "affan" with password "pwd"
    Then the login status shows "Welcome, affan!"
    When I log out
    Then the login status shows "User logged out."
