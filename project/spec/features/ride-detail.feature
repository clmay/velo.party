Feature: Ride detail

  Scenario: Header
    When I open a ride
    Then I see its name, with "Saturday, June 13" and the time right under it, then start with distance and the finish line
    And the side panel shows no date
    And it keeps the accent colour it had in the list

  Scenario Outline: Format row
    Given the ride is <kind>
    Then under the side panel's actions the format row reads "<text>"

    Examples:
      | kind                                    | text                                                                      |
      | a one-off                               | One-off ride                                                              |
      | a one-off with 3 past editions          | Ride series · 3 past · 1 coming up                                        |
      | weekly on the same route                | Weekly series · Every Saturday · same route every date                    |
      | monthly with route changing by date     | Monthly series · Second Saturday of every month · route changes by date   |

  Scenario: RSVP to one date of a series
    Given I'm logged in and the series has 3 upcoming dates
    When I click "Join this ride"
    Then "Which dates?" offers "Just Sat., Jun. 13" and "Every date · 3 coming up"
    When I choose "Just Sat., Jun. 13"
    Then only that date is RSVP'd and I see "You're going on Jun. 13."
    And the series block reads "You're going to 1 of 3 upcoming dates." with "Join every date"

  Scenario: RSVP to every date
    When I choose "Every date · 3 coming up"
    Then all 3 dates are RSVP'd, their tiles show ✓, and I see "You're going to every upcoming date of {name}."

  Scenario: Cancel series RSVPs
    Given I'm going to 3 dates of the series
    When I click "Going ✓"
    Then "Cancel which dates?" offers "Just {date}", "All 3 dates" and "Keep my RSVPs"
    When I choose "All 3 dates"
    Then I see "Cancelled your RSVPs for all 3 dates."

  Scenario: Cards RSVP one date
    When I RSVP from a ride card in a list
    Then only that date is RSVP'd, with no dates question

  @proto
  Scenario: Every date means dates that exist now
    Given I RSVP'd to every date
    When the host adds a later date
    Then I'm not going to it until I RSVP

  Scenario: Actions lead the sidebar
    Given I'm viewing a ride, a route or a crew
    Then the sidebar starts with its primary button, then any secondary button, then the manage links (Edit ride · Duplicate, Edit route, Edit crew)

  Scenario: Facts
    Then "Follows {route}" links the ride's route, or a city route with the same start or area
    And Pace reads e.g. "Moderate (12–15 mph)" and each meter has a glossary tooltip
    And stats show distance, climb, speed "{range} mph" and duration
    And tags carry glossary tooltips and surfaces colour dots
    And a map shows the ride's path with the note "{start} · {area}"

  Scenario: Going count
    Given 11 riders are going and I'm going
    Then it reads "You and 11 going" with the roster faces

  Scenario: Host tools
    Given I can manage this ride
    Then I see "Edit ride" and "Duplicate"

  Scenario: Duplicate
    When I click "Duplicate"
    Then the ride editor opens pre-filled with "{name} (copy)" and no repeat

  Scenario: Invited to a ride
    Given I'm invited to "Lantern Loop" by Rosa Bell with a note
    Then the RSVP button is replaced by "Rosa Bell invited you to this private ride (every friday)."
    And the note in quotes
    And "This is a series. Say you're going on Friday, June 19 only, or to every date."
    And a "Respond ▼" menu with "Going to next", "Going to whole series", Not going and Remove me

  Scenario: Accept a series invitation for every date
    When I choose "Going to whole series" from Respond
    Then I become a member and I'm going to every upcoming date
    And I see "You're going to every upcoming date of Lantern Loop."

  Scenario: Going from an invitation
    When I choose "Going to next" from Respond
    Then I become a member, RSVP'd, and see "You're going. Rosa Bell will see you on the list."

  Scenario: Not going
    When I choose "Not going" from Respond
    Then I see "Got it. You'll stay on the list and can RSVP later if plans change."
    And the page shows "You said you're not going. Plans changed? RSVP any time."
    And the People panel labels me "Not going"

  Scenario: Remove me from a private ride
    When I choose "Remove me" from Respond and confirm
    Then I'm taken off, returned to Rides, and see "You've been taken off this ride."

  Scenario: More in this series
    Given the ride has other dates
    Then up to 8 date tiles show around it: current inverted, past faded, ✓ where I rode, "’25" outside this year
    And "{n} past · {n} coming up" with "← Jun. 6" and "Jun. 20 →" links

  Scenario: Route for one date
    Given I manage a rider-made series whose route changes by date
    When I open an upcoming date and pick another route under "Route for Jun. 20"
    Then only that date uses it and I see "Route for Jun. 20 updated."

  Scenario Outline: Past ride button
    Given the ride has happened and <situation>
    Then the button reads "<label>"

    Examples:
      | situation        | label        |
      | I'm logged out   | {n} rode     |
      | I hosted it      | You hosted   |
      | I logged it      | You rode ✓   |
      | neither          | I was there  |

  Scenario: Log a past ride
    When I click "I was there"
    Then it reads "You rode ✓" and I see "Added to your ride log."
    When I click "You rode ✓"
    Then I see "Removed from your ride log."

  Scenario Outline: Past note
    Given the ride happened <when>
    Then it reads "This ride happened <ago>." and an invitation to log it

    Examples:
      | when         | ago          |
      | yesterday    | yesterday    |
      | 5 days ago   | 5 days ago   |
      | 3 weeks ago  | 3 weeks ago  |

  Scenario: Open the start in a map app
    Then the start line ends "Open in Google Maps ↗", opening the start place in a new tab
    And it uses the app picked in Settings › Open places in

  Scenario: Rides like this
    Then "Rides like this" lists up to 3 other upcoming rides within my radius, one per series
    And they're ranked by shared tags and surfaces, then similar pace, terrain and length
    And each row reads "{time} · {mi} mi. · {pace} pace · {x away}"
    And with none, the section doesn't show

  Scenario: Directions from the sidebar
    When I open a ride
    Then a full-width outlined "Directions ↗" link sits under the RSVP button
    And it opens the meeting point in my Settings › Open places in app, in a new tab
