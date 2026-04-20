Feature: Visibility

  Scenario: Clicking Hide leaves each button in its documented hidden state
    Given I open the Visibility page
    When I click the Hide button
    Then the hidden-state buttons are in their expected visibility states
