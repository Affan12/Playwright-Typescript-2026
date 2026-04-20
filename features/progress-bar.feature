Feature: Progress Bar

  Scenario: The progress bar can be stopped at or above a target value
    Given I open the Progress Bar page
    When I start the progress bar
    And I wait until the progress reaches at least 75 percent
    And I stop the progress bar
    Then the final progress value is at least 75
