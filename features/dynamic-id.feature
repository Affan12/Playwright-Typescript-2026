Feature: Dynamic ID

  Scenario: A button with a changing ID can still be clicked via a stable selector
    Given I open the Dynamic ID page
    Then the dynamic ID button is visible
    When I click the dynamic ID button
