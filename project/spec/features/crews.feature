Feature: Crews

  Background:
    Given my location is Kesey Square with a 20 mi. radius

  Scenario: Crew invitation banner
    Given I'm invited to Friday Night Lights
    Then the shared pending-invitations band shows "1 pending invitation"
    And a row with "Private Crew", "Friday Night Lights", "Rosa Bell invited you · {area} · {n} members" and a "Respond ▼" menu
    And it looks and behaves exactly like Home's pending invitations

  Scenario: Filters
    Then Size offers Any size, Under 60, 60–150, 150+
    And Area is a searchable facet ("Find an area", "No areas match")
    And Schedule offers Any, Has rides planned, Riding this week

  @proto
  Scenario: Riding this week
    When I pick "Riding this week"
    Then only crews with a ride from 2026-06-13 to 2026-06-19 show

  Scenario Outline: Sort
    When I sort by <sort>
    Then <result>

    Examples:
      | sort          | result                                                  |
      | Distance away | crews group into the four distance bands                |
      | Crew size     | the toggle reads "Smallest first / Biggest first"       |
      | Name          | the toggle reads "A to Z / Z to A"                      |

  Scenario: Card
    Then each card shows name, "Based in {area}, {x away}.", blurb, members and rides hosted (value above label)
    And the next ride "{name}" and "Sat., June 20 · 9:30 A.M."
    And up to 5 faces from its roster, "+n", and "{n} on the next ride"

  Scenario: Nothing scheduled
    Given a crew has no upcoming rides
    Then its card reads "Nothing on the calendar" / "Check back soon" and "No rides scheduled"

  Scenario: Not-for-profit badge
    Given GEARs is a not-for-profit crew
    Then its card shows a "♥" glyph with role="img", aria-label "Not-for-profit crew" and the tooltip "Not-for-profit crew: run by a verified not-for-profit. Its Organizer plan is free."
    And its list row and page show a worded "Not-for-profit" chip

  Scenario Outline: Card button
    Given my role is <role>
    Then the button reads "<label>"

    Examples:
      | role         | label          |
      | logged out   | Log in to join |
      | none         | Join crew      |
      | invited      | View invite    |
      | owner        | Your crew      |
      | admin        | Admin ✓        |
      | member       | Joined ✓       |

  Scenario: Join from a card
    When I click "Join crew" on a public crew
    Then I'm a member and see "You joined {crew}."

  Scenario: Count and empty
    Then it reads "{n} crews within 20 mi."
    But with none in radius it reads "No crews within 20 mi. of Kesey Square", "Nearest crew is {x}." and up to 6 nearest

  Scenario: Crew detail
    When I open a crew
    Then I see name, blurb, tags, "Based in {area}, {x away}.", and Riders → / Rides hosted → / Upcoming → stats, value above label
    And two rows of member faces sorted by rides attended, then "+n"
    And below, the Rides and Routes browsers scoped to this crew (see 20-page-browsers)

  Scenario: Regular rides
    Given the crew runs series
    Then each shows its repeat, "Next: Sat., Jun. 20 · 9:30 A.M." or "No dates coming up"
    And "Held {n} times this past year" or "New series", and "Going next" when I RSVP'd

  Scenario: Past rides
    When I pick Past in the crew's Rides browser
    Then its past rides show with the same timeline strip, filters, sort, layouts and paging as Rides

  Scenario Outline: Detail button
    Given my role is <role>
    Then it reads "<label>"

    Examples:
      | role    | label               |
      | owner   | You run this crew   |
      | admin   | You're an admin ✓   |
      | member  | Joined ✓            |

  Scenario: Leave a private crew
    Given I'm a member of a private crew
    When I click "Leave crew"
    Then it asks "Leave {crew}? You'll need a new invitation to come back."
    When I confirm
    Then I'm back on Crews and see "You left {crew}."

  Scenario: Owner can't leave
    Given I own the crew
    Then it reads "To leave, make another admin the owner first."

  Scenario Outline: Invite box
    Given I'm invited to a private crew where members <can> invite
    Then it reads "<text>"

    Examples:
      | can    | text                                                                                                        |
      | can    | Joining makes you a member: you'll see its private rides and member list, and you can invite riders too.   |
      | cannot | Joining makes you a member: you'll see its private rides and member list. Only admins can invite others.   |

  Scenario: Decline a crew invite
    When I choose "Decline" from Respond and confirm
    Then I see "Invitation declined." and the crew disappears if private

  Scenario: Add a ride for this crew
    Given I'm an admin
    When I click "+ Add a ride for this crew"
    Then the editor opens in "Hosts and crews" mode with this crew picked

  Scenario: Paused banner
    Given I own the crew and can't organize
    Then a "Paused" banner explains the pause with "Resubscribe →" to Plans

  Scenario: Endless paging
    Given more than 16 crews are in range
    Then 16 cards show, with "Showing 16 of {n}" under the list
    When I scroll near the end
    Then the next 16 load with no button to press
    And changing the search, a filter, the sort or the location goes back to the first 16

  Scenario: Sort by rides coming up
    When I sort by "Rides coming up"
    Then crews with the most upcoming rides come first (a series counts once), nearest first on ties
    And the direction toggle reads "Most first" / "Fewest first"

  Scenario Outline: Org badges
    Given the crew "<crew>" is <kind>
    Then its card and detail header show the "<badge>" badge

    Examples:
      | crew                   | kind       | badge      |
      | GEARs                  | nonprofit  | Nonprofit  |
      | Klink Cycles           | commercial | Commercial |
      | Paul's Bicycle Way of Life | commercial | Commercial |
      | Arriving by Bike       | commercial | Commercial |

  Scenario: Shop rides
    When I open "Paul's Bicycle Way of Life"
    Then "Paul's BWOL Saturday Shop Ride" is listed as a weekly series, every Saturday

