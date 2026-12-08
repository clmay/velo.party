# Velo.Party — Product Specification

Version: **0.10.0** (see `CHANGELOG.md`).

Status: describes the current prototype (in `app/`: `Application.dc.html`; seed data in `data/*.js`, assembled by `lib/api.js`; maps in `lib/map.js`). Source repo `clmay/velo.party`, branch `static`.
Acceptance scenarios live in `spec/features/*.feature`. This document and the features must agree with each other and with the app.
**[Proto]** marks prototype shortcuts to replace before shipping (`@proto` in features).

Goal: someone should be able to rebuild the whole app from this spec plus `data/*.js`. Related documents: `spec/JOURNEYS.md` (end-to-end journeys and how complete each step is), `spec/LIFECYCLES.md` (states and transitions per entity), `planning/BACKLOG.md` (the backlog).

---

## 1. Product summary

Velo.Party helps people find group bike rides near them, pick one that suits them, RSVP and show up. Tagline: **"Ride bikes, make friends."** Logged-out Home extends it: "Ride bikes, make friends, any bike, any pace."

- **Location first.** Everything is filtered by distance from a point the rider picks, plus a radius. There are no city pages.
- **Nav:** Rides · Routes · Crews. The site title goes Home; there is no Home nav item.
- **Logged-in Home** is At a glance plus previews of your rides, routes and crews (4.14). The marketing Home is for logged-out visitors. Quick views replace the old Dashboard.
- **Removed on purpose:** Notes/posts. Fitness stats (mileage or climbing totals, speeds, PRs, segments).
- **Money:** everything is free except starting and owning crews, which needs an Organizer plan (free for nonprofits).

Users: **riders** (find, RSVP, log), **hosts** (create and run rides), **crews** (ongoing groups that host rides), **organizers** (crew owners on a plan).

---

## 2. Global shell

### 2.1 Order and landmarks
Skip link ("Skip to content") → `<header>` → ROYGBIV colour bar → masthead → `<main id="main">` → `<footer>` → toast area. Each screen has one `h1`.

### 2.2 Header
- Logo/site title (aria-label "velo.party home") goes Home.
- Primary nav Rides · Routes · Crews. Active item: 2px bottom border and `aria-current="page"`; inactive text `#b6ccbb`, active `#f4f1e6`.
- **Location chip:** "{label} · {radius} mi."; own location shows a filled "you" dot and the label "Near {place}"; no location shows "Set location". Opens the Location dialog.
- **Logged out:** "Log in" and "Sign up" (both open the email step of auth).
- **Logged in:**
  - No global "+ Add" menu: each list page has its own add button ("+ Add a ride" on Rides, "+ Upload a route" on Routes, "+ Start a crew" on Crews).
  - The bell and your avatar are 38px circles (2px `#557162` ring), matching round faces everywhere else; count badges sit on their top-right edge.
  - Avatar menu ("Account menu"):
    - A header row with your initials, name and email, which opens your profile.
    - Dashboard, with a "{n} new" badge when there are invitations. It opens Home.
    - Settings, with a small sun/moon switch at the right of the row (`role="switch"`, "Dark mode", `aria-checked`) that flips the theme without closing the menu (section 8, Themes).
    - Activity (4.21).
    - Log out.
  - **Notifications bell** (left of the avatar; section 4.19). Its sun-yellow count badge shows unread notifications; pending invitations arrive there, so the avatar carries no dot.
  - **Under 900px wide** the bell is hidden and the avatar does both jobs: it takes the round unread count badge and is labelled "Account and notifications, {n} new". Its panel (`role="region"`) opens with a Notifications section — "{n} Notifications", "Mark all read", the 3 newest rows, "See all {n} notifications" (expands in place; "Show fewer" folds it back) and "Settings →" (Settings › Notifications) — then the profile row and account items. Reopening the menu folds the list back to 3.
- Menus close on Esc, on picking an item, or on mousedown outside them.

### 2.3 Masthead
| Screen | Eyebrow | Title |
| --- | --- | --- |
| Home, Rides, Routes, Crews | `{place or "Near {place}"} · within {r} mi.` | Ride bikes, make friends, any bike, any pace. / Rides / Routes / Crews |
| Ride / Route / Crew detail | Ride / Route / Crew | the item's name |
| Profile | Rider | the rider's name |
| Settings | Account | Settings |
| Auth | Account | Log in, or Create an account |
| Editor | Create or Edit | New {kind} / Edit {kind} |
Without a location the eyebrow is empty.

### 2.4 Footer
- Links:
  - Two columns: **Ride** (Rides, Routes) and **Community** (Crews, Glossary).
  - Log in or Log out.
- "Connect": six 30px icon links in a 3×2 grid (14px glyphs, from `icons/`): Instagram, Facebook, Threads, Bluesky, Mastodon, Reddit, opening in a new tab.
- "Built for the love of bikes by Chase May" credit, with a GitHub link ("velo.party on GitHub").

### 2.5 Navigation model
- Single page, one `view`: `home | rides | routes | crews | ride | route | crew | profile | settings | editor | manage | auth | glossary | plan`, plus `sel` (the id being viewed) and `backTo`.
- Detail, auth, settings, editor, plan and glossary screens set `backTo` to the view they came from. "← Back" returns there.
- `manage` (the old Dashboard) is retired: any navigation to it redirects to the matching quick view (4.14). Quick views are part of the URL: `#/rides/going+hosting`, `#/routes/favs+uploaded`, `#/crews/joined+managed+owned`. The URL word matches the chip label (Routes: `favs`, `uploaded`, `shared`, `crews`); the old `#/routes/mine` still opens Uploaded and is rewritten to `uploaded`; the old `#/crews/mine` opens Crews I've joined + Crews I manage / Crews I own.
- **URLs** (`lib/router.js`, hash routes so the app also works from `file://`): `#/` Home (old `#/dashboard…` links redirect, 4.14), `#/activity`, `#/rides`, `#/routes`, `#/crews`, `#/ride/{id}`, `#/route/{id}`, `#/crew/{cityId}:{key}`, `#/rider/{name}`, `#/profile`, `#/new/{kind}`, `#/edit/{kind}/{id}`, `#/settings`, `#/plans`, `#/glossary`, `#/login`.
  - crew pages take extra segments, in any order: `rides` | `routes` (which embedded browser; rides by default), `past` | `all` (the rides date scope; upcoming by default), `hosting` (only rides they host), and a section name to jump to (`members`, `crews`). Ride and route pages take a section too (`map`, `ridden`). E.g. `#/crew/eugene:mill-race/rides/past`, `#/profile/rides/hosting`, `#/route/{id}/ridden`.
  - Every navigation pushes a history entry; Back/Forward and pasted links drive the view; Refresh restores it.
  - A link to a ride, route or crew that no longer exists opens its list with the toast "That {kind} isn't here anymore. Here's what's near you." Unknown paths open Home.
- **Toasts:** confirmations show in a `role="status"` bar at the bottom centre for 3.4 s. A new toast replaces the old one.

---

## 3. Location & radius

### 3.1 Location dialog
`role="dialog" aria-modal="true"` on the panel. Eyebrow "Location & radius", title "Where are you riding?".
- **Use my location** (label "Finding you…" while working). On success the point is saved as `{label, sub, lat, lon, mine: true}`:
  - The search field is emptied.
  - The button becomes "Refresh my location".
  - A note reads "Using your location · near {place}, {sub}".
  - Errors: "Location permission denied." or "Location unavailable in this browser." (red).
  - **[Proto]** Geolocation is mocked. Every attempt resolves to `MOCK_GEO` (Kesey Square, Eugene) after 700 ms. If `MOCK_GEO` is missing it reports denied.
- **"Or pick a start point"** search field ("Address, place name or coordinates"), focused on open. On open it holds the current place label, or is empty for own location.
  - Privacy note: "Never sold or shared. Only used for lookup on OpenStreetMap", linking to the OSM privacy policy.
  - **Coordinates** matching `lat, lon` (comma or space) are parsed locally and shown as `44.0506° N, 123.0925° W`. Sub-line:
    - "in {nearest place's sub}" if a known place is within 60 km;
    - otherwise "Exact coordinates".
  - **Addresses** go to Nominatim (`format=jsonv2&addressdetails=1&limit=6`), 800 ms after typing stops, only for 4+ characters.
    - Results are biased to a box ±0.6° around the current point (`viewbox`, `bounded=0`).
    - Named places lead with their name, with the street in the sub-line. The sub-line is "in {street, locality, state}".
  - Suggestions show only while the field holds text that isn't the current place. Each suggestion shows "{n} ride(s)" within the current radius.
  - Status messages: "Searching…" while a search is in flight, "Keep typing" (under 4 characters), "Nothing found. Try adding the city".
  - Keys:
    - ↑/↓ move the highlight and wrap.
    - Enter commits like Done.
    - Mouse *movement* sets the highlight; a still pointer never steals it.
  - Clicking a suggestion applies it straight away (see 3.2).
- **Radius slider** ("Search radius"; `role="slider"`, aria min/max/now, focusable, arrow keys ±1 step, pointer drag):
  - Steps: `1, 2, 5, 10, 20, 50, 100, 200, 500` mi.
  - The slider extends through `1000, 2000, 5000, 12500` only as far as needed to reach the nearest ride or the current radius.
  - Nearest-ride marker: "Nearest ride: {x} mi." or "Nearest ride: right here" (under 0.15 mi.). Green if within the radius, red if not. Its position is log-interpolated between step ticks.
- **Preview:** "{n} rides · {n} crews · {n} routes", or "No rides — nearest is {x} away". If the data failed to load: "Reload to load ride data."
- **Done:**
  - If the typed text differs from the current place, it applies the highlighted suggestion. With no suggestion yet, it geocodes the text and applies the first result when it arrives.
  - It then closes and shows Rides, unless you were on Routes or Crews.
- **Esc or ✕** cancels and restores everything captured when the dialog opened: location, radius, detect state, view, all ride filters, query and geocode results. Stored `velo.loc` / `velo.radius` are restored too.

### 3.2 Applying a location
- Saves `velo.loc`.
- Clears the rides query and every ride filter: surfaces, pace, terrain, surface roughness, crews, tags, facet searches, distance, climb, dates and route shape.
- Resets paging to the first 16.

### 3.3 First run and migrations
- With no saved location, detection runs automatically after 400 ms. If it fails, a flyout prompts the rider to set a location. Lists show "Location not set" / "We couldn't detect where you are. Choose a place to see rides near you." with "Choose a location".
- A saved label "My location" (old format) is migrated to own-location form.
- A saved place whose label/sub no longer exists in `PLACES` is relabelled to the nearest place within 0.1° (squared-degree distance < 0.01).
- The saved radius snaps up to the nearest step.

### 3.4 Distance
- Haversine (R = 6371 km) from the rider's point to the ride's start. The start is its `STARTS[loc]` coordinate if known, otherwise the area centroid, otherwise the city centre. Shown in miles (km × 0.621371).
- Wording (`awayWords`):
  - under 0.15 → "Right here";
  - under 10 → one decimal, "3.4 mi. away";
  - otherwise whole miles.
- The lowercase form ("right here") is used mid-sentence.

---

## 4. Screens

### 4.0 Action placement
On detail pages the primary action (RSVP, Join crew / invite box, Host a ride on this route) sits at the top of the side panel. Secondary tools (Edit, Duplicate) stay at the bottom. The "+ Add a ride / route / crew" buttons in the Rides, Routes and Crews headers are sun `#f0b429` with ink text and border (hover `#e3a51c`); moss stays for RSVP, Join and Respond.
- **Ride sidebar:** under the RSVP button (and its ask panel), a full-width outlined "Directions ↗" link to the meeting point in your Settings › Open places in app (new tab), above Edit ride / Duplicate.
- **Detail sidebars share one action order** (ride, route, crew): the primary full-width button first (Join this ride / Host a ride on this route / Join crew), then a full-width outlined secondary (Favorite / "+ Add a ride for this crew"), then the manage text links (Edit ride · Duplicate / Edit route / Edit crew). Everything else in the sidebar comes after them.

### 4.1 Home (logged out)
- h1 "Ride bikes, make friends, any bike, any pace." on one line (wrapping only when narrow), with each noun hand-highlighted: a translucent marker swash behind the word (moss, red `#b4402a`, blue `#3a9cbf`, sun `#f0b429`), each tilted a little differently (about ±1.6°, skewed −10°) with uneven rounded ends and no outline or shadow, like a quick highlighter stroke. Text stays ink (`--text`). The only hand-drawn element in the app, on purpose. Punctuation sits outside the highlights.
- **The ethos**, four numbered norms, each with a body paragraph:
  1. No-drop means no-drop.
  2. No gear judgment. Ever.
  3. Lift each other up.
  4. Make connections, build community.
- **How it works**, four steps:
  1. Set your location.
  2. Find a ride.
  3. RSVP.
  4. Roll out.
- The eight number badges take ROYGBIV colours in one continuous cycle across both sets. Yellow, blue and orange badges use ink text.

### 4.2 Rides
**Header strip:** "Who's riding": up to 8 faces of distinct riders on in-radius rides from today through 2026-06-19 **[Proto]**, then "+n", and "{n} riders out this week". It sits in the header row, centred between the headline "Find a ride." and the count + "+ Add a ride" on the right (it wraps below on narrow screens). Shown only when there are any.

**Invitation banner:** pending ride invitations, soonest first, in the shared pending-invitations band (section 8, Pending invitations).

**Order under the header:** toolbar → filter panel (when open) → timeline strip → results.

**Dates:** there's no Upcoming / Past switch. Rides are upcoming (today on) unless your date range (Filters › dates) starts before today; then past rides in the range show too. The date fields reach back to the oldest ride near you.

**Visibility** (logged in, right of the view row on Rides, Routes and Crews): a segmented "Who can see it" control, default All.
- Rides, Routes and Crews alike: All · Public · Private.
- Whether people on a private item can add others (5.1) isn't a slice here; it shows on the item's page. Routes others shared with you have their own quick view, "Shared with me".
- It's a slice, not a filter: it doesn't add to the Filters count and "Clear all filters" leaves it alone.

**Timeline strip** (Rides with a location):
- One bar per day. With no date range: 84 bars (12 weeks), today leftmost (labelled "Jun. 13"). With a range, the window starts at the range's first day (or today, if that's later) and stretches to cover the range (at least 12 weeks, at most a year).
- A range reaching before today puts today mid-strip, marked with a red line and a "Today" label.
- Height is the number of rides that day passing every filter except date.
- It's a read-only picture (`role="img"`, labelled "Rides per day matching your other filters, Jun. 13 to Sept. 4."). Bars aren't buttons; dates are set with the date fields in Filters.
- Bars:
  - in your date range (Filters › dates): sun `#f0b429`;
  - no rides: `#e6e0d2`;
  - past: `#8fa596`;
  - future: moss.
- With a date range, bars outside it fade to 0.35. The first bar and Sundays get a "Jun. 7"-style label, except where it would collide with the first label or the Today mark. Each bar's tooltip is "Sat., Jun. 13 · 4 rides".
- The range label reads "Saturday, Jun. 13" or "Jun. 1 – Jun. 9" with a range, else "Today onward, next 12 weeks".
- "Clear dates ✕" when a date range is on.
- **Legend** under the strip (`<ul aria-label="Legend">`, 10px swatches, 12px labels), showing only what the window can contain: Rides (moss) · Past rides (when the window reaches before today) · In your date range (only with a range) · No rides (a thin rule) · Today (a red line, when the window reaches before today).

**View row** (the first row under the header, on Rides, Routes and Crews, including the browsers embedded in crew pages; a washed band, `role="group"` "View"): the "higher-level" ways of slicing the list, kept apart from the finer tools below it.
- Left: **Quick views** (when logged in on a main page).
- Right: **Visibility** (logged in, see above) and the **layout switch** (Card · List · Map · Calendar, Calendar last).
- Hidden when it would be empty (e.g. Routes or Crews logged out under 900px with no layout choice).

**Quick views** (logged in, main Rides page only): in the View row, "Quick views", with chips Going · Hosting · Invited · My crews (Past scope: "Going" reads "Rode" and means rides in your ride log). Multi-select, OR'd together. Each chip carries its count in a 20px pill before the label: how many rides you'd see with only that view on, other filters still applied, a series counted once. "Clear ✕" clears them. Quick views count as one Filters group, reset paging and the map selection, and clear with the other filters (location change, Clear all filters). Routes and Crews have their own rows (4.5, 4.7).

**Toolbar** (the row under the View row: search, filter and sort — the specific tools):
- Search ("Search rides, crews, places"). It matches name, start location, tags, surfaces, hosting crew names and city (case-insensitive substring).
- Filters toggle, with the count of active groups. Search counts as a group.
- Sort menu and direction toggle.
- The Card · List · Calendar · Map switch ("Card view" etc.) lives in the View row, not here. List is only offered at a window width of 900px or more; below that the saved List choice falls back to cards. Calendar and Map work at any width. Calendar is Rides-only (4.20).
- The layout choice is kept per page for the session.

**Filter panel.** Every group has "Clear"; "Clear all filters" resets everything.
- *Date:*
  - Presets: Any · This weekend · Next 7 days · This month.
    - This weekend: today if it's Sat/Sun, else the coming Sat–Sun.
    - Next 7 days: today plus the six days after it (a rolling week, never a calendar week, so today and tomorrow are always in).
    - This month: today to month end.
  - From/To date inputs, bounded by the earliest and latest ride dates in scope.
  - The row lays out wide / narrow / stacked by measured width.
- *Distance:* dual-handle range in 5 mi. steps, from the floor to the ceiling of the data. An end at its extreme means open-ended; "Any distance" when both are open. Otherwise "5–25 mi.". Arrow keys move a focused handle one step.
- *Climb:* the same, in 100 ft. steps ("Any climb").
- *Pace, Terrain, Surface:* 5-segment scales.
  - Click one end, then the other; hover previews.
  - Hints: "(Click start & end)", then "Click end".
  - The label reads the word, "Easy – Brisk", or "Any pace".
- *Start time:* multi-select chips Before 8 A.M. · 8 A.M.–Noon · Noon–5 P.M. · After 5 P.M. (24-hour: "Before 08:00" …), each with its in-radius count in a pill before the label.
- *Surface type:* multi-select pills Road, Bike path, Gravel, Easy trail, Rough trail, with colour dots (Road `#3f4a9c`, Bike path `#3a9cbf`, Gravel `#d9772b`, Easy trail `#2f7a52`, Rough trail `#b4402a`). Each has a glossary tooltip:
  - Road: paved streets and roads, shared with cars.
  - Bike path: paved, closed to cars.
  - Gravel: unpaved but maintained road.
  - Easy trail: smooth dirt or wide singletrack that most bikes with wider tires can handle.
  - Rough trail: singletrack with roots, rocks, drops or loose sections.
  - Surface types say what the ride is on; the Surface meter (1–5) says how rough. They overlap a little on purpose, so riders who don't know the jargon still get the distinction.
  - Stored rides and drafts using the old names (Shared path, Dirt, Trail) are renamed on load.
- *Tags, Crews:* searchable facets ("Find a tag", "Find a crew").
  - Selected items first, then by in-radius count descending, then A–Z.
  - At most 40 shown, then "+n more — keep typing to narrow".
  - "No tags match" / "No crews match". "{n} selected".
- Any filter change resets paging to 16.

**Sort:** Date (default) · Distance from start · Distance from finish · Route length · Total climb · Riders going.
- Picking a new sort sets the direction to descending for Riders going and ascending otherwise, and resets paging.
- The direction toggle only exists for Route length (Shortest/Longest first), Total climb (Least/Most climbing) and Riders going (Fewest/Most riders).
- Date sorts oldest first, but newest first in Past scope.

**Grouping:**
- By Date: one group per day, labelled "Today · Saturday, June 13", "Tomorrow · …" or "Saturday, June 20", each with "{n} ride(s)".
- By either distance sort: one group, "Nearest start first" or "Nearest finish first".

**Count and paging:**
- "{n} rides within {r} mi." counts each series once (a repeating ride is one ride); the list still shows a card or row for every date.
- Endless paging, no button: the first 16 dates show. When the end of the list comes within 800px of the viewport, the next 16 load, until all are shown. The status line under the list reads "Showing {a} of {b} dates".

**Empty states** (never a dead end):
- Rides in radius but the filters remove them all:
  - "No rides match these filters".
  - "{n} rides within {r} mi. without filters."
  - Clear filters and Adjust location settings.
- Nothing in radius:
  - "No rides within {r} mi. of {place | you}".
  - "Nearest ride is {x away}."
  - Adjust location settings, plus "Expand to {step} miles": the smallest step that reaches a ride.
- Nothing anywhere: "No rides listed".
- After the message: **Nearest rides**, up to 5 rides outside the radius, nearest first. Rides that pass the filters are preferred.
- **No location:** filters still build from the whole catalogue, and the list shows the "Location not set" prompt.

### 4.3 Ride card / list row
The card is a 6px accent bar over one padded column (14px top, 16px sides and bottom, 14px between blocks). There is one layout at every width, built from a full-width header and one pair that sits side by side when the card has room and stack when it doesn't:
- Header: time column (top left) · the name with the RSVP button beside it, then the place lines beneath it in the same column; the stats strip runs the card's full width under the header.
- Pair: elevation (left) · meters + surfaces (right), flex bases 250px / 220px, 20px gap.
A card in a 1- or 2-up row is therefore never taller than the same card in a 3-up row; it gets shorter as it gets wider.
- **Header:**
  - Time column on the left (`<time datetime>`, no border): the time "9:30" (30px) over "A.M.". Under a day header (grouped by date, and the calendar's day list) that's all, because the header already says the date. In lists with no day headers (sorted by distance, the nearest-outside-your-radius list, the editor preview) it leads with weekday "SAT.", day "13", month "JUN." and a short rule, and the time drops to 20px.
  - Beside it, after a thin rule:
    - the name (at least 180px wide, wrapping as needed) beside the RSVP button, top-aligned; when the name needs more room the button drops to its own line below it; a `<button>` stretched over the `<article>` that opens the detail; 6px below its row;
    - below the name's row, using the column's full width and wrapping as needed: "From {full start location}, {x away}." (the distance never breaks);
    - point to point adds "To {full end location}, {x away}."; otherwise "Loops back to the start." (shape contains "loop") or "Out and back to the start.";
    - "↻ Every Saturday" for a series.
- **Stats** (`<dl>`, value above label, thin dividers, in a `#fbf9f3` box with a 1px rule, the card's full width like route and crew cards): "{mi} mi." DISTANCE · "{ft} ft." CLIMB.
- **Elevation sparkline**, a fixed 44px tall at any width (it stretches wider, never taller), with start, peak and end elevation in ft.
  - Peak only shows when it is higher than both ends.
  - Elevations come from `city.elev` plus the profile scaled to the ride's climb.
- **Surfaces**, with colour dots.
- **Meters:** Pace (`#b4402a`), Terrain (`#2f7a52`) and Surface (`#3a9cbf`), 5 dots each, empty dots `#e6e0d2`. Label and word columns size to their content; the dots take the rest. The word is right-aligned, here and wherever meters appear (route cards, list rows, detail pages). The card shows the pace word only; the mph range is on the detail page.
- **Description**, when there is one, just above the bottom row (section 8, Card descriptions).
- **Bottom row** (pinned to the bottom, above a rule):
  - Up to 4 faces, then a "+n" chip (titled "See everyone going") that opens the ride. Each face opens that rider's profile.
  - "Hosted by {first host or crew} +n other(s)", on one line after the faces and "+n" chip, truncating (the faces already say who's going). The stats row has no Going figure (the faces say it).
- **RSVP button** in the header's top-right corner, on the name's row only (the row is at least 36px tall, vertically centred). The From / To / return / series lines sit below that row and run the full width under the button. The name keeps at least 160px; on a card too narrow for both, the button wraps under the name:
    - upcoming, one label for your current status:
      - logged out: "Log in to join";
      - rides you host or co-host: "You're hosting", which opens the ride;
      - going: "Going ✓" (going colours; click cancels, tooltip "Click to cancel your RSVP");
      - a pending invitation: "You're invited →" (sun yellow, ink text), which opens the ride to Respond;
      - you answered Not going: "Not going" (white, soft border, muted text; click joins, tooltip "You said you're not going. Click to join after all.");
      - otherwise: "Join this ride" (moss).
    - **[Proto]** A one-time seed (`velo.rsvpSeed`) marks the 2nd and 5th soonest Eugene rides you don't host as going and the 3rd as not going, so every state shows on Rides. Cancelling an RSVP removes it; `false` in `velo.rsvps` means "not going".
    - past: see 4.13.
  - "Going" and "Hosting" use bg `#cfe3d2`, text `#14432c`. RSVP is moss with white text.
- **List row:** date block, time and series; name, "Hosted by …", and "{shape} · From {start}, {x away}"; "{mi} mi. · {ft} ft. · {pace}"; the going label; a short RSVP button.
- **Grid:** at most two cards per row (two from 760px wide, else one), leaving room for the map preview (section 8). A short last row stretches its cards to full width.
- **Accent colour:** ROYGBIV by position, continuing through all day groups (section 8).

- **List rows** (rides, routes, crews): one shared column grid per list, so every row lines up. Cells are separated by full-height 1px rules (`var(--rule)`). Rides: date + time · name, host and start · Distance · Climb · Pace (value above label) · the RSVP button with "{n} going" under it.

### 4.4 Ride detail
- Main column: name, then "Saturday, June 13" and the time (24px Newsreader) directly under it, then start with distance, finish line (as on cards), "Follows {route}". The route is the ride's route, or the first route in the city with the same start or area. The side panel carries no date.
- **Format** (side panel, under the actions, heading the series block): an ink tag — "One-off ride", "Ride series" (a one-off with past editions), "Weekly series" / "Monthly series" (or "Ride series" for seeded rules) — and, for repeating rides only, "↻ Every Saturday · same route every date" (or "· route changes by date"). Held counts aren't repeated: "{n} past · {n} coming up" sits at the right of the same row.
- Elevation profile with start, peak and end. Meters: Pace "{word} ({mph} mph)", Terrain, Surface, each with its glossary definition as a tooltip.
- Stats (`<dl>`): distance, climb, speed "{range} mph", duration.
- Tags with glossary tooltips; surfaces with dots; description ("About" only when there is a blurb or tags).
- Map (300px) with this ride's path always drawn, and a note "{start} · {area}". The start line ends "Open in {Google Maps | Apple Maps | OpenStreetMap} ↗" (Settings › Open places in), opening a search for the start place and city in a new tab.
- **Rides like this:** up to 3 other upcoming rides in the radius, one per series, ranked by shared tags (3 each) and surfaces (2 each), then closeness of pace, terrain (up to 3 each) and length (up to 2). Rows: date block, name, "{time} · {mi} mi. · {pace} pace · {x away}". Hidden when there are none.
- **RSVP**, as on the card. It sits at the top of the side panel (with the past note, invite box or "not going" note just above it), followed by the host tools, then the format row and series block.
- **Series RSVP** (logged in, an upcoming date, not hosting, and the series has 2+ upcoming dates you don't host): "Join this ride" opens an inline "Which dates?" group (the button gets `aria-expanded`):
  - "Just Sat., Jun. 13" — "RSVP for this date only." (outlined);
  - "Every date · {n} coming up" — "RSVP for all of them. Cancel any date later." (moss);
  - "Not now" closes it.
  - Toasts: "You're going on Jun. 13." / "You're going to every upcoming date of {name}."
- Cancelling while you're going to 2+ dates asks "Cancel which dates?": "Just Sat., Jun. 13" ("Stay going to the other {n} dates.") or "All {n} dates" (red; "Cancel every RSVP in this series."), and "Keep my RSVPs". Toasts "RSVP cancelled for Jun. 13." / "Cancelled your RSVPs for all {n} dates." Going to only this date cancels straight away.
- Once you're going to any date, a going-green line under the format row reads "You're going to {k} of {n} upcoming dates." with "Join every date", or "You're going to every upcoming date." Date tiles you're going to carry the ✓ badge (title "… · you're going").
- Ride cards and rows keep the one-tap RSVP: it always means this date only. **[Proto]** "every date" RSVPs each date that exists now; dates added later aren't joined automatically. "{n} going" or "You and {n} going", with the roster faces. Past rides say "rode".
- **Invited** (a private ride you've been invited to):
  - An invite box replaces the RSVP button: "{inviter} invited you to this private ride (every saturday)."
  - The inviter's note, in quotes.
  - For a series: "This is a series. Say you're going on Friday, June 19 only, or to every date." (a single upcoming date: "Your answer is for Friday, June 19.")
  - The **Respond ▼** menu (5.5).
- After "Not going": "You said you're not going. Plans changed? RSVP any time."
- **Hosts:** rider faces and links, crew links (including guest crews from other cities).
- **Host tools** (owner/admin, or an admin of a hosting crew): "Edit ride" · "Duplicate" text links, right under the RSVP button.
- **Series:**
  - "More in this series": up to 8 date tiles around this date. The current date is inverted; past dates are at 0.55 opacity with ✓ where you rode; the month shows "’25" outside the current year.
  - "{n} past · {n} coming up", with "← Jun. 6" / "Jun. 20 →" links.
- **Route for this date** (rider-made series with "Route changes by date", upcoming, you can manage it): a select with "Usual route ({name})" and every route in the city ("{name} · {mi} mi."). Changing it saves `routeByDate[date]`. Toast "Route for Jun. 20 updated."; help text "Only this date changes. Riders who RSVPed will see the new route."
- **Past note:** "This ride happened {ago}." plus either " It's in your ride log." or " Were you there? Add it to your ride log."
  - `ago`: today, yesterday, "n days ago" (under 14), "n weeks ago" (under 60), "n months ago" (under 365), "a year ago".
- **People panel** for rider-made rides (section 5.3).

### 4.5 Routes
- **Quick views** (logged in, main Routes page): Favorites · Uploaded (owner/editor) · Shared with me (a private route you can view) · My crews (routes your crews' rides follow), as on Rides (4.2).
- Search ("Search routes, areas, surfaces"). It matches name, blurb, area, city, shape, surfaces and tags.
- Filters:
  - Shape: "All shapes", plus each shape present in radius.
  - Surface: multi-select.
  - Length: 5 mi. steps ("Any length").
  - Climb: 100 ft. steps.
- Filter changes here do not reset ride paging.
- **Paging:** same endless paging as Rides, 16 cards at a time, with "Showing {a} of {b}" under the list. Distance-band headers count the whole band. Changing location, radius, search, a filter or the sort goes back to the first 16. The Map view shows everything.
- Sort: Times ridden (default, descending) · Distance from start · Distance from finish · Route length · Total climb.
  - Direction labels: Least/Most ridden, Shortest/Longest first, Least/Most climbing.
  - Distance sorts are always ascending.
  - Distance sorts group into "Under 2 mi. away", "2–5 mi. away", "5–10 mi. away", "10+ mi. away". Other sorts show one group, "All routes".
- Count: "{n} routes within {r} mi."
- Card:
  - name on a row with the Ride-this-route and Favorite buttons; below it, full width and wrapping, "From {start}, {x away}." plus the finish or return line;
  - sparkline, Terrain and Surface meters;
  - length, climb, "{n} rides";
  - surfaces;
  - Favorite star (36px square, beside "Ride this route"): ☆ off with no border or fill (the border shows on hover), ★ on a sun fill with the ink border; `aria-pressed`, labelled "Favorite" / "Unfavorite" / "Log in to favorite". Toasts "Added to your favorites." / "Removed from your favorites." The List view shows the same star beside the name.
  - "Ride this route" (moss) in the top-right corner beside the name and place lines; "Log in to ride it" when logged out (goes to auth). It opens the ride editor ("New ride") prefilled like "Host a ride on this route": that route picked and its start as the meeting place.
- Empty: "No routes within {r} mi. of {place}". "Nearest route is {x away}." Up to 6 nearest routes outside the radius, preferring ones that pass the filters. Adjust location settings.

### 4.6 Route detail
- 640×150 elevation profile. Meters, tags, surfaces, length, climb, times ridden, "{area}, {city}", distance away, start and finish.
- Map with the path. Note:
  - "Track from {file}." for uploaded tracks;
  - otherwise "Approximate path, routed from the start, finish and length. Upload a file for the exact line."
- **Upcoming rides:** up to 5, matched by route id, same start or same area, soonest first.
- **Ride series on this route:** each series using this route (4.8 format).
- **Ridden before:** a dark section bar with "{n} rides in the past year", and the latest 5, each with a "You rode" eyebrow above the name if you did.
- "Host a ride on this route" ("Log in to host a ride") opens the ride editor with this route picked and its start as the meeting point.
- Favorite button under "Host a ride on this route": "☆ Favorite", "★ Favorited" (sun fill) or "☆ Log in to favorite". "Edit route" text link (owner/editor) right under it. People panel for rider-made routes.

### 4.7 Crews
- **Invitation banner:** pending crew invitations in the shared pending-invitations band (section 8, Pending invitations).
- Search ("Search crews, areas, vibes"). It matches name, blurb, area, city and tags.
- Filters:
  - Size: Any size, Under 60, 60–150, 150+.
  - Area: searchable facet ("Find an area", "No areas match").
  - Schedule: Any, Has rides planned, Riding this week (a ride from today to 2026-06-19 **[Proto]**).
- **Quick views** (logged in, main Crews page): Crews I've joined (member) · Crews I manage (admin, not owner) · Crews I own (owner) · Invited, as on Rides (4.2). The first three don't overlap; together they're every crew you're in.
- Sort: Distance away (default; grouped into the four distance bands) · Crew size (Smallest/Biggest first) · Rides coming up (Fewest/Most first; default Most; a series counts once; nearest first on ties) · Name (A to Z / Z to A).
- Count: "{n} crews within {r} mi."
- **Org badges.** Every crew is exactly one type: Not-for-profit (`nonprofit: true`), else Commercial (`commercial: true`), else Community.
  - Crew cards: a 36px square glyph (19px icon, 2px border) in the top-right corner, on the name's row: "♥" (going-green), a storefront icon, or a two-people icon (both outlined, muted).
  - One pattern for all three: `role="img"`, aria-label "{Type} crew", tooltip "{Type} crew: run by {who}." plus at most one short sentence when it changes something for the rider.
  - "Not-for-profit crew: run by a verified not-for-profit. Its Organizer plan is free." · "Commercial crew: run by a for-profit brand or business." · "Community crew: run by its riders, grassroots and independent."
  - Crew detail header and crew list rows use worded chips instead: "Not-for-profit" (going-green), "Commercial", "Community" (outlined, muted). On the detail header each is followed by "Run by {who}." (plus the free-plan sentence for Not-for-profit).
- Card:
  - Name, and "Based in {area}, {x away}."
  - The org badge glyph in the top-right corner (see Org badges above).
  - Blurb.
  - Stats row, value above label, split by a 1px rule: Riders (members, +1 if you joined a seeded crew) · Rides (hosted).
  - Below it, on its own row under a 1px rule: "Next ride", the name and "Sat., Jun. 13 · 9:30 A.M.", or "Nothing on the calendar" / "Check back soon".
  - Up to 5 faces from the next ride's roster, then "+n" (titled "See the whole crew"). "{n} on the next ride" or "No rides scheduled".
  - Join button: "Log in to join", "View invite" (sun), "Your crew", "Admin ✓", "Joined ✓" or "Join crew". Any role opens the crew; with no role it joins.
- Empty: "No crews within {r} mi. of {place}". "Nearest crew is {x away}." Up to 6 nearest.

- **Paging:** same endless paging as Routes (16 cards at a time, "Showing {a} of {b}"); changing location, radius, search, a filter or the sort goes back to the first 16.
### 4.8 Crew detail
- Name, blurb, tags, "Based in {area}, {x away}.", the org type chip (4.7), and stats Riders → · Rides hosted → · Upcoming → (value above label; Upcoming counts a series once). The stats are tiles that jump (4.18).
- **Member faces:** two rows of as many as fit, at 26px per face, then "+n".
  - Seeded crews: members are made up from ride rosters and riders, up to the member count and at most 60 generated.
  - Members are sorted by rides attended (seeded), then name.
- **Join:** the first thing in the side panel, above the member faces.
  - Button: "Log in to join", "You run this crew", "You're an admin ✓", "Joined ✓" or "Join crew".
  - Members get "Leave crew", with an inline confirmation: "Leave {crew}?", plus " You'll need a new invitation to come back." for private crews.
  - Owners see "To leave, make another admin the owner first."
- **Invited:** an invite box instead of Join.
  - "{inviter} invited you to join this private crew." and the note in quotes.
  - What joining gives you:
    - with members inviting: "Joining makes you a member: you'll see its private rides and member list, and you can invite riders too.";
    - otherwise: "… Only admins can invite others."
  - The **Respond ▼** menu (5.5).
- **Admin:** "+ Add a ride for this crew" opens the editor with Hosts and crews mode and this crew picked. "Edit crew".
- **Paused** (you own it and can't organize):
  - Banner: "Paused · This crew is paused because your Organizer plan ended. Members still see it and rides on the calendar still happen, but nobody can add crew rides or invite riders until you resubscribe or make another organizer the owner."
  - "Resubscribe →" opens Plans.
- **Regular rides:** each series shows its repeat, "Next: Sat., Jun. 20 · 9:30 A.M." or "No dates coming up", "Held {n} times this past year" or "New series", and "Going next" if you RSVP'd to the next date.
- **Rides and routes:** under the header (and Regular rides), the crew's Rides and Routes browsers (4.18). Upcoming rides show by default; set a date range to reach past ones, with the timeline strip.
- People panel for rider-made crews.

### 4.9 Rider profile
- **Layout:** one full-width frame, no sidebar.
  - **Hero** (washed band): a 120px avatar (2px ink ring, hard shadow); on your own profile "Edit profile" (moss) and "Settings →" under it. Beside it: @handle (mono, red), the name (Newsreader, 34–56px), a mono meta line "Joined {Mon.} {YYYY}" plus "Home base: {area}", then the bio.
  - **Riding buddies card** on the hero's right: up to 12 faces in a 6-wide grid (11 and a "+{n}" chip when there are more; each face titled "{name} · {n} rides together" and opens that rider), then "{n} riders you've shared a ride with." (others: "{n} riders {first name} has ridden with.") and "See everyone →" (jumps to Riding buddies). Empty: "Ride with others and they show up here." / "No riding buddies yet."
  - **At a glance tiles** under the hero: Going · Hosting · Routes · Crews, value first, each with a ROYGBIV top bar by position, jumping to its section (Going and Hosting count a series once).
  - Then, in order: Your rides (Coming up) · Your routes · Your crews · Ride log · Riding buddies. (Your activity moved to its own page, 4.21.)
  - Section titles: "Your rides" / "{first name}'s rides", "Your routes" / "{first name}'s routes", "Your crews" / "{first name}'s crews".
- **Own profile:**
  - "@handle", "Joined {Mon.} {YYYY}" (your earliest activity; other riders get a made-up month **[Proto]**), bio ("No bio yet."), home base (profile home base, else the current place, else "Not set", which only you see).
  - "Edit profile" edits in place, with a "This is what other riders see. Account details and preferences are in Settings." note.
    - Fields: name, bio ("A line or two about how you like to ride"), home base ("e.g. Whiteaker"; note "A neighborhood or town, never an address. Choose who sees it in Settings › Privacy."). Your username lives in Settings › Account.
    - "Save profile" / Cancel.
    - Error: "Your name can't be empty."
    - Toast "Profile saved."
- **Someone else's profile:** @username = the name lowercased, letters only. Bio "Rides with {first crew | no crew yet}." Home base = the area of their first upcoming ride **[Proto]**. No edit button, no activity.
- **What a profile shows depends on who's looking.** The owner's Privacy settings (4.10) against the viewer's relation to them: sharing a crew, and having ridden together (in each other's ride logs).
  - Sections: Home base (meta line), Rides (Coming up, Ride log, Riding buddies card and section, Going/Hosting tiles), Routes (section + tile), Crews (section + tile). A section the viewer can't see is left out, not greyed.
  - A closed profile shows only the avatar, @username and name, plus "{first}'s profile is closed. You can still see them on ride rosters and crew member lists." No bio, tiles or sections.
  - Otherwise a washed note under the hero lists what's held back, grouped by audience: "{first} shares their {list} only with riders in their crews." · "… only with riders they've ridden with." · "{first} keeps their {list} to themselves." ({list} joins "home base", "rides", "routes", "crews" with commas and "and").
- **View as** (own profile only, above the card): "View as" dropdown — You · Any rider · A crewmate · Someone you've ridden with. In the URL: `#/profile/as-anyone`, `#/profile/as-crewmate`, `#/profile/as-ridden`.
  - Default note: "Check what other riders see: pick who to view your profile as."
  - Viewing as someone: a sun-tinted bar "Viewing as {any rider | a crewmate | someone you've ridden with}. This is what they see; nothing here is editable." and "Back to your view". The profile renders exactly as that viewer would see it (titles "{first}'s rides", no Edit/Settings, no segmented controls, no privacy notes, no activity), with your notes in first person ("You share your routes only with riders in your crews.", "Your profile is closed, so they see only your name and face.").
  - Leaving the profile, opening another rider or editing ends it.
- **[Proto] Test someone's privacy:** other riders' profiles have a dashed, collapsed "Prototype: test {first}'s privacy" panel above the card.
  - "{You're both in {crew}. | You don't share a crew.} {You've ridden together {once | n times}. | You haven't ridden together.} Change {first}'s settings here to see what you'd see. Saved in this browser only."
  - A "Profile is visible" switch; Home base, Rides, Routes, Crews rows (Everyone · Their crews · Ridden with · Only them), dimmed while closed; "Reset to {first}'s settings".
  - Riders start from a seeded mix by name hash (closed; rides crews-only; routes only them + crews ridden-with; rides ridden-with + home base crews-only; home base only them; all open), overridden by `velo.riderPriv`.
- The profile is what riders see about each other: simple lists. On your own profile each list has one segmented control under its bar (default All; other riders' profiles don't show them):
  - Your rides: **All · Going · Hosting** (empty: "You're not going to anyone else's rides yet. Find one on Rides." / "You're not hosting anything coming up. Add a ride to host one.").
  - Your routes: **All · Uploaded · Favorites** (All also includes routes your rides use; empty: "You haven't uploaded a route yet. Upload one from Routes." / "No favorites yet. Star a route to keep it here.").
  - Your crews: **All · Joined · Managing · Owned** (empty: "You haven't joined anyone else's crew yet. Find one on Crews." / "You're not an admin of anyone else's crew." / "You don't own a crew yet. Start one from Crews.").
  - The tiles' counts stay the totals.
- **Your crews** (`#…/crews`): rows with a ROYGBIV edge, eyebrow "Owned" / "Managing" / "Joined" (owned first, then managing, then joined, then by name), name, "{area} · {n} members". Other riders: the crews of their rides, no eyebrow. Own: "+ Start a crew" in the bar. Empty: "Not in a crew yet. Join one from Crews, or start your own." / "{name} isn't in a crew yet."
- **Your rides / Coming up** (`#…/upcoming`): up to 6 upcoming rides they're going to or hosting, one per series, soonest first. Rows: date block, eyebrow "Going" / "Hosting", name, "{time} · {area} · ↻ {repeat}". "+{n} more" beyond 6. Empty: "Nothing coming up. RSVP to a ride and it shows up here." or "{name} has no upcoming rides." Own profile: "+ Add a ride" in the bar (opens the ride editor).
- **Routes** (`#…/routes`): up to 6 — routes they made first (eyebrow "Uploaded" / "Uploaded by {first name}"), then, on your own profile, your favorites (eyebrow "★ Favorited"), then the routes their rides use most. The editor's route picker and the Routes map list use the same "Uploaded" / "★ Favorited" badges. Sub-line "{mi} mi. · {ft} ft. · {shape} · {area} · {n} rides with {you | first name}". Empty: "No routes yet. Routes you make or ride show up here." or "{name} hasn't made or ridden any routes yet." Own profile: "+ Upload a route" in the bar (opens the route editor).
- **Ride log** ("Your ride log" / "Ride log", "Past 12 months"): a community record, not fitness tracking.
  - Counts: Rides →, Hosted →, Riders met →, Crews → (tiles that jump, 4.18).
  - "Regular at {series}: {n} times." when the top series has more than one ride.
  - "Latest rides": the latest six, "{Ago} · {area} · {n} rode", eyebrow "Hosted" where they hosted.
  - Empty: "No rides in your log yet. Mark past rides “I was there” to add them." or "{name} hasn't logged any rides yet."
  - No calendar heatmap.
  - Riders met jumps to Riding buddies.
- **Riding buddies** (`#…/buddies`): riders who shared the rides in the log (rosters and hosts), most rides together first. Bar count "{n} riders"; lead "Riders you've shared a ride with, most rides together first." (other riders: "Riders {first name} has shared a ride with."). Everyone, as faces (FACE_BG by position) with name and "{n} rides together"; each opens that rider. (The hero card shows the first 12; its "See everyone →" lands here.) Empty: "Nobody yet. Ride with others and they show up here." / "{name} hasn't shared a ride with anyone yet."
- **Privacy notes** (own profile only, from Settings › Privacy): "Only riders in your crews can see this section." / "Only you can see this section." under Coming up and Routes; "… can see your crews." beside Crews; a sun-tinted "Your profile is closed. Other riders only see your name and face." under the header when Profile is visible is off. Each has "Change in Settings".
  - Other riders' logs come from past rosters.

### 4.10 Settings
- **Section rail** (left, 210px, sticky): `<nav aria-label="Settings sections">` with links in page order: Account · Notifications · Privacy · Location & formats · Appearance · Connected apps · Plan · Delete account (who you are, how we reach you, who sees you, how things display, what's connected, billing, then the destructive one last). Each is a real link (`#/settings/{account|notifications|privacy|formats|appearance|apps|plan|delete}`) that scrolls to its section. Every link carries a 4px ROYGBIV left edge by position (a 3px bottom edge in the narrow row). The section you're reading gets a white fill and ink text (`aria-current="true"`); others are muted. It follows the scroll, and the last one is marked at the bottom of the page. Under 900px the rail becomes a wrapping row of links above the sections, not sticky. Content column max 720px.
- **Account:**
  - Username field with a fixed "@" prefix. Saved as you type once valid; the note under it reads "Your profile shows @{username}. You always log in with your email, so changing it is safe." or, in red with `aria-invalid`, "Usernames are 2–24 letters, numbers, dots or underscores." (`^[a-z0-9_.]{2,24}$`, case-insensitive, leading @ stripped) / "@{x} is taken. Try another." (another rider's username).
  - Email field (saved as you type to `velo.account`).
  - Log out.
  - "Your name, bio and home base are set on your profile", with a link that opens profile editing.
- **Usernames vs email:** you log in with your email only (passkey, emailed link or password). Your username is your public name on velo.party (@username on your profile), not a credential, so you can change it freely without locking yourself out.
- **Plan:** see 4.16.
- **Location & formats:**
  - Default location "{label} · within {r} mi." with Change. It's either your own position, shown as "Your location", or a named place — never both.
  - Units: Miles · Kilometres, note "Distances show in miles for now." (stored only; display is always miles **[Proto]**).
  - Time format: 12-hour · 24-hour; note "Rides roll out at 9:30 A.M." / "09:30". 24-hour changes every time in the app ("09:30", no A.M./P.M.).
  - Week starts on: Sunday · Monday; note "The first column of the rides calendar."
  - Open places in: a dropdown (`<select>`, 320px max) of every map app in `MAP_APPS` — Google Maps, Apple Maps, OpenStreetMap for now, so more can be added without changing the layout; note "For the “Open in maps” link on every ride."
- **Appearance:** "Default theme": the same sun/moon switch as the account menu (`role="switch"`, checked = dark). Beside it is the current theme's name, "Swallowtail" (light) or "Luna Moth" (dark), which updates when the switch flips. It writes `velo.theme`, the same value the account-menu switch uses.
- **Switches** are rounded sliding switches (`role="switch"`, `aria-checked`; 48×28 pill, white round knob slides right when on; track moss `#2f7a52` on, `--muted` grey off; no On/Off text). Each row has a label and a one-line description.
- **Notifications** (`data-at="notifications"`):
  - All notifications ("Turn every notification below on or off at once."; on only when every kind is on; flipping it sets every kind, not Email).
  - Ride reminders ("The evening before a ride you're going to or hosting."); Changes to rides I'm going to ("A new time, meeting point or route, or a cancellation."); Someone joins my ride ("When a rider RSVPs to a ride you host."); New rides from my crews ("When a crew you're in adds a ride."); Invitations and shares ("Crew and ride invitations, and routes shared with you."); New rides near me ("A weekly roundup of rides within your radius."); Email me too ("Also send these to {email}. Otherwise they wait under the bell."; off by default).
  - Footnote: "Sign-in links, receipts and security emails always send, whatever you pick here."
- **Privacy** (`data-at="privacy"`). Intro: "Two things live here: what other riders see of you, and who can bring you into private rides, routes and crews. Hosts and admins always see who's on their own rides and crews, whatever you pick." Three groups, each under a mono h3 and separated by a 2px rule. Every description states what the current choice does, with real numbers where they help.
  - **Your profile** (switches):
    - Profile is visible (`publicProfile`) — on: "Any rider can open your profile from a roster, a member list or search." / off: "Closed. Riders still see your name and face on rosters and member lists, but tapping them goes nowhere."
    - Show me on ride rosters (`showOnRosters`) — on: "Your face appears in “Who's going” on every ride you RSVP to." / off: "You count toward the number going but show as a blank “Private rider” face. Hosts and co-hosts still see your name."
  - **Who sees each part of your profile** (segmented Everyone · My crews · Ridden with · Only me; default Everyone):
    - Home base (`visHome`, "The neighborhood or town on your profile."), Your rides ("Rides you're going to or hosting, and your ride log."), Your routes ("Routes you've uploaded or favorited."), Your crews ("Crews you've joined, manage or own.").
    - Then: "Shown to anyone who opens your profile." · "Shown only to members of your {n} crews." · "Shown only to the {n} riders you've shared a ride with." · "Hidden from everyone but you."
    - With the profile closed the four rows dim (0.45, `aria-disabled`), stop responding, and a sun-tinted note reads "Your profile is closed, so these four are on hold: nobody but you can see them until you open it again."
    - The old "Show the rides I'm going to" switch is gone; a stored `showRides: false` reads as Your rides = Only me.
    - Applied on profiles for every viewer (4.9). Check yours with View as.
  - **Who can add you to private things** (segmented Anyone · My crews · Ridden with · Nobody; default Anyone). Lead: "Being added always arrives as an invitation. Nothing changes until you accept."
    - Private rides (`addMeRides`, "add you to a private ride"), Private routes (`addMeRoutes`, "share a private route with you"), Private crews (`addMeCrews`, "invite you to a private crew").
    - Notes: "Any rider can {verb}." · "Only members of your {n} crews can {verb}." · "Only the {n} riders you've shared a ride with can {verb}." · "No one can {verb}." + "Public rides are unaffected: RSVP to them any time." / "Public routes are unaffected." / "Public crews are unaffected: join them any time."
    - An old single `addMe` value seeds all three. Stored in prefs only; adding people doesn't check it yet **[Proto]**.
  - **Ridden with** means anyone in your ride log's rosters or hosts — the same people as Riding buddies on your profile.
- **On the ride page** ("{n} going"), when you're going: your own face leads the roster (ink, "{name} (you)"), or with Show me on ride rosters off a blank "·" face titled "Private rider (you: only hosts see your name)". Under the faces: "You're on this list." / "You're on this list as a private rider. Hosts see your name." with "Change in Settings".
  - Stored in prefs only; adding people doesn't check it yet **[Proto]**.
- **Connected apps** (import only: routes and planned rides come in; nothing is sent out): Ride with GPS ("Import your saved routes, collections and planned events."; the closest competitor, listed first), Strava ("Import routes you've starred there."), Komoot ("Import planned tours as routes."), MapMyRide ("Import your saved routes."), Bikemap ("Import your saved and planned routes."), Google Maps ("Import saved bike directions and My Maps routes."), Garmin Connect ("Import your courses."), each a row with a ROYGBIV stripe and Connect (moss) / Disconnect (red outline); connected rows read "Connected · …". Toasts "{app} connected." / "{app} disconnected." Footnote "Connected apps bring your routes in. velo.party never posts to them." **[Proto]** Only the choice is stored (`velo.connections`); nothing is linked or imported.
  - **Post-1.0:** sending routes to devices (Garmin, Wahoo, Hammerhead). Not in the MVP.
- **Delete account:**
  - Warning: "Deleting your account removes your profile, RSVPs and favorite routes. Rides you hosted stay listed under your crew."
  - "Delete my account" → "Are you sure? This can't be undone." → Delete permanently / Cancel.
  - **[Proto]** Confirming only logs out.

### 4.11 Auth (email first)
- **Email step:**
  - "Log in or sign up" / "Enter your email. We'll log you in, or set up a new account."
  - Enter or Continue. Invalid address: "Enter a valid email address."
  - Hint "demo: demo@velo.party, password: "demo"".
- Known emails (`demo@velo.party` plus `velo.accounts`) go to **Log in**: "Welcome back". Others go to **Create account**: "Create your account", "No account for this email yet. Pick a name and a username to join.", with Name and Username fields. Username (fixed "@" prefix) fills in from the name (lowercase letters and digits, max 24) until you edit it; note "Shown on your profile. You can change it any time in Settings." Submitting checks "Enter your name." and the username rules above; the new account's profile takes that name and username.
- Methods:
  - "Log in with passkey" / "Create account with passkey".
  - "Email me a login link" / "Email me a sign-up link".
  - "Use password instead".
  - A "change" control returns to the email step and clears the password.
- **Saved passkey:** if the email is known and has a passkey (`demo@velo.party` or `velo.passkeys`), a dialog appears 450 ms after the form renders.
  - "Passkey found" / "Log in with your passkey?" / "This device has a saved passkey for {email}."
  - "Use passkey" → "Confirm on your device…" for 900 ms → logged in.
  - Esc, the backdrop or "Try another way" dismisses it.
- **Link sent:** "Check your email" / "We sent a link to {email}. It expires in 15 minutes." "Open link (demo)" logs in; "Try another way" goes back.
- **Password:** labelled "Password" (log in) or "Choose a password" (sign up). Enter submits.
  - Empty: "Enter a password."
  - For demo@velo.party anything but "demo": "Wrong password."
  - Otherwise success.
- Signing up adds the email to `velo.accounts`. Signing in saves `velo.auth` and `velo.account` and returns to `backTo` (or Home).
- Actions that need an account send you here with `backTo` set: RSVP, join, save, host, edit, create, log.
- **[Proto]** Every load starts logged in as the demo rider (Sam Rivera, demo@velo.party). Log out lasts until reload.

### 4.12 Glossary
Headline "Glossary.". Term/definition rows from `GLOSSARY`. The same definitions appear as tooltips on meters, tags, shapes and surfaces.

### 4.13 Time: past rides, history, activity
- **Past editions [Proto]:** seeded rides get generated history back to 2025-06-13.
  - Weekly rules step back 7 days.
  - Nth-weekday rules step back 12 months (including "last" weekday).
  - Yearly steps back one year.
  - Set dates go back 30/59/89/118 days.
  - One-offs get 364 days back, plus hashed extras (28/56 days, 182, 91/245).
  - Past ids are `{id}~{date}` with `seriesId` set.
- Rider-made series expand to their dates from `date` through 2026-09-30, minus `skip` dates.
- **Past ride button:**
  - Logged out: "{n} rode".
  - You hosted it: "You hosted" (opens the ride).
  - You logged it: "You rode ✓" (bg `#e6e0d2`).
  - Otherwise: "I was there", which adds it to `velo.hist` with the toast "Added to your ride log.".
  - Clicking "You rode ✓" removes it: "Removed from your ride log."
  - Faces label: "{n} rode" or "You and {n} rode".
- Seeded history **[Proto]:** on first run about one in six past Eugene rides are marked as ridden, plus four creation events.
- **Activity log** (`velo.activity`, newest first, max 400): `{at, verb, kind, id, name}`.
  - Verbs: Joined, Left, Declined invite, RSVP'd, Cancelled RSVP, Not going, Removed self, Rode, Removed from log, Hosted, Created, Edited, Deleted, Started Organizer plan, Applied for nonprofit plan, Cancelled plan.

### 4.14 Home and the retired Dashboard
The Dashboard's tabs are gone: quick views (4.2, 4.5, 4.7) are how you see all your rides, routes and crews, and Edit / Duplicate / Delete live on detail pages.
- **Logged-in Home** (`#/`):
  - h1 "Hi, {first name}." with, on the same baseline in the headline face, 22px and muted: "Your next ride is {today | tomorrow | next {Weekday} (2–6 days out) | {Sat.}, {Jun.} {d}} at {7:00 A.M.}." or "Nothing on your calendar yet."
  - **At a glance**, a dark-chrome panel with no title of its own:
    - **Heads-up bands** first, each only when it has rows (the shared pending-invitations band component, section 8), stacked:
      - **Ride invitations** band, titled "{n} ride invitation(s)": soonest first, each with Respond ▼.
      - **Crew invitations** band, titled "{n} crew invitation(s)", each with Respond ▼.
      - Order: ride invitations · crew invitations. ROYGBIV runs on across every band.
      - Bands end in a light, inset 1px rule (`--sun-line`, 18px in from each side) rather than a hard ink border.
    - **Next up:** a white card with no eyebrow (the h1 lead already says when) (top bar from the panel's colour cycle) for your next ride (going, hosting or managed; a series counts once): large date block, the name, "{time} · {start}", "{n} going" plus " · ↻ {repeat}", "You're hosting" / "You're going", then on the right "Directions ↗" (moss mono text link, Settings › Open places in, new tab). No other upcoming rides here: the Your rides preview below lists them.
    - **One colour cycle** runs across the whole At a glance panel: pending invitations first, then the Next up card's top bar, then the tiles — so with 2 invitations Next up is yellow and the tiles start green.
    - **This-week tiles** (value first, label ending in →, ROYGBIV top bars continuing the panel's cycle): four tiles in a 2×2 grid: Rides this week, Riders out this week (both → Rides, today–2026-06-19 **[Proto]**), Crews nearby, Routes nearby. Singular when n is 1. No location: "Set a location to see rides, crews and routes near you." with "Set location".
  - **Previews**, three compact columns (dark section bar, 3 rows each, one ROYGBIV cycle across all three, a footer link):
    - "Your rides" ("{g} going · {h} hosting", counting every upcoming ride you're going to or hosting, one per series; either half alone when the other is 0): your next rides you're going to or hosting, one per series; eyebrow Going / Hosting; "{Sat., Jun. 13 · 9:30 A.M.} · {x away}"; "All your rides →" (your profile's rides, `#/profile/upcoming`).
    - "Your routes" ("{n} uploaded · {m} favorited"; a route you uploaded counts as uploaded even if starred; either half alone when the other is 0): routes you uploaded (owner/admin) and routes you starred, nearest first; eyebrow "Uploaded" / "★ Favorited"; "{mi} mi. · {ft} ft. · {shape} · {x away}"; "All your routes →" (your profile's routes, `#/profile/routes`).
    - "Your crews" ("{n} joined · {m} managing · {l} owned", each part only when non-zero): crews you own, then manage (admin), then joined, nearest first within each; eyebrow "Owned" / "Managing" / "Joined", with a small "Not-for-profit" or "Commercial" tag at the eyebrow's right for those crews (same tooltips as the card badges; Community crews carry none here); "{area} · {n} members · {x away}"; "All your crews →" (your profile's crews, `#/profile/crews`). The near-you versions ("All rides near you →" etc.) still open Rides, Routes and Crews.
    - With none of your own, a column fills with the nearest items instead: "Rides near you" / "Routes near you" / "Crews near you", eyebrow "Near you", link "All … near you →". Nothing nearby: "No rides within {r} mi. yet. Widen your radius to see more." (routes and crews likewise); no location: "Set a location to see … near you." with "Set location".
  - No ethos or How it works.
- **Logged-out Home:** the marketing Home (4.1) with the same near-you previews under the h1.
- **Account menu:** "Dashboard" (with the "{n} new" invitations badge) opens Home.
- **Old links:** `#/dashboard` and `#/dashboard/rides` open Rides with Going + Hosting (`/hosting` → Hosting only; `/past`, `/all` keep their scope); `/routes` → Routes with Favorites + Uploaded + Shared with me; `/crews` → Crews with My crews; `/history` → Activity (4.21).
- **Your activity** now lives on the Activity page (4.21).

### 4.15 Create / edit / delete
Logged in only (otherwise it goes to auth). Opening the editor scrolls to the top. Entry points:
- Rides "+ Add a ride", Routes "+ Upload a route", Crews "+ Start a crew", and the profile's "+ Add a ride" / "+ Upload a route" / "+ Start a crew";
- "Host a ride on this route", a route card's "Ride this route", "+ Add a ride for this crew";
- the Edit and Duplicate actions.

Title "New {kind}" / "Edit {kind}".

**Ride editor.** Intro: "Start with a route. It fills in the distance, climbing, surface and elevation profile, so you only set what's specific to this ride." When editing: "Update what riders see. Distance, climbing and surface come from the route.", or "Changes apply to every date in this series."
1. **The route:** Choose a route · Upload a new route · No route.
   - *Choose:*
     - Search "Search your routes, favorites and routes nearby".
     - 7 results: the picked route first, then yours, then favorites or shared, then nearest.
     - Each row: "{mi} mi. · {ft} ft. · {shape} · {x away}", with a Yours / ★ Favorite / Shared badge.
     - Empty: "No routes match. Try another search, or upload a new route."
     - Picking a route sets the meeting point to its start unless you've edited it.
   - *Upload:*
     - Dropzone "Drop a route file here, or click to choose one" ("Replace {file}" after upload). Hint "GPX · TCX · KML · GeoJSON" and "Export one from Ride with GPS, Strava, Komoot, MapMyRide, Bikemap or Garmin Connect."
     - "No file to hand? Use a sample route" (a generated loop around your point).
     - The note "This file will also be saved as a route, so you and others can ride it again." Then: new route name, start point, finish point (point to point only), surfaces ("Files don't record surface, so tell riders what's under the tyres."), and "Who can see the route".
   - *No route:*
     - Distance (km), climbing (m), surfaces, surface roughness.
     - The note "Without a route there's no elevation profile, and the start is placed at your current location. You can add a route later."
   - The summary shows name or "{file} · {n} points" (" · no elevation data"), distance, climb, shape, terrain, profile and surfaces.
2. **The ride:**
   - Name (placeholder: the route name or "e.g. Saturday Coffee Outside"). Date (default 2026-06-13). Start time (default 09:00).
   - Repeats: Doesn't repeat · Every {weekday} · {First|Second|Third|Fourth} {weekday} of every month.
   - For a series, *Route across dates*: Same route every date ("Every date follows the route above.") or Route changes by date ("The route above is the default. Pick a different one for any date from that date's ride page.").
   - Meeting point ("Starts at the route's start. Change it if you meet somewhere else.").
   - Pace (5 pills, default Easy).
   - "Expected speed (mph, optional)" ("Leave blank to work it out from pace").
   - Description ("What's this ride about? Stops, regroups, what to bring."). Tags, comma-separated ("e.g. No-drop, Coffee outside").
3. **Who's hosting:** Individual hosts · Crews · Hosts and crews.
   - Hosts: comma-separated names, defaulting to you ("Separate names with commas. Co-hosts can edit the ride.").
   - "Crews · pick one or more": every crew you're a member or admin of that isn't paused. Empty: "You're not in a crew near this route yet." or "You're not in a crew yet. Join one, or start a crew first."
   - Crews from a different city than the route are saved as `guestCrews`.
4. **Who can see it** (section 5.1).
5. **Preview:** "How riders will see it", a live ride card.
- **Validation,** in this order, shown next to Save:
  - "Choose a route, upload one, or pick “No route”."
  - "Upload a route file first, or choose an existing route."
  - "Choose at least one surface type for the new route."
  - "Enter the ride's distance, or choose a route."
  - "Choose at least one surface type."
  - "Give the ride a name."
  - "Pick a date."
  - "Pick a start time."
  - "Choose at least one crew that's hosting."
  - "Add at least one host."
- **Saving:**
  - City and area come from the route; for No route, from the nearest area within 12 km of your point, otherwise a new area at your point.
  - Changing the date of an existing ride clears its skips.
  - It opens the ride. Toasts: "Ride created.", "Ride created. {route} is in your routes too.", "Changes saved."
- **Duplicate:** the editor pre-filled, name "{name} (copy)", no repeat.

**Route editor.**
- Intro: "Upload a route file and we'll work out the distance, climbing, shape and elevation profile. You add the surface and a description."
- Upload (required for new; "Drop a new file to replace the route" when editing).
- Name, shape (Loop / Out & back / Point to point), start and finish names, description ("What should riders know about this route?"), tags ("e.g. Quiet roads, Bakery stop"), surfaces.
- Surface roughness: "Set from the roughest surface. Change it if the route is smoother or rougher than that." / "Set by you."
- Visibility.
- Validation: "Upload a route file to create a route.", "Give the route a name.", "Choose at least one surface type."
- Toasts: "Route created." / "Changes saved."

**Route files** (read in the browser):
- Formats:
  - GPX: `trkpt`, else `rtept`.
  - TCX: `Trackpoint`.
  - KML: `coordinates`.
  - GeoJSON: LineString / MultiLineString in a Feature, FeatureCollection or bare geometry.
- Errors:
  - FIT: "FIT files can't be read yet. Export a GPX from your device's app and upload that."
  - Other extensions: "That file type isn't supported. Upload a GPX, TCX, KML or GeoJSON file."
  - Bad XML: "That file isn't valid {EXT}."
  - Bad JSON: "That file isn't valid GeoJSON."
  - Under 2 points: "No track points found in this file."
  - Read failure: "Couldn't read that file."
- Derived values:
  - Distance: the haversine sum, to 0.1 km.
  - Climb: the sum of rises after a 5-point moving average (0 without elevation).
  - Profile: 24 samples, offset so the minimum is 3 (flat if there's no elevation).
  - Shape: Point to point if start and end are more than 0.4 km apart. Otherwise Out & back if the 25% and 75% points are within max(0.3 km, 3% of length). Otherwise Loop.
  - Map line: about 80 sampled points plus the end.
  - Name: from the file, else the filename.
  - Start and finish names: the nearest `STARTS` name within 0.3 km, else "Near {area}" within 4 km, else coordinates.

**Crew editor** (needs `canOrganize`; otherwise it opens Plans).
- Intro: "A crew is a group that rides together and hosts rides under one name."
- Name.
- Home base: the 8 nearest areas, plus your current place when no area is within 1 km. "Riders find crews by distance from here."
- Description ("Who rides with you, and what are your rides like?"), tags ("e.g. No-drop, Beginner-friendly").
- No colour choice: crew colours come from the page (ROYGBIV by position, section 8).
- Visibility.
- Validation: "Give the crew a name.", "Choose where the crew is based."
- Toast: "Crew created. Invite some riders from its page."

**Delete** (in the editor):
- Who can delete: the owner; for rides, also admins and admins of a hosting crew.
- Notes:
  - Ride: "Deleting a ride removes it for everyone who RSVPed. They'll be told."
  - Series: "Skip a single date, or delete every date in the series. Riders who RSVPed will be told."
  - Route: "Rides that use this route keep their distance and climbing, but lose the link and the file."
  - Crew: "Deleting a crew removes it for every member. Rides it hosted stay listed under their individual hosts."
- Options: "Delete this {kind}". A series also gets "Skip {Jun. 20} only" (adds to `skip`; toast "Jun. 20 skipped. The rest of the series is unchanged.") and "Delete the whole series".
- Confirmation: "Delete {name}{ and every date in the series}? This can't be undone."
- Deleting a route copies its km, m, surfaces, roughness and profile into its rides. Deleting a crew removes it from rides' `crews`.
- Afterwards it goes through the retired Dashboard's redirect to a quick view, whatever kind was deleted (EP-04 decides the real destination). Toast "{name} deleted."

### 4.16 Plans (Organizer & Nonprofit)
The Plans page is opened by Add-a-crew gates, Settings and the Paused banner. A crew intent note reads: "Starting a crew needs an Organizer plan. Everything else on velo.party stays free."

- Intro: "Riding, hosting and joining crews is free, always. Running your own crew takes an Organizer plan, and it's free for nonprofits."
- **Free** ($0). Its features:
  - Host rides on your own or with co-hosts
  - Join open crews and accept crew invitations
  - Upload and share routes
  - RSVP, ride log and history
  - Host rides for crews you're an admin of
- **Organizer:**
  - Billing tabs: Monthly / "Yearly · save 25%" (default yearly).
    - Monthly: $8 "a month", "Billed monthly. Cancel any time."
    - Yearly: $72 "a year", "$6 a month, billed yearly."
  - Features:
    - Start and own crews: as many as you like
    - Crew pages, member lists and roles
    - Private crews, with invitations
    - Crew rides, series and co-hosting across admins
    - Hand crews to another organizer any time
  - Checkout **[Proto]**: card number (placeholder "4242 4242 4242 4242"), MM/YY, CVC, ZIP ("97401"), and "Demo only. No card is charged."
    - Valid when the card has at least 12 digits, the expiry matches `NN/NN`, and the CVC has at least 3 characters.
    - Otherwise: "Check the card number, expiry (MM/YY) and security code."
  - On success the plan is `{tier: organizer, cycle, since: today, renews: +365 or +30 days, last4}`. Toast "You're an organizer now. Welcome aboard." It then goes to the crew editor (with a crew intent) or Settings.
- **Nonprofit** ("for verified nonprofits", $0). Features:
  - Everything in Organizer, free
  - For registered nonprofits, clubs and advocacy groups
  - Reviewed by a person, usually within 2 business days
  - Renews yearly with a quick check
  - Form: organization ("Eugene Bike Collective"), country (default United States), "EIN" in the US otherwise "Charity or registration number" ("12-3456789"), "Website (optional)", "Your role there" ("Volunteer ride coordinator"), and the checkbox "I can act for this organization, and its crews will be run for it."
  - Button: "Apply for free".
  - Error: "Fill in the organization, its registration number and your role, and confirm you can act for it."
  - After applying: "Under review", "Applied {date}. We'll email you when it's done." Toast "Application sent. We'll email you when it's reviewed."
  - **[Proto]** "Approve it (demo)" approves it: renews in +365 days, toast "Approved. {org} can start crews for free.", then continues.
- FAQs:
  - **Why charge for crews?** It keeps velo.party ad-free and keeps riding free. Organizers pay so everyone else can just show up.
  - **If you stop paying:** Your crews stay up and members keep them. They pause: no new crew rides until you resubscribe or hand one to another organizer.
  - **Admins ride free:** Only the crew's owner needs a plan. Admins and co-hosts can host crew rides without one.
- `canOrganize` = Organizer, or Nonprofit with an approved application.
- **Settings › Plan:**
  - Title: Free / Organizer / Nonprofit organizer.
  - Summary line:
    - Organizer: "$72 a year · card ending 4242 · renews February 2, 2027."
    - Nonprofit, approved: "Free for {org}. Renews {date}."
    - Nonprofit, pending: "Application for {org} is being reviewed."
    - Free: "Host rides, join crews, share routes. Upgrade to start your own crew."
  - "You own {n} crew(s): {names}."
  - Buttons:
    - Organizer: "Switch to monthly" / "Switch to yearly (save 25%)". It never switches straight away: it opens an inline confirmation below the summary (same pattern as Cancel plan, and opening one closes the other):
      - Heading "Switch to yearly billing?" / "Switch to monthly billing?".
      - To yearly: "Your current plan runs through {renews}, after which your plan will renew at $72 each year, on the card ending {last4}."
      - To monthly: "Your current plan runs through {renews}, after which your plan will renew at $8 each month, on the card ending {last4}."
      - Without a saved card the ", on the card ending {last4}" part is left out.
      - Buttons: "Switch to yearly" / "Switch to monthly" (moss, primary) and "Keep monthly" / "Keep yearly".
      - Confirming toasts "Switched to yearly. It starts {renews}." / "Switched to monthly. It starts {renews}." and logs "Changed billing" in Activity.
    - Free: "See plans →".
    - Pending: "View application".
  - Cancel ("Cancel plan" / "Leave nonprofit plan") confirms inline.
    - The warning explains that owned crews pause (4.8), or "You can resubscribe any time."
    - "Keep my plan".
    - Toasts: "Plan cancelled. You won't be charged again." / "You've left the nonprofit plan."
- **Paused crews:** you own them and can't organize. They drop out of the ride editor's crew options, and their page shows the Paused banner.
- **Ownership transfer** of a crew is an offer. Toast "Ownership offered to {name}. They take over once they accept, which needs their own Organizer plan. You're still an admin." **[Proto]** The role changes immediately.
- Demo seed: Organizer, yearly, since 2026-02-02, renews 2027-02-02 (`velo.plan`).

### 4.17 Map views
- **Card map previews** (ride and route cards) are still images: no pan or zoom. They fit the path.
- **Basemap** (every map): OpenTopoMap. The app sets no zoom limits of its own; fits and zooming go as far as the tile server allows (z17). **[Proto]** Production needs a licensed or self-hosted tile source.
- **Approximate paths** (routes without an uploaded track): waypoints come from start, finish, length and shape. Out-and-backs and loops head out of town, away from the city centre, with ±30° of per-route variation. The public bike router then snaps them to real roads **[Proto]**.
- Rides, Routes and Crews each get Card · List · **Map** (Map at any width); Rides also has Calendar (4.20). It needs a location.
- The map shows the filtered set, not just the first page (rides are capped at 250). A ride series gets one pin, at its next date (Past: its latest), and its list row adds "↻ {repeat}"; the count ("{n} rides on the map") counts each series once. The map also shows the rider's point and a dashed radius ring. It is 620px tall and scroll-zooms only after it has been focused.
- **Pins:**
  - Rides: a date tag (weekday over day) at the start, faded for past rides, with a dotted line to a different finish.
  - Routes: a map-pin teardrop in the list colour with a white centre, its tip on the start.
  - Crews: an initials square (first letters of up to two words, ignoring a leading "The") at the home area.
  - **Groups:** nearby pins merge into a round ink bubble with a white ring. It shows the count, what it counts ("RIDES", "ROUTES", "CREWS"), and a small yellow "+" badge. Size grows with the count (44–64px). Tooltip: "{n} rides close together. Click to zoom in."; zoom-in cursor. A click zooms to fit the group, or selects its first item when the pins share one spot or the map is already at zoom 16 or closer.
- **Side list,** synced with the map. Rows:
  - Rides: tag, name, "Sat., Jun. 13 · 9:30 A.M. · 3.4 mi. away", badge (Going / Hosted / You rode / Past).
  - Routes: "{mi} MI.", "{shape} · {ft} ft. · from {start}", badge (Yours / Saved).
  - Crews: "{n} RIDERS", "{area} · {x away}", badge (the join state).
- Picking a pin or row toggles the selection. Picking a pin scrolls the side list (never the page) so its row sits at the top, below the sticky header, if it was out of view. A selected row expands with the blurb, meta and "Open ride →" / "Open route →" / "Open crew →".
- Hovering sets the hover state. Selected rows use bg `#f6eed2`; hovered rows use `#f7f4ec`.
- Count: "{n} rides on the map" (routes, crews likewise). Empty: "No rides match these filters here. Widen the radius or clear a filter." (routes and crews have the shorter "No {kind}s match these filters here.")
- **On the map:** the radius ring is labelled at its northern edge with a dark tag, e.g. "20 mi.". A miles-only scale bar (max 120px, ink border, mono type) sits bottom right, above the attribution.
- **No key.** Pins, the ring and paths explain themselves; the side list header and pin tooltips carry the rest.
- **Paths:** hovering or selecting a ride or route draws its path: white casing, the list colour, a start ring and a chequered finish. The selected item keeps its path.
  - Uploaded tracks draw their line.
  - Other routes are bike-routed through waypoints from `pathSpec`:
    - point to point: start → end;
    - out & back: a point at (km / 2 / 1.35) on a hashed bearing, and back;
    - loop: 4 points on a circle of radius km / 1.3 / 2π.
  - Routed paths are cached. If routing fails, a smoothed dashed approximation is drawn.
- Detail pages have their own 300px map with the path always shown and fitted.

### 4.18 Rides and Routes browsers on crew pages; jumping tiles
- **Same browsers.** Crew pages embed the exact Rides (4.2) and Routes (4.5) browsers: toolbar, filters, timeline strip, sort, Card · List · Map, endless paging, map pins and empty states. Rider profiles don't (4.9).
- **Scope instead of radius.** Nothing is cut by the location radius; distances still read from your point.
  - Crew: rides the crew hosts (any date). Routes: the route each of those rides follows, else routes that start where the ride starts.
  - "Hosting only ✕" (sun chip) limits rides to ones you host the crew's hosts host; ✕ clears it. Not on Routes.
- **Header row:** in place of the main pages' headline, "Who's riding" strip and invitation band:
  - Crew: tabs "{n} Rides" · "{n} Routes" (count pills first; rides count upcoming series once), a visually hidden h2 "Rides and routes from {crew}", "{n} rides" / "{n} routes" (no "within"), and "+ Add a ride for this crew" for crew admins.
- **Fresh start:** entering or leaving a scoped browser clears every ride and route filter, resets paging and the map selection, unless the link that brought you there set a tab or scope.
- **Empty states:**
  - Filters remove everything: "No rides match these filters", "{n} rides without filters.", Clear filters.
  - Nothing in this date scope: "No {upcoming|past }rides from {crew}". Body: "{n} rides on other dates." with "See all dates", or "Nothing on the calendar yet. Check back soon." 
  - Always "Find rides near you →" (the main Rides page). No "Nearest rides" list and no location buttons.
  - Routes: "No routes from {crew} yet" (or "No routes match these filters"), with a line on how routes get there, and "Find routes near you →".
- **URLs:** `#/crew/{id}[/rides|/routes][/past|/all][/hosting]`. Old `#/dashboard…` links redirect (4.14).
- **Jumping tiles.** Stat tiles are `<a href>` links (label ends in "→"; Cmd/Ctrl-click opens a new tab). A click scrolls smoothly to its target and focuses it; the URL records the tab, scope and section.
  - Crew: Riders → riders panel; Rides hosted → Rides, Past; Upcoming → Rides, Upcoming.
  - Profile: Going, Hosting → Coming up; Crews → Crews detail. Ride log: Rides, Hosted, Riders met → the ride log; Crews → Crews detail.
  - Route: Distance and Climb → the map; Rides → "Ridden before".
  - Ride: Distance and Climb → the ride's route page (without a route, the ride's map). Speed and Duration aren't links.
- **[Proto]** Without a location the embedded browsers show the "Location not set" prompt.

### 4.19 Notifications (the bell)
- **Two kinds.** Things that need you (invitations to answer, rides today or tomorrow) live on Home's At a glance with their buttons (4.14). The bell holds updates only: nothing to do, so its rows have no buttons.
- Logged in only: a 38px bell button left of the avatar ("Notifications" / "Notifications, {n} new"). Its 20px sun-yellow pill counts unread updates ("9+" over nine). Pending invitations are counted on the account menu's "Dashboard" item instead.
- The panel (Esc or an outside click closes it) has no title bar (a visually hidden h2 "Notifications" names it), then:
  - **An inbox of unread notifications only.** Read ones leave the bell and live on the Activity page. A toolbar (only with unread rows): "{n} unread" on the left, "Mark all read" on the right, which empties the bell (toast "All read. They're on your Activity page."). Opening a row marks it read too.
  - Update rows newest first, then a footer row: "All activity →" (the Activity page, 4.21) and "Notification settings →" (Settings, scrolled to Notifications). The narrow combined menu has the same two links.
- Rows: ROYGBIV stripe by position, mono eyebrow with the kind and the time ago ("35 min. ago", "3 hrs. ago", "Yesterday", "2 days ago"), a title, and a detail line. Unread rows are sun-tinted with a red dot. Clicking marks it read, closes the panel and opens the item.
- Update kinds, each gated by its Settings switch:
  - Shared route: "{owner} shared {route} with you." / "You can see it and host rides on it." (Invitations and shares).
  - New RSVPs: "{rider} and {n} others are going to {ride}." for your next two hosted series (Someone joins my ride).
  - New from your crew: "{crew} added {ride}." / "{when} · ↻ {repeat}." for up to 3 crew series in the next two weeks you haven't answered (New rides from my crews).
  - This week near you: "{n} rides within {r} mi. of {place | you} this week." opening Rides for today–2026-06-19 **[Proto]** (New rides near me).
- Empty: "You're all caught up." / "Updates about your rides, routes and crews show up here. Invitations and reminders wait for you on Home." (once you've read some: "Notifications you've read are on your Activity page."); with every kind off: "Notifications are off." / "Turn them back on in Settings …".
- Read state: `velo.notifs` `{id: true}`. **[Proto]** Updates are derived on each render with made-up times; Changes to rides has no events yet.

### 4.20 Rides calendar
- The Calendar layout (Rides and the embedded rides browsers) replaces the timeline strip and the card list with a month grid; the header, toolbar, quick views and filters stay.
- Header: h2 "{Month} {YYYY}", "{n} rides on {n} days" (each date counts), and a joined ‹ · Today · › control (‹/› stop at the first and last months with rides; Today selects today).
- The grid shows every ride passing all filters except dates and scope (past dates included), in the radius or scope. Columns follow Settings › Week starts on, headed "SUN." … in the dark bar.
- Cells: the day number (today in a sun circle; other months' days on the wash and muted), the 1st labelled with its short month. Up to three chips, or two plus "+{n} more": a 4px ROYGBIV stripe (one cycle across the grid), the start time and the name; going/hosting use the going colours, invitations sun tint, past rides fade to 0.62. A chip opens its ride.
- Selection: today when the month holds it, else the first day with rides. Clicking a cell (or its number button, `aria-pressed`, `aria-label` "Saturday, June 13 · 4 rides · today") selects it with an ink ring. Arrow keys move a day or a week, across months, and focus follows.
- Under the grid: "Shows every ride that matches your other filters, on any date. Pick a day to see its rides; arrow keys move between days." Then the selected day's cards (the shared ride list; card accents match their chips). An empty day: "No rides on {Sunday, June 14}." / "Pick another day, or jump to the nearest ride date." with "← Previous: {date}", "Next: {date} →" and Clear filters when filters are on.
- Under 720px: single-letter weekdays and up to four coloured dots per day instead of chips.
- Endless paging is off in Calendar. The selected day clears with the other filters.

### 4.21 Activity (`#/activity`)
- Logged in only. Opened from the bell's "All activity →" and the account menu's "Activity" (between Settings and Log out). Masthead eyebrow "Account", title "Activity".
- h1 "Activity." with "{n} entries" (mono, muted) on its baseline. No lead paragraph.
- **One chronological stream, no filters (for now).** Everything you did with rides, routes and crews, plus every notification from the bell, newest first. Filters come later; invitations alone need their own model (sent, received, accepted, declined…). Unanswered invitations live on Home, not here.
- People actions from a ride's, route's or crew's People panel (Invited / Shared with / Removed / Made … / Gave ownership to {name}) are logged as they happen.
- Month groups ("June 2026"), newest first, each under a dark bar. Rows: ROYGBIV stripe by position within the group, a mono eyebrow, the name (opens the item), and a sub-line.
  - Your own actions (`velo.activity`): eyebrow = the verb (Rode, Hosted, Created, Edited, Joined, RSVP'd, Cancelled RSVP, Left, Deleted, plan changes…), red for undoing verbs; invitation replies read "Invitation · Accepted invite", "Invitation · Declined invite", "Invitation · Not going". Sub-line "{Sat., Jun. 13, 2026} · {area}", or "That {kind} isn't here anymore."
  - Replies you might regret (Declined invite, Not going, Cancelled RSVP, Left, Removed from log) get "Change reply →", which opens the item to answer again.
  - Favoriting and unfavoriting a route are logged ("Favorited" / "Unfavorited", with "Change reply →" on Unfavorited).
  - Updates from the bell: eyebrow = the update kind (muted), its title, "{Sat., Jun. 13} · {time} · {detail}". **[Proto]** Their times are the bell's made-up ones.
- 40 at a time, then "Show {n} more". Empty: "Nothing yet. Rides you go on or host, crews you join, invitations you answer and updates from the bell show up here.".

## 5. Visibility, roles, people

### 5.1 Visibility
- **Public:** "Anyone can find it and RSVP." (ride), "… join." (crew), "… ride it." (route).
- **Private:** "Hidden from everyone else. People you add can see it. Only {hosts | the owner and admins | the owner and editors} can add people." With the toggle on: "…, and can add others too."
  - Toggle labels: "Riders on the list can add others" (ride), "Members can invite other riders" (crew), "People it's shared with can share it too" (route).
- Private items are left out of the catalogue for anyone without a role on them.
- **Routes** are public by default. A private route is either shareable (people it's shared with can share it too) or not (only the owner and editors can share it). Both the route editor and the upload inside the ride editor offer Public · Private and, for Private, the "People it's shared with can share it too" checkbox.
- **Route cards** show a mono eyebrow above the name for private routes, in `--priv-fg` (light `#4f3572`, dark `#c6b1e3`): "Private · only you", "Private · shared with {n} rider(s)" (owner/editor), or "Private · shared with you". Public routes show nothing.
- In the editor: "After saving, add people from the {kind}'s page."
- Stored as `visibility` plus `membersInvite` (private only). Migration: `open` → public; `closed` → private with members inviting; a missing value → public.

### 5.2 Roles
| Stored role | Crew | Ride | Route |
| --- | --- | --- | --- |
| owner | Owner | Host | Owner |
| admin | Admin | Co-host | Editor |
| member | Member | Added | Can view |
| invited | Invited | Invited | Invited |
- Your role on seeded items comes from `velo.joins` / `velo.rsvps` / `velo.saves` (member). On rider-made items it comes from `people`.
- **Manage** = owner or admin, or (rides) an owner/admin of a rider-made hosting crew. **Delete** = owner, or anyone who can manage a ride.
- **Crew owner vs. admin.** A crew has exactly one owner and any number of admins.
  - Both (managers) can edit the crew, add and co-host crew rides, invite and remove members, and make members admins.
  - Only the owner can: hold the crew under their Organizer plan (4.16), make someone else the owner ("Make owner"), remove an admin, and delete the crew. The owner can't leave until they've handed the crew on ("To leave, make another admin the owner first.").
  - Admins can leave any time, and step down to member.
  - Owner / Admin / Member (and Host / Co-host, Owner / Editor) are the only permission roles and always read that way. Named jobs like "Sweeper" are custom roles (EP-02not built): they never change what someone can do.
  - Words: the owner's crews are **Owned**, an admin's are **Managing**, a member's are **Joined** — in eyebrows (Home, profile, lists), counts ("{n} joined · {m} managing · {l} owned") and quick views (Crews I've joined · Crews I manage · Crews I own). People panels keep the role labels Owner / Admin / Member.

### 5.3 People panel (rider-made items)
- Visibility badge and its description.
- Title "Members · {n}" (crew) or "People · {n}", counting everyone not invited.
- Rows are sorted by role, then name. Each shows the face, name ("(you)" for you) and role label.
  - A ride "Not going" shows in place of the role.
  - Invited rows add "by {inviter}".
- Admin actions (not on yourself or the owner):
  - Members: "Make co-host" / "Make admin" / "Make editor".
  - Admins: "Make owner" (owner only) and "Remove as {co-host | admin | editor}".
  - "Remove" / "Cancel invite" (red).
- **Add people** when you can manage, or when it's private with members inviting:
  - "Add a rider" (ride; "They'll get an invitation to RSVP."), "Invite a rider" (crew; "They'll get an invitation to join."), "Share with a rider" (route; "They'll be able to see this route and host rides on it.").
  - Search `RIDERS` (up to 6, excluding existing people and you).
  - Adding invites them (routes add them directly as "Can view"). Toasts "{name} has been invited." / "{name} can now see this route."
- Otherwise: "Only the {who} can add people here."

### 5.4 Joining and invitations
- **Crew join:** public → instant ("You joined {crew}."). Leaving: "You left {crew}." Leaving a private crew while on its page goes back to Crews. Declining: "Invitation declined."
- **Crew invitations** don't expire.
- **Ride invitations** are about one date. Answers:
  - **Going:** "You're going. {host} will see you on the list."
  - **Not going:** "Got it. You'll stay on the list and can RSVP later if plans change."
  - **Remove me:** "You've been taken off this ride." Removing yourself from a private ride while on it goes back to Rides.
- Answering makes you a member. Invitations for rides that have happened disappear. A series shows its invitation once.
- **RSVP** toggles `velo.rsvps[id]`. RSVPing to a rider-made ride you were invited to makes you a member.

### 5.5 Respond menu (every invitation, everywhere)
One control answers every invitation: the Rides and Crews banners, the ride and crew pages, and Home.
- A moss "Respond ▼" button (`aria-haspopup="menu"`, `aria-expanded`) opens a menu. The menu is right-aligned in banners and rows, and left-aligned in page invite boxes. Esc or a click outside closes it.
- Ride invitations: **Going**, **Not going**, **Remove me** (red). For a series with 2+ upcoming dates you don't host, Going splits in two: **Going to next** (this date only) and **Going to whole series** (accepts and RSVPs every upcoming date, toast "You're going to every upcoming date of {name}."). Not going and Remove me stay single.
- Crew invitations: **Join crew**, **Decline** (red).
- Red options confirm inline in place of the button, with a red confirm button and Cancel:
  - "Take yourself off {ride}? You won't be able to see it afterwards."
  - "Decline the invitation to {crew}? You won't be able to see it afterwards."
- Outcomes and toasts are as in 5.4.

---

## 6. Ratings & derived values
| Value | Source | Levels 1–5 |
| --- | --- | --- |
| Pace | host-set `spice` | Very easy, Easy, Moderate, Brisk, Very fast |
| Terrain | from the elevation profile | Flat, Rolling, Hilly, Steep hills, Mountainous |
| Surface | `rowdy`; routes default to their roughest surface (Road/Bike path 1, Gravel 3, Easy trail 3, Rough trail 5) | Smooth, A few bumps, Bumpy, Rough, Very rough |

- **Terrain ("Consecutive Fiets"):**
  - Scale the profile so its total rise equals the ride's climb in metres.
  - Find each climb: a rise of at least 10 m that ends when the road drops 10 m from its high point, or at the end.
  - Score each climb with Fiets = H² / (10·L), in metres.
  - The hardest climb counts in full. Each other climb is weighted by `0.5·(1 + e^(−d/5000))`, where d is the recovery distance (metres) to the nearest harder climb, excluding climbing in between.
  - Thresholds: <0.15, <0.5, <1.5, <3.5, else 5.
- **Speed:** the host's mph (a hyphen becomes an en dash), else from pace and the roughest surface class:

  | Surface | 1 | 2 | 3 | 4 | 5 |
  | --- | --- | --- | --- | --- | --- |
  | Road / Bike path | 8–10 | 10–12 | 12–15 | 15–18 | 18–22 |
  | Gravel | 7–9 | 9–11 | 10–13 | 13–16 | 16–19 |
  | Easy trail / Rough trail | 4–6 | 5–7 | 6–8 | 8–10 | 10–12 |

- **Duration:** miles ÷ range midpoint, rounded to quarter hours (minimum 15 min.): "45 min.", "1 hr.", "1½ hrs.", "2¼ hrs.".
- Rides on a route inherit km, m, surfaces, profile and roughness, plus the route's finish if the ride has none.
- **Shape:** the route's shape. Without a route: "Point to point" if `to` differs from `loc`, else "Loop".
- Rides without a profile get a generated 12-point one **[Proto]**.
- **Times** follow Settings › Time format (12-hour "7:00 A.M." by default, or 24-hour "07:00").
- **Units:** stored km/m; shown as whole miles (`round(km × 0.621371)`) and feet rounded to 10.
- **Rosters [Proto]:**
  - Seeded rides: the hosts plus generated riders, n ∈ {4, 7, 11, 16, 24, 38} picked by the last char code of the id.
  - Rider-made rides: the hosts plus every non-invited person who hasn't said no.
  - You are counted separately when going.
- Crew "rides hosted" = past rides + 18 + a hash (0–159) **[Proto]**. Route "times ridden" is generated **[Proto]**.

---

## 7. Data & persistence

### 7.1 Mock data and API
- **Sample data is realistic.** Crews, rides, routes and places are real clubs, shops, paths and events in each city (Eugene first: GEARs and its route numbers, Eugene Velo, Disciples of Dirt, B.E.S.T., Critical Mass, Kidical Mass, Shift, the shops). Only the people are fictional. Crew names are the organisation's own name, never "… Rides" unless that's the real name. Only one or two small informal crews are invented (Whiteaker Night Riders, Friday Night Lights). Nothing impossible: no bikes on trails that don't allow them.
- **Seed files** (`data/`, classic scripts that register on `window.VeloSeed`): `catalog.js` (rating words, surfaces, surface dots, radii, ROYGBIV), `riders.js`, `cities.js` (city + areas), `crews.js`, `rides.js`, `routes.js` (each keyed by city id), `places.js` (STARTS, MOCK_GEO, extra places), `glossary.js`.
- **`lib/api.js`** assembles them into the catalogue `window.VeloData` (`CITIES, PLACES, STARTS, MOCK_GEO, RADII, SURFACES, SURF_DOT, SPICE_WORDS, ROWDY_WORDS, RIDERS, GLOSSARY`): expands recurring rides through 2026-09-30, assigns crew and route colours in ROYGBIV rotation, builds PLACES. It exposes `window.VeloAPI`, whose calls return Promises after ~120 ms **[Proto]**: `load()`, `getRides({near, radius, from, to})`, `getRoutes({near, radius})`, `getCrews({near, radius})`, `getRide(id)`, `getRoute(id)`, `getCrew(id)`, `searchPlaces(q)`, `getGlossary()`, `distanceMi(a, b)`. The app's first request is `load()`.
- No ES modules or `import()` anywhere: every script is a classic `<script>`, so the site runs from a folder and inlines into published bundles.

| Entity | Fields |
| --- | --- |
| City | `id, name, region, lat, lon, elev, areas[], rides[], routes[], crews{key: Crew}` |
| Area | `name, lat, lon` |
| Ride | `id, name, area, date, start (HH:MM), loc, to?, km, m, surf[], spice, rowdy, tags[], hosts[], crew / crews[], route?, mph?, repeat?, repeatLabel?, blurb, profile?` |
| Route | `id, name, area, toArea?, km, m, surf[], tags[], shape, from, to?, blurb, profile[], ridden, color` |
| Crew | `name, area, color, members, tags[], blurb, nonprofit?` |
| Place | `label, sub, lat, lon, kind, cityId` |
| STARTS | `{ locationName: {lat, lon} }` |

Seed: Eugene, Portland, Phoenix, Chicago, Boston. There are 28 named riders.

### 7.2 Rider-made data (`velo.mine`, version 9)
`{v, rides[], routes[], crews[]}`. Each item has `cityId, visibility, membersInvite?, owner, people: [{name, role, by?, note?, resp?}]` (`__me` = you).
- Rides add `repeat (none|weekly|monthly), seriesRoute (same|varies), routeByDate{}, skip[], guestCrews[], areaDef?`.
- Routes add `track {start, end, line}`, `file {name, fmt, points}`, `areaDef`, `toAreaDef`.
- Crews add `areaDef`.
- **First-run seed:**
  - Crews (`velo.mine` v9): you own *Kidical Mass Eugene* (public, community; Rosa Bell admins), and you're an admin in two real crews whose catalogue entries your copies override: *GEARs* (not-for-profit; titles President / Ride leader / Member; Mira Okafor is president, you're a Ride leader) and *Klink Cycles* (commercial; Owner / Shop ride lead / Rider; Noa Pearl owns it). *Friday Night Lights* (private, members invite) has invited you, via Rosa Bell with a note. Member counts are `memberBase` plus the people listed. v9 retired the made-up Riverbank Regulars, Dawn Dirt Club and Whiteaker Wrench & Roll (a stored copy migrates: they're removed, the new crews and rides are added, and your own items are kept).
  - Joined crews (`velo.joins`, seeded once, flagged by `velo.joinSeed`): Shift Community Cycles, Disciples of Dirt, Critical Mass Eugene (GEARs and Klink also sit there but your admin role wins).
  - Rides you host: *GEARs Sunday Riverbank Ride* (weekly from 2026-03-15, GEARs), *Kidical Mass* (monthly on the fourth Saturday, Kidical Mass Eugene), *Ada's Birthday Loop* (private). Invited: *Lantern Loop*.
  - **[Proto]** The seed is chosen so Home's previews show every variation near Kesey Square: "Your routes" mixes Uploaded and ★ Favorited (Downtown to Dexter starts right there), and "Your crews" shows Owned Kidical Mass Eugene, then Managing GEARs (tagged "Not-for-profit") and Klink Cycles (tagged "Commercial"). This is test data, not a product rule.
  - Routes you uploaded: *River Road Commute* (private, shared with June Park), *River Loop + Bakery Stop* (public), *Coburg Bottoms Gravel* (public, Rosa Bell co-edits), *Thurston Hills Sunrise Climb* (public). You also co-edit Rosa Bell's private *Lorane Rollers* (admin).
  - Favorites (`velo.saves`, seeded once, flagged by `velo.favSeed` / `velo.favSeed2`): Downtown to Dexter, Ruth Bascom Riverbank Loop, Alvadore via Fern Ridge Path, Fox Hollow Climb, Wolf Creek Century (bRamble Classic), Middle Fork Path from Clearwater, Lorane Rollers.
- Migrations: v1 moves River Laps to 2026-03-15; v<3 adds Lantern Loop and the invite note; v<4 normalises visibility; v<5 adds the four newer routes; v<6 adds Dawn Dirt Club; v<7 adds Whiteaker Wrench & Roll; v<8 marks it commercial; v<9 (`migrateMine9`) retires Riverbank Regulars, Dawn Dirt Club and Whiteaker Wrench & Roll and adds the real-crew roles (above).
- On load, rider-made items are merged into the catalogue. Series are expanded, and past editions are split into `pastRides`.

### 7.3 localStorage
| Key | Contents |
| --- | --- |
| `velo.loc` | `{label, sub, lat, lon, mine?}` |
| `velo.radius` | miles (snapped to a step on load) |
| `velo.auth` | boolean (ignored on load **[Proto]**) |
| `velo.account` | `{email}` |
| `velo.accounts` / `velo.passkeys` | emails that have signed up / have a passkey |
| `velo.profile` | `{name, handle (username), bio, home (home base)}` |
| `velo.riderPriv` | **[Proto]** `{riderName: {open, home, rides, routes, crews}}`: test overrides of other riders' privacy |
| `velo.prefs` | `{units, time, weekStart, maps, notifyRemind, notifyCrew, notifyRsvp, notifyCrewRides, notifyInvites, notifyNew, notifyEmail, publicProfile, showOnRosters, showRides, visHome, visRides, visRoutes, visCrews, addMe}` (missing keys fall back to defaults) |
| `velo.notifs` | `{notificationId: true}`: read notifications |
| `velo.notifsCleared` | legacy: older "cleared" ids, treated as read |
| `velo.connections` | `{rwgps, strava, komoot, mapmyride, bikemap, gmaps, garmin: boolean}` |
| `velo.rsvps` / `velo.joins` / `velo.saves` | `{id: true}` (crew ids are `cityId:crewKey`) |
| `velo.hist` | `{rideId: true}`: your ride log |
| `velo.activity` | activity entries (4.13) |
| `velo.plan` | `{tier, cycle?, since?, renews?, last4?, np?}` |
| `velo.mine` | rider-made data (7.2) |

Card/list/map layout is kept for the session only.

---

## 8. Visual system
- **Card stat boxes:** every card's core figures sit in one set-apart box: a 1px `--rule` border on the `--wash` fill, 10px vertical padding, cells split by 1px rules, value above label, centred. Rides: Distance · Climb. Routes: Distance · Climb (intrinsic only). How often it's been ridden sits left of the title, where a ride card has its date: a 60px column split off by a 1px rule, "{n}" (34px Newsreader; "1.2k" over 999) above "RIDES" / "RIDE" (mono), labelled "Ridden {n} times" / "Ridden once". Crews: Riders · Rides (the next ride sits below the box, not in it).
- **Type:** Newsreader (headlines, `h1–h3` and card titles, weight 600), Hanken Grotesk (UI and body, 15px/1.6), IBM Plex Mono (data, labels and eyebrows, uppercase and letterspaced). No other fonts.
- **Colour:**

  | Role | Hex |
  | --- | --- |
  | Ink | `#16241d` |
  | Cream | `#f4f1e6` (page `#f5f1e8`) |
  | Moss (primary action) | `#2f7a52` |
  | Sun | `#f0b429` |
  | Muted text | `#5a655a`, `#414c45` |
  | Rules / empty dots | `#e6e0d2` |
  | Dark chrome | `#1c3327`; its text `#b6ccbb`; its borders `#557162` |
  | Going / joined | bg `#cfe3d2`, text `#14432c` |

- **Themes (light / dark):**
  - Every neutral is a CSS variable with its light value as the inline fallback, so light mode renders even before the variables load: `--page`, `--surface` (card white), `--text` (ink text), `--muted`, `--muted-2`, `--line` (2px ink borders), `--line-soft`, `--rule`, `--hover`, `--wash`, `--chrome`, `--chrome-2`, `--ink-bg` / `--on-ink` (selected states), `--moss-text`, `--red-text`, `--going-bg` / `--going-fg`, `--sun-tint` / `--sun-line`, `--sel-tint`, `--map-sel`, `--elev-fill`.
  - Dark values (`html[data-theme="dark"]`): page `#0f1411`, surface `#171f1b`, text `#ebe7da`, muted `#a4aea5` / `#c3cac2`, line `#5f6d64`, rule `#29332e`, chrome `#15241c` (a touch greener and lighter than the page, so the header still reads as a band), moss text `#6fc293`, red text `#f08c72`, going `#1f3d2c` / `#bfe3ca`. Selected states invert: `--ink-bg` goes a soft light (`#d9d3c3`) with ink text. The segmented control's dividers and frame use `--line`, never `--ink-bg`.
  - Not themed: ROYGBIV accents, moss and sun buttons, text on accents (ink on yellow/blue/orange, white on the rest), avatars, visibility badges.
  - Map tiles in dark mode are inverted and desaturated; pins and paths keep their colours.
  - Stored in `velo.theme` (`light` | `dark`). Without a stored choice the theme follows the system setting. It applies before first paint. Logged-in riders change it with the sun/moon switch inside the account menu's Settings row, or under Settings › Appearance. Logged-out visitors get the system theme. The Settings row spans the menu's full width, and the whole row highlights on hover, switch included. Clicking the switch flips the theme and leaves the menu open. Clicking anywhere else on the row opens Settings. The switch's label reads "Switch to Luna Moth (dark)" or "Switch to Swallowtail (light)".
- Links are moss, turning `#b4402a` with an underline on hover. Selection colour: `#cfe3d2`.
- **ROYGBIV:** `#b4402a #d9772b #f0b429 #2f7a52 #3a9cbf #3f4a9c #7d5ba6`.
  - Every list takes these colours by position so neighbours never match. This covers ride groups (one cycle across all day groups), the "Nearest" lists, route and crew cards, Home's panels and previews, map lists and their pins, and profile and crew sub-lists.
  - A detail screen keeps the colour its item wore in the list it was opened from.
- **Avatars:** initials on `FACE_BG` (`#b4402a #d9772b #f0b429 #3a9cbf #3f4a9c #7d5ba6`, ROYGBIV without green).
  - Every face stack and people list (card footers, "Who's riding", crew members, rosters, People panels) colours its faces by position in that order: red, orange, yellow, blue, indigo, violet, then red again. A lone avatar (e.g. the account button) uses a colour hashed from the name.
  - Yellow, blue and orange take ink text.
- **Borders:** 2px ink on cards and controls; hard offset shadows on menus.
- **Status as text, not chips:** list rows show status (role, visibility, invitation kind) as a small mono eyebrow above the name, never as badge-like boxes that could be mistaken for buttons.
- **Copy:**
  - Friendly, plain, second person, short sentences.
  - Abbreviations end with a period (mi., ft., hrs., Sat.). Months: Jan., Feb., … Jun., Jul., … Sept., … Dec.; "May" stays whole. One formatter (`monAb`) produces every short month, so cards, rows, pills and date labels never disagree ("Sat., Jun. 13" everywhere; full "Saturday, June 13" only in day-group headers and the ride detail heading).
  - Stats read value first, label below — everywhere: cards, detail stat rows (ride, route, crew), profile counts and the ride log, dashboard tiles, crew cards ("95 / RIDERS", "159 / RIDES"). Dates read weekday first.
  - Card and row titles are Newsreader, including ride list rows and map side-list rows.
  - Location lines are sentences: "From {start}, {x away}." on rides and routes, "Based in {area}, {x away}." on crews.
- **Controls:**
  - Action buttons: IBM Plex Mono, uppercase. Choices (tabs, segments, chips): Hanken Grotesk 13px 600, sentence case.
  - **Suggested bike** (a ride tag): every ride and route leads its tags with exactly one of "Any bike", "Wider tires" or "Mountain bike", each with a glossary tooltip. It is worked out from the surface types and Surface meter: Rough trail or Surface ≥ 4 → Mountain bike; Gravel, Easy trail or Surface 3 → Wider tires; otherwise Any bike. A host who types one of the three in the tags field overrides it. The tag filter lists them like any other tag.
  - **Route map preview** (ride and route cards): a 200px-tall static map sits full width above the elevation profile, showing the route line in the card's accent colour (white/ink casing), a white start dot and an end marker when it ends elsewhere. It frames the waypoints at once and refits to the routed line when it arrives. The map is the same OpenTopoMap base as elsewhere, with a tiny attribution. It doesn't pan or zoom and passes clicks through to the card (which opens the ride or route). It is decorative: `aria-hidden`. Maps start only when scrolled near the viewport, and router requests are queued about 1 per second **[Proto]** (public router).
- **Card columns:** ride and route cards run at most two per row (two from 760px wide, else one) to make room for the map. Crew cards keep up to three.
  - **Pending invitations** (Home's At a glance, Rides and Crews): one shared band everywhere, sun-tinted (`--sun-tint`), titled "{n} pending invitations" ("1 pending invitation"). Each row has a 5px ROYGBIV stripe by position, an eyebrow "{Public|Private} {Crew|Ride}", the name (opens it), a one-line sub ("{inviter} invited you · {when}" for rides, "{inviter} invited you · {area} · {n} members" for crews), and the **Respond ▼** menu (5.5). Home shows ride invitations, then crew invitations, as separate bands (4.14); Rides and Crews list only their own kind.
- **Card descriptions** (ride, route and crew cards, every layout) sit at the bottom of the card body: after the facts, meters and next ride, just above the footer row of faces / RSVP when there is one. Always 14px `#414c45`, clamped to two lines, with the full text as a tooltip.
  - **Counts come first.** A number always precedes what it counts: "2 pending invitations", "12 rides within 20 mi.", "3 rides in the past year". Where a count is a badge beside a label (tabs, the Filters button, dashboard section headings, the account menu's "{n} new"), it's a 20px round pill placed *before* the label. Filter option lists put each option's count between its checkbox and its label. Singular/plural always agrees with the number.
  - Single-choice sets are one joined segmented control: 40px tall, 2px ink frame, 2px ink dividers, selected = ink fill with cream text. A count sits before the label in a 20px pill, inverted against its segment (ink pill on white, cream pill on ink). This covers date presets, the crew page's Rides · Routes tabs, Billing (Monthly · Yearly), Units, and the editor's route mode. Multi-select sets (surfaces, tags, crews) stay as separate chips.
  - Letter-spacing on mono uppercase has two steps: 0.08em for stat labels and date blocks, 0.12em for everything else.
- **Search matching:** every search box and finder (Rides, Routes, Crews, facet finders, the editor's route picker, the People panel's rider search) folds both sides the same way: lowercase, periods and apostrophes removed, spaces collapsed. "BEST" finds "B.E.S.T. (Better Eugene-Springfield Transportation)", "pauls" finds "Paul's Bicycle Way of Life", "mt pisgah" finds "Mt. Pisgah". Names are stored and shown exactly as typed.
- **Section bars:** every section header inside a panel is the dark bar (`#1c3327`, cream mono label, `#b6ccbb` count on the right, wrapping under the label when narrow). Includes Route detail's "Rides on this route" and "Ridden before".
- **Row stripes:** list rows carry a 5px ROYGBIV stripe on the left.
- **Status badge (cards and detail only):** mono 10px uppercase on `#cfe3d2` / `#14432c` with a 1px `#14432c` border — Nonprofit, "You're hosting". In list rows status is an eyebrow instead (see above), including Route detail's "You rode" and the profile's "Hosted".
- **Page headlines:** index and settings-type screens (Home, Rides, Routes, Crews, Plans, Settings, Glossary) use a 32px h1 ending in a period; detail screens (ride, route, crew, rider) use the same fluid 28–40px h1; form cards (editor, profile edit, auth) use 28px without a period.
- **Day headers stick:** in ride lists, each day's dark header bar ("Today · Saturday, June 13" · "5 rides") sticks to the top of the viewport while you scroll through that day, and the next day's header pushes it away.
- **Card corners:** everything in a card's top-right corner (Ride's RSVP, Route's "Ride this route" and ☆ star, Crew's type glyph) is 36px tall with a 2px border, top-aligned with the name, whose first line is nudged down 4–5px to centre on it. Buttons are moss or outlined; the star drops its border until favorited or hovered. Crew type glyphs stay neutral (ink on white) except Not-for-profit's green, because the card's ROYGBIV bar already carries colour.
- **Layers:** maps are isolated stacking contexts, so dialogs, menus and toasts always sit above map tiles and controls.

---

## 9. Accessibility & interaction
- Landmarks and headings as in 2.1. Cards are `<article>`s whose title is a real `<button>` (`data-card-open`). A click anywhere else on the card that isn't another control triggers that button, through one delegated document listener with no overlay. That keeps every element inside a card reachable for selection and editing. Text selection doesn't open the card. List rows that behave like cards use `data-card-scope`.
- Stats in `<dl>`, dates in `<time datetime>`, repeating items in `<ul role="list">`.
- Sliders: `role="slider"`, focusable, arrow keys, aria min/max/now.
- Dialogs (Location, Passkey): `role="dialog" aria-modal="true"` on the panel.
- Tabs: `role="tablist"` / `role="tab"` / `aria-selected` (crew page Rides · Routes, billing).
- **Esc,** in priority order: cancel the Location dialog (restoring values), dismiss the passkey prompt, close the open menu.
- Text contrast ≥ 4.5:1 (3:1 at headline scale only).
- Reflow: filter row wide / narrow / stacked; 1–3 card columns; List view only at 900px or wider.

---

## 10. Architecture (prototype)
- `Application.dc.html` is the app: shell, routing and every screen, state in one logic class; `renderVals()` post-processes colours centrally and passes its values to the shell components as one `app` prop.
- Components (they must sit next to `Application.dc.html`; the runtime resolves them by name from the same folder):
  - `SiteHeader`, `SiteFooter`, `LocationDialog` — shell pieces; read everything from `app`.
  - `RideList` (date-grouped cards or rows; lays rows out from the parent's measured column count) → `RideCard` (prop `r`).
  - `RouteCard` (prop `r`), `CrewCard` (prop `c`); both take `wide` or `normal`.
  - `StatBlock` (`value`, `label`, `size` 20/22/26/28, `align`) — every value-over-label stat.
  - `Segmented` (`opts`, `label`, `tabs`) — every single-choice control.
  - `PeoplePanel` — section 5.3.
- `lib/map.js`: the `VeloMap` component (Leaflet with OpenTopoMap tiles, falling back to OSM; bike routing; path cache). Base map: OpenTopoMap at every zoom, with no zoom cap of the app's own (z17 is the tile server's max, 4.17). Standard OSM tiles take over if it fails. Tiles are tinted toward the palette (desaturated, warmed, 90% over a cream `#f4f1e6` ground); pins, routes and the radius circle are not, injected at mount. `lib/router.js`: URL parse/build. `lib/api.js`: see 7.1.
- Publishing: `Application.dc.html` lists every component, `lib/map.js` and its scripts as bundle dependencies, so a published copy carries all of them.
- Opening from disk: unzip the download and open `Application.dc.html` directly (file://). Browsers forbid a file:// page from fetching sibling files, so `lib/components.js` (generated) carries a copy of every component and, on file:// only, hands them to the runtime. Data and helpers are classic `<script src>` files, which file:// allows. localStorage works per browser on file://. Map tiles, fonts and bike routing still need a network connection.

## 11. Out of scope / open
The full list of known gaps lives in `planning/BACKLOG.md` (by epic) and, journey by journey, in `spec/JOURNEYS.md`. Behaviour that's decided but not built has `@todo` scenarios in `spec/features/backlog.feature`.
- A real backend and auth; persistence is localStorage only **[Proto]**.
- FIT parsing; real geolocation; applying km units; enforcing "Who can add me".
- Real rosters, attendance and history; notification delivery; messaging hosts.
- Accepting a crew ownership offer, as a step for the receiving rider.
