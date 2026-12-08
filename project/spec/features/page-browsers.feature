Feature: Rides and Routes browsers on crew pages, and tiles that jump

  Crew pages embed the exact Rides and Routes browsers
  (toolbar, filters, timeline strip, sort, Card/List/Map, endless paging),
  scoped to that crew or to you instead of the location radius. Rider profiles stay simple.

  Background:
    Given I'm near Kesey Square within 20 mi.

  Scenario: Crew page browsers
    When I open "#/crew/eugene:mill-race"
    Then under the crew header and "Regular rides" I see tabs "{n} Rides" and "{n} Routes"
    And the Rides tab shows only rides this crew hosts, from anywhere, with "{n} rides" (no "within")
    And the Routes tab shows routes those rides follow or start from, with "{n} routes"

  Scenario: Profiles don't embed browsers
    When I open any rider's profile
    Then there is no toolbar, filter, scope, sort or view switch on it

  Scenario: Browsers start fresh
    Given I set filters on Rides
    When I open a crew
    Then its browsers start with no filters, Upcoming, first 16
    And going back to Rides starts fresh too

  Scenario: Main-page chrome stays on the main pages
    When I'm in a scoped browser
    Then there is no "Find a ride." / "Browse routes." headline, no "Who's riding" strip and no pending-invitations band in it
    And "+ Add a ride for this crew" shows for crew admins

  Scenario Outline: Scoped empty states are never dead ends
    Given <situation>
    Then it reads "<headline>"
    And it offers <ways out>

    Examples:
      | situation                                  | headline                           | ways out                                                   |
      | the crew has nothing upcoming              | No upcoming rides from {crew}      | "See all dates" (when it has other dates), "Find rides near you →" |
      | filters remove every scoped ride           | No rides match these filters       | "Clear filters", "Find rides near you →"                   |
      | the crew has no routes                     | No routes from {crew} yet          | "Find routes near you →"                                   |

  Scenario Outline: URLs
    When I open "<url>"
    Then I see <state>

    Examples:
      | url                                  | state                                            |
      | #/crew/eugene:mill-race              | the crew page, Rides tab, Upcoming               |
      | #/crew/eugene:mill-race/rides/past   | the crew page, Rides tab, Past                   |
      | #/crew/eugene:mill-race/routes       | the crew page, Routes tab                        |
      | #/crew/eugene:mill-race/members      | the crew page, scrolled to its riders panel      |
      | #/profile/upcoming                   | my profile, scrolled to Coming up                |
      | #/route/eu-r1/ridden                 | the route page, scrolled to "Ridden before"      |

  Scenario: Switching tab or scope updates the URL
    When I pick Routes, or Past, on a crew page
    Then the URL changes to match and Back returns to the previous tab or scope

  Scenario Outline: Tiles jump
    When I click the "<tile>" tile on <page>
    Then <result>

    Examples:
      | tile           | page          | result                                                    |
      | Riders         | a crew        | it scrolls to the crew's riders panel                     |
      | Rides hosted   | a crew        | it scrolls to the crew's Rides browser, set to Past       |
      | Upcoming       | a crew        | it scrolls to the crew's Rides browser, set to Upcoming   |
      | Going          | a profile     | it scrolls to Coming up                                   |
      | Hosting        | a profile     | it scrolls to Coming up                                   |
      | Crews          | a profile     | it scrolls to the Crews detail                            |
      | Rides          | the ride log  | it scrolls to the ride log                                |
      | Crews          | the ride log  | it scrolls to the Crews detail                            |
      | Distance/Climb | a route       | it scrolls to the route's map                             |
      | Rides          | a route       | it scrolls to "Ridden before"                             |
      | Distance/Climb | a ride        | it opens the ride's route (or scrolls to the ride's map without one) |

  Scenario: Tiles are links
    Then every jumping tile is an <a href> with its URL, its label ends in "→", and Cmd/Ctrl-click opens it in a new tab
    And the section it lands on takes focus

  @proto
  Scenario: No location
    Given no location is set
    Then the embedded browsers show the "Location not set" prompt
