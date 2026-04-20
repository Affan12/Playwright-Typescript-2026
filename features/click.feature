Feature: Click

  Scenario: An event-based click flips the button class from primary to success
    Given I open the Click page
    And the bad button is initially styled as primary
    When I click the bad button
    Then the bad button becomes styled as success
