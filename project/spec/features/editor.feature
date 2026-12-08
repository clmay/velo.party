Feature: Create, edit and delete

  Background:
    Given I am logged in

  Scenario: Logged-out editing
    Given I am logged out
    When I try to add a ride
    Then I'm sent to auth

  Scenario Outline: Entry points
    When I use <entry>
    Then the <kind> editor opens

    Examples:
      | entry                         | kind  |
      | Rides "+ Add a ride"          | ride  |
      | Profile "+ Add a ride"        | ride  |
      | "Host a ride on this route"   | ride  |
      | "+ Add a ride for this crew"  | ride  |
      | Routes "+ Upload a route"     | route |
      | Crews "+ Start a crew"        | crew  |

  Scenario: Choose a route
    Given I'm on "Choose a route"
    Then up to 7 routes list: picked first, then mine, then saved or shared, then nearest
    And each reads "{mi} mi. · {ft} ft. · {shape} · {x away}" with a Yours/Saved/Shared badge
    When I pick one
    Then the meeting point becomes its start unless I edited it
    And "From the route" shows distance, climb, shape, terrain, profile and surfaces

  Scenario: No route matches
    When I search routes for "zzz"
    Then it reads "No routes match. Try another search, or upload a new route."

  Scenario: Upload a route with the ride
    Given I'm on "Upload a new route"
    When I click "Use a sample route"
    Then a loop around my point loads and name, start and finish fill in
    And I must choose surfaces and "Who can see the route"
    When I save
    Then I see "Ride created. {route} is in your routes too."

  Scenario Outline: File errors
    When I upload "<file>"
    Then I see "<error>"

    Examples:
      | file         | error                                                                          |
      | ride.fit     | FIT files can't be read yet. Export a GPX from your device's app and upload that. |
      | ride.zip     | That file type isn't supported. Upload a GPX, TCX, KML or GeoJSON file.         |
      | broken.gpx   | That file isn't valid GPX.                                                     |
      | broken.json  | That file isn't valid GeoJSON.                                                 |
      | one-point.gpx| No track points found in this file.                                            |

  Scenario Outline: Derived shape
    Given an uploaded track <geometry>
    Then its shape is "<shape>"

    Examples:
      | geometry                                             | shape          |
      | ends more than 0.4 km from its start                 | Point to point |
      | returns with 25% and 75% points within 3% of length  | Out & back     |
      | returns any other way                                | Loop           |

  Scenario: No route
    Given I'm on "No route"
    Then I enter distance (km), climbing (m), surfaces and roughness
    And the start is placed at my current location

  Scenario Outline: Repeats for a Saturday, June 13
    When I choose "<option>"
    Then the ride <result>

    Examples:
      | option                             | result                                   |
      | Doesn't repeat                     | happens once                             |
      | Every Saturday                     | repeats weekly through 2026-09-30        |
      | Second Saturday of every month     | repeats monthly through 2026-09-30       |

  Scenario Outline: Route across dates
    Given the ride repeats
    When I choose "<option>"
    Then the note reads "<note>"

    Examples:
      | option                 | note                                                                                    |
      | Same route every date  | Every date follows the route above.                                                     |
      | Route changes by date  | The route above is the default. Pick a different one for any date from that date's ride page. |

  Scenario: Hosting
    Then modes are Individual hosts, Crews, Hosts and crews
    And hosts are comma-separated names defaulting to me
    And crews list every crew I'm a member or admin of that isn't paused

  Scenario: Guest crew
    Given the route is in Eugene
    When I pick a Portland crew too
    Then it is saved as a guest crew

  Scenario: Preview
    Then "How riders will see it" shows a live ride card

  Scenario Outline: Ride validation
    Given <situation>
    When I click "Create ride"
    Then I see "<error>" next to Save

    Examples:
      | situation                              | error                                                   |
      | Choose mode with no route picked       | Choose a route, upload one, or pick “No route”.         |
      | Upload mode with no file               | Upload a route file first, or choose an existing route. |
      | an uploaded route without surfaces     | Choose at least one surface type for the new route.     |
      | No route with no distance              | Enter the ride's distance, or choose a route.           |
      | No route without surfaces              | Choose at least one surface type.                       |
      | no name and no route name              | Give the ride a name.                                   |
      | no date                                | Pick a date.                                            |
      | no start time                          | Pick a start time.                                      |
      | crew mode with no crew                 | Choose at least one crew that's hosting.                |
      | individual mode with no hosts          | Add at least one host.                                  |

  Scenario: Save a ride
    When I create a valid ride
    Then its page opens and I see "Ride created."
    When I edit and save it
    Then I see "Changes saved."

  Scenario: Edit intro for a series
    When I edit a repeating ride
    Then the intro reads "Changes apply to every date in this series."

  Scenario: Route editor
    Then a new route needs an uploaded file ("Upload a route file to create a route.")
    And a name ("Give the route a name.") and surfaces ("Choose at least one surface type.")
    And roughness defaults to the roughest surface with "Set from the roughest surface. Change it if the route is smoother or rougher than that."

  Scenario: Crew editor
    Given I can organize
    Then "Home base" offers the 8 nearest areas, plus my place when no area is within 1 km
    And there is no colour picker; the crew takes its colour from its position in each list
    When I save without a name
    Then I see "Give the crew a name."
    When I save a valid crew
    Then its page opens with "Crew created. Invite some riders from its page."

  Scenario: Crew editor needs a plan
    Given I cannot organize
    When I start a crew
    Then the Plans page opens instead

  Scenario Outline: Delete notes
    Given I'm editing a <kind> I can delete
    Then the note reads "<note>"

    Examples:
      | kind   | note                                                                                           |
      | ride   | Deleting a ride removes it for everyone who RSVPed. They'll be told.                           |
      | route  | Rides that use this route keep their distance and climbing, but lose the link and the file.    |
      | crew   | Deleting a crew removes it for every member. Rides it hosted stay listed under their individual hosts. |

  Scenario: Delete confirms
    When I click "Delete this ride"
    Then it asks "Delete {name}? This can't be undone."
    When I confirm
    Then I see "{name} deleted."

  Scenario: Skip one date of a series
    Given I'm editing the Jun. 20 date of a series
    When I click "Skip Jun. 20 only"
    Then that date disappears and I see "Jun. 20 skipped. The rest of the series is unchanged."

  Scenario: Delete a series
    When I click "Delete the whole series" and confirm
    Then every date is removed

  Scenario: Deleting a route keeps ride facts
    Given rides use my route
    When I delete it
    Then those rides keep its distance, climb, surfaces, roughness and profile

  Scenario: Moving a series clears skips
    Given a series has skipped dates
    When I change its start date
    Then the skips clear

  Scenario: Crew admins delete crew rides
    Given I'm an admin of a rider-made crew hosting a ride
    Then I can edit and delete that ride
