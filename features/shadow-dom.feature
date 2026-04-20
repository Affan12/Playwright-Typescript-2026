Feature: Shadow DOM

  Scenario: A GUID is generated inside a shadow root and is readable from the page
    Given I open the Shadow DOM page
    When I click the Generate GUID button
    Then a GUID matching a hexadecimal pattern is shown
