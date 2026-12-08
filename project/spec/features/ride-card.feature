Feature: Ride card and row

  Scenario: Card anatomy
    Then a card is an article whose name is a button stretched over it, under an 8px accent bar
    And the header shows a borderless <time datetime> column "SAT." / "13" / "JUN." / "9:30" / "A.M."
    And beside it the name and "From {start}, {x away}."
    And a <dl> stats row reads "{mi} mi." Distance · "{ft} ft." Climb, value above label, with no Going figure
    And the footer reads the faces, the "+n" chip, then "Hosted by {host}"
    And an elevation sparkline with start and end elevations in ft.
    And surfaces with dots, then Pace, Terrain and Surface meters of 5 dots
    And the description above a rule
    And a bottom row of up to 4 faces, a "+n" chip, "Hosted by {first host or crew} +n others" and the RSVP button

  Scenario: No wrapping in the header and bottom row
    Given a long name, start place or host list
    Then each stays on one line and ends in "…", with the full text as a tooltip
    And the distance after the start place is never cut
    And the RSVP button sits in the top-right corner, on the name's row
    And the From, To / return and series lines run the full width beneath it
    And on a card too narrow for both, the button wraps under the name so the name keeps at least 160px

  Scenario: Matches route and crew cards
    Then ride, route and crew cards share the accent bar, 18px padding, rule-separated sections and value-first stat row

  Scenario: Past ride stat
    Given the ride has happened
    Then the last stat is labelled "Rode"

  Scenario: Pace on the card
    Then the Pace meter shows the word only, e.g. "Moderate"
    And the detail page shows "Moderate (12–15 mph)"

  Scenario Outline: Finish line
    Given the ride's shape is <shape>
    Then the card reads "<line>"

    Examples:
      | shape          | line                          |
      | Point to point | to {end}, {x away}            |
      | Loop           | Loops back to the start.      |
      | Out & back     | Out and back to the start.    |

  Scenario: Peak elevation
    Given the profile peaks above both ends
    Then the sparkline also labels the peak
    But otherwise only start and end show

  Scenario: Series marker
    Given a ride repeats every Saturday
    Then "↻ Every Saturday" shows under the start and finish lines

  Scenario: Faces
    Then up to 4 faces show, then a "+n" chip counting the rest including me when going
    When I click the "+n" chip
    Then the ride opens
    When I click a face
    Then that rider's profile opens

  Scenario Outline: Upcoming RSVP button
    Given I am <state>
    Then it reads "<label>"

    Examples:
      | state                    | label           |
      | logged out               | Log in to join  |
      | invited, not answered    | You're invited → |
      | said not going           | Not going       |
      | not going                | Join this ride  |
      | going                    | Going ✓         |
      | hosting a rider-made ride| You're hosting  |

  Scenario: RSVP toggles
    When I click "Join this ride"
    Then it reads "Going ✓" and the activity log records "RSVP'd"
    When I click "Going ✓"
    Then it reads "Join this ride" and the log records "Cancelled RSVP"

  Scenario: Hosting opens the ride
    When I click "You're hosting"
    Then the ride opens

  Scenario Outline: Grid columns
    Given the list is <w> px wide
    Then there are <n> columns

    Examples:
      | w    | n |
      | 400  | 1 |
      | 620  | 1 |
      | 800  | 2 |
      | 1100 | 2 |

  Scenario: Short last row
    Given 5 rides in 2 columns
    Then the last row's card stretches to full width

  Scenario: Wider cards are shorter, not bigger
    Given a day group whose last row holds one ride
    Then those cards put the header beside the stats and the elevation beside the meters
    And it is shorter than the same ride's card in a 2-up row
    And the elevation profile stays 44px tall at any width
    And text sizes are the same as in a 2-up row

  Scenario: Route map preview
    Then above the elevation profile a 200px static map shows the route in the card's accent colour
    And it frames the route, with a start dot and an end marker when it ends elsewhere
    And clicking the map opens the ride, like the rest of the card

  @proto
  Scenario: Demo RSVP seed shows every state
    Given velo.rsvpSeed is unset
    When I open Rides near Kesey Square
    Then among today's and tomorrow's cards I see "Join this ride", "Going ✓", "Not going" and "You're hosting"
    And Lantern Loop reads "You're invited →"

  Scenario: Not going, then join
    Given I said I'm not going to a ride
    When I click "Not going" on its card
    Then it reads "Going ✓"
    When I click it again
    Then it reads "Join this ride"

  Scenario: Face colours follow ROYGBIV
    Then every card's faces run red, orange, yellow, blue, indigo, violet from the left

  Scenario: List rows line up
    Given the List view on Rides, Routes or Crews
    Then every row shares one column grid, with full-height rules between cells
    And a ride row reads date + time · name, host and start · Distance · Climb · Pace · RSVP with "{n} going" under it
