Feature: Client Side Delay

  Scenario: A client-side delayed calculation eventually finishes
    Given I open the Client Side Delay page
    When I trigger the client-side calculation
    Then the client-side result eventually contains "Data calculated on the client side."
