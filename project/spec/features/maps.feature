Feature: Map views

  Background:
    Given my location is Kesey Square with a 20 mi. radius

  Scenario: Filtered set
    When I switch Rides to Map
    Then every ride passing the filters shows (up to 250), not just the first page
    And my point shows with a dashed radius ring
    And the count reads "{n} rides on the map"

  Scenario Outline: Pins
    Given the <list> map
    Then <pin>

    Examples:
      | list   | pin                                                                              |
      | Rides  | date tags sit at each start, past rides faded, dotted line to a different finish |
      | Routes | map-pin teardrops point at each start                                            |
      | Crews  | initials squares sit at each home area ("The" ignored)                           |

  Scenario: Radius on the map
    Then the dashed ring carries a "20 mi." tag at its northern edge
    And a miles scale bar sits bottom right

  Scenario: No key
    Then the map has no key; pins, the ring and paths explain themselves

  Scenario: Basemap
    Then the map uses OpenTopoMap tiles: contours, hillshading, roads, water, parks and landmarks
    And nothing bike-specific clutters the base layer
    But if those tiles fail to load it switches to standard OpenStreetMap tiles

  Scenario: Empty map
    Given no ride passes the filters here
    Then it reads "No rides match these filters here. Widen the radius or clear a filter."

  Scenario: Groups
    When 60 ride pins sit close together
    Then they show as one round bubble reading "60" over "RIDES" with a "+" badge
    And its tooltip reads "60 rides close together. Click to zoom in."
    When I click it
    Then the map zooms to fit those rides

  Scenario: Synced selection
    When I pick a pin
    Then its row highlights and expands with the blurb, meta and "Open ride →"
    When I pick it again
    Then it collapses

  Scenario Outline: Picking a pin reveals its row
    Given I'm on the <page> map and the side list is scrolled so an entry's row is out of view
    When I click that entry's pin
    Then the side list scrolls to show its row at the top, expanded
    And the page itself doesn't scroll

    Examples:
      | page   |
      | Rides  |
      | Routes |
      | Crews  |

  Scenario: Same colours
    Then each pin takes the ROYGBIV colour of its row

  Scenario: Scroll zoom
    Then the wheel zooms only after the map has focus

  Scenario: Paths
    When I hover a ride or route pin or row
    Then its path draws with a white casing, list colour, start ring and chequered finish
    And the selected item keeps its path

  Scenario: Path source
    Given a route was uploaded
    Then its track draws as-is
    But other routes are bike-routed through generated waypoints and cached
    And if routing fails a smoothed dashed approximation draws

  Scenario: Detail maps
    When I open a ride or route
    Then a 300px map shows its path, fitted

  Scenario: Map zoom and tint
    When I zoom all the way in
    Then the map stays on OpenTopoMap all the way in, stopping at zoom 15
    And zooms 14–15 enlarge zoom-13 tiles, so it never turns into white building outlines
    And the base map is tinted toward the palette — softer greens, cream instead of white — while pins and routes keep their colours

  Scenario: Card map previews
    Then ride and route card previews use OpenTopoMap and fit the path with no zoom cap of the app's own

  @proto
  Scenario: Approximate paths head out of town
    Given a seeded out-and-back or loop that starts more than 1 km from the city centre
    Then its path heads away from the centre, e.g. Coburg Tempo Line runs north from Coburg into the farm roads

  Scenario: A series is one pin
    Given Foxy Fridays repeats every Friday
    When I open Rides › Map
    Then it has one pin, at its next date, and its row reads "… · ↻ Every Friday · …"
    And "{n} rides on the map" counts it once
