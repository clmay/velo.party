Feature: Location and radius
  Everything is scoped by distance from a point the rider picks.

  Scenario: Open the dialog
    When I click the location chip
    Then a role="dialog" aria-modal panel opens: eyebrow "Location & radius", title "Where are you riding?"
    And the field "Address, place name or coordinates" has focus
    And it holds my current place label, or is empty when I'm using my own location

  Scenario: Privacy note
    Then under the field it reads "Never sold or shared. Only used for lookup on OpenStreetMap"

  @proto
  Scenario: Use my location (mocked)
    When I click "Use my location"
    Then it reads "Finding you…" for 700 ms
    And my point becomes Kesey Square, flagged as mine
    And the button becomes "Refresh my location"
    And the note reads "Using your location · near Kesey Square, Eugene"
    And the field empties

  Scenario Outline: Detection errors
    Given detection ends <state>
    Then the red note reads "<message>"

    Examples:
      | state       | message                               |
      | denied      | Location permission denied.           |
      | unsupported | Location unavailable in this browser. |

  Scenario: Coordinates near a known place
    When I type "44.0506, -123.0925"
    Then the suggestion reads "44.0506° N, 123.0925° W" with "in Eugene, Oregon"

  Scenario: Coordinates far from everything
    When I type "0, 0"
    Then the suggestion's sub-line reads "Exact coordinates"

  Scenario: Address search
    When I type "Hult Center" and pause 800 ms
    Then up to 6 OpenStreetMap results show, biased to ±0.6° around my point
    And named places lead with their name and the street moves to the sub-line
    And each shows "{n} rides" within my radius of it

  Scenario Outline: Search status
    When <situation>
    Then the list reads "<status>"

    Examples:
      | situation                    | status                             |
      | a lookup is in flight        | Searching…                         |
      | I've typed under 4 letters   | Keep typing                        |
      | the lookup returns nothing   | Nothing found. Try adding the city |

  Scenario: Suggestions hide for the current place
    Given the field holds exactly my current place label
    Then no suggestions show

  Scenario: Keyboard
    Given suggestions show
    When I press ↓ on the last one
    Then the highlight wraps to the first
    When I press Enter
    Then the highlighted suggestion is applied and the dialog closes

  Scenario: Hover needs movement
    Given the pointer rests on a suggestion while I use the arrow keys
    Then the highlight follows the keys until the mouse moves

  Scenario: Click a suggestion
    When I click a suggestion
    Then it is applied at once

  Scenario: Radius steps
    Then the slider steps are 1, 2, 5, 10, 20, 50, 100, 200, 500 mi.

  Scenario: Extended steps
    Given the nearest ride is 1,800 mi. away
    Then the slider extends to 2000 mi. and no further

  Scenario: Slider semantics
    Then the slider has role="slider", aria-valuenow, aria-valuemin and aria-valuemax
    And arrow keys move one step and pointer drag snaps to steps

  Scenario Outline: Nearest-ride marker
    Given the nearest ride is <dist> and the radius <radius>
    Then the marker reads "<label>" in <colour>

    Examples:
      | dist    | radius | label                     | colour |
      | 3.4 mi. | 5 mi.  | Nearest ride: 3.4 mi.     | green  |
      | 3.4 mi. | 2 mi.  | Nearest ride: 3.4 mi.     | red    |
      | 0.1 mi. | 1 mi.  | Nearest ride: right here  | green  |

  Scenario: Preview line
    Then the dialog shows "{n} rides · {n} crews · {n} routes"
    But with nothing in range it reads "No rides — nearest is {x} mi. away"

  Scenario: Done with a highlighted suggestion
    Given I typed a new place and a suggestion is highlighted
    When I click "Done"
    Then that place is applied and I see Rides

  Scenario: Done before results arrive
    Given I typed an address and no results have arrived yet
    When I click "Done"
    Then the dialog closes and the first result is applied when it arrives

  Scenario: Done keeps Routes or Crews
    Given I opened the dialog from Crews
    When I click "Done"
    Then I stay on Crews

  Scenario: Applying a location resets ride filters
    Given ride search, pace, tag and date filters are set
    When a new location is applied
    Then the query and every ride filter clear and paging resets to 16

  Scenario Outline: Cancel restores everything
    Given I changed the place, radius and query in the dialog
    When I <action>
    Then location, radius, view, filters, query and results are as when it opened
    And the stored location and radius are restored

    Examples:
      | action     |
      | press Esc  |
      | click ✕    |

  Scenario: First run
    Given no location is saved
    Then detection starts automatically after 400 ms

  Scenario: First run detection fails
    Given automatic detection fails
    Then a flyout prompts me to set a location
    And lists show "Location not set" / "We couldn't detect where you are. Choose a place to see rides near you." with "Choose a location"

  Scenario: Renamed saved place
    Given my saved place label no longer exists in PLACES
    Then it is relabelled to the nearest place within 0.1°

  Scenario: Legacy "My location"
    Given my saved label is "My location"
    Then it loads as my own location

  Scenario: Saved radius snaps
    Given my saved radius is 30
    Then it loads as 50

  Scenario Outline: Distance wording
    Given a start is <miles> mi. from my point
    Then it reads "<text>"

    Examples:
      | miles | text          |
      | 0.1   | Right here    |
      | 3.42  | 3.4 mi. away  |
      | 14.6  | 15 mi. away   |

  Scenario: Distance target
    Then distance is haversine to the STARTS coordinate for the ride's start
    But falls back to the area centroid, then the city centre
