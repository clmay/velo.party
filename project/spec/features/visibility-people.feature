Feature: Visibility, roles, people and invitations

  Scenario Outline: Visibility descriptions
    Given a <kind> is <vis> <extra>
    Then it reads "<desc>"

    Examples:
      | kind  | vis     | extra                  | desc                                                                                  |
      | ride  | public  |                        | Anyone can find it and RSVP.                                                          |
      | crew  | public  |                        | Anyone can find it and join.                                                          |
      | route | public  |                        | Anyone can find it and ride it.                                                       |
      | crew  | private |                        | Hidden from everyone else. People you add can see it. Only the owner and admins can add people. |
      | crew  | private | with members inviting  | Hidden from everyone else. People you add can see it, and can add others too.         |

  Scenario Outline: Members-invite toggle
    Given a private <kind> in the editor
    Then the toggle reads "<label>"

    Examples:
      | kind  | label                                    |
      | ride  | Riders on the list can add others        |
      | crew  | Members can invite other riders          |
      | route | People it's shared with can share it too |

  Scenario: Private items are hidden
    Given a private crew I have no role in
    Then it appears nowhere in lists, maps or search

  Scenario: Legacy visibility
    Then saved "open" loads as public and "closed" as private with members inviting

  Scenario Outline: Role labels
    Then stored role <role> reads "<crew>" on crews, "<ride>" on rides, "<route>" on routes

    Examples:
      | role    | crew    | ride    | route    |
      | owner   | Owner   | Host    | Owner    |
      | admin   | Admin   | Co-host | Editor   |
      | member  | Member  | Added   | Can view |
      | invited | Invited | Invited | Invited  |

  Scenario: People panel
    Given a rider-made crew
    Then the panel shows its visibility badge and description and "Members · {n}" (not counting invites)
    And rows sorted by role then name, "(you)" on mine, "Invited by {name}" on invites

  Scenario Outline: Admin actions
    Given I own a crew and <person> is a <role>
    Then their row offers <actions>

    Examples:
      | person | role    | actions                                  |
      | June   | member  | Make admin, Remove                       |
      | Rosa   | admin   | Make owner, Remove as admin, Remove      |
      | Theo   | invited | Cancel invite                            |

  Scenario Outline: Add people
    Given I manage a <kind>
    Then the add control reads "<label>" with "<hint>"

    Examples:
      | kind  | label              | hint                                                        |
      | ride  | Add a rider        | They'll get an invitation to RSVP.                          |
      | crew  | Invite a rider     | They'll get an invitation to join.                          |
      | route | Share with a rider | They'll be able to see this route and host rides on it.     |

  Scenario: Invite someone
    When I search "June" and add June Park to a crew
    Then she's listed as Invited and I see "June Park has been invited."

  Scenario: Share a route
    When I add June Park to my route
    Then she's listed as "Can view" and I see "June Park can now see this route."

  Scenario: Members can't add without permission
    Given I'm a member of a private crew without members inviting
    Then the panel reads "Only the owner and admins can add people here."

  Scenario: Offer crew ownership
    When I click "Make owner" on an admin of my crew
    Then I see "Ownership offered to {name}. They take over once they accept, which needs their own Organizer plan. You're still an admin."

  Scenario: Series invitations show once
    Given I'm invited to a weekly series
    Then Home lists one invitation for it

  Scenario: Ride invitations expire
    Given the ride I was invited to has happened
    Then the invitation no longer shows

  Scenario: Crew invitations don't expire
    Then a crew invitation stays until I answer it

  Scenario Outline: One Respond menu everywhere
    Given I have a pending <kind> invitation
    When I open "Respond ▼" on <place>
    Then the menu offers <options>

    Examples:
      | kind | place             | options                             |
      | ride | the Rides banner  | Going, Not going, Remove me     |
      | ride | the ride page     | Going, Not going, Remove me     |
      | ride | Home              | Going, Not going, Remove me     |
      | crew | the Crews banner  | Join crew, Decline                  |
      | crew | the crew page     | Join crew, Decline                  |
      | crew | Home              | Join crew, Decline                  |

  Scenario: Destructive answers confirm inline
    When I choose "Remove me" from Respond on the ride page
    Then the menu is replaced by "Take yourself off Lantern Loop? You won't be able to see it afterwards." with "Remove me" and "Cancel"
    When I click "Cancel"
    Then the Respond button returns

  Scenario: Routes are public by default
    When I upload a route from the ride editor
    Then "Who can see the route" has "Public" selected
    When I pick "Private"
    Then I see the checkbox "People it's shared with can share it too", unchecked

  Scenario: Private route cards say who can see them
    Given River Road Commute is private and shared with June Park
    Then its card shows "Private · shared with 1 rider" above the name
    And a private route shared with me shows "Private · shared with you"
    And public route cards show no eyebrow
