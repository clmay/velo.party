Feature: Rides list

  Background:
    Given my location is Kesey Square with a 20 mi. radius
    And "today" is 2026-06-13

  Scenario: Who's riding
    Then up to 8 faces of riders on in-radius rides through 2026-06-19 show, then "+n"
    And the strip reads "{n} riders out this week", centred in the header row between the headline and the count with "+ Add a ride"

  Scenario: Ride invitation banner
    Given I'm invited to "Lantern Loop"
    Then the shared pending-invitations band shows "1 pending invitation"
    And a row with "Public Ride", the ride's name, "Rosa Bell invited you · …" and a "Respond ▼" menu

  Scenario: View row, then toolbar
    Then the first row holds Quick views on the left and the "Who can see it" control plus the layout switch on the right
    And the layout switch reads Card · List · Map · Calendar
    And the toolbar under it holds search, Filters and sort
    And both sit above the timeline strip
    And an open filter panel sits between the toolbar and the timeline
    And there is no Upcoming / Past / All dates switch

  Scenario: Upcoming by default, past through dates
    Then only rides from today on show
    When I set the From date to May 20
    Then rides from May 20 on show, past ones included

  Scenario Outline: Who can see it
    Given I'm logged in
    When I pick "<vis>"
    Then <result>
    And the Filters count doesn't change

    Examples:
      | vis     | result                        |
      | All     | every ride shows              |
      | Public  | only public rides show        |
      | Private | only private rides I can see show |

  Scenario: Timeline strip
    Then there are 84 day bars from today, and each counts rides that pass every filter except date
    And the first bar and Sundays carry a date label
    And the label reads "Today onward, next 12 weeks"
    And the legend reads "Rides · No rides"

  Scenario: Timeline follows a date range
    Given I set dates May 20 – Jun. 19 in Filters
    Then the strip starts on May 20, with a red line and "Today" on Jun. 13
    And the legend reads "Rides · Past rides · In your date range · No rides · Today"

  Scenario: Timeline is read-only
    Then the timeline bars can't be clicked; each shows a "Sat., Jun. 13 · 4 rides" tooltip

  Scenario: Date range on the timeline
    Given I set dates Jun. 13 – Jun. 19 in Filters
    Then those days' bars are sun-yellow, the rest fade, and the legend adds "In your date range"
    And "Clear dates ✕" clears the range

  Scenario: Search
    When I search "coffee"
    Then rides whose name, start, tags, surfaces, hosting crew names or city contain it show

  Scenario: Active filter count
    Given a search, a pace range and a surface type are set
    Then the Filters toggle shows "3"

  Scenario Outline: Date presets on a Saturday
    When I pick "<preset>"
    Then dates run <from> to <to>

    Examples:
      | preset       | from       | to         |
      | This weekend | 2026-06-13 | 2026-06-14 |
      | Next 7 days  | 2026-06-13 | 2026-06-19 |
      | This month   | 2026-06-13 | 2026-06-30 |

  Scenario: Date inputs are bounded
    Then From and To are limited to the earliest and latest ride dates in scope

  Scenario: Distance range
    Then Distance is dual-handle in 5 mi. steps between the data's floor and ceiling
    And both ends at their extremes read "Any distance"
    When I drag the low handle to 10
    Then it reads "10–{max} mi."

  Scenario: Climb range
    Then Climb is dual-handle in 100 ft. steps and reads "Any climb" when open

  Scenario: Range handles by keyboard
    Given a range handle has focus
    When I press →
    Then it moves one step

  Scenario: Five-step scales
    Given the Pace scale shows "(Click start & end)"
    When I click Easy
    Then the hint reads "Click end" and hovering previews the span
    When I click Brisk
    Then Pace filters to Easy – Brisk

  Scenario: Surface pills
    Then Road, Bike path, Gravel, Easy trail and Rough trail are multi-select pills with colour dots and glossary tooltips

  Scenario: Tag and crew facets
    When I open Tags
    Then selected tags come first, then by in-radius count, then A–Z
    And at most 40 show, then "+n more — keep typing to narrow"
    When I type a tag no ride has
    Then it reads "No tags match"

  Scenario: Clearing
    Then every group has "Clear" and "Clear all filters" resets all of them

  Scenario: Filters reset paging
    Given I have scrolled until 32 rides show
    When I change any filter
    Then 16 show

  Scenario Outline: Sort directions
    When I sort by <sort>
    Then the direction toggle reads "<labels>"

    Examples:
      | sort                 | labels                           |
      | Route length         | Shortest first / Longest first   |
      | Total climb          | Least climbing / Most climbing   |
      | Riders going         | Fewest riders / Most riders      |
      | Date                 | (none)                           |
      | Distance from start  | (none)                           |
      | Distance from finish | (none)                           |

  Scenario: New sort sets a default direction and resets paging
    When I sort by Riders going
    Then it sorts most riders first and 16 rides show

  Scenario: Day groups
    Given sort is Date
    Then groups read "Today · Saturday, June 13", "Tomorrow · Sunday, June 14", then "Monday, June 15" with "{n} rides" each

  Scenario Outline: Distance groups
    Given sort is <sort>
    Then one group titled "<title>" holds every shown ride

    Examples:
      | sort                 | title                |
      | Distance from start  | Nearest start first  |
      | Distance from finish | Nearest finish first |

  Scenario: Count and paging
    Then the count reads "{n} rides within 20 mi.", counting each series once
    And 16 dates show first, with "Showing 16 of {d} dates" under the list
    When I scroll near the end of the list
    Then the next 16 load with no button to press

  Scenario: A series counts once
    Given Foxy Fridays has 15 upcoming Fridays in range
    Then it adds 1 to "{n} rides within 20 mi."
    And the list shows a card for each of its 15 dates

  Scenario: Layout switch
    Given the window is at least 900px wide
    Then I can choose Card, List or Map
    But below 900px List is not offered and a List choice shows cards

  Scenario: Filters exclude everything
    Given rides are in radius but none pass the filters
    Then I see "No rides match these filters" and "{n} rides within 20 mi. without filters."
    And "Clear filters" and "Adjust location settings"

  Scenario: Nothing in radius
    Given no ride is within the radius
    Then I see "No rides within 20 mi. of Kesey Square" and "Nearest ride is {x}."
    And "Adjust location settings" and "Expand to {n} miles" for the smallest step that reaches a ride

  Scenario: Nearest rides
    Given the list is empty for either reason
    Then "Nearest rides" lists up to 5 rides outside the radius, preferring ones that pass the filters

  Scenario: Own-location wording
    Given my location is my own position
    Then the empty headline says "of you"

  Scenario: Nothing anywhere
    Given the catalogue has no rides in scope
    Then the headline reads "No rides listed"

  Scenario: Start time filter
    When I open Filters
    Then "Start time" offers Before 8 A.M., 8 A.M.–Noon, Noon–5 P.M. and After 5 P.M., each with its count in a pill before the label
    When I pick "Before 8 A.M." and "After 5 P.M."
    Then I see rides that start in either band
    And the Filters count goes up by one

  Scenario: Layout switch
    Then the layout switch reads Card · List · Calendar · Map

  Scenario Outline: Search ignores case, periods and apostrophes
    When I search Crews for "<typed>"
    Then "<crew>" is in the results

    Examples:
      | typed  | crew                                                  |
      | BEST   | B.E.S.T. (Better Eugene-Springfield Transportation)   |
      | b.e.s.t| B.E.S.T. (Better Eugene-Springfield Transportation)   |
      | pauls  | Paul's Bicycle Way of Life                            |

  Scenario: Names keep what was typed
    Given I name a crew "B.E.S.T. Tuesday Crew"
    Then it shows as "B.E.S.T. Tuesday Crew" everywhere
