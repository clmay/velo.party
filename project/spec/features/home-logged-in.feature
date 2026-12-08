Feature: Home (logged in) and the retired Dashboard

  Background:
    Given I'm logged in as Sam Rivera near Kesey Square

  Scenario: Greeting
    When I open Home
    Then the h1 reads "Hi, Sam." with the lead "Your next ride is tomorrow at 7:00 A.M." on the same baseline, smaller and muted

  Scenario Outline: Next-ride lead
    Given my next ride is <when> at 9:30 A.M.
    Then the lead reads "Your next ride is <phrase> at 9:30 A.M."

    Examples:
      | when             | phrase             |
      | today            | today              |
      | tomorrow         | tomorrow           |
      | 3 days out (Tue) | next Tuesday       |
      | June 27          | Sat., Jun. 27      |

  Scenario: At a glance
    Then the dark panel shows pending invitations first, then the Next up card and four tiles in a 2×2 grid
    And the tiles are Rides this week, Riders out this week, Crews nearby, Routes nearby
    And there is no crew-rides tile

  Scenario: Previews
    Then three columns show "Your rides", "Your routes" and "Your crews", 3 rows each
    And their links read "All your rides →", "All your routes →" and "All your crews →", opening my profile at #/profile/upcoming, #/profile/routes and #/profile/crews

  Scenario: A preview with nothing of mine
    Given I have no favorite routes
    Then that column reads "Routes near you" with the nearest routes, eyebrow "Near you", and "All routes near you →"

  Scenario: No ethos when logged in
    Then The ethos and How it works don't show

  Scenario: Account menu
    When I pick "Dashboard" in the account menu
    Then Home opens

  Scenario Outline: Old Dashboard links
    When I open "<url>"
    Then <result>

    Examples:
      | url                         | result                                                           |
      | #/dashboard                 | Rides opens with Going and Hosting on                            |
      | #/dashboard/rides/hosting   | Rides opens with Hosting on                                      |
      | #/dashboard/routes          | Routes opens with Favorites, Uploaded and Shared with me on    |
      | #/dashboard/crews           | Crews opens with Crews I've joined and Crews I manage / Crews I own on            |
      | #/dashboard/history         | Activity opens                                                   |

  Scenario: Your activity moved
    When I open my profile
    Then there's no "Your activity" section; it lives on the Activity page
    And each row shows the verb (moss, or red for removals), the name and "Sat., Jun. 13, 2026 · {area}"
    And a deleted item reads "That ride no longer exists."

  Scenario: Your routes preview
    Given I uploaded "River Loop" and favorited "Alvadore via Fern Ridge Path"
    Then "Your routes" lists both, nearest first, with the eyebrows "Uploaded" and "★ Favorited"
    And "All your routes →" opens my profile's routes

  Scenario: One colour cycle across At a glance
    Given I have 2 pending invitations and a next ride
    Then the invitations are red and orange, the Next up bar is yellow, and the tiles run green, blue, indigo, violet
    Given I have no pending invitations
    Then the Next up bar is red and the tiles start orange

  Scenario: Next up stands alone
    Given I'm going to rides today and tomorrow, and have 2 pending invitations
    Then the only heads-up bands are "{n} ride invitation(s)" and "{n} crew invitation(s)", each only when it has rows
    And the Next up card has a "Directions ↗" text link and no link to other rides
    And no other upcoming ride is shown in At a glance; the Your rides preview lists them

  Scenario: Your crews order
    Then crews I run come first, then crews I've joined, each nearest first

  Scenario: Crew type tags in Your crews
    Given a crew in the "Your crews" preview is commercial
    Then its row shows a "Commercial" tag at the right of its eyebrow, titled "Commercial crew: run by a for-profit brand or business."
    And a not-for-profit crew's row shows "Not-for-profit"
    And community crews show no tag

  @proto
  Scenario: Seed shows every preview variation
    Given the seeded account near Kesey Square
    Then "Your routes" shows both "Uploaded" and "★ Favorited" rows
    And "Your crews" shows "Owned" Kidical Mass Eugene, then "Managing" GEARs tagged "Not-for-profit" and Klink Cycles tagged "Commercial"

  Scenario: Your rides counts going and hosting
    Given I'm going to 3 upcoming rides and hosting 1, one per series
    Then the "Your rides" heading count reads "3 going · 1 hosting"
    And with no hosted rides it reads just "3 going"

  Scenario: Your routes counts uploaded and favorited
    Given I uploaded 4 routes and favorited 7 others
    Then the "Your routes" heading count reads "4 uploaded · 7 favorited"

  Scenario: Your crews counts joined, managed and owned
    Given I joined 5 crews, admin 1 and own 2
    Then the "Your crews" heading count reads "5 joined · 1 managing · 2 owned"
    And rows run owned, then managing, then joined, with eyebrows "Owned", "Managing" and "Joined"
