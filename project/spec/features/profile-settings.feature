Feature: Profile and Settings

  Scenario: Own profile
    When I open my profile
    Then the hero shows my avatar, "@handle", my name, "Joined {Mon.} {YYYY}", "Home base: {area}" and my bio or "No bio yet."
    And "Edit profile" and "Settings →" sit under the avatar
    And a Riding buddies card on the right shows up to 12 faces and "{n} riders you've shared a ride with."
    And tiles Going, Hosting, Routes and Crews follow, value above label, each with a ROYGBIV top bar
    And the sections run Your rides, Your routes, Your crews, Ride log, Riding buddies

  Scenario: Filter my rides on my profile
    When I pick "Hosting" above Your rides
    Then only rides I'm hosting show
    And with none, it reads "You're not hosting anything coming up. Add a ride to host one."

  Scenario: Filter my routes and crews on my profile
    Then Your routes offers "All", "Uploaded" and "Favorites"
    And Your crews offers "All", "Joined", "Managing" and "Owned"
    When I pick "Owned" above Your crews
    Then only crews I own show, with the eyebrow "Owned"
    And the Crews tile still counts every crew I'm in

  Scenario: Another rider
    When I open Mira Okafor's profile
    Then the username reads "@miraokafor" and the bio "Rides with {first crew}."
    And the sections are titled "Mira's rides", "Mira's routes" and "Mira's crews"
    And with nothing coming up, it reads "Mira Okafor has no upcoming rides."
    And there's no Edit profile, Home, All · Going · Hosting or Your activity

  Scenario: My crews
    Then "Your crews" lists crews I own, then admin, then joined, with eyebrows "Owned", "Managing" and "Joined"
    And each row reads "{area} · {n} members"
    And "+ Start a crew" sits in the section bar

  Scenario: Edit profile
    When I click "Edit profile"
    Then fields for name, bio and home base show with "This is what other riders see. Account details and preferences are in Settings."
    When I change my bio and click "Save profile"
    Then I see "Profile saved."
    When I edit again and click "Cancel"
    Then nothing changes

  Scenario: Profile needs a name
    When I clear my name and click "Save profile"
    Then I see "Your name can't be empty."

  Scenario Outline: Changing my username
    Given I'm on Settings › Account
    When I type "<username>" in Username
    Then <result>

    Examples:
      | username      | result                                                                                   |
      | @sam.rides_22 | it saves as "sam.rides_22" and the note reads "Your profile shows @sam.rides_22. You always log in with your email, so changing it is safe." |
      | s             | I see "Usernames are 2–24 letters, numbers, dots or underscores." and nothing saves      |
      | sam rides     | I see "Usernames are 2–24 letters, numbers, dots or underscores." and nothing saves      |
      | miraokafor    | I see "@miraokafor is taken. Try another." and nothing saves                             |

  Scenario: Home base privacy
    Given Home base is set to "My crews" in Settings › Privacy
    When I view my profile as "Any rider"
    Then there's no "Home base" in the meta line
    And the note reads "You share your home base only with riders in your crews."

  Scenario Outline: View my profile as someone else
    Given Your routes is "<routes>"
    When I pick "<who>" in View as
    Then the URL is "#/profile/as-<slug>"
    And the bar reads "Viewing as <label>. This is what they see; nothing here is editable."
    And the Routes section is <shown>

    Examples:
      | routes      | who                        | slug     | label                      | shown  |
      | My crews    | Any rider                  | anyone   | any rider                  | hidden |
      | My crews    | A crewmate                 | crewmate | a crewmate                 | shown  |
      | Ridden with | Someone you've ridden with | ridden   | someone you've ridden with | shown  |
      | Only me     | A crewmate                 | crewmate | a crewmate                 | hidden |

  Scenario: Viewing as hides owner controls
    When I view my profile as "A crewmate"
    Then there's no Edit profile, Settings link, segmented controls, privacy notes or Your activity
    And sections are titled "{first}'s rides", "{first}'s routes" and "{first}'s crews"
    When I click "Back to your view"
    Then the URL is "#/profile"

  Scenario: Closed profile as seen by others
    Given Profile is visible is off
    When I view my profile as "Any rider"
    Then only my avatar, @username and name show
    And the note reads "Your profile is closed, so they see only your name and face."

  @proto
  Scenario: Testing another rider's privacy
    When I open Nadia Petrov's profile and expand "Prototype: test Nadia's privacy"
    Then it says whether we share a crew and how many times we've ridden together
    When I set Nadia's Routes to "Only them"
    Then Nadia's routes section and Routes tile disappear
    And the note reads "Nadia keeps their routes to themselves."
    When I click "Reset to Nadia's settings"
    Then her seeded settings are back

  @proto
  Scenario: A closed rider profile
    Given a rider's profile is not visible
    When I open it
    Then I see "{first}'s profile is closed. You can still see them on ride rosters and crew member lists."
    And no bio, tiles or sections show

  Scenario: Ride log
    Then "Your ride log" shows Rides, Hosted, Riders met, Crews, each a link ending in "→"
    And Riders met jumps to "Riding buddies"
    And "Regular at {series}: {n} times." when a series has more than one ride
    And "Latest rides" lists the latest six "{Ago} · {area} · {n} rode", marked "Hosted" where I hosted
    And there is no calendar heatmap

  Scenario: Riding buddies
    Given I've shared past rides with other riders
    Then "Riding buddies" shows "{n} riders" and "Riders you've shared a ride with, most rides together first."
    And every one of them is listed with name and "{n} rides together", with no "+{n} more"
    And each opens that rider's profile

  Scenario: See everyone
    Given I've ridden with more than 12 riders
    When I click "See everyone →" on the Riding buddies card
    Then the Riding buddies section lists all {n} riders

  Scenario: No riding buddies yet
    Given I've logged nothing
    Then Riding buddies reads "Nobody yet. Ride with others and they show up here."

  Scenario Outline: Section privacy notes on my own profile
    Given Settings › Privacy has "<setting>" set to "<value>"
    Then my profile's <section> reads "<note>" with "Change in Settings"

    Examples:
      | setting             | value    | section   | note                                                              |
      | Your rides          | My crews    | Coming up | Only riders in your crews can see this section.                |
      | Your rides          | Ridden with | Coming up | Only riders you've ridden with can see this section.           |
      | Your routes         | Only me     | Routes    | Only you can see this section.                                 |
      | Your crews          | My crews    | Crews     | Only riders in your crews can see your crews.                  |
      | Profile is visible  | off         | header    | Your profile is closed. Other riders only see your name and face. |

  Scenario: Empty ride log
    Given I've logged nothing
    Then it reads "No rides in your log yet. Mark past rides “I was there” to add them."

  Scenario: No fitness stats
    Then no mileage, climbing, speed, PR or segment totals appear anywhere

  Scenario: Settings account
    When I open Settings
    Then Account has an email field saved as I type, "Log out", and a link to edit my public profile

  Scenario: Default location
    Then it reads "Kesey Square · within 20 mi." with Change
    But with my own position it reads "Your location · within 20 mi."

  Scenario: Location & formats
    Then "Location & formats" has Default location, Units (Miles · Kilometres), Time format (12-hour · 24-hour), Week starts on (Sunday · Monday) and Open places in, a dropdown of Google Maps, Apple Maps and OpenStreetMap

  Scenario: 24-hour time
    When I choose "24-hour"
    Then the note reads "Rides roll out at 09:30."
    And every ride time shows as "09:30" with no A.M./P.M.

  Scenario: Week start
    When I choose "Monday"
    Then the rides calendar starts each week on Monday

  Scenario: Map app
    When I choose "Apple Maps"
    Then a ride's start line links "Open in Apple Maps ↗" to maps.apple.com, in a new tab

  @proto
  Scenario: Units not applied
    When I choose Kilometres
    Then distances still show in miles

  Scenario: Notification toggles
    Then "Notifications" has rounded sliding switches (role "switch", aria-checked; knob right and moss track when on, grey when off), each with a one-line description:
      | All notifications              |
      | Ride reminders                 |
      | Changes to rides I'm going to  |
      | Someone joins my ride          |
      | New rides from my crews        |
      | Invitations and shares         |
      | New rides near me              |
      | Email me too                   |
    And it ends "Sign-in links, receipts and security emails always send, whatever you pick here."

  Scenario: All notifications
    When I switch "All notifications" off
    Then every notification switch except "Email me too" turns off
    And the bell reads "Notifications are off."
    When I switch it back on
    Then they all turn on

  Scenario: Privacy
    Then "Your profile" has switches Profile is visible and Show me on ride rosters
    And there is no "Show the rides I'm going to" switch; Your rides = Only me does that job

  @proto
  Scenario: Privacy settings are recorded, not enforced
    Then other riders' views don't change yet

  Scenario: Connected apps
    Then "Connected apps" lists Ride with GPS, Strava, Komoot, MapMyRide, Bikemap, Google Maps and Garmin Connect, each with Connect
    And every description is about importing; none mentions sending to a device
    When I click Connect on Strava
    Then I see "Strava connected." and its line starts "Connected · "
    And its button reads "Disconnect"

  @proto
  Scenario: Connecting records the choice only
    Then no account is linked and nothing is imported

  Scenario Outline: Who can add me
    When I choose "<option>"
    Then the note reads "<note>"

    Examples:
      | option              | note                                                                                        |
      | Anyone              | Any rider can add you. You can always decline.                                              |
      | People in my crews  | Only riders who share a crew with you can add you.                                          |
      | Nobody              | People can still share public rides with you. You'll join private things by asking the host. |

  @proto
  Scenario: Delete account
    When I click "Delete my account"
    Then it asks "Are you sure? This can't be undone."
    When I click "Delete permanently"
    Then I'm logged out

  Scenario: Settings section rail
    When I open Settings
    Then a "Settings sections" nav on the left links Account, Notifications, Privacy, Location & formats, Appearance, Connected apps, Plan and Delete account, in page order
    And each link has a ROYGBIV left edge by position, starting red
    When I click "Privacy"
    Then the page scrolls to Privacy, the URL is "#/settings/privacy" and Privacy is marked current
    When I scroll to the bottom
    Then "Delete account" is marked current

  Scenario: Settings rail on narrow screens
    Given the window is under 900px wide
    Then the section links wrap in a row above the sections

  Scenario: Route eyebrows on my profile
    When I open my profile
    Then routes I made read "Uploaded" and routes I favorited read "★ Favorited"
    And on Mira Okafor's profile her routes read "Uploaded by Mira"

  Scenario: Privacy is grouped
    When I open Settings › Privacy
    Then I see the groups "Your profile", "Who sees each part of your profile" and "Who can add you to private things", in that order

  Scenario: Privacy switch copy follows the switch
    When I turn "Show me on ride rosters" off
    Then its note reads "You count toward the number going but show as a blank “Private rider” face. Hosts and co-hosts still see your name."
    And on a ride I'm going to, my roster face is a blank "·" and the line reads "You're on this list as a private rider. Hosts see your name."

  Scenario: Closing my profile puts section audiences on hold
    When I turn "Profile is visible" off
    Then Home base, Your rides, Your routes and Your crews dim and stop responding
    And a note reads "Your profile is closed, so these four are on hold: nobody but you can see them until you open it again."

  Scenario: Audience notes use real numbers
    Given I'm in 8 crews and have shared rides with 23 riders
    When I pick "My crews" for Private rides
    Then its note reads "Only members of your 8 crews can add you to a private ride."
    When I pick "Ridden with" for Your routes
    Then its note reads "Routes you've uploaded or favorited. Shown only to the 23 riders you've shared a ride with."

  Scenario: Profile audiences include people I've ridden with
    Then "Your rides", "Your routes" and "Your crews" each offer "Everyone", "My crews", "Ridden with" and "Only me"
    When I pick "Ridden with" for Your routes
    And my profile's Routes section notes "Only riders you've ridden with can see this section."

  Scenario: Who can add me, per kind
    Then "Private rides", "Private routes" and "Private crews" each offer "Anyone", "My crews", "Ridden with" and "Nobody", with "Anyone" selected
    When I pick "Nobody" for Private routes
    Then its note reads "No one can share a private route with you. Public routes are unaffected."
    And the rides and crews rows are unchanged
    When I pick "Ridden with" for Private crews
    Then its note reads "Only the {n} riders you've shared a ride with can invite you to a private crew."
