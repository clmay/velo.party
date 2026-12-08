Feature: Presentation conventions

  Scenario: Colour cycling
    Given any list of rides, routes, crews, Home rows, map rows or pins
    Then entries take #b4402a #d9772b #f0b429 #2f7a52 #3a9cbf #3f4a9c #7d5ba6 by position
    And ride day groups continue one cycle rather than restarting

  Scenario: Detail keeps list colour
    When I open an item from a list
    Then its detail uses the colour it had there

  Scenario: Value first
    Then stats show the value above the label: "12" / "MI.", "95" / "RIDERS"
    And this holds on crew cards, crew detail, the rider profile counts and the ride log

  Scenario: One short-month format
    Then every short date reads like "Sat., Jun. 13" and every month block like "JUN."
    And September is "Sept." and May is "May"

  Scenario: Single-choice controls are joined segments
    Then date presets, the crew page's Rides · Routes tabs, Billing, Units and the editor's route mode each render as one joined segmented control
    And the selected option is ink with cream text
    And multi-select filters stay as separate chips

  Scenario: Status in rows is an eyebrow
    Given a list row with a status such as "You rode" or "Hosted"
    Then the status shows as a mono eyebrow above the name, not a boxed badge

  Scenario: Map layers
    Given a map is on screen
    When I open the Location dialog or a menu over it
    Then no map tiles, pins or zoom controls show above the dialog or menu

  Scenario: Weekday first
    Then date blocks show weekday above day: "FRI." / "12"

  Scenario: Ride cards under a day header show only the time
    Given rides are grouped by date
    Then each ride card's left column shows only the time, "5:30" over "A.M."
    And the Distance / Climb strip spans the card's full width
    When I sort by distance
    Then each card's column leads with weekday, day and month above the time

  Scenario Outline: Abbreviations
    Then "<long>" is written "<short>"

    Examples:
      | long      | short |
      | miles     | mi.   |
      | feet      | ft.   |
      | hours     | hrs.  |
      | Saturday  | Sat.  |
      | January   | Jan.  |
      | September | Sept. |
      | May       | May   |

  Scenario: Avatars
    Then initials sit on a colour hashed from the name, never green
    And neighbours in a stack never share a colour
    And yellow, blue and orange avatars use ink text

  Scenario: Fonts
    Then only Newsreader, Hanken Grotesk and IBM Plex Mono are used

  Scenario: Out of scope
    Then no screen shows mileage totals, climbing totals, speeds, PRs or segments
    And Notes/posts don't exist

  Scenario Outline: Descriptions sit at the bottom of cards
    Given a <card> card in a <layout> row
    Then its description comes after the facts and just above the footer row, if any
    And it is 14px and never more than two lines

    Examples:
      | card  | layout |
      | ride  | 2-up   |
      | ride  | 1-up   |
      | route | 2-up   |
      | route | 1-up   |
      | crew  | 3-up   |
      | crew  | 1-up   |

  Scenario: Dark mode switch in the account menu
    Given I am logged in and the site is light
    When I open the account menu and flip the sun/moon switch on the Settings row
    Then the page, cards, text and borders switch to their dark values
    And accents, buttons, avatars and map pins keep their colours
    And the menu stays open with the switch showing the moon (aria-checked="true")
    And clicking "Settings" itself still opens Settings
    And after a reload the site is still dark

  Scenario: Settings row highlights as one item
    Given the account menu is open
    When I hover the sun/moon switch
    Then the whole full-width Settings row shows the hover background

  Scenario: Theme preference in Settings
    Given I am logged in and the site is light
    When I open Settings › Appearance
    Then "Default theme" shows the sun/moon switch on the sun, beside "Swallowtail"
    When I flip the switch
    Then the site switches to dark and the name reads "Luna Moth"
    And the account-menu switch shows the moon
    And after a reload it still reads "Luna Moth"

  Scenario: First visit follows the system
    Given I have never chosen a theme
    And my system prefers dark
    When I open velo.party
    Then it opens in dark mode with no flash of light

  Scenario: Card corners share one size
    Then the ride card's RSVP button, the route card's "Ride this route" and star, and the crew card's type glyph are all 36px tall with 2px borders
    And each is top-aligned with its card's name

  Scenario: Day headers stick while scrolling
    Given a ride list grouped by date
    When I scroll down through a day's rides
    Then that day's header stays pinned to the top of the window until the next day's header replaces it
