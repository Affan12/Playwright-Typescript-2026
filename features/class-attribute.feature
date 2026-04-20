Feature: Class Attribute

  Scenario: Clicking the primary styled button shows the correct alert
    Given I open the Class Attribute page
    When I click the primary class button and accept the alert
    Then the captured alert message contains "Primary button pressed"
