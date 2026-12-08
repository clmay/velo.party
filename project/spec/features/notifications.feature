Feature: Notifications

  Background:
    Given I'm logged in

  Scenario: The bell
    Then a bell button sits left of my avatar in the header, labelled "Notifications, {n} new"
    And unread updates show as a sun-yellow count badge on it ("9+" over nine)

  Scenario: Opening the panel
    When I click the bell
    Then a panel opens with no title bar: a toolbar with "{n} unread" and "Mark all read"
    And each row has a ROYGBIV stripe, a type eyebrow, a time ago, a one-line title and a detail line, and no buttons
    And unread rows are sun-tinted with a red dot
    And it ends with "Notification settings →"
    And Esc or a click outside closes it

  Scenario Outline: Updates in the bell
    Given "<setting>" is on
    Then I see "<kind>" updates like "<title>"

    Examples:
      | setting                 | kind               | title                                                  |
      | Invitations and shares  | Shared route       | {owner} shared {route} with you.                       |
      | Someone joins my ride   | New RSVPs          | {rider} and {n} others are going to {ride}.            |
      | New rides from my crews | New from your crew | {crew} added {ride}.                                   |
      | New rides near me       | This week near you | {n} rides within 20 mi. of Kesey Square this week.     |

  Scenario: Things that need me stay on Home
    Given I have 2 invitations and 1 ride tomorrow
    Then the bell has no invitation or reminder rows
    And the bell's badge doesn't count them
    And At a glance on Home lists them with their buttons

  Scenario: Turning a kind off
    When I switch "Ride reminders" off in Settings
    Then reminders still show on Home

  Scenario: Opening a notification
    When I click a notification
    Then it's marked read and its ride, crew or route opens
    And the weekly roundup opens Rides for today through Friday

  Scenario: Mark all read
    When I click "Mark all read"
    Then the badge disappears and every row loses its tint

  Scenario: Answering an invitation
    When I join the crew from Home or its page
    Then it leaves At a glance and the account menu's "{n} new" badge drops by one

  Scenario: Nothing to show
    Given nothing is waiting
    Then the panel reads "You're all caught up." and "Updates about your rides, routes and crews show up here. Invitations and reminders wait for you on Home."

  Scenario: Notification settings link
    When I click "Notification settings →"
    Then Settings opens scrolled to Notifications

  @proto
  Scenario: Derived notifications
    Then notifications are worked out from invitations, my rides and my crews on each load, with made-up times
    And "Changes to rides I'm going to" has no events to show yet

  Scenario: One menu on narrow screens
    Given the window is under 900px wide
    Then there is no bell, and my avatar shows the unread count badge, labelled "Account and notifications, {n} new"
    When I open it
    Then it starts with the "{n} unread" / "Mark all read" toolbar and the 3 newest unread notifications
    And "See all {n} notifications" expands the list in place and "Show fewer" folds it back
    And closing the menu any way (Esc, outside click, picking an item) and reopening it shows the 3 newest again
    And "Settings →" opens Settings at Notifications
    And the profile row and account items follow

  Scenario: Updates have nothing to do
    Then no bell row has a button: clicking a row opens its ride, route or page

  Scenario: Series invitations on Home
    Given the At a glance band lists the Lantern Loop invitation
    When I open its "Respond ▼" menu
    Then it offers "Going to next", "Going to whole series", "Not going" and "Remove me"

  Scenario: The bell is an inbox
    Given 2 unread and 3 read notifications
    When I open the bell
    Then only the 2 unread show, under "2 unread" and "Mark all read"
    When I click "Mark all read"
    Then I see "All read. They're on your Activity page."
    And the panel reads "You're all caught up." and "Notifications you've read are on your Activity page."
    And all 5 are listed on Activity

  Scenario: Opening one marks it read
    When I open a notification from the bell
    Then it's not in the bell next time, and it's on Activity
