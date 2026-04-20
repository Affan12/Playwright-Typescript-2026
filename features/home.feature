Feature: Home page loads

  Scenario: The UITAP home page is reachable and titled correctly
    Given I open the UITAP Home page
    Then the home page heading "UI Test Automation" is visible
    And the page title contains "UI Test Automation Playground"
