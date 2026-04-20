Feature: AJAX Data

  Scenario: AJAX-loaded content appears within 15 seconds
    Given I open the AJAX Data page
    When I trigger the AJAX request
    Then the AJAX content eventually reads "Data loaded with AJAX get request."
