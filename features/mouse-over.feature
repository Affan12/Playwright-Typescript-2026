Feature: Mouse Over

  Scenario: Hovering enables the link and clicking it twice increments the counter
    Given I open the Mouse Over page
    When I hover the Click-me link
    And I click the active link 2 times
    Then the click count reads "2"
