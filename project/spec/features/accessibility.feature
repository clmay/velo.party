Feature: Accessibility and interaction

  Scenario: Headings
    Then each screen has exactly one h1, h2 sections and h3/h4 groups and cards

  Scenario: Cards
    Then cards are articles whose title is a real button, and inner buttons stay reachable by Tab
    When I click anywhere on a card that isn't a button or link
    Then the card opens
    But selecting text on a card doesn't open it
    And no overlay covers the card's contents

  Scenario: Semantics
    Then stats use dl, dates use time[datetime] and repeating items use ul[role=list]

  Scenario: Sliders
    Then every slider has role="slider", is focusable, moves with arrow keys and exposes aria min/max/now

  Scenario: Dialogs
    Then the Location and Passkey dialogs put role="dialog" aria-modal="true" on the panel

  Scenario: Tabs
    Then the crew page's Rides · Routes tabs and the billing tabs use role="tablist", role="tab" and aria-selected

  Scenario: Esc priority
    Given the Location dialog is open
    When I press Esc
    Then it cancels and restores prior values
    Given the passkey prompt is open
    When I press Esc
    Then it dismisses
    Given a menu is open
    When I press Esc
    Then it closes

  Scenario: Contrast
    Then body text is at least 4.5:1 and headline-scale text at least 3:1

  Scenario: Reflow
    Then the date filter row switches between wide, narrow and stacked by measured width
    And ride and route cards use 1–2 columns, crew cards 1–3, and List view needs 900px
