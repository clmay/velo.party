@todo
Feature: Backlog — decided but not built
  Acceptance scenarios for stories that are Ready but not built. Each group is tagged with its epic.
  They describe the target, not the current app. When an item ships, move its scenarios
  into the matching feature file, drop the @todo tag and update SPEC.md in the same turn.

  Background:
    Given the seed catalogue is loaded
    And "today" is 2026-06-13
    And I am logged in as Sam Rivera

  # EP-02 Custom roles (extend, never replace, permissions)
  Scenario: A crew defines its own roles
    Given I manage Klink Cycles
    When I add the custom roles "Ride lead", "Sweeper" and "Mech support" in the crew editor
    Then they're saved on the crew, with no starter list offered
    And Owner / Admin / Member still read that way everywhere

  Scenario: Custom roles don't change permissions
    Given Hana Sato is a member of Klink Cycles with the custom role "Mech support"
    Then she can't edit the crew, its rides or its members

  Scenario: Several roles per person
    When I give Noa Pearl "Ride lead" and "Sweeper"
    Then the People panel shows "Owner · Ride lead · Sweeper" under her name

  Scenario: Crew-wide roles apply to its series
    Given Sam Oyelaran is "Ride lead" for the Klink Tuesday shop ride series
    Then every date of that series shows "Ride lead: Sam Oyelaran" on its roster

  Scenario: One-off rides get per-date roles
    When I assign June Park "Sweeper" on a one-off Klink ride
    Then only that ride shows "Sweeper: June Park"

  Scenario: Taking a ride role RSVPs you
    Given I'm assigned "Sweeper" on a ride I haven't RSVP'd to
    Then I'm going to that ride

  Scenario: Solo hosts type roles per ride
    Given a ride I host with no crew
    When I add Kai Russo as "Sweeper"
    Then that role exists only on this ride

  Scenario: An open slot
    Given a ride shows "Sweeper needed"
    When I tap "Offer to sweep"
    Then the ride's managers get a request to approve
    When one approves
    Then the roster reads "Sweeper: {me}" and I'm going

  Scenario: Stepping down from a role
    Given I'm "Mech support" on a ride
    When I pick "Step down"
    Then the role is removed and the person who assigned it is notified

  Scenario: Cancelling your RSVP frees the role
    Given I'm "Sweeper" on Saturday's ride
    When I cancel my RSVP
    Then the roster shows "Sweeper needed" again and the ride's managers are told

  Scenario: Invitations mention the role
    When I invite Theo Marsh to a private ride as "Ride lead"
    Then his invitation reads "{me} invited you to ride as Ride lead"

  # EP-03 Pals, Ridden with, visibility
  Scenario: Sending a pal request
    Given June Park is not my pal
    When I open her profile and click "Add as pal"
    Then the button reads "Request sent · Cancel"
    And velo.pals stores "June Park": "sent"

  Scenario: Answering a pal request
    Given Kai Russo sent me a pal request
    Then Home's pending invitations show it with Accept and Decline
    When I accept
    Then his profile shows "Pals ✓"

  Scenario: Riding buddies is renamed
    Then my profile's card and section are titled "Ridden with"
    And they list riders I've shared a ride with, most rides together first

  Scenario Outline: Visibility levels
    Given a ride with visibility <level>
    Then <who> can see it

    Examples:
      | level   | who                                                                        |
      | Public  | anyone                                                                     |
      | Pals    | pals of any host, plus members of any hosting crew                         |
      | Private | only the people and crews it's shared with, including later crew joiners  |

  Scenario: Hosts listed people first
    Given a ride hosted by GEARs, Ana Ruiz and June Park
    Then it reads "Hosted by Ana Ruiz, June Park and GEARs"

  Scenario: One picker for people and crews
    When I type in the ride editor's hosts picker
    Then suggestions run crewmates, then crews, then pals, then ridden with, then everyone

  Scenario: A crew never owns a crew
    When I add hosts to a crew's admin list
    Then crews aren't offered

  Scenario: View as a pal
    When I open "#/profile/as-pal"
    Then my profile renders as a pal would see it

  # EP-16 News (constraints only; on hold)
  Scenario: News has no interactions
    Then news posts show no likes, reactions, comments, replies, share counts, follower counts or view counts

  # EP-05 Rider journey
  @todo
  Scenario Outline: Share anything
    When I open a <item> and press "Share"
    Then I can copy its link, use my device's share sheet or pick a social network
    And no share counts show anywhere
    Examples:
      | item    |
      | ride    |
      | route   |
      | crew    |
      | profile |

  @todo
  Scenario: Add a ride to my calendar
    Given I'm going to Friday Night Lights
    When I press "Add to calendar" on its detail page
    Then I can download an .ics file or open Google, Apple or Outlook calendar
    And for a series I choose "This date" or "Every date"
