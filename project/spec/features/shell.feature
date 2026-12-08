Feature: Global shell
  Header, masthead, footer, navigation and toasts shared by every screen.

  Background:
    Given the seed catalogue is loaded
    And "today" is 2026-06-13

  Scenario: Landmark order
    Then the page reads skip link "Skip to content", header, colour bar, masthead, main#main, footer

  Scenario: Primary navigation
    Then the nav items are "Rides", "Routes", "Crews" and there is no "Home" item
    And the active item has a 2px bottom border and aria-current="page"

  Scenario: Site title goes Home when logged out
    Given I am logged out
    When I click the site title
    Then I see the marketing Home

  Scenario: Site title goes Home when logged in
    Given I am logged in
    When I click the site title
    Then I see the logged-in Home with "Hi, {first name}."

  Scenario Outline: Location chip
    Given my location is <location>
    Then the chip reads "<chip>"

    Examples:
      | location                             | chip                        |
      | not set                              | Set location                |
      | the place Kesey Square, radius 20    | Kesey Square · 20 mi.       |
      | my own position near Kesey Square    | Near Kesey Square · 20 mi.  |

  Scenario: Own-location marker
    Given my location came from "Use my location"
    Then the chip shows a filled "you" dot instead of the pin

  Scenario: Logged-out actions
    Given I am logged out
    Then the header shows "Log in" and "Sign up", both opening the email step

  Scenario: No global Add menu
    Given I am logged in
    Then the header has no "+ Add" menu
    And Rides, Routes and Crews each show their own "+ Add a ride", "+ Upload a route" and "+ Start a crew" button

  Scenario: Account menu
    Given I am logged in
    When I open the account menu
    Then it shows a header with my initials, name and email that opens my profile
    And items "Dashboard", "Settings", "Activity", "Log out"
    And "Dashboard" opens Home

  Scenario: Invitation indicators
    Given I have 2 pending invitations
    Then the bell shows an unread count badge
    And the account menu's Dashboard item has a "2 new" badge

  Scenario: Menus close
    Given a menu is open
    When I press Esc, pick an item, or press the mouse outside it
    Then it closes

  Scenario Outline: Masthead
    When I am on <screen>
    Then the eyebrow reads "<eyebrow>" and the title "<title>"

    Examples:
      | screen          | eyebrow                        | title             |
      | Rides           | Kesey Square · within 20 mi.   | Rides             |
      | Routes          | Kesey Square · within 20 mi.   | Routes            |
      | a ride          | Ride                           | the ride's name   |
      | a route         | Route                          | the route's name  |
      | a crew          | Crew                           | the crew's name   |
      | a profile       | Rider                          | the rider's name  |
      | Settings        | Account                        | Settings          |
      | a new ride      | Create                         | New ride          |
      | editing a route | Edit                           | Edit route        |

  Scenario: Own-location eyebrow
    Given my location is my own position near Kesey Square
    Then list eyebrows read "Near Kesey Square · within 20 mi."

  Scenario: Colour bar
    Then a ROYGBIV bar of seven colours sits under the header

  Scenario: Footer
    Then the footer's "Ride" column links Rides and Routes, and its "Community" column links Crews and Glossary
    And "Connect" shows six 30px icons in a 3×2 grid (Instagram, Facebook, Threads, Bluesky, Mastodon, Reddit), each opening in a new tab
    And a "Built for the love of bikes by Chase May" credit with "velo.party on GitHub"

  Scenario: Back
    Given I opened a ride from Rides
    When I click "← Back"
    Then I return to Rides

  Scenario: Toasts
    When an action confirms, e.g. I join a crew
    Then a role="status" toast shows at the bottom for 3.4 seconds
    And a newer toast replaces it

  Scenario Outline: Real URLs
    When I open "<url>"
    Then I see <screen>
    And Back returns to the previous screen, and Refresh keeps me here

    Examples:
      | url                     | screen                   |
      | #/                      | Home                     |
      | #/dashboard/history     | Activity                 |
      | #/rides                 | Rides                    |
      | #/ride/eu-1             | that ride's detail       |
      | #/crew/eugene:ruckus    | Whiteaker Night Riders   |
      | #/new/ride              | the ride editor          |
      | #/settings              | Settings                 |

  Scenario: Link to something that's gone
    When I open "#/crew/nope"
    Then I land on Crews with the toast "That crew isn't here anymore. Here's what's near you."

  Scenario: Opened straight from disk
    Given I unzipped the project download
    When I double-click app/Application.dc.html
    Then the header, rides, cards and footer all render, with no server
    And "#/rides" style links work from the address bar
