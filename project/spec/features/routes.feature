Feature: Routes

  Background:
    Given my location is Kesey Square with a 20 mi. radius

  Scenario: Search
    When I search "river"
    Then routes whose name, blurb, area, city, shape, surfaces or tags contain it show

  Scenario: Filters
    Then Shape offers "All shapes" plus each shape present in radius
    And Surface is multi-select, Length a 5 mi. range ("Any length"), Climb a 100 ft. range

  Scenario: Default sort
    Then routes sort by times ridden, most first, in one group "All routes"

  Scenario Outline: Sort directions
    When I sort by <sort>
    Then the toggle reads "<labels>"

    Examples:
      | sort          | labels                          |
      | Times ridden  | Least ridden / Most ridden      |
      | Route length  | Shortest first / Longest first  |
      | Total climb   | Least climbing / Most climbing  |

  Scenario: Distance bands
    When I sort by Distance from start
    Then groups read "Under 2 mi. away", "2–5 mi. away", "5–10 mi. away", "10+ mi. away" with counts

  Scenario: Count
    Then it reads "{n} routes within 20 mi."

  Scenario: Card
    Then each card shows name, start and finish or return line, sparkline, Terrain and Surface meters, length, climb, "{n} rides" and surfaces

  Scenario: Ride this route
    Given I am logged in
    When I click "Ride this route" in a route card's top-right corner
    Then the "New ride" editor opens with that route picked and its start as the meeting place

  Scenario: Ride this route logged out
    Given I am logged out
    Then the card button reads "Log in to ride it" and opens auth

  Scenario Outline: Favorite star
    Given I am <state>
    Then the star on a route card, list row and route page reads "<label>"

    Examples:
      | state              | label                                         |
      | logged out         | ☆ (Log in to favorite; clicking goes to auth) |
      | logged in          | ☆ Favorite                                    |
      | already favorited  | ★ Favorited, on a sun fill, aria-pressed=true |

  Scenario: The card star is borderless until favorited
    Then an unfavorited route card's ☆ has no border or fill, and shows its border on hover
    And a favorited card's ★ sits on a sun fill with an ink border

  Scenario: Toggling a favorite
    When I click the star on a route
    Then I see "Added to your favorites." and it shows ★
    When I click it again
    Then I see "Removed from your favorites."

  Scenario: Empty
    Given no route is within the radius
    Then I see "No routes within 20 mi. of Kesey Square" and "Nearest route is {x}."
    And up to 6 nearest routes, preferring ones that pass the filters

  Scenario: Route detail
    When I open a route
    Then I see a 640×150 profile, meters, tags, surfaces, length, climb, times ridden, "{area}, {city}" and distance
    And a map with its path
    And up to 5 upcoming rides matched by route, start or area
    And "Ride series on this route"
    And "Ridden before": "{n} rides in the past year" and the latest 5, with a "You rode" eyebrow where I did

  Scenario Outline: Map note
    Given the route <source>
    Then the note reads "<note>"

    Examples:
      | source           | note                                                                                        |
      | was uploaded     | Track from commute.gpx.                                                                     |
      | has no track     | Approximate path, routed from the start, finish and length. Upload a file for the exact line. |

  Scenario: Host a ride here
    Given I am logged in
    When I click "Host a ride on this route"
    Then the ride editor opens with this route picked and its start as the meeting point

  Scenario: Host while logged out
    Given I am logged out
    Then the button reads "Log in to host a ride"

  Scenario: Route map preview on cards
    Then each route card shows a 200px static map of the route above its elevation profile

  Scenario Outline: Card columns
    Given the list is <width> wide
    Then ride and route cards sit <n> per row, and crew cards up to <crews>

    Examples:
      | width  | n | crews |
      | 1200px | 2 | 3     |
      | 800px  | 2 | 2     |
      | 600px  | 1 | 2     |

  Scenario: Endless paging
    Given more than 16 routes are in range
    Then 16 cards show, with "Showing 16 of {n}" under the list
    When I scroll near the end
    Then the next 16 load with no button to press
    And changing the search, a filter, the sort or the location goes back to the first 16
