Feature: Overlapped Element

  Scenario: An input hidden behind another element can be filled after scrolling
    Given I open the Overlapped page
    When I set the overlapped id field to "AFFAN-001"
    Then the overlapped id field holds "AFFAN-001"
