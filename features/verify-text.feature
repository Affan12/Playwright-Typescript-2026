Feature: Verify Text

  Scenario: The welcome text is found even though it uses non-breaking spaces
    Given I open the Verify Text page
    Then the welcome text "Welcome UserName!" is visible
