Feature: Alerts

  Scenario: Native alert and confirm dialogs can be captured and accepted
    Given I open the Alerts page
    When I click the Alert button and capture the dialog
    Then the captured alert message mentions a working day or holiday
    When I click the Confirm button and accept the chained dialogs
    Then the first captured dialog is a "confirm" asking if I agree
    And the second captured dialog is an alert saying "Yes"
