Feature: Text Input

  Scenario: Typing text updates the action button's caption after a click
    Given I open the Text Input page
    When I type "Playwright Button" into the new button name field
    And I click the updating button
    Then the updating button caption is "Playwright Button"
