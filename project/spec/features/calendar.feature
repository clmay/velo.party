Feature: Rides calendar

  Background:
    Given I'm on Rides near Kesey Square within 20 mi.

  Scenario: Calendar layout
    When I pick "Calendar view" in the Card · List · Calendar · Map switch
    Then a month grid replaces the timeline strip and the card list
    And its header reads "June 2026" with "{n} rides on {n} days"
    And ‹, Today and › move between months
    And Calendar is offered at every width

  Scenario: What the calendar shows
    Then each day holds the rides that pass every filter except dates and scope, including past dates
    And each ride is a chip: a ROYGBIV stripe by position in the grid, the start time and the name
    And rides I'm going to or hosting use the going colours; invitations are sun-tinted; past rides are faded
    And a day with more than three rides shows two chips and "+{n} more"
    And the 1st of each month is labelled with its short month

  Scenario: Today and selection
    Then today's number sits in a sun-yellow circle
    And today is selected when the month includes it, else the first day with rides
    When I click a day
    Then it gets an ink ring and the panel below lists its rides as cards under "{Today · }Saturday, June 13" with "{n} rides"

  Scenario: A chip opens its ride
    When I click a ride chip
    Then the ride page opens

  Scenario: Empty day is not a dead end
    When I select a day with no rides
    Then I see "No rides on Sunday, June 14." and "Pick another day, or jump to the nearest ride date."
    And "← Previous: {date}" and "Next: {date} →" jump to the nearest ride dates
    And "Clear filters" when any filter is on

  Scenario: Keyboard
    Given focus is on a day number
    When I press the arrow keys
    Then selection moves a day (←/→) or a week (↑/↓), across months, and focus follows

  Scenario: Week start
    Given Settings › Week starts on is "Monday"
    Then the columns run MON. to SUN.

  Scenario: Narrow screens
    Given the window is under 720px wide
    Then weekdays are single letters and each day shows up to four coloured dots instead of chips

  Scenario: Month bounds
    Then ‹ and › stop at the first and last months that have rides

  Scenario: Leaving and filters
    When I change location
    Then the selected day clears
