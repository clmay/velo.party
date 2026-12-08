Feature: Activity

  Background:
    Given I'm logged in

  Scenario: Getting there
    Then the bell's footer has "All activity →" and the account menu has "Activity"
    When I click either
    Then "#/activity" opens with the h1 "Activity." and "{n} entries"

  Scenario: One stream
    Then my ride, route and crew actions and the bell's notifications are listed together, newest first, under month bars like "June 2026"
    And there are no filters and no "waiting for you" group; unanswered invitations stay on Home

  Scenario: Logging people changes
    Given I host a private ride
    When I invite Kai Russo from its People panel
    Then Activity lists "Invited Kai Russo" with the ride's name

  Scenario: Changing a reply
    Given I declined the invitation to Friday Night Lights
    Then its row reads "Invitation · Declined invite" in red with "Change reply →"
    When I click "Change reply →"
    Then the crew opens so I can answer again

  Scenario: Cleared notifications stay here
    When I clear all in the bell
    Then those notifications are still in Activity

  Scenario: Paging
    Given more than 40 entries
    Then "Show {n} more" adds up to 40 more

  @proto
  Scenario: Notification times
    Then notifications carry the bell's made-up times
