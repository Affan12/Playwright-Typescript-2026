Feature: Load Delay

  Scenario: The delayed button appears after navigation and becomes clickable
    Given I open the Load Delay page
    Then the delayed button eventually becomes visible and is clicked
