Feature: Data and persistence

  Scenario Outline: Stored keys
    When I <action>
    Then localStorage "<key>" is updated

    Examples:
      | action                      | key            |
      | apply a location            | velo.loc       |
      | change the radius           | velo.radius    |
      | RSVP                        | velo.rsvps     |
      | join a seeded crew          | velo.joins     |
      | save a route                | velo.saves     |
      | log a past ride             | velo.hist      |
      | do anything logged          | velo.activity  |
      | save my profile             | velo.profile   |
      | toggle a preference         | velo.prefs     |
      | read a notification         | velo.notifs    |
      | connect an app              | velo.connections |
      | change my plan              | velo.plan      |
      | create, edit or add people  | velo.mine      |
      | edit my account email       | velo.account   |
      | sign up                     | velo.accounts  |
      | choose light or dark mode   | velo.theme     |

  Scenario: First-run seed
    Given velo.mine is empty
    Then it is seeded (v9) with Kidical Mass Eugene (mine), GEARs and Klink Cycles (you're an admin), Friday Night Lights (invited), River Road Commute (mine, private)
    And GEARs Sunday Riverbank Ride (weekly from 2026-03-15), Kidical Mass (monthly), Ada's Birthday Loop (private) and Lantern Loop (invited)

  Scenario: v9 migration retires the made-up demo crews
    Given a stored velo.mine below v9 with Riverbank Regulars, Dawn Dirt Club and Whiteaker Wrench & Roll
    When the app loads
    Then those crews and their rides are gone, Kidical Mass Eugene, GEARs and Klink Cycles are added with my roles, and my own items stay

  Scenario: Seeded history
    Given velo.hist is empty
    Then about one in six past Eugene rides are marked as ridden
    And the activity log gets their Rode/Hosted entries plus four Created entries

  @proto
  Scenario: Past editions
    Then seeded series step back by their rule to 2025-06-13 and one-offs get earlier editions
    And past ride ids are "{id}~{date}"

  Scenario: Rider-made series
    Then a weekly or monthly rider-made ride expands to dates through 2026-09-30, minus skipped dates
    And each date's id is "{id}@{date}" except the first

  Scenario: Activity cap
    Then the activity log keeps the newest 400 entries

  Scenario: Session layout
    Then the Card/List/Map choice lasts for the session only

  @proto
  Scenario: Mock API
    When the app starts
    Then it asks VeloAPI.load() for the catalogue, which answers after about 120 ms
    And getRides({near, radius}) returns only rides within radius, soonest first, each with awayMi

  Scenario: Seed files
    Then cities, crews, rides, routes, riders, places, catalog and glossary each live in their own file under data/

  @proto
  Scenario: Seeded routes for testing
    Given a first run
    Then I've uploaded River Road Commute, River Loop + Bakery Stop, Coburg Bottoms Gravel and Thurston Hills Sunrise Climb, and co-edit Lorane Rollers
    And six routes are favorited, including Lorane Rollers
    And I own Kidical Mass Eugene, lead rides for GEARs and Klink Cycles, and I've joined Shift Community Cycles, Disciples of Dirt and Critical Mass Eugene
    And the Routes quick views "Uploaded" and "Favorites" both have results
