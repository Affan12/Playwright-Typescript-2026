Feature: Scrollbars

  Scenario: A hidden button can be scrolled into view and clicked
    Given I open the Scrollbars page
    When I scroll the hiding button into view
    Then the hiding button is in the viewport
    When I click the hiding button
