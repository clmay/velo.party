Feature: Authentication
  Email first, then passkey, emailed link or password.

  Background:
    Given I am logged out

  Scenario: Email step
    When I open Log in
    Then it reads "Log in or sign up" / "Enter your email. We'll log you in, or set up a new account."
    And a hint "demo: demo@velo.party, password: "demo""

  Scenario: Invalid email
    When I continue with "sam@"
    Then I see "Enter a valid email address."

  Scenario Outline: Known and new emails
    When I continue with "<email>"
    Then the title reads "<title>"

    Examples:
      | email            | title               |
      | demo@velo.party  | Welcome back        |
      | new@example.com  | Create your account |

  Scenario: Sign-up fields
    Given I'm creating an account
    Then Name and Username fields show and "No account for this email yet. Pick a name and a username to join."
    When I type "Ada Vance-Lee" as my name
    Then Username fills in as "adavancelee"

  Scenario: Usernames don't log you in
    When I enter "samrivera" on the email step
    Then I see "Enter a valid email address."

  Scenario: Sign-up takes a free username
    Given I'm creating an account
    When I set Username to "kairusso" and submit
    Then I see "@kairusso is taken. Try another."

  Scenario Outline: Method labels
    Given I'm on <mode>
    Then methods read "<passkey>", "<link>" and "Use password instead"

    Examples:
      | mode           | passkey                     | link                    |
      | Log in         | Log in with passkey         | Email me a login link   |
      | Create account | Create account with passkey | Email me a sign-up link |

  Scenario: Saved passkey prompt
    Given this device has a passkey for demo@velo.party
    When I continue with that email
    Then 450 ms later a dialog shows "Passkey found" / "Log in with your passkey?"
    When I click "Use passkey"
    Then it shows "Confirm on your device…" and logs me in

  Scenario Outline: Dismiss the passkey prompt
    Given the passkey dialog is open
    When I <action>
    Then it closes and the methods remain

    Examples:
      | action                |
      | press Esc             |
      | click the backdrop    |
      | click "Try another way" |

  Scenario: Emailed link
    When I click "Email me a login link"
    Then I see "Check your email" / "We sent a link to {email}. It expires in 15 minutes."
    When I click "Open link (demo)"
    Then I'm logged in

  Scenario Outline: Password
    Given I chose "Use password instead" for "<email>"
    When I submit "<password>"
    Then <result>

    Examples:
      | email           | password | result                     |
      | demo@velo.party | demo     | I'm logged in              |
      | demo@velo.party | nope     | I see "Wrong password."    |
      | new@example.com |          | I see "Enter a password."  |
      | new@example.com | hunter2  | my account is created      |

  Scenario: Change email
    When I click change
    Then I return to the email step with the password cleared

  Scenario: Return after sign-in
    Given I clicked "Log in to RSVP" on a ride
    When I sign in
    Then I'm back on that ride

  @proto
  Scenario: Demo session
    When the app loads
    Then I'm logged in as Sam Rivera, demo@velo.party
