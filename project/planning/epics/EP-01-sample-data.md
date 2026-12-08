# EP-01 · Realistic sample data

- **Status:** In progress · **Priority:** Now · **Target:** v0.10
- **Spec:** SPEC §7 · **Scenarios:** `data-persistence.feature`, `crews.feature`, `home-logged-in.feature`

**Goal.** Every city's crews, rides, routes and places are real, so the prototype reads like the product will.

## Decided
- Keep every city (Eugene, Portland, Phoenix, Chicago, Boston) and make each realistic.
- Crews are real orgs named as they name themselves; only people are fictional. One or two small invented crews (Whiteaker Night Riders, Friday Night Lights).
- Nothing impossible: no bikes where they aren't allowed (Spencer Butte, Mount Pisgah trails, Ridgeline west of Fox Hollow).
- The demo rider owns Kidical Mass Eugene and admins GEARs and Klink Cycles; the invented Regulars, Dawn Dirt Club and Wrench & Roll are retired (velo.mine v9).

## Stories

### VP-101 · Eugene crews, rides, routes, areas and start points
Story · Done · Now · L

Rewrote data/crews, rides, routes, cities, places.

### VP-102 · Portland, Phoenix, Chicago and Boston
Story · Done · Now · L

Real clubs, shops and events per city.

### VP-103 · Seed v9 and migration
Chore · Done · Now · M

Demo rider's roles moved into real crews.

### VP-104 · Replace Mount Pisgah
Chore · Done · Now · S

Bikes aren't allowed; now the Row River Trail from Mosby Creek Trailhead (route eu-r6, ride eu-12, area Cottage Grove).

### VP-105 · Fact-check the seed
Spike · Needs review · Now · M

Owner to confirm: Life Cycle Bike Shop location (Downtown); Row River distance (24 km out and back) and trailhead coordinates; Ridgeline–Mount Baldy trace; Eugene Velo type (Community); Hutch's and UO Cycling details; other cities' clubs (PWTC, Zoobomb, NWTA, CCC, TBAG, MBAA, Bike Saviours, Chicago Cycling Club, Active Trans, CAMBr, CRW, Bikes Not Bombs, NEMBA, Landry's).

### VP-106 · Stale seeded Activity
Bug · Ready · Next · S

Seeded Activity still logs "Created Riverbank Regulars" and "Regulars' River Laps" (retired in v9).
