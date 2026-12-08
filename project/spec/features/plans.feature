Feature: Plans — Organizer and Nonprofit

  Background:
    Given I am logged in

  Scenario: Plans page
    When I open Plans
    Then Free ($0), Organizer and Nonprofit columns show with their feature lists
    And "Why charge for crews?", "If you stop paying" and "Admins ride free" explain the model

  Scenario Outline: Start a crew is gated
    Given I cannot organize
    When I use <entry>
    Then Plans opens with "Starting a crew needs an Organizer plan. Everything else on velo.party stays free."

    Examples:
      | entry                       |
      | Crews "+ Start a crew"        |
      | profile "+ Start a crew"    |

  Scenario Outline: Billing cycle
    When I choose "<cycle>"
    Then it shows "<price>" "<per>" and "<note>"

    Examples:
      | cycle              | price | per      | note                              |
      | Monthly            | $8    | a month  | Billed monthly. Cancel any time.  |
      | Yearly · save 25%  | $72   | a year   | $6 a month, billed yearly.        |

  @proto
  Scenario Outline: Checkout validation
    When I subscribe with card "<card>", expiry "<exp>" and CVC "<cvc>"
    Then <result>

    Examples:
      | card                | exp   | cvc | result                                                                   |
      | 4242 4242 4242 4242 | 08/29 | 123 | I'm an organizer                                                         |
      | 4242                | 08/29 | 123 | I see "Check the card number, expiry (MM/YY) and security code."         |
      | 4242 4242 4242 4242 | 0829  | 123 | I see "Check the card number, expiry (MM/YY) and security code."         |
      | 4242 4242 4242 4242 | 08/29 | 12  | I see "Check the card number, expiry (MM/YY) and security code."         |

  Scenario: After subscribing
    Given I came from Start a crew
    When I subscribe
    Then I see "You're an organizer now. Welcome aboard." and the crew editor opens

  Scenario Outline: Nonprofit ID label
    Given the country is <country>
    Then the ID field reads "<label>"

    Examples:
      | country        | label                          |
      | United States  | EIN                            |
      | Canada         | Charity or registration number |

  Scenario: Nonprofit validation
    When I apply without a role
    Then I see "Fill in the organization, its registration number and your role, and confirm you can act for it."

  Scenario: Nonprofit pending
    When I apply with every field and the confirmation
    Then I see "Application sent. We'll email you when it's reviewed." and "Under review"
    And I still can't start crews

  @proto
  Scenario: Demo approval
    When I click "Approve it (demo)"
    Then I see "Approved. {org} can start crews for free." and can organize

  Scenario Outline: Settings plan summary
    Given my plan is <plan>
    Then Settings › Plan reads "<line>"

    Examples:
      | plan                        | line                                                                  |
      | Free                        | Host rides, join crews, share routes. Upgrade to start your own crew. |
      | Organizer yearly, card 4242 | $72 a year · card ending 4242 · renews February 2, 2027.               |
      | Nonprofit pending for GEARs | Application for GEARs is being reviewed.                               |

  Scenario: Crews owned
    Given I own Kidical Mass Eugene
    Then Settings reads "You own 1 crew: Kidical Mass Eugene."

  Scenario: Switching cycle asks first
    Given I'm on Organizer yearly
    When I click "Switch to monthly"
    Then nothing changes yet
    And I see "Switch to monthly billing?" with the price and the date it starts
    And I see "Switch to monthly" and "Keep yearly"

  Scenario: Keep the current cycle
    Given the switch confirmation is open
    When I click "Keep yearly"
    Then the confirmation closes and I'm still billed yearly

  Scenario Outline: Confirm a cycle switch
    Given I am an organizer billed <from>, renewing Jan. 10, 2027
    When I click "<ask>" and then "<confirm>"
    Then I see "<toast>"
    And Activity shows "Changed billing"

    Examples:
      | from    | ask                         | confirm           | toast                                     |
      | yearly  | Switch to monthly           | Switch to monthly | Switched to monthly. It starts Jan. 10, 2027. |
      | monthly | Switch to yearly (save 25%) | Switch to yearly  | Switched to yearly. It starts Jan. 10, 2027.  |

  Scenario: Only one confirmation at a time
    Given the switch confirmation is open
    When I click "Cancel plan"
    Then the switch confirmation closes and the cancel confirmation opens

  Scenario: Cancel
    When I click "Cancel plan"
    Then an inline warning explains my crews pause, with "Keep my plan"
    When I confirm
    Then I see "Plan cancelled. You won't be charged again."

  Scenario: Lapsed plan pauses crews
    Given I own a crew and can't organize
    Then it stays up with the Paused banner
    And it drops out of the ride editor's crew options

  Scenario: Demo seed
    Then the demo rider starts on Organizer yearly since 2026-02-02, renewing 2027-02-02

  Scenario: Billing switch copy
    Given I'm on Organizer, billed yearly, renewing Feb. 2, 2027
    When I click "Switch to monthly"
    Then it reads "Your current plan runs through Feb. 2, 2027, after which your plan will renew at $8 each month, on the card ending {last4}."
