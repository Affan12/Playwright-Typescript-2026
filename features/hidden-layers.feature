Feature: Hidden Layers

  Scenario: A second click is blocked by an overlay placed after the first click
    Given I open the Hidden Layers page
    When I click the green button once
    Then a second click on the green button is blocked by an overlay
