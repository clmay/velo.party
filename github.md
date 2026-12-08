# Source

repo: clmay/velo.party
branch: static

The prototype lives on the `static` branch (a client-only static HTML/CSS/JS
prototype). `main` holds only a LICENSE.

## Last sync

date: 2026-09-28T12:00:00Z

### Updated in this project

- Split into `app/` (prototype code, data, assets) and `project/` (spec, planning, docs).

## Sync history

date: 2026-09-24T12:00:00Z


- Restructured: Application.dc.html (opens from disk or as a published artifact) with hash URLs, shared components, per-entity mock data in data/ and a mock API in lib/.
- Consistency pass across screens: one segmented control, one stat block, one month format.

date: 2026-09-23T08:15:36Z

- Added full create/edit/delete for rides, routes and crews, route-file upload, open/closed/private visibility, roles and crew joining.
- Split public profile editing from account settings.


date: 2026-09-21T18:40:00Z

- Recreated the current neobrutalist home screen from the prototype source.
- Redesigned in an editorial "civic utility" language (v2 sober, v3 convivial).
- Built a location-first interactive prototype: pick any place + radius, geolocation detection, Home / Rides / Routes / Crews.
- Removed the Notes feature entirely per product decision; Home is reached via the site title, not a nav item.
- Added a date-range filter (presets + from/to) to the rides filter panel.
- Lightened the palette and re-checked contrast.

## Screen map

| Project screen | Built from |
| --- | --- |
| *(earlier files below were retired; only Application.dc.html and its components remain)* | |
| Velo.Party Current.dc.html | index.html, styles/pages/index.css, styles/main.css, styles/tokens/*.css, scripts/ui.js, scripts/pages/index.js, scripts/data.js |
| Velo.Party Redesign.dc.html | scripts/data.js, scripts/ui.js, rides.html, ride.html |
| Velo.Party Redesign v2.dc.html | as above; enforced three-ground / six-size type system |
| Velo.Party Redesign v3.dc.html | as above; crew colour identity + rider presence |
| Velo.Party Prototype.dc.html | index.html (home structure), rides.html, routes.html, crews.html, scripts/data.js, scripts/ui.js — now multi-city |
| Velo.Party Prototype.dc.html (+ People Panel.dc.html, Ride List.dc.html) | restored from velo.party.html; CRUD, visibility and manage screens are new to this project |
| app/Application.dc.html (+ SiteHeader, SiteFooter, LocationDialog, RideList, RideCard, RouteCard, CrewCard, StatBlock, Segmented, PeoplePanel) | the prototype above, restructured |
| app/data/*.js + app/lib/api.js | scripts/data.js (VELO_RIDES, RIDE_CREWS, RIDE_HOSTS) extended: areas carry coordinates, plus a PLACES index and radius options; split per entity |

## Notes

- `Notes` / posts is removed from the product. Nav is Rides, Routes, Crews; the site title goes Home. (Superseded detail lives in project/SPEC.md.)
- Location is a point + radius, stored in `localStorage` under `velo.loc` / `velo.radius`; RSVPs, crew joins and saved routes under `velo.rsvps` / `velo.joins` / `velo.saves`.
- Rides, routes and crews are scoped by distance from the chosen point, not by city. Choosing a place with nothing nearby is a supported state and drives the empty states.
