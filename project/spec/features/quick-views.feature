Feature: Quick views

  Background:
    Given I'm logged in

  Scenario Outline: Quick views row
    When I open <page>
    Then "Quick views" sit at the left of the View row, above the search/filter/sort toolbar, with <views>
    And each is a chip with its count in a 20px pill before the label

    Examples:
      | page   | views                                             |
      | Rides  | Going, Hosting, Invited, My crews                 |
      | Routes | Favorites, Uploaded, Shared with me, My crews   |
      | Crews  | Crews I've joined, Crews I manage, Crews I own, Invited         |

  Scenario: Combining views
    When I pick "Going" and "Hosting" on Rides
    Then I see rides I'm going to or hosting
    And the Filters count goes up by one
    And "Clear ✕" beside the row clears them

  Scenario: Counts
    Then each count is how many I'd see with only that view on, with my other filters still applied (a series counts once on Rides)

  Scenario: Past rides
    Given the Past scope
    Then "Going" reads "Rode" and shows past rides in my ride log

  Scenario: Resets
    When I change location, or "Clear all filters" / "Clear filters"
    Then quick views clear

  Scenario: Where they don't show
    Then quick views are hidden when logged out, and on crew pages

  Scenario: Quick views are in the URL
    When I pick "Going" and "Hosting" on Rides
    Then the URL is "#/rides/going+hosting"
    And opening "#/routes/favs" shows Routes with Favorites on
    And picking "Uploaded" on Routes makes the URL "#/routes/uploaded"

  Scenario: Old Uploaded links
    When I open "#/routes/mine"
    Then Routes opens with Uploaded on and the URL becomes "#/routes/uploaded"
    And Back restores the previous quick views

  Scenario: Joined, managed and owned on Crews
    Given I own Kidical Mass Eugene, I'm an admin of GEARs, and I joined Shift Community Cycles
    Then "Crews I've joined" shows only Shift Community Cycles
    And "Crews I manage" shows only the crew I'm an admin of
    And "Crews I own" shows only Kidical Mass Eugene
    And "All your crews →" on Home opens "#/crews/joined+managed+owned"

  Scenario Outline: Same grouping on every browser
    When I open <page>
    Then the View row (quick views, <right>) sits above the toolbar (search, Filters, sort)

    Examples:
      | page   | right                                  |
      | Rides  | Who can see it (All · Public · Private) and layout   |
      | Routes | Who can see it (All · Public · Private) and layout   |
      | Crews  | Who can see it (All · Public · Private) and layout   |

  Scenario: Private includes every private item
    Given Friday Night Lights is private with "Members can invite other riders" on
    When I pick "Private" on Crews
    Then Friday Night Lights shows
    And there is no "Shared" option
