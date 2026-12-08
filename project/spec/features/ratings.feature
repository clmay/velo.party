Feature: Ratings and derived values

  Scenario Outline: Pace words
    Given spice <n>
    Then Pace reads "<word>"

    Examples:
      | n | word      |
      | 1 | Very easy |
      | 2 | Easy      |
      | 3 | Moderate  |
      | 4 | Brisk     |
      | 5 | Very fast |

  Scenario Outline: Surface words
    Given rowdy <n>
    Then Surface reads "<word>"

    Examples:
      | n | word        |
      | 1 | Smooth      |
      | 2 | A few bumps |
      | 3 | Bumpy       |
      | 4 | Rough       |
      | 5 | Very rough  |

  Scenario Outline: Default roughness
    Given a route's roughest surface is <surface>
    Then roughness defaults to <n>

    Examples:
      | surface     | n |
      | Road        | 1 |
      | Bike path   | 1 |
      | Gravel      | 3 |
      | Easy trail  | 3 |
      | Rough trail | 5 |

  Scenario: Terrain
    Given a profile scaled to the ride's climb
    Then climbs of at least 10 m are scored H² / (10·L)
    And the hardest counts in full, others weighted 0.5·(1 + e^(−d/5000))
    And the total maps Flat <0.15, Rolling <0.5, Hilly <1.5, Steep hills <3.5, else Mountainous

  Scenario Outline: Derived speed
    Given no host speed, pace <pace> and surfaces <surf>
    Then speed reads "<mph>"

    Examples:
      | pace | surf          | mph   |
      | 3    | Road          | 12–15 |
      | 5    | Road, Gravel  | 16–19 |
      | 1    | Gravel, Rough trail | 4–6   |

  Scenario: Host speed
    Given the host set "14-16"
    Then speed reads "14–16"

  Scenario Outline: Duration
    Given <miles> mi. at <mph> mph
    Then duration reads "<text>"

    Examples:
      | miles | mph   | text     |
      | 10    | 12–15 | 45 min.  |
      | 13    | 12–15 | 1 hr.    |
      | 20    | 12–15 | 1½ hrs.  |

  Scenario: Route inheritance
    Given a ride uses a route
    Then it takes the route's km, m, surfaces, profile, roughness and shape

  Scenario: Shape without a route
    Then a ride is "Point to point" when its end differs from its start, else "Loop"

  Scenario Outline: Units
    Given <stored>
    Then it shows "<shown>"

    Examples:
      | stored  | shown     |
      | 16 km   | 10 MI.    |
      | 152 m   | 500 FT.   |
      | 07:00   | 7:00 A.M. |
      | 18:30   | 6:30 P.M. |

  @proto
  Scenario: Generated rosters
    Then seeded rides have 4, 7, 11, 16, 24 or 38 riders, hosts first

  Scenario: Meter words align right
    Wherever Pace, Terrain and Surface meters show (ride and route cards, list rows, detail pages)
    Then each meter's word ("Brisk", "Flat", "Smooth") is right-aligned in its column

  Scenario Outline: Suggested bike tag
    Given a ride on <surfaces> with Surface <rowdy>
    Then its first tag is "<bike>"

    Examples:
      | surfaces            | rowdy | bike          |
      | Road                | 1     | Any bike      |
      | Bike path, Road     | 2     | Any bike      |
      | Gravel, Road        | 3     | Wider tires   |
      | Easy trail          | 3     | Wider tires   |
      | Road                | 4     | Mountain bike |
      | Rough trail         | 5     | Mountain bike |

  Scenario: Host picks the bike
    Given a gravel ride whose host typed "Mountain bike" in its tags
    Then its first tag is "Mountain bike" and no other bike tag shows

  Scenario: Old surface names
    Given a saved ride from before the rename with surfaces Shared path and Dirt
    Then it shows Bike path and Easy trail
