# Handoff: velo.party → production

Read this first if you're implementing the real app (e.g. in Claude Code). Everything else in this folder is the **specification**, and it keeps evolving here.

## What's in this folder
Two folders: `app/` is the prototype (code, data, assets only — no docs or planning references); `project/` holds everything else. Paths in these docs are relative to `project/`, except prototype files (`Application.dc.html`, `*.dc.html`, `data/`, `lib/`, `icons/`, `support.js`), which live in `../app/`.

- **`../app/`** — `Application.dc.html` plus the `*.dc.html` components, `data/`, `lib/`, `icons/`: a working, client-only **HTML prototype**. It's a **design reference**, not code to ship. It shows intended look, copy and behaviour. Recreate it in the target stack with that stack's own patterns. Don't port the DC runtime (`support.js`), the inline-style approach or `lib/components.js`; they exist only so the prototype streams and opens from disk.
- **`SPEC.md`**: the source of truth for behaviour, exact copy, rules, data model, storage and URLs. Where the prototype and the spec disagree, the spec wins; report it as a bug.
- **`spec/features/*.feature`**: Gherkin acceptance scenarios, one file per area. Treat them as the acceptance test suite. `@proto` marks prototype-only shortcuts (fixed "today" 2026-06-13, generated rosters, simulated auth and payments, mocked geolocation); implement the real behaviour instead. `@todo` scenarios (`backlog.feature`) are decided but not built yet; skip them until their story is Ready.
- **`spec/JOURNEYS.md`**, **`spec/LIFECYCLES.md`**: end-to-end journeys and entity state machines, each step marked Built / Thin / Missing.
- **`planning/`**: process, roadmap, backlog (with **Up next**), epics, decisions, housekeeping and checklists. `planning/ROADMAP.md` says what 1.0 (MVP) means.
- **`design-tokens.json`**: colours, type, spacing, borders and radii from SPEC §8, as machine-readable values.
- **`screenshots/`**: every screen at v0.10.0 (924px wide, light theme unless named `dark-`, logged in as the demo rider unless named `logged-out`). Captured by re-rendering the DOM, so map tiles and a few effects may look slightly off; the prototype itself is the reference.
- **`START-HERE.md`**: the owner's plain-language guide to this folder.
- **`VERSION`**, **`CHANGELOG.md`**: the spec version this handoff describes.

## Fidelity
**High fidelity.** Colours, type, spacing, borders, copy and interactions are final unless the spec or backlog says otherwise. Match them exactly. Themes: light and dark (SPEC §8 Themes).

## Where to look for what
| Need | Look in |
| --- | --- |
| Screens, layout, copy | SPEC §2 (shell), §4 (every screen), then the prototype for the visuals |
| Rules and derived values (pace, terrain, surface, speed, duration, distance) | SPEC §3.4, §6 |
| Visibility, roles, invitations | SPEC §5 |
| Data model and seed | SPEC §7, `data/*.js`, `lib/api.js` (the mock API's call shapes are a reasonable first API contract) |
| URLs and navigation | SPEC §2.5, `lib/router.js` |
| Maps and route files | SPEC §4.15 (file parsing), §4.17, `lib/map.js` |
| Visual system and tokens | SPEC §8, `design-tokens.json` |
| Accessibility requirements | SPEC §9, `CLAUDE.md` "Accessibility", `accessibility.feature` |
| What's faked | every **[Proto]** in SPEC.md; SPEC §11 |

## Non-negotiables
From CLAUDE.md "Product rules" and "Accessibility":
- Location first: everything is filtered by distance from the rider's point + radius. No city pages.
- Nav is Rides · Routes · Crews; the site title goes Home.
- No fitness stats. No likes, comments or counts (News, when it comes).
- Empty states are never dead ends.
- Every navigation round-trips through a URL.
- WCAG: one h1 per screen, cards are `<article>`s with a real `<button>` title, text contrast ≥ 4.5:1, keyboard-operable sliders and dialogs.

## Stack
Not chosen. The prototype is framework-free for portability. Pick a stack for the production app and record it in `planning/DECISIONS.md`. It needs a backend for accounts, RSVPs, crews, notifications and payments; a map library with a licensed tile source and geocoder (ENG-02); and GPX/TCX/KML/GeoJSON parsing (SPEC §4.15).

## Working split
- **This project** (prototype + spec) keeps owning behaviour, copy and planning. New behaviour lands here first: prototype, SPEC, scenarios, then a changelog line.
- **The production codebase** implements released spec versions. Pin to a `VERSION` and use `CHANGELOG.md` to see what changed since.
- Found a gap or contradiction while implementing? Don't invent behaviour. Add it to the backlog as a Bug or Spike (see `planning/PROCESS.md`) and bring it back here.

## Screenshot index
- `01-home-glance.jpg`
- `02-home-previews.jpg`
- `03-home-lower.jpg`
- `04-rides.jpg`
- `05-rides-cards.jpg`
- `06-rides-filters.jpg`
- `07-rides-list.jpg`
- `08-rides-map.jpg`
- `09-rides-calendar.jpg`
- `10-rides-calendar-day.jpg`
- `11-ride-detail.jpg`
- `12-ride-detail-middle.jpg`
- `13-ride-detail-lower.jpg`
- `14-ride-detail-going.jpg`
- `15-routes.jpg`
- `16-routes-cards.jpg`
- `17-route-detail.jpg`
- `18-route-detail-lower.jpg`
- `19-crews.jpg`
- `20-crews-cards.jpg`
- `21-crew-detail-admin.jpg`
- `22-crew-detail-lower.jpg`
- `23-crew-detail-owner.jpg`
- `24-profile.jpg`
- `25-profile-middle.jpg`
- `26-profile-lower.jpg`
- `27-settings-account.jpg`
- `28-settings-privacy.jpg`
- `29-settings-plan.jpg`
- `30-plans.jpg`
- `31-plans-lower.jpg`
- `32-glossary.jpg`
- `33-activity.jpg`
- `34-editor-ride.jpg`
- `35-editor-ride-middle.jpg`
- `36-editor-ride-lower.jpg`
- `37-editor-route.jpg`
- `38-editor-crew.jpg`
- `39-notifications-panel.jpg`
- `40-account-menu.jpg`
- `41-location-dialog.jpg`
- `42-dark-home.jpg`
- `43-dark-rides.jpg`
- `44-dark-ride-detail.jpg`
- `45-home-logged-out.jpg`
- `46-home-logged-out-previews.jpg`
- `47-home-logged-out-ethos.jpg`
- `48-auth.jpg`
- `49-footer.jpg`
