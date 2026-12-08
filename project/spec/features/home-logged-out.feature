Feature: Home (logged out)

  Background:
    Given I am logged out

  Scenario: Content
    When I open Home
    Then the h1 reads "Ride bikes, make friends, any bike, any pace."
    And "bikes", "friends", "bike" and "pace" each sit on a loose highlighter streak, no outline: moss, red, blue and sun
    And "The ethos" lists, each with a body paragraph:
      | 01 | No-drop means no-drop.             |
      | 02 | No gear judgment. Ever.            |
      | 03 | Lift each other up.                |
      | 04 | Make connections, build community. |
    And "How it works" lists:
      | 01 | Set your location. |
      | 02 | Find a ride.       |
      | 03 | RSVP.              |
      | 04 | Roll out.          |

  Scenario: Badge colours
    Then the eight number badges take ROYGBIV in one cycle across both lists, each with a 2px ink border
    And yellow, blue and orange badges use ink text

  Scenario: No separate call to action
    Then "How it works" has no "Find a ride near you →" button
    And the near-you previews and the header's location chip are the ways in

  Scenario: Near-you previews when logged out
    Given I'm logged out with a location
    Then under the h1, "Rides near you", "Routes near you" and "Crews near you" each list the 3 nearest, with "All … near you →"
    But with no location each reads "Set a location to see … near you." with "Set location"
