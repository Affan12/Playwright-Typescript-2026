Feature: Non-Breaking Space

  Scenario: A button labelled with a non-breaking space can still be matched
    Given I open the Non-Breaking Space page
    Then the My Button label is visible
    When I click the My Button label
